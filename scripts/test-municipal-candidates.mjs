import assert from "node:assert/strict";
import { auditCandidates } from "./audit-municipal-candidates.mjs";

const fixture = [
  "latitude,longitude,source_stop_name,line,branch,direction_code,source_status,field_verified,internal_stop_id",
  '"-34,55","-58,51","Laprida 100","LINEA 161","161B","0","Ok","NO","PENDIENTE"',
  '"-34,55","-58,51","Laprida 100","LINEA 110","110B","1","Ok","NO","PENDIENTE"',
  '"-34,56","-58,52","Laprida 200","LINEA 161","161B","1","Baja","NO","PENDIENTE"'
].join("\n");

const report = auditCandidates(fixture);
assert.equal(report.source_status, "HISTORICAL_CANDIDATES_ONLY");
assert.equal(report.publishable, false);
assert.equal(report.row_count, 3);
assert.equal(report.unique_coordinate_count, 2);
assert.equal(report.shared_coordinate_count, 1);
assert.deepEqual(report.shared_locations[0].lines, ["110", "161"]);
assert.equal(report.line_67_rows, 0);
assert.equal(report.pending_internal_ids, 3);
assert.equal(report.unverified_field_rows, 3);
assert.throws(() => auditCandidates(fixture.replace('"-34,55"', '"999,55"')), /fuera de rango/);
console.log("Municipal candidate audit tests: PASS");
