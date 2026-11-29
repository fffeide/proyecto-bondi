const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Strict-Transport-Security": "max-age=31536000",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(self)",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js; style-src 'self' https://fonts.googleapis.com https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css; style-src-attr 'unsafe-inline'; img-src 'self' data: https://server.arcgisonline.com https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/images/; connect-src 'self' https://photon.komoot.io; font-src 'self' https://fonts.gstatic.com; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests"
};

function json(data, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  });
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
  for (const [key, value] of Object.entries(extraHeaders)) headers.set(key, value);
  return new Response(JSON.stringify(data), { status, headers });
}

async function enforceRateLimit(env, bindingName, key, message) {
  const limiter = env[bindingName];
  if (!limiter || typeof limiter.limit !== "function") {
    if (env.APP_ENV === "production") {
      return json({ ok: false, message: "La protección contra abuso no está disponible." }, 503);
    }
    return null;
  }
  try {
    const result = await limiter.limit({ key: String(key || "unknown") });
    if (!result || result.success !== true) {
      return json({ ok: false, message }, 429, { "Retry-After": "60" });
    }
  } catch (_) {
    if (env.APP_ENV === "production") {
      return json({ ok: false, message: "No se pudo comprobar el límite de solicitudes." }, 503);
    }
  }
  return null;
}

function clientIp(request) {
  return request.headers.get("CF-Connecting-IP") || "unknown";
}

function normalizeQuery(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .slice(0, 80);
}

function supabaseHeaders(env, accessToken) {
  return {
    apikey: env.SUPABASE_PUBLISHABLE_KEY,
    Authorization: "Bearer " + (accessToken || env.SUPABASE_PUBLISHABLE_KEY),
    Accept: "application/json"
  };
}

async function supabaseAuthFetch(env, path, options = {}) {
  const url = new URL(path, env.SUPABASE_URL);
  return fetch(url, {
    ...options,
    headers: {
      apikey: env.SUPABASE_PUBLISHABLE_KEY,
      Accept: "application/json",
      ...(options.headers || {})
    }
  });
}
async function supabaseFetch(env, path, options = {}, accessToken) {
  const url = new URL(path, env.SUPABASE_URL);
  return fetch(url, {
    ...options,
    headers: {
      ...supabaseHeaders(env, accessToken),
      ...(options.headers || {})
    }
  });
}

async function getStops(request, env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
    return json({ ok: false, stops: [], available: false, message: "El catálogo todavía no está conectado." }, 503);
  }

  const query = normalizeQuery(new URL(request.url).searchParams.get("q"));
  const endpoint = new URL("/rest/v1/pilot_stop", env.SUPABASE_URL);
  endpoint.searchParams.set(
    "select",
    "id,public_code,name,street,cross_street,lat,lon,street_side,source_type,verified_at,pilot_stop_line(id,direction,destination,pilot_line(id,code,branch,display_name))"
  );
  endpoint.searchParams.set("status", "eq.published");
  endpoint.searchParams.set("pilot_stop_line.status", "eq.published");
  endpoint.searchParams.set("order", "street.asc,name.asc");
  endpoint.searchParams.set("limit", "250");
  if (query) {
    endpoint.searchParams.set(
      "or",
      "(name.ilike.*" + query + "*,street.ilike.*" + query + "*,cross_street.ilike.*" + query + "*)"
    );
  }

  let response;
  try {
    response = await fetch(endpoint, {
      headers: supabaseHeaders(env),
      method: "GET"
    });
  } catch (_) {
    return json({ ok: false, stops: [], available: false, message: "No se pudo conectar con el catálogo." }, 502);
  }
  if (!response.ok) {
    return json({ ok: false, stops: [], available: false, message: "El catálogo no está disponible." }, 502);
  }

  let rows;
  try {
    rows = await response.json();
  } catch (_) {
    return json({ ok: false, stops: [], available: false, message: "El catálogo devolvió una respuesta inválida." }, 502);
  }

  const stops = (Array.isArray(rows) ? rows : []).map((row) => {
    const services = (row.pilot_stop_line || []).map((link) => {
      const line = Array.isArray(link.pilot_line) ? link.pilot_line[0] : link.pilot_line;
      if (!line) return null;
      return {
        route_id: line.id,
        route: line.code,
        branch: line.branch || null,
        route_name: line.display_name,
        direction: link.direction,
        headsign: link.destination || null
      };
    }).filter(Boolean);
    const routes = Array.from(new Set(services.map((service) => service.route)))
      .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
    return {
      id: row.id,
      stop_id: row.public_code || row.id,
      name: row.name,
      street: row.street,
      cross_street: row.cross_street,
      lat: row.lat,
      lon: row.lon,
      street_side: row.street_side,
      routes,
      services,
      source: row.source_type,
      verified_at: row.verified_at,
      reference: [row.street, row.cross_street].filter(Boolean).join(" y ")
    };
  });

  return json({
    ok: true,
    stops,
    available: stops.length > 0,
    catalog_status: stops.length ? "published" : "empty",
    message: stops.length ? "" : "Todavía no hay paradas publicadas para esta búsqueda."
  }, 200, { "Cache-Control": "public, max-age=30, s-maxage=120" });
}

