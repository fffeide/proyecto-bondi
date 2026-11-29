import { readFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const REQUIRED = {
  "agency.txt": ["agency_name", "agency_url", "agency_timezone"],
  "routes.txt": ["route_id", "route_type"],
  "stops.txt": ["stop_id", "stop_name"],
  "trips.txt": ["route_id", "service_id", "trip_id"],
  "stop_times.txt": ["trip_id", "arrival_time", "departure_time", "stop_id", "stop_sequence"]
};

function parseCsv(input, file) {
  const text = input.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"' && field === "") quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (quoted) throw new Error(file + ": comillas CSV sin cerrar");
  if (field !== "" || row.length) { row.push(field); if (row.some((v) => v !== "")) rows.push(row); }
  if (!rows.length) throw new Error(file + ": archivo vacío");
  const headers = rows.shift().map((v) => v.trim());
  if (new Set(headers).size !== headers.length || headers.some((v) => !v)) throw new Error(file + ": encabezados vacíos o duplicados");
  return rows.map((values, index) => {
    const result = Object.fromEntries(headers.map((h, i) => [h, (values[i] ?? "").trim()]));
    if (values.length > headers.length) throw new Error(file + ": demasiadas columnas en fila " + (index + 2));
    return result;
  });
}

const timeToSeconds = (value) => {
  if (!/^\d{1,3}:[0-5]\d:[0-5]\d$/.test(value)) return null;
  const [h, m, s] = value.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};
const validDate = (value) => { if (!/^\d{8}$/.test(value)) return false; const y=Number(value.slice(0,4)), m=Number(value.slice(4,6)), d=Number(value.slice(6,8)); const date=new Date(Date.UTC(y,m-1,d)); return date.getUTCFullYear()===y && date.getUTCMonth()===m-1 && date.getUTCDate()===d; };
const nonEmpty = (v) => v !== undefined && v !== null && v !== "";

export async function validateFeed(folder) {
  const errors = [], warnings = [], tables = {};
  const add = (list, file, row, message) => list.push({ file, row, message });
  for (const [file, columns] of Object.entries(REQUIRED)) {
    try {
      const rows = parseCsv(await readFile(join(folder, file), "utf8"), file);
      const headers = Object.keys(rows[0] || {});
      for (const col of columns) if (!headers.includes(col)) add(errors, file, 1, "falta columna obligatoria " + col);
      tables[file] = rows;
    } catch (error) { add(errors, file, 0, error.message); tables[file] = []; }
  }
  for (const file of ["calendar.txt", "calendar_dates.txt"]) {
    try { tables[file] = parseCsv(await readFile(join(folder, file), "utf8"), file); }
    catch { tables[file] = []; }
  }
  try { tables["frequencies.txt"] = parseCsv(await readFile(join(folder, "frequencies.txt"), "utf8"), "frequencies.txt"); }
  catch { tables["frequencies.txt"] = []; }
  try { tables["shapes.txt"] = parseCsv(await readFile(join(folder, "shapes.txt"), "utf8"), "shapes.txt"); }
  catch { tables["shapes.txt"] = []; }
  if (!tables["calendar.txt"].length && !tables["calendar_dates.txt"].length)
    add(errors, "calendar.txt", 0, "se requiere calendar.txt o calendar_dates.txt con servicios");
  const rows = (file) => tables[file] || [];
  const unique = (file, key) => {
    const seen = new Set();
    rows(file).forEach((r, i) => {
      if (!nonEmpty(r[key])) add(errors, file, i + 2, "valor vacío en " + key);
      else if (seen.has(r[key])) add(errors, file, i + 2, "duplicado " + key + ": " + r[key]);
      else seen.add(r[key]);
    });
    return seen;
  };
  const routeIds = unique("routes.txt", "route_id");
  const stopIds = unique("stops.txt", "stop_id");
  const tripIds = unique("trips.txt", "trip_id");
  const serviceIds = new Set([
    ...rows("calendar.txt").map(r => r.service_id),
    ...rows("calendar_dates.txt").map(r => r.service_id)
  ].filter(Boolean));
  const tripById = new Map(rows("trips.txt").map(r => [r.trip_id, r]));
  rows("routes.txt").forEach((r, i) => {
    if (!nonEmpty(r.route_type) || !Number.isInteger(Number(r.route_type)) || Number(r.route_type) < 0)
      add(errors, "routes.txt", i + 2, "route_type debe ser un entero no negativo");
  });
  rows("trips.txt").forEach((r, i) => {
    if (!routeIds.has(r.route_id)) add(errors, "trips.txt", i + 2, "route_id inexistente: " + r.route_id);
    if (!serviceIds.has(r.service_id)) add(errors, "trips.txt", i + 2, "service_id sin calendario/excepción: " + r.service_id);
    if (nonEmpty(r.direction_id) && !["0", "1"].includes(r.direction_id))
      add(errors, "trips.txt", i + 2, "direction_id debe ser 0 o 1 según GTFS");
  });
  rows("stops.txt").forEach((r, i) => {
    const type = r.location_type || "0";
    if (!["0","1","2","3","4"].includes(type)) add(errors, "stops.txt", i + 2, "location_type inválido");
    if (type === "0" || type === "4") {
      const lat = Number(r.stop_lat), lon = Number(r.stop_lon);
      if (!nonEmpty(r.stop_lat) || !nonEmpty(r.stop_lon) || !Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180)
        add(errors, "stops.txt", i + 2, "parada sin coordenadas válidas");
    }
  });
  const sequences = new Map();
  rows("stop_times.txt").forEach((r, i) => {
    const line = i + 2;
    if (!tripIds.has(r.trip_id)) add(errors, "stop_times.txt", line, "trip_id inexistente: " + r.trip_id);
    if (!stopIds.has(r.stop_id)) add(errors, "stop_times.txt", line, "stop_id inexistente: " + r.stop_id);
    const seq = Number(r.stop_sequence);
    if (!Number.isInteger(seq) || seq <= 0) add(errors, "stop_times.txt", line, "stop_sequence debe ser entero positivo");
    else {
      const prior = sequences.get(r.trip_id) ?? -1;
      if (seq <= prior) add(errors, "stop_times.txt", line, "stop_sequence no creciente para " + r.trip_id);
      sequences.set(r.trip_id, seq);
    }
    for (const key of ["arrival_time", "departure_time"]) if (nonEmpty(r[key]) && timeToSeconds(r[key]) === null)
      add(errors, "stop_times.txt", line, key + " inválido: " + r[key]);
    if (!nonEmpty(r.arrival_time) && !nonEmpty(r.departure_time)) add(errors, "stop_times.txt", line, "arrival_time y departure_time están vacíos");
  });
  rows("calendar.txt").forEach((r, i) => {
    const line = i + 2;
    if (!nonEmpty(r.service_id)) add(errors, "calendar.txt", line, "service_id vacío");
    for (const day of ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"])
      if (!["0","1"].includes(r[day])) add(errors, "calendar.txt", line, day + " debe ser 0 o 1");
    if (!validDate(r.start_date) || !validDate(r.end_date) || r.start_date > r.end_date)
      add(errors, "calendar.txt", line, "rango start_date/end_date inválido");
  });
  const calendarDateKeys = new Set();
  rows("calendar_dates.txt").forEach((r, i) => {
    const key = r.service_id + "|" + r.date;
    if (!nonEmpty(r.service_id) || !validDate(r.date) || !["1","2"].includes(r.exception_type))
      add(errors, "calendar_dates.txt", i + 2, "excepción de calendario inválida");
    if (calendarDateKeys.has(key))
      add(errors, "calendar_dates.txt", i + 2, "service_id/date duplicado: " + key);
    calendarDateKeys.add(key);
  });
  rows("frequencies.txt").forEach((r, i) => {
    const line = i + 2, start = timeToSeconds(r.start_time), end = timeToSeconds(r.end_time);
    if (!tripById.has(r.trip_id)) add(errors, "frequencies.txt", line, "trip_id inexistente");
    if (start === null || end === null || end <= start) add(errors, "frequencies.txt", line, "rango horario inválido");
    if (!/^\d+$/.test(r.headway_secs) || Number(r.headway_secs) <= 0) add(errors, "frequencies.txt", line, "headway_secs debe ser positivo");
    if (nonEmpty(r.exact_times) && !["0","1"].includes(r.exact_times)) add(errors, "frequencies.txt", line, "exact_times debe ser 0 o 1");
  });
  if (!rows("calendar.txt").length && rows("calendar_dates.txt").length)
    warnings.push({ file:"calendar_dates.txt", row:0, message:"servicios definidos solo por excepciones; verificar cobertura de fechas" });
  const shapeIds = new Set();
  const shapePointKeys = new Set();
  rows("shapes.txt").forEach((r, i) => {
    const line = i + 2;
    if (!nonEmpty(r.shape_id)) add(errors, "shapes.txt", line, "shape_id vacío");
    else shapeIds.add(r.shape_id);
    const seq = Number(r.shape_pt_sequence);
    if (!Number.isInteger(seq) || seq < 0)
      add(errors, "shapes.txt", line, "shape_pt_sequence debe ser entero no negativo");
    const key = r.shape_id + "|" + r.shape_pt_sequence;
    if (shapePointKeys.has(key)) add(errors, "shapes.txt", line, "shape_id/shape_pt_sequence duplicado: " + key);
    shapePointKeys.add(key);
    const lat = Number(r.shape_pt_lat), lon = Number(r.shape_pt_lon);
    if (!nonEmpty(r.shape_pt_lat) || !Number.isFinite(lat) || lat < -90 || lat > 90 ||
        !nonEmpty(r.shape_pt_lon) || !Number.isFinite(lon) || lon < -180 || lon > 180)
      add(errors, "shapes.txt", line, "coordenadas de shape inválidas");
    if (nonEmpty(r.shape_dist_traveled) &&
        (!Number.isFinite(Number(r.shape_dist_traveled)) || Number(r.shape_dist_traveled) < 0))
      add(errors, "shapes.txt", line, "shape_dist_traveled debe ser no negativo");
  });
  rows("trips.txt").forEach((r, i) => {
    if (nonEmpty(r.shape_id) && rows("shapes.txt").length && !shapeIds.has(r.shape_id))
      add(errors, "trips.txt", i + 2, "shape_id inexistente: " + r.shape_id);
  });
  if (!rows("frequencies.txt").length)
    warnings.push({ file:"frequencies.txt", row:0, message:"sin frecuencias: no se pueden presentar intervalos estimados desde este feed" });

  // Summarize GTFS route variants without guessing what direction_id means geographically.
  // Full shapes remain distinct when routes diverge; shared street segments may overlap
  // geometrically, but must not be fabricated or merged without a verified feed.
  const routeTopology = {};
  for (const trip of rows("trips.txt")) {
    const item = routeTopology[trip.route_id] ?? { trips: 0, directions: {}, shapeIds: [] };
    item.trips++;
    const direction = nonEmpty(trip.direction_id) ? trip.direction_id : "UNSPECIFIED";
    item.directions[direction] = (item.directions[direction] ?? 0) + 1;
    if (nonEmpty(trip.shape_id) && !item.shapeIds.includes(trip.shape_id)) item.shapeIds.push(trip.shape_id);
    routeTopology[trip.route_id] = item;
  }
  for (const item of Object.values(routeTopology)) item.shapeIds.sort();

  return {
    ok: errors.length === 0,
    counts: Object.fromEntries(Object.entries(tables).map(([k,v]) => [k, v.length])),
    routeTopology,
    errors, warnings,
    coverage: "NO_VERIFICADA: la validación estructural no demuestra cobertura de Laprida/Villa Martelli",
    publication: "NO_PUBLICAR: este validador no carga ni publica datos"
  };
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  const folder = process.argv[2];
  if (!folder) {
    console.error("Uso: node scripts/validate-gtfs.mjs <carpeta-gtfs-extraida>");
    process.exitCode = 2;
  } else {
    const result = await validateFeed(resolve(folder));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exitCode = 1;
  }
}
