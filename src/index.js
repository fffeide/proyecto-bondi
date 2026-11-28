const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(self)",
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; img-src 'self' data:; connect-src 'self'; font-src 'self' https://fonts.gstatic.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'"
};
function json(data, status=200) {
  return new Response(JSON.stringify(data), {status, headers: {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return json({ok:true,app:"bondi",environment:"preview",frontend:"new-bondi-frontend",data_status:"catalog_not_published",authentication:"not_configured",gps:"not_configured"});
    if (url.pathname.startsWith("/api/")) {
      if (request.method !== "GET") return json({ok:false,message:"Método no permitido."},405);
      if (url.pathname === "/api/stops") return json({ok:false,stops:[],available:false,message:"El catálogo de paradas verificadas todavía no está publicado."},503);
      return json({ok:false,message:"Este servicio todavía no está habilitado."},503);
    }
    if (!env.ASSETS) return new Response("Assets binding no configurado.",{status:500});
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [k,v] of Object.entries(SECURITY_HEADERS)) headers.set(k,v);
    if (url.pathname === "/" || url.pathname === "/index.html") headers.set("Cache-Control","no-store");
    return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
  }
};