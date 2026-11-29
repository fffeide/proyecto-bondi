const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Strict-Transport-Security": "max-age=31536000",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(self)",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self' https://fonts.googleapis.com https://cdn.jsdelivr.net; style-src-attr 'unsafe-inline'; img-src 'self' data: https://server.arcgisonline.com; connect-src 'self' https://photon.komoot.io; font-src 'self' https://fonts.gstatic.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function normalizeQuery(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .slice(0, 80);
}

function uniqueServices(stopTimes) {
  const services = new Map();
  for (const item of stopTimes || []) {
    const trip = item && item.trip;
    const route = trip && trip.route;
    if (!trip || !route || !route.short_name) continue;
    const service = {
      route_id: trip.route_id || null,
      route: route.short_name,
      route_name: route.long_name || null,
      direction: trip.direction === 0 || trip.direction === 1 ? trip.direction : null,
      headsign: trip.headsign || null
    };
    const key = [service.route_id, service.direction, service.headsign, service.route].join("|");
    services.set(key, service);
  }
  return Array.from(services.values()).sort((a, b) =>
    a.route.localeCompare(b.route, "es", { numeric: true }) ||
    (a.direction ?? -1) - (b.direction ?? -1) ||
    String(a.headsign || "").localeCompare(String(b.headsign || ""), "es")
  );
}

async function getStops(request, env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY) {
    return json({
      ok: false,
      stops: [],
      available: false,
      message: "El catálogo de paradas todavía no está conectado."
    }, 503);
  }

  const incoming = new URL(request.url);
  const query = normalizeQuery(incoming.searchParams.get("q"));
  const endpoint = new URL("/rest/v1/stop", env.SUPABASE_URL);
  endpoint.searchParams.set(
    "select",
    "import_id,stop_id,name,lat,lon,gtfs_import!stop_import_id_fkey(source,source_version,published_at),stop_time!stop_time_stop_fk(trip!stop_time_trip_fk(route_id,direction,headsign,route!trip_route_fk(short_name,long_name)))"
  );
  endpoint.searchParams.set("lat", "not.is.null");
  endpoint.searchParams.set("lon", "not.is.null");
  endpoint.searchParams.set("order", "name.asc");
  endpoint.searchParams.set("limit", "100");
  if (query) endpoint.searchParams.set("name", "ilike.*" + query + "*");

  let response;
  try {
    response = await fetch(endpoint, {
      method: "GET",
      headers: {
        apikey: env.SUPABASE_PUBLISHABLE_KEY,
        Authorization: "Bearer " + env.SUPABASE_PUBLISHABLE_KEY,
        Accept: "application/json",
        Prefer: "count=exact"
      }
    });
  } catch (_) {
    return json({
      ok: false,
      stops: [],
      available: false,
      message: "No se pudo conectar con el catálogo de paradas. Probá de nuevo más tarde."
    }, 502);
  }

  if (!response.ok) {
    return json({
      ok: false,
      stops: [],
      available: false,
      message: "El catálogo de paradas no está disponible en este momento."
    }, 502);
  }

  let rows;
  try {
    rows = await response.json();
  } catch (_) {
    return json({
      ok: false,
      stops: [],
      available: false,
      message: "El catálogo devolvió una respuesta inválida."
    }, 502);
  }

  const contentRange = response.headers.get("content-range") || "";
  const totalText = contentRange.split("/").pop();
  const total = totalText && totalText !== "*" ? Number(totalText) : NaN;
  const stops = (Array.isArray(rows) ? rows : []).map((row) => {
    const services = uniqueServices(row.stop_time);
    const routes = Array.from(new Set(services.map((service) => service.route))).sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
    const imported = Array.isArray(row.gtfs_import) ? row.gtfs_import[0] : row.gtfs_import;
    return {
      id: row.stop_id,
      stop_id: row.stop_id,
      import_id: row.import_id,
      name: row.name,
      lat: row.lat,
      lon: row.lon,
      routes,
      services,
      source: imported && imported.source ? imported.source : null,
      source_version: imported && imported.source_version ? imported.source_version : null,
      published_at: imported && imported.published_at ? imported.published_at : null,
      reference: routes.length ? "Líneas " + routes.join(" · ") : "Parada publicada"
    };
  });
  const catalogPublished = stops.length > 0 || (Number.isFinite(total) && total > 0);

  return json({
    ok: true,
    stops,
    available: catalogPublished,
    catalog_status: catalogPublished ? "published" : "empty",
    message: !catalogPublished
      ? "El catálogo todavía no contiene paradas verificadas para este piloto."
      : stops.length
        ? ""
        : "No hay paradas verificadas que coincidan con esa búsqueda."
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return json({
        ok: true,
        app: "bondi",
        environment: env.APP_ENV || "unknown",
        frontend: "new-bondi-frontend",
        data_status: "catalog_requires_verification",
        supabase_configured: Boolean(env.SUPABASE_URL && env.SUPABASE_PUBLISHABLE_KEY),
        authentication: "not_configured",
        gps: "not_configured"
      });
    }

    if (url.pathname.startsWith("/api/")) {
      if (request.method !== "GET") {
        return json({ ok: false, message: "Método no permitido." }, 405);
      }
      if (url.pathname === "/api/stops") return getStops(request, env);
      return json({ ok: false, message: "Este servicio todavía no está habilitado." }, 503);
    }

    if (!env.ASSETS) return new Response("Assets binding no configurado.", { status: 500 });
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
    if (url.pathname === "/" || url.pathname === "/index.html") headers.set("Cache-Control", "no-store");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