/* Cache de borde solo para el catálogo público; nunca cachea sesiones ni respuestas de error. */
async function cachedStops(request, env, ctx) {
  const incoming = new URL(request.url);
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const normalized = normalizeQuery(incoming.searchParams.get("q"));
  const key = new Request(new URL("/api/stops?q=" + encodeURIComponent(normalized), incoming.origin).toString());
  if (cache) {
    const hit = await cache.match(key);
    if (hit) return hit;
  }
  const response = await getStops(request, env);
  if (cache && response.status === 200 && ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(cache.put(key, response.clone()));
  }
  return response;
}

async function readJson(request, maxBytes = 65536) {
  const type = request.headers.get("content-type") || "";
  if (!type.toLowerCase().includes("application/json")) return { error: "Se esperaba contenido JSON." };
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > maxBytes) return { error: "El contenido supera el tamaño permitido." };
  const raw = await request.text();
  if (raw.length > maxBytes) return { error: "El contenido supera el tamaño permitido." };
  try {
    return { value: JSON.parse(raw) };
  } catch (_) {
    return { error: "El JSON no es válido." };
  }
}

async function getAdminUser(env, accessToken) {
  if (!accessToken || accessToken.length > 8192) return { error: "Sesión requerida.", status: 401 };
  const userResponse = await supabaseFetch(env, "/auth/v1/user", { method: "GET" }, accessToken);
  if (!userResponse.ok) return { error: "La sesión venció. Volvé a ingresar.", status: 401 };
  const user = await userResponse.json();
  if (!user || !user.id) return { error: "No se pudo validar la sesión.", status: 401 };

  const membershipUrl = "/rest/v1/membership?select=role&user_id=eq." +
    encodeURIComponent(user.id) + "&role=eq.admin&limit=1";
  const membershipResponse = await supabaseFetch(env, membershipUrl, { method: "GET" }, accessToken);
  if (!membershipResponse.ok) return { error: "No se pudo comprobar el permiso de administración.", status: 503 };
  const memberships = await membershipResponse.json();
  if (!Array.isArray(memberships) || !memberships.some((item) => item.role === "admin")) {
    return { error: "Esta cuenta no tiene permisos de administración.", status: 403 };
  }
  return { user };
}

async function adminAuth(request, env, action) {
  if (action === "logout") {
    const token = getBearer(request);
    if (!token) return json({ ok: true });
    await supabaseFetch(env, "/auth/v1/logout", { method: "POST" }, token);
    return json({ ok: true });
  }

  if (action === "session") {
    const admin = await getAdminUser(env, getBearer(request));
    if (admin.error) return json({ ok: false, message: admin.error }, admin.status);
    return json({ ok: true, user: { id: admin.user.id, email: admin.user.email || null } });
  }

  if (action === "otp") {
    const parsed = await readJson(request, 4096);
    if (parsed.error) return json({ ok: false, message: parsed.error }, 400);
    const email = String(parsed.value?.email || "").trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, message: "Revisá el correo e intentá de nuevo." }, 400);
    }
    const emailLimit = await enforceRateLimit(env, "ADMIN_OTP_EMAIL_LIMITER", email, "Ya se solicitaron varios códigos para este correo. Esperá un minuto.");
    if (emailLimit) return emailLimit;
    try {
      const redirectTo = new URL("/admin.html", request.url).toString();
      const response = await supabaseAuthFetch(env, "/auth/v1/otp?redirect_to=" + encodeURIComponent(redirectTo), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, create_user: false })
      });
      if (response.status === 429) return json({ ok: false, message: "Esperá un momento antes de pedir otro código." }, 429);
      // Same response for unknown and known addresses to avoid account enumeration.
      if (!response.ok) return json({ ok: true, message: "Si la cuenta existe y está habilitada, te llegará un código." });
      return json({ ok: true, message: "Si la cuenta existe y está habilitada, te llegará un código." });
    } catch (_) {
      return json({ ok: false, message: "No se pudo contactar al servicio de acceso." }, 502);
    }
  }

  if (action === "verify" || action === "refresh") {
    const parsed = await readJson(request, 4096);
    if (parsed.error) return json({ ok: false, message: parsed.error }, 400);
    const body = parsed.value || {};
    const payload = action === "verify"
      ? { type: "email", email: String(body.email || "").trim().toLowerCase(), token: String(body.token || "").trim() }
      : { refresh_token: String(body.refresh_token || "") };
    if (action === "verify" && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || !/^\d{6,8}$/.test(payload.token))) {
      return json({ ok: false, message: "El correo o el código no son válidos." }, 400);
    }
    if (action === "refresh" && (!payload.refresh_token || payload.refresh_token.length > 4096)) {
      return json({ ok: false, message: "La sesión venció. Volvé a ingresar." }, 401);
    }
    if (action === "verify") {
      const emailLimit = await enforceRateLimit(env, "ADMIN_VERIFY_EMAIL_LIMITER", payload.email, "Demasiados códigos incorrectos para este correo. Esperá un minuto.");
      if (emailLimit) return emailLimit;
    }
    try {
      const endpoint = action === "verify"
        ? "/auth/v1/verify"
        : "/auth/v1/token?grant_type=refresh_token";
      const response = await supabaseAuthFetch(env, endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) return json({ ok: false, message: "El código o la sesión no son válidos." }, 401);
      const session = await response.json();
      const accessToken = session.access_token;
      const admin = await getAdminUser(env, accessToken);
      if (admin.error) return json({ ok: false, message: admin.error }, admin.status);
      return json({
        ok: true,
        message: "Acceso habilitado.",
        access_token: accessToken,
        refresh_token: session.refresh_token,
        expires_in: session.expires_in || 3600,
        user: { id: admin.user.id, email: admin.user.email || null }
      });
    } catch (_) {
      return json({ ok: false, message: "No se pudo validar el acceso." }, 502);
    }
  }

  return json({ ok: false, message: "Acción de acceso no disponible." }, 404);
}

