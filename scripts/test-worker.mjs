import assert from "node:assert/strict";
import worker from "../src/index.js";

const request = (path, init) => new Request("https://bondi.test" + path, init);
const allowRateLimit = { limit: async () => ({ success: true }) };
const env = {
  APP_ENV: "production",
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "test-publishable-key",
  ADMIN_AUTH_IP_LIMITER: allowRateLimit,
  ADMIN_CATALOG_IP_LIMITER: allowRateLimit,
  ADMIN_OTP_EMAIL_LIMITER: allowRateLimit,
  ADMIN_VERIFY_EMAIL_LIMITER: allowRateLimit,
  ADMIN_CATALOG_USER_LIMITER: allowRateLimit,
  PUBLIC_STOPS_IP_LIMITER: allowRateLimit,
  ASSETS: { fetch: async () => new Response("frontend") }
};

const health = await worker.fetch(request("/health"), env);
assert.equal(health.status, 200);
const healthPayload = await health.json();
assert.equal(healthPayload.app, "bondi");
assert.equal(healthPayload.rate_limiting_configured, true);
const healthMissingRateLimit = await worker.fetch(request("/health"), {
  ...env,
  PUBLIC_STOPS_IP_LIMITER: undefined
});
assert.equal((await healthMissingRateLimit.json()).rate_limiting_configured, false);
const page = await worker.fetch(request("/"), env);
assert.equal(page.status, 200);
assert.equal(page.headers.get("strict-transport-security"), "max-age=31536000");
assert.equal(page.headers.get("x-content-type-options"), "nosniff");
const csp = page.headers.get("content-security-policy");
assert.match(csp, /frame-ancestors 'none'/);
assert.doesNotMatch(csp, /https:\/\/cdn\.jsdelivr\.net(?=[;\s]|$)/, "jsDelivr no debe quedar autorizado como host completo");
assert.match(csp, /script-src[^;]*cdn\.jsdelivr\.net\/npm\/leaflet@1\.9\.4\/dist\/leaflet\.js/);
assert.match(csp, /style-src[^;]*cdn\.jsdelivr\.net\/npm\/leaflet@1\.9\.4\/dist\/leaflet\.css/);
assert.match(csp, /upgrade-insecure-requests/);
assert.equal(page.headers.get("cross-origin-opener-policy"), "same-origin");
assert.equal(page.headers.get("cross-origin-resource-policy"), "same-origin");
assert.equal(page.headers.get("permissions-policy"), "camera=(), microphone=(), geolocation=(self)");

assert.equal((await worker.fetch(request("/api/stops", { method: "POST" }), env)).status, 405);
assert.equal((await worker.fetch(request("/api/not-enabled"), env)).status, 404);
assert.equal((await worker.fetch(request("/api/stops"), {})).status, 503);
assert.equal((await worker.fetch(request("/api/admin/catalog?resource=stops"), env)).status, 401);

const badOtp = await worker.fetch(request("/api/admin/auth/otp", {
  method: "POST", headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email: "not-an-email" })
}), env);
assert.equal(badOtp.status, 400);

const validOtpRequest = () => request("/api/admin/auth/otp", {
  method: "POST",
  headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.10" },
  body: JSON.stringify({ email: "admin@example.com" })
});
const limitedOtp = await worker.fetch(validOtpRequest(), {
  ...env,
  ADMIN_OTP_EMAIL_LIMITER: { limit: async () => ({ success: false }) }
});
assert.equal(limitedOtp.status, 429);
assert.equal(limitedOtp.headers.get("retry-after"), "60");

const missingLimiterEnv = { ...env };
delete missingLimiterEnv.ADMIN_AUTH_IP_LIMITER;
const missingLimiter = await worker.fetch(validOtpRequest(), missingLimiterEnv);
assert.equal(missingLimiter.status, 503);

const limitedVerify = await worker.fetch(request("/api/admin/auth/verify", {
  method: "POST",
  headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.10" },
  body: JSON.stringify({ email: "admin@example.com", token: "123456" })
}), {
  ...env,
  ADMIN_VERIFY_EMAIL_LIMITER: { limit: async () => ({ success: false }) }
});
assert.equal(limitedVerify.status, 429);

const limitedStops = await worker.fetch(request("/api/stops", {
  headers: { "CF-Connecting-IP": "203.0.113.10" }
}), {
  ...env,
  PUBLIC_STOPS_IP_LIMITER: { limit: async () => ({ success: false }) }
});
assert.equal(limitedStops.status, 429);

