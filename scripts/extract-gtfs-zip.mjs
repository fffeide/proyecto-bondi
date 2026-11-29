import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const MAX_ENTRIES = 100;
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MAX_TOTAL_BYTES = 50 * 1024 * 1024;
const MAX_RATIO = 200;

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function findEocd(buffer) {
  const min = Math.max(0, buffer.length - 65557);
  for (let i = buffer.length - 22; i >= min; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      const commentLength = buffer.readUInt16LE(i + 20);
      if (i + 22 + commentLength === buffer.length) return i;
    }
  }
  throw new Error("ZIP inválido: no se encontró el directorio central");
}

export function inspectZip(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 22) throw new Error("ZIP vacío o inválido");
  const eocd = findEocd(buffer);
  const disk = buffer.readUInt16LE(eocd + 4);
  const centralDisk = buffer.readUInt16LE(eocd + 6);
  const diskEntries = buffer.readUInt16LE(eocd + 8);
  const totalEntries = buffer.readUInt16LE(eocd + 10);
  const centralSize = buffer.readUInt32LE(eocd + 12);
  const centralOffset = buffer.readUInt32LE(eocd + 16);
  if (disk || centralDisk || diskEntries !== totalEntries) throw new Error("ZIP multidisco no admitido");
  if (totalEntries === 0xffff || centralSize === 0xffffffff || centralOffset === 0xffffffff)
    throw new Error("ZIP64 no admitido en esta versión");
  if (totalEntries > MAX_ENTRIES) throw new Error("ZIP supera el límite de entradas");
  if (centralOffset + centralSize > eocd) throw new Error("Directorio central fuera de rango");

  const entries = [];
  const names = new Set();
  let cursor = centralOffset, totalBytes = 0;
  for (let i = 0; i < totalEntries; i++) {
    if (cursor + 46 > buffer.length || buffer.readUInt32LE(cursor) !== 0x02014b50)
      throw new Error("Entrada de directorio central inválida");
    const madeBy = buffer.readUInt16LE(cursor + 4);
    const flags = buffer.readUInt16LE(cursor + 8);
    const method = buffer.readUInt16LE(cursor + 10);
    const checksum = buffer.readUInt32LE(cursor + 16);
    const compressedSize = buffer.readUInt32LE(cursor + 20);
    const uncompressedSize = buffer.readUInt32LE(cursor + 24);
    const nameLength = buffer.readUInt16LE(cursor + 28);
    const extraLength = buffer.readUInt16LE(cursor + 30);
    const commentLength = buffer.readUInt16LE(cursor + 32);
    const diskStart = buffer.readUInt16LE(cursor + 34);
    const externalAttributes = buffer.readUInt32LE(cursor + 38);
    const localOffset = buffer.readUInt32LE(cursor + 42);
    const end = cursor + 46 + nameLength + extraLength + commentLength;
    if (end > buffer.length) throw new Error("Nombre o metadatos ZIP fuera de rango");
    const rawName = buffer.subarray(cursor + 46, cursor + 46 + nameLength);
    const name = rawName.toString((flags & 0x0800) ? "utf8" : "utf8");
    cursor = end;
    if (diskStart !== 0) throw new Error("Entrada ZIP multidisco no admitida");
    if (flags & 1) throw new Error("ZIP cifrado no admitido");
    if (![0, 8].includes(method)) throw new Error("Método de compresión ZIP no admitido");
    if (flags & 0x40) throw new Error("Cifrado ZIP fuerte no admitido");
    if (!name || name.includes("\\") || name.startsWith("/") || /^[a-zA-Z]:/.test(name) || name.includes("..") || name.includes("/"))
      throw new Error("Ruta ZIP insegura: " + name);
    if (!/^[a-zA-Z0-9_.-]+\.txt$/i.test(name)) throw new Error("Solo se admiten archivos .txt en la raíz del ZIP: " + name);
    const key = name.toLowerCase();
    if (names.has(key)) throw new Error("Archivo duplicado en ZIP: " + name);
    names.add(key);
    const unixMode = (madeBy >>> 8) === 3 ? (externalAttributes >>> 16) : 0;
    if ((unixMode & 0xf000) === 0xa000) throw new Error("Enlace simbólico no admitido: " + name);
    if (uncompressedSize > MAX_FILE_BYTES) throw new Error("Archivo supera 20 MB: " + name);
    totalBytes += uncompressedSize;
    if (totalBytes > MAX_TOTAL_BYTES) throw new Error("ZIP supera 50 MB descomprimidos");
    if (uncompressedSize > 0 && compressedSize === 0) throw new Error("Tamaño comprimido inválido: " + name);
    if (compressedSize > 0 && uncompressedSize / compressedSize > MAX_RATIO) throw new Error("Ratio de compresión sospechoso: " + name);
    if (localOffset + 30 > buffer.length || buffer.readUInt32LE(localOffset) !== 0x04034b50)
      throw new Error("Cabecera local inválida: " + name);
    const localNameLength = buffer.readUInt16LE(localOffset + 26);
    const localExtraLength = buffer.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    const dataEnd = dataStart + compressedSize;
    if (dataEnd > buffer.length || dataStart < localOffset) throw new Error("Datos ZIP fuera de rango: " + name);
    const localName = buffer.subarray(localOffset + 30, localOffset + 30 + localNameLength).toString("utf8");
    if (localName !== name) throw new Error("Nombre local y central no coinciden: " + name);
    entries.push({ name, method, checksum, compressedSize, uncompressedSize, dataStart, dataEnd });
  }
  if (cursor !== centralOffset + centralSize) throw new Error("Tamaño del directorio central inconsistente");
  return entries;
}

export async function extractGtfsZip(zipPath, outputPath) {
  const source = resolve(zipPath);
  const destination = resolve(outputPath);
  if (source === destination || destination.startsWith(source + "\\")) throw new Error("Destino de extracción inválido");
  const archive = await readFile(source);
  const entries = inspectZip(archive);
  if (!entries.length) throw new Error("ZIP sin archivos");
  await mkdir(destination, { recursive: false });
  try {
    for (const entry of entries) {
      const compressed = archive.subarray(entry.dataStart, entry.dataEnd);
      const data = entry.method === 0 ? Buffer.from(compressed) : inflateRawSync(compressed, { maxOutputLength: MAX_FILE_BYTES });
      if (data.length !== entry.uncompressedSize) throw new Error("Tamaño descomprimido no coincide: " + entry.name);
      if (crc32(data) !== entry.checksum) throw new Error("CRC32 incorrecto: " + entry.name);
      await writeFile(resolve(destination, basename(entry.name)), data, { flag: "wx" });
    }
    return { files: entries.map(e => e.name), extracted_bytes: entries.reduce((sum, e) => sum + e.uncompressedSize, 0) };
  } catch (error) {
    await rm(destination, { recursive: true, force: true });
    throw error;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  const [zipPath, outputPath] = process.argv.slice(2);
  if (!zipPath || !outputPath) {
    console.error("Uso: node scripts/extract-gtfs-zip.mjs <feed.zip> <carpeta-destino-nueva>");
    process.exitCode = 2;
  } else {
    try {
      const result = await extractGtfsZip(zipPath, outputPath);
      console.log(JSON.stringify(result, null, 2));
    } catch (error) {
      console.error("Extracción rechazada: " + error.message);
      process.exitCode = 1;
    }
  }
}