const RESOURCE_FIELDS = {
  lines: ["code", "branch", "display_name", "operator_name", "status", "source_type", "source_url", "source_note", "verified_at"],
  stops: ["public_code", "name", "street", "cross_street", "address_hint", "lat", "lon", "street_side", "status", "source_type", "source_url", "source_note", "verified_at"],
  links: ["stop_id", "line_id", "direction", "destination", "status", "source_type", "source_url", "source_note", "verified_at"],
  paths: ["line_id", "direction", "geometry", "status", "source_type", "source_url", "source_note", "verified_at"]
};
const RESOURCE_TABLES = {
  lines: "pilot_line",
  stops: "pilot_stop",
  links: "pilot_stop_line",
  paths: "pilot_route_path",
  audit: "pilot_catalog_audit"
};

function cleanRecord(resource, value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const allowed = RESOURCE_FIELDS[resource];
  if (!allowed) return null;
  const clean = {};
  for (const field of allowed) {
    if (Object.prototype.hasOwnProperty.call(value, field)) clean[field] = value[field];
  }

  if (resource === "stops" && ("lat" in clean || "lon" in clean)) {
    const lat = clean.lat, lon = clean.lon;
    if ((lat === null) !== (lon === null)) return null;
    if (lat !== null && (!Number.isFinite(Number(lat)) || Number(lat) < -90 || Number(lat) > 90)) return null;
    if (lon !== null && (!Number.isFinite(Number(lon)) || Number(lon) < -180 || Number(lon) > 180)) return null;
  }

  if (resource === "paths" && "geometry" in clean) {
    const coordinates = clean.geometry?.coordinates;
    if (clean.geometry?.type !== "LineString" || !Array.isArray(coordinates) ||
        coordinates.length < 2 || coordinates.length > 2500) return null;
    const valid = coordinates.every((point) =>
      Array.isArray(point) && point.length === 2 &&
      Number.isFinite(point[0]) && Number.isFinite(point[1]) &&
      point[0] >= -180 && point[0] <= 180 &&
      point[1] >= -90 && point[1] <= 90
    );
    if (!valid) return null;
  }

  return Object.keys(clean).length ? clean : null;
}

