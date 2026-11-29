import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validateFeed } from "./validate-gtfs.mjs";

const root = await mkdtemp(join(tmpdir(), "bondi-gtfs-"));
const put = async (name, value) => writeFile(join(root, name), value, "utf8");
try {
  await put("agency.txt", "agency_name,agency_url,agency_timezone\nEmpresa,https://example.test,America/Argentina/Buenos_Aires\n");
  await put("routes.txt", "route_id,route_type,route_short_name\nr67,3,67\n");
  await put("stops.txt", "stop_id,stop_name,stop_lat,stop_lon\ns1,\"Laprida y French\",-34.54,-58.51\ns2,\"Laprida, esquina\" ,-34.541,-58.511\n");
  await put("trips.txt", "route_id,service_id,trip_id,direction_id,shape_id\nr67,weekday,t1,0,shape_out\nr67,weekday,t2,1,shape_back\n");
  await put("stop_times.txt", "trip_id,arrival_time,departure_time,stop_id,stop_sequence\nt1,25:10:00,25:10:00,s1,1\nt1,25:15:00,25:15:00,s2,2\n");
  await put("calendar.txt", "service_id,monday,tuesday,wednesday,thursday,friday,saturday,sunday,start_date,end_date\nweekday,1,1,1,1,1,0,0,20261101,20261231\n");
  let result = await validateFeed(root);
  assert.equal(result.ok, true, JSON.stringify(result.errors));
  assert.equal(result.counts["stops.txt"], 2);
  assert.deepEqual(result.routeTopology.r67.directions, { "0": 1, "1": 1 });
  assert.deepEqual(result.routeTopology.r67.shapeIds, ["shape_back", "shape_out"]);
  assert.match(result.coverage, /NO_VERIFICADA/);
  assert.match(result.publication, /NO_PUBLICAR/);

  await put("trips.txt", "route_id,service_id,trip_id,direction_id,shape_id\nr67,weekday,t1,2,shape_out\n");
  result = await validateFeed(root);
  assert.ok(result.errors.some(e => e.message.includes("direction_id debe ser 0 o 1")));

  await put("trips.txt", "route_id,service_id,trip_id,direction_id,shape_id\nr67,weekday,t1,0,shape_out\nr67,weekday,t2,1,shape_back\n");
  await put("stop_times.txt", "trip_id,arrival_time,departure_time,stop_id,stop_sequence\nt1,08:00:00,08:00:00,missing,1\nt1,07:00:00,07:00:00,s2,1\n");
  result = await validateFeed(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some(e => e.message.includes("stop_id inexistente")));
  assert.ok(result.errors.some(e => e.message.includes("no creciente")));

  await put("calendar_dates.txt", "service_id,date,exception_type\nweekday,20261225,1\nweekday,20261225,2\n");
  await put("shapes.txt", "shape_id,shape_pt_lat,shape_pt_lon,shape_pt_sequence\nsh1,999,-58.5,1\nsh1,-34.5,-58.5,1\n");
  result = await validateFeed(root);
  assert.ok(result.errors.some(e => e.message.includes("service_id/date duplicado")));
  assert.ok(result.errors.some(e => e.message.includes("coordenadas de shape inválidas")));
  assert.ok(result.errors.some(e => e.message.includes("shape_id/shape_pt_sequence duplicado")));

  await rm(join(root, "calendar.txt"));
  await rm(join(root, "calendar_dates.txt")).catch(() => {});
  result = await validateFeed(root);
  assert.ok(result.errors.some(e => e.message.includes("se requiere calendar.txt")));
  console.log("GTFS validator tests: PASS");
} finally {
  await rm(root, { recursive: true, force: true });
}
