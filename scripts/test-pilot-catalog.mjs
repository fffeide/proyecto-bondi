import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const migration = read("supabase/migrations/20261129194345_pilot_catalog_admin_model.sql");
const worker = read("src/index.js");
const html = read("public/admin.html");
const js = read("public/admin.js");
const css = read("public/admin.css");
const privacy = read("public/privacidad.html");
const verification = read("supabase/migrations/20261129195333_pilot_catalog_verification_guards.sql");
const stopCoordinates = read("supabase/migrations/20261129201004_pilot_stop_verified_coordinates.sql");

for (const table of ["pilot_line", "pilot_stop", "pilot_stop_line", "pilot_route_path", "pilot_catalog_audit"]) {
  assert.match(migration, new RegExp("create table public\\." + table + "\\b", "i"), table + " table missing");
  assert.match(migration, new RegExp("alter table public\\." + table + " enable row level security", "i"), table + " must have RLS");
}
assert.match(migration, /membership m[\s\S]{0,180}m\.role = 'admin'/, "Admin authorization must use the membership table");
assert.match(migration, /grant select, insert, update, delete on public\.pilot_line[\s\S]*to authenticated/i);
assert.match(migration, /grant select on public\.pilot_line[\s\S]*to anon/i);
assert.match(migration, /status <> 'published' or \(lat is not null and lon is not null and verified_at is not null\)/i);
assert.match(migration, /geometry->>'type' = 'LineString'/);
assert.match(migration, /jsonb_array_length\(geometry->'coordinates'\) >= 2/);
assert.match(migration, /security definer[\s\S]*audit_pilot_catalog_change/i);
assert.match(migration, /revoke all on function public\.audit_pilot_catalog_change\(\) from public, anon, authenticated, service_role/i);
assert.match(migration, /after insert or update or delete on public\.pilot_stop/);
assert.match(migration, /after insert or update or delete on public\.pilot_route_path/);

assert.ok(worker.includes('url.pathname.startsWith("/api/admin/auth/")'));
assert.match(worker, /create_user: false/);
assert.match(worker, /\/rest\/v1\/membership/);
assert.match(worker, /m\.role === "admin"/);
assert.match(worker, /pilot_stop_line\(id,direction,destination,pilot_line/);
assert.match(worker, /const RESOURCE_FIELDS/);
assert.match(worker, /request\.method !== "GET"/);
assert.doesNotMatch(worker, /SUPABASE_SERVICE_ROLE_KEY/);
assert.match(html, /id="stop-map"/);
assert.match(html, /id="path-map"/);
assert.match(html, /id="stop-form"/);
assert.match(html, /id="line-form"/);
assert.match(html, /id="link-form"/);
assert.match(html, /id="path-form"/);
assert.match(html, /leaflet@1\.9\.4/);
assert.match(js, /state\.pathPoints\.push/);
assert.match(js, /type: "LineString"/);
assert.match(js, /accessToken: null/);
assert.doesNotMatch(js, /new Date\(\)\.toISOString\(\)/, "Verification timestamps must never be invented by the UI");
assert.doesNotMatch(js, /localStorage|sessionStorage/);
assert.doesNotMatch(js, /password/i);
assert.match(css, /\.route-map/);

assert.match(verification, /pilot_line_verified_evidence/);
assert.match(verification, /pilot_stop_verified_evidence/);
assert.match(verification, /source_note is not null/);
assert.match(stopCoordinates, /pilot_stop_verified_coordinates/);
assert.match(stopCoordinates, /lat is not null and lon is not null/);
assert.match(privacy, /Supabase Auth/);
assert.match(privacy, /tokens de sesión se mantienen en memoria/);
assert.doesNotMatch(privacy, /el registro e inicio de sesión no están conectados/);

console.log("Pilot catalog schema, admin API, OTP authorization, privacy and map editor checks: PASS");