async function adminCatalog(request, env, accessToken) {
  const admin = await getAdminUser(env, accessToken);
  if (admin.error) return json({ ok: false, message: admin.error }, admin.status);
  const rateLimited = await enforceRateLimit(env, "ADMIN_CATALOG_USER_LIMITER", admin.user.id, "El panel recibió demasiadas operaciones. Esperá un minuto.");
  if (rateLimited) return rateLimited;

  const url = new URL(request.url);
  const resource = url.searchParams.get("resource") || "";
  const table = RESOURCE_TABLES[resource];
  if (!table) return json({ ok: false, message: "Recurso no válido." }, 400);

  if (request.method === "GET") {
    const endpoint = "/rest/v1/" + table + "?select=*&order=" +
      (resource === "audit" ? "occurred_at.desc" : "created_at.desc") + "&limit=500";
    const response = await supabaseAuthFetch(env, endpoint, { method: "GET" }, accessToken);
    if (!response.ok) return json({ ok: false, message: "No se pudieron cargar los registros." }, 502);
    return json({ ok: true, records: await response.json() });
  }

  if (resource === "audit") return json({ ok: false, message: "El historial es de solo lectura." }, 405);

  if (request.method === "POST") {
    const parsed = await readJson(request);
    if (parsed.error) return json({ ok: false, message: parsed.error }, 400);
    const record = cleanRecord(resource, parsed.value);
    if (!record) return json({ ok: false, message: "No hay campos válidos para guardar." }, 400);
    const response = await supabaseFetch(env, "/rest/v1/" + table, {
      method: "POST",
      headers: { "Content-Type": "application/json", Prefer: "return=representation" },
      body: JSON.stringify(record)
    }, accessToken);
    if (!response.ok) return json({ ok: false, message: "No se pudo guardar. Revisá los campos y las relaciones." }, 400);
    return json({ ok: true, record: (await response.json())[0] || null }, 201);
  }

  if (request.method === "PATCH") {
    const id = url.searchParams.get("id") || "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ ok: false, message: "Identificador no válido." }, 400);
    const parsed = await readJson(request);
    if (parsed.error) return json({ ok: false, message: parsed.error }, 400);
    const record = cleanRecord(resource, parsed.value);
    if (!record) return json({ ok: false, message: "No hay campos válidos para actualizar." }, 400);
    const response = await supabaseFetch(env, "/rest/v1/" + table + "?id=eq." + encodeURIComponent(id), {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Prefer: "return=representation" },
      body: JSON.stringify(record)
    }, accessToken);
    if (!response.ok) return json({ ok: false, message: "No se pudo actualizar el registro." }, 400);
    const rows = await response.json();
    if (!rows.length) return json({ ok: false, message: "No se encontró el registro o no tenés permiso." }, 404);
    return json({ ok: true, record: rows[0] });
  }

  return json({ ok: false, message: "Método no permitido." }, 405);
}

function getBearer(request) {
  const value = request.headers.get("authorization") || "";
  const match = value.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return json({
        ok: true,
        app: "bondi",
        environment: env.APP_ENV || "unknown",
        frontend: "new-bondi-frontend",
        data_status: "pilot_catalog",
        supabase_configured: Boolean(env.SUPABASE_URL && env.SUPABASE_PUBLISHABLE_KEY),
        authentication: "supabase_email_otp_admin",
        rate_limiting_configured: [
          env.ADMIN_AUTH_IP_LIMITER,
          env.ADMIN_CATALOG_IP_LIMITER,
          env.ADMIN_OTP_EMAIL_LIMITER,
          env.ADMIN_VERIFY_EMAIL_LIMITER,
          env.ADMIN_CATALOG_USER_LIMITER,
          env.PUBLIC_STOPS_IP_LIMITER
        ].every((binding) => Boolean(binding && typeof binding.limit === "function")),
        gps: "not_configured"
      });
    }

    if (url.pathname.startsWith("/api/")) {
      if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
        return json({ ok: false, message: "El servicio no está configurado." }, 503);
      }

      if (url.pathname === "/api/stops") {
        const rateLimited = await enforceRateLimit(env, "PUBLIC_STOPS_IP_LIMITER", clientIp(request), "Demasiadas consultas al catálogo. Esperá un minuto.");
        if (rateLimited) return rateLimited;
        if (request.method !== "GET") { return json({ ok: false, message: "Método no permitido." }, 405); }
        return cachedStops(request, env, ctx);
      }

      if (url.pathname.startsWith("/api/admin/auth/")) {
        const rateLimited = await enforceRateLimit(env, "ADMIN_AUTH_IP_LIMITER", clientIp(request), "Demasiados intentos de acceso desde esta conexión. Esperá un minuto.");
        if (rateLimited) return rateLimited;
        if (request.method !== "POST") { return json({ ok: false, message: "Método no permitido." }, 405); }
        const action = url.pathname.split("/").pop();
        return adminAuth(request, env, action);
      }

      if (url.pathname === "/api/admin/catalog") {
        const rateLimited = await enforceRateLimit(env, "ADMIN_CATALOG_IP_LIMITER", clientIp(request), "Demasiadas operaciones del panel desde esta conexión. Esperá un minuto.");
        if (rateLimited) return rateLimited;
        if (!["GET", "POST", "PATCH"].includes(request.method)) { return json({ ok: false, message: "Método no permitido." }, 405); }
        return adminCatalog(request, env, getBearer(request));
      }

      return json({ ok: false, message: "Este servicio todavía no está habilitado." }, 404);
    }

    if (!env.ASSETS) return new Response("Assets binding no configurado.", { status: 500 });
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
    if (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/admin.html") {
      headers.set("Cache-Control", "no-store");
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
