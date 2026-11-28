const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'"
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
    "stop_id,name,lat,lon,stop_time!stop_time_stop_fk(trip!stop_time_trip_fk(direction,headsign,route!trip_route_fk(short_name,long_name)))"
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
        Accept: "application/json"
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

  const rows = await response.json();
  const stops = (Array.isArray(rows) ? rows : []).map((row) => {
    const routes = Array.from(new Set(
      (row.stop_time || [])
        .map((item) => item && item.trip && item.trip.route && item.trip.route.short_name)
        .filter(Boolean)
    )).sort();
    return {
      id: row.stop_id,
      stop_id: row.stop_id,
      name: row.name,
      lat: row.lat,
      lon: row.lon,
      routes,
      reference: routes.length
        ? "Líneas " + routes.join(" · ") + " · OpenStreetMap"
        : "Datos comunitarios de OpenStreetMap"
    };
  });

  return json({
    ok: true,
    stops,
    available: true,
    message: stops.length
      ? ""
      : query
        ? "No hay paradas verificadas que coincidan con esa búsqueda."
        : "Las paradas de Laprida se están revisando con datos comunitarios de OpenStreetMap. Publicaremos solo las verificadas."
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return json({
        ok: true,
        app: "bondi",
        environment: "preview",
        frontend: "new-bondi-frontend",
        data_status: "published_catalog_only",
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
