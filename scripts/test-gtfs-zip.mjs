import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { deflateRawSync } from "node:zlib";
import { extractGtfsZip, inspectZip } from "./extract-gtfs-zip.mjs";

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function makeZip(name, text) {
  const filename = Buffer.from(name, "utf8");
  const data = Buffer.from(text, "utf8");
  const compressed = deflateRawSync(data);
  const crc = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6);
  local.writeUInt16LE(8, 8);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(compressed.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(filename.length, 26);
  const localRecord = Buffer.concat([local, filename, compressed]);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(0x0314, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(0x0800, 8);
  central.writeUInt16LE(8, 10);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(compressed.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(filename.length, 28);
  const centralRecord = Buffer.concat([central, filename]);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(1, 8);
  eocd.writeUInt16LE(1, 10);
  eocd.writeUInt32LE(centralRecord.length, 12);
  eocd.writeUInt32LE(localRecord.length, 16);
  return Buffer.concat([localRecord, centralRecord, eocd]);
}

const root = await mkdtemp(join(tmpdir(), "bondi-zip-"));
try {
  const zipPath = join(root, "feed.zip");
  const output = join(root, "extracted");
  const archive = makeZip("stops.txt", "stop_id,stop_name\ns1,Laprida\n");
  await writeFile(zipPath, archive);
  const result = await extractGtfsZip(zipPath, output);
  assert.deepEqual(result.files, ["stops.txt"]);
  assert.equal((await readFile(join(output, "stops.txt"), "utf8")).includes("Laprida"), true);

  assert.throws(() => inspectZip(makeZip("../escape.txt", "x")), /Ruta ZIP insegura/);
  assert.throws(() => inspectZip(Buffer.from("not a zip")), /ZIP vacío o inválido|directorio central/);

  const corrupt = Buffer.from(archive);
  const centralOffset = corrupt.length - 22 - 46 - Buffer.byteLength("stops.txt");
  corrupt.writeUInt32LE((corrupt.readUInt32LE(centralOffset + 16) ^ 0xffffffff) >>> 0, centralOffset + 16);
  await writeFile(join(root, "corrupt.zip"), corrupt);
  await assert.rejects(() => extractGtfsZip(join(root, "corrupt.zip"), join(root, "bad")), /CRC32 incorrecto|Tamaño descomprimido/);

  await assert.rejects(() => extractGtfsZip(zipPath, output), /EEXIST|exist/i);
  console.log("GTFS ZIP extractor tests: PASS");
} finally {
  await rm(root, { recursive: true, force: true });
}
