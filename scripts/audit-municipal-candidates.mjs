import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

function parseCsv(input) {
  const source = input.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"' && source[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"' && field === "") quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && source[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  if (quoted) throw new Error("CSV: comillas sin cerrar");
  if (field !== "" || row.length) { row.push(field); if (row.some((value) => value !== "")) rows.push(row); }
  if (rows.length < 2) throw new Error("CSV sin registros");
  const headers = rows.shift().map((value) => value.trim());
  if (new Set(headers).size !== headers.length || headers.some((value) => !value))
    throw new Error("CSV con encabezados vacíos o duplicados");
  return rows.map((values, index) => {
    if (values.length !== headers.length) throw new Error("CSV: cantidad de columnas incorrecta en fila " + (index + 2));
    return Object.fromEntries(headers.map((header, i) => [header, values[i].trim()]));
  });
}

function coordinate(value, field, row) {
  const normalized = String(value || "").trim().replace(",", ".");
  const number = Number(normalized);
  if (!normalized || !Number.isFinite(number)) throw new Error("Coordenada " + field + " inválida en fila " + row);
  return number;
}

export function auditCandidates(csvText) {
  const rows = parseCsv(csvText);
  const required = ["latitude","longitude","source_stop_name","line","branch","direction_code","source_status","field_verified","internal_stop_id"];
  for (const field of required) if (!Object.hasOwn(rows[0], field)) throw new Error("Falta columna " + field);

  const locations = new Map();
  const lines = new Map(), statuses = new Map();
  let missingVerification = 0, missingInternalId = 0;
  const entries = rows.map((row, index) => {
    const lineNumber = index + 2;
    const lat = coordinate(row.latitude, "latitude", lineNumber);
    const lon = coordinate(row.longitude, "longitude", lineNumber);
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) throw new Error("Coordenada fuera de rango en fila " + lineNumber);
    lines.set(row.line, (lines.get(row.line) || 0) + 1);
    statuses.set(row.source_status, (statuses.get(row.source_status) || 0) + 1);
    if (row.field_verified !== "YES") missingVerification++;
    if (!row.internal_stop_id || row.internal_stop_id === "PENDIENTE") missingInternalId++;
    const key = lat.toFixed(7) + "|" + lon.toFixed(7);
    if (!locations.has(key)) locations.set(key, { lat, lon, names: [], lines: new Set(), branches: new Set(), statuses: new Set(), sourceRows: [] });
    const location = locations.get(key);
    location.names.push(row.source_stop_name);
    location.lines.add(row.line.replace(/^LINEA\s+/i, ""));
    location.branches.add(row.branch);
    location.statuses.add(row.source_status);
    location.sourceRows.push(lineNumber);
    return { line: row.line, branch: row.branch, status: row.source_status, name: row.source_stop_name, lat, lon, sourceRow: lineNumber };
  });
  const shared = [...locations.values()].filter((location) => location.lines.size > 1);
  return {
    source_status: "HISTORICAL_CANDIDATES_ONLY",
    publishable: false,
    row_count: entries.length,
    unique_coordinate_count: locations.size,
    shared_coordinate_count: shared.length,
    shared_locations: shared.map((location) => ({
      lat: location.lat, lon: location.lon,
      lines: [...location.lines].sort(),
      branches: [...location.branches].sort(),
      source_rows: location.sourceRows
    })),
    rows_by_line: Object.fromEntries([...lines.entries()].sort()),
    rows_by_source_status: Object.fromEntries([...statuses.entries()].sort()),
    unverified_field_rows: missingVerification,
    pending_internal_ids: missingInternalId,
    line_67_rows: lines.get("LINEA 67") || 0,
    locations: [...locations.values()].map((location) => ({
      lat: location.lat, lon: location.lon,
      lines: [...location.lines].sort(),
      branches: [...location.branches].sort(),
      statuses: [...location.statuses].sort(),
      source_names: [...new Set(location.names)]
    }))
  };
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  const file = process.argv[2];
  if (!file) {
    console.error("Uso: node scripts/audit-municipal-candidates.mjs <archivo.csv>");
    process.exitCode = 2;
  } else {
    try {
      const result = auditCandidates(await readFile(resolve(file), "utf8"));
      console.log(JSON.stringify(result, null, 2));
    } catch (error) {
      console.error("Auditoría rechazada: " + error.message);
      process.exitCode = 1;
    }
  }
}
