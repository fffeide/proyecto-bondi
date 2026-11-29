import assert from "node:assert/strict";
import worker from "../src/index.js";

const request = (path, init) => new Request("https://bondi.test" + path, init);
const env = {
  APP_ENV: "production",
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "test-publishable-key",
  ASSETS: { fetch: async () => new Response("frontend") }
};

const health = await worker.fetch(request("/health"), env);
assert.equal(health.status, 200);
assert.equal((await health.json()).app, "bondi");
assert.equal((await (await worker.fetch(request("/health"), env)).json()).environment, "production");

const page = await worker.fetch(request("/"), env);
assert.equal(page.status, 200);
assert.equal(page.headers.get("strict-transport-security"), "max-age=31536000");
assert.equal(page.headers.get("x-content-type-options"), "nosniff");
assert.match(page.headers.get("content-security-policy"), /frame-ancestors 'none'/);
assert.equal(page.headers.get("permissions-policy"), "camera=(), microphone=(), geolocation=(self)");

const method = await worker.fetch(request("/api/stops", { method: "POST" }), env);
assert.equal(method.status, 405);

const unknown = await worker.fetch(request("/api/not-enabled"), env);
assert.equal(unknown.status, 503);

const noConfig = await worker.fetch(request("/api/stops"), {});
assert.equal(noConfig.status, 503);

const originalFetch = globalThis.fetch;
let capturedUrl;
let capturedHeaders;
try {
  globalThis.fetch = async (url, options) => {
    capturedUrl = new URL(url);
    capturedHeaders = options.headers;
    const isEmpty = capturedUrl.searchParams.get("name") === "ilike.*NoExiste*";
    return new Response(JSON.stringify(isEmpty ? [] : [{
      import_id: "IMPORT-1",
      stop_id: "STOP-1",
      name: "Laprida y French",
      lat: -34.54,
      lon: -58.51,
      gtfs_import: {
        source: "Municipio",
        source_version: "2026-11",
        published_at: "2026-11-28T10:00:00Z"
      },
      stop_time: [
        { trip: { route_id: "r67", direction: 0, headsign: "Constitución", route: { short_name: "67", long_name: "Línea 67" } } },
        { trip: { route_id: "r67", direction: 0, headsign: "Constitución", route: { short_name: "67", long_name: "Línea 67" } } },
        { trip: { route_id: "r161", direction: 1, headsign: "Plaza Italia", route: { short_name: "161", long_name: "Línea 161" } } },
        { trip: null }
      ]
    }]), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Content-Range": isEmpty ? "*/0" : "0-0/1"
      }
    });
  };

  const found = await worker.fetch(request("/api/stops?q=Laprida"), env);
  assert.equal(found.status, 200);
  const payload = await found.json();
  assert.equal(payload.ok, true);
  assert.equal(payload.available, true);
  assert.equal(payload.catalog_status, "published");
  assert.equal(payload.stops.length, 1);
  assert.deepEqual(payload.stops[0].routes, ["67", "161"]);
  assert.equal(payload.stops[0].services.length, 2);
  assert.equal(payload.stops[0].services[0].headsign, "Constitución");
  assert.equal(payload.stops[0].source, "Municipio");
  assert.equal(payload.stops[0].source_version, "2026-11");
  assert.equal(payload.stops[0].published_at, "2026-11-28T10:00:00Z");
  assert.equal(payload.stops[0].id, "STOP-1");
  assert.equal(capturedUrl.searchParams.get("name"), "ilike.*Laprida*");
  assert.match(capturedUrl.searchParams.get("select"), /gtfs_import!stop_import_id_fkey/);
  assert.equal(capturedHeaders.apikey, "test-publishable-key");

  const empty = await worker.fetch(request("/api/stops?q=NoExiste"), env);
  assert.equal(empty.status, 200);
  const emptyPayload = await empty.json();
  assert.equal(emptyPayload.available, false);
  assert.equal(emptyPayload.catalog_status, "empty");

  globalThis.fetch = async () => { throw new Error("network down"); };
  const offline = await worker.fetch(request("/api/stops"), env);
  assert.equal(offline.status, 502);

  globalThis.fetch = async () => new Response("not-json", { status: 200 });
  const malformed = await worker.fetch(request("/api/stops"), env);
  assert.equal(malformed.status, 502);
} finally {
  globalThis.fetch = originalFetch;
}

console.log("Worker API tests: PASS");