const limitedAdminCatalog = await worker.fetch(request("/api/admin/catalog?resource=stops"), {
  ...env,
  ADMIN_CATALOG_IP_LIMITER: { limit: async () => ({ success: false }) }
});
assert.equal(limitedAdminCatalog.status, 429);

const originalFetch = globalThis.fetch;
let capturedUrl, capturedHeaders;
try {
  globalThis.fetch = async (url, options) => {
    capturedUrl = new URL(url);
    capturedHeaders = options.headers;
    const rows = capturedUrl.searchParams.get("or")?.includes("NoExiste")
      ? []
      : [{
          id: "STOP-UUID-1", public_code: "PV-0001", name: "Laprida y French",
          street: "Laprida", cross_street: "French", lat: -34.54, lon: -58.51,
          street_side: "north", source_type: "field_survey", verified_at: "2026-11-29T10:00:00Z",
          pilot_stop_line: [
            { id: "LINK-1", direction: "ida", destination: "Constitución", pilot_line: {
              id: "LINE-67-A", code: "67", branch: "A", display_name: "Línea 67 · Ramal A"
            } },
            { id: "LINK-2", direction: "vuelta", destination: "Villa Martelli", pilot_line: {
              id: "LINE-161-B", code: "161", branch: "B", display_name: "Línea 161 · Ramal B"
            } }
          ]
        }];
    return new Response(JSON.stringify(rows), { status: 200, headers: { "Content-Type": "application/json" } });
  };

  const found = await worker.fetch(request("/api/stops?q=Laprida"), env);
  assert.equal(found.status, 200);
  assert.equal(found.headers.get("cache-control"), "public, max-age=30, s-maxage=120");
  assert.equal(found.headers.get("strict-transport-security"), "max-age=31536000");
  assert.equal(found.headers.get("cross-origin-opener-policy"), "same-origin");
  assert.equal(found.headers.get("cross-origin-resource-policy"), "same-origin");
  assert.match(found.headers.get("content-security-policy"), /upgrade-insecure-requests/);
  const payload = await found.json();
  assert.equal(payload.ok, true);
  assert.equal(payload.available, true);
  assert.equal(payload.catalog_status, "published");
  assert.deepEqual(payload.stops[0].routes, ["67", "161"]);
  assert.equal(payload.stops[0].services.length, 2);
  assert.equal(payload.stops[0].services[0].headsign, "Constitución");
  assert.equal(payload.stops[0].source, "field_survey");
  assert.equal(payload.stops[0].verified_at, "2026-11-29T10:00:00Z");
  assert.equal(payload.stops[0].id, "STOP-UUID-1");
  assert.equal(capturedUrl.pathname, "/rest/v1/pilot_stop");
  assert.match(capturedUrl.searchParams.get("or"), /street\.ilike/);
  assert.match(capturedUrl.searchParams.get("select"), /pilot_stop_line/);
  assert.equal(capturedHeaders.apikey, "test-publishable-key");

  const empty = await worker.fetch(request("/api/stops?q=NoExiste"), env);
  assert.equal((await empty.json()).available, false);

  let otpBody, otpHeaders;
  globalThis.fetch = async (url, options) => {
    capturedUrl = new URL(url); otpBody = JSON.parse(options.body); otpHeaders = options.headers;
    return new Response("{}", { status: 200 });
  };
  const otp = await worker.fetch(request("/api/admin/auth/otp", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@example.com" })
  }), env);
  assert.equal(otp.status, 200);
  assert.equal((await otp.json()).ok, true);
  assert.equal(capturedUrl.pathname, "/auth/v1/otp");
  assert.equal(otpBody.create_user, false);
  assert.equal(otpHeaders.apikey, "test-publishable-key");
  assert.equal(otpHeaders.Authorization, undefined);
  assert.equal(capturedUrl.searchParams.get("redirect_to"), "https://bondi.test/admin.html");

  globalThis.fetch = async (url, options) => {
    const parsed = new URL(url);
    if (parsed.pathname === "/auth/v1/verify") {
      return new Response(JSON.stringify({ access_token: "access-token", refresh_token: "refresh-token", expires_in: 3600 }), { status: 200 });
    }
    if (parsed.pathname === "/auth/v1/user") {
      assert.equal(options.headers.Authorization, "Bearer access-token");
      return new Response(JSON.stringify({ id: "admin-user", email: "admin@example.com" }), { status: 200 });
    }
    if (parsed.pathname === "/rest/v1/membership") {
      return new Response(JSON.stringify([{ role: "admin" }]), { status: 200 });
    }
    throw new Error("Unexpected URL " + parsed.href);
  };
  const verified = await worker.fetch(request("/api/admin/auth/verify", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@example.com", token: "123456" })
  }), env);
  assert.equal(verified.status, 200);
  const verifiedPayload = await verified.json();
  assert.equal(verifiedPayload.access_token, "access-token");
  assert.equal(verifiedPayload.user.id, "admin-user");

  globalThis.fetch = async (url, options) => {
    const parsed = new URL(url);
    if (parsed.pathname === "/auth/v1/user") return new Response(JSON.stringify({ id: "admin-user", email: "admin@example.com" }), { status: 200 });
    if (parsed.pathname === "/rest/v1/membership") return new Response(JSON.stringify([{ role: "admin" }]), { status: 200 });
    if (parsed.pathname === "/rest/v1/pilot_line") {
      const body = JSON.parse(options.body);
      assert.equal(body.code, "67");
      assert.equal(body.branch, "A");
      assert.equal(body.untrusted_field, undefined);
      return new Response(JSON.stringify([{ id: "line-id", ...body }]), { status: 201 });
    }
    throw new Error("Unexpected URL " + parsed.href);
  };
  const created = await worker.fetch(request("/api/admin/catalog?resource=lines", {
    method: "POST", headers: { Authorization: "Bearer access-token", "Content-Type": "application/json" },
    body: JSON.stringify({ code: "67", branch: "A", display_name: "Línea 67 · Ramal A", untrusted_field: "ignored" })
  }), env);
  assert.equal(created.status, 201);
  assert.equal((await created.json()).record.id, "line-id");

  globalThis.fetch = async (url) => {
    const parsed = new URL(url);
    if (parsed.pathname === "/auth/v1/user") return new Response(JSON.stringify({ id: "admin-user" }), { status: 200 });
    if (parsed.pathname === "/rest/v1/membership") return new Response(JSON.stringify([{ role: "admin" }]), { status: 200 });
    throw new Error("Invalid geometry should be rejected before database access: " + parsed.href);
  };
  const invalidPath = await worker.fetch(request("/api/admin/catalog?resource=paths", {
    method: "POST", headers: { Authorization: "Bearer access-token", "Content-Type": "application/json" },
    body: JSON.stringify({ line_id: "line-id", direction: "ida", geometry: { type: "LineString", coordinates: [[-58.5, -34.5], ["bad", -34.6]] } })
  }), env);
  assert.equal(invalidPath.status, 400);

  globalThis.fetch = async (url) => {
    const parsed = new URL(url);
    if (parsed.pathname === "/auth/v1/user") return new Response(JSON.stringify({ id: "admin-user", email: "admin@example.com" }), { status: 200 });
    if (parsed.pathname === "/rest/v1/membership") return new Response(JSON.stringify([{ role: "admin" }]), { status: 200 });
    throw new Error("Unexpected URL " + parsed.href);
  };
  const session = await worker.fetch(request("/api/admin/auth/session", {
    method: "POST", headers: { Authorization: "Bearer access-token" }
  }), env);
  assert.equal(session.status, 200);
  assert.equal((await session.json()).user.id, "admin-user");

  globalThis.fetch = async (url, options) => {
    const parsed = new URL(url);
    if (parsed.pathname === "/auth/v1/logout") {
      assert.equal(options.headers.Authorization, "Bearer access-token");
      return new Response(null, { status: 204 });
    }
    throw new Error("Unexpected URL " + parsed.href);
  };
  const logout = await worker.fetch(request("/api/admin/auth/logout", {
    method: "POST", headers: { Authorization: "Bearer access-token" }
  }), env);
  assert.equal(logout.status, 200);

  globalThis.fetch = async (url) => {
    const parsed = new URL(url);
    if (parsed.pathname === "/auth/v1/user") return new Response(JSON.stringify({ id: "other-user" }), { status: 200 });
    if (parsed.pathname === "/rest/v1/membership") return new Response("[]", { status: 200 });
    throw new Error("Unexpected URL " + parsed.href);
  };
  const denied = await worker.fetch(request("/api/admin/catalog?resource=stops", {
    headers: { Authorization: "Bearer valid-but-not-admin" }
  }), env);
  assert.equal(denied.status, 403);

  globalThis.fetch = async () => { throw new Error("network down"); };
  assert.equal((await worker.fetch(request("/api/stops"), env)).status, 502);
  globalThis.fetch = async () => new Response("not-json", { status: 200 });
  assert.equal((await worker.fetch(request("/api/stops"), env)).status, 502);
} finally {
  globalThis.fetch = originalFetch;
}

console.log("Worker API and admin authorization tests: PASS");
