const PAGE = String.raw\`<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0e1a26">
<meta name="description" content="Ya Viene: información clara de tu parada. Preview de diseño, todavía sin datos operativos.">
<title>Ya Viene · Preview de parada</title>
<style>
:root{color-scheme:light dark;--yellow:#ffc21a;--ink:#0e1a26;--blue:#2f6bff;--green:#1fa86b;--bg:#f2f5fb;--card:#fff;--soft:#e8edf5;--line:#d5deea;--mute:#536174;--txt:#0e1a26;--darkcard:#172533;--darkline:#344454;--darkmute:#b5c2cf;--ease:cubic-bezier(.22,1,.36,1);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:var(--bg);color:var(--txt)}body{font-size:15px;line-height:1.45;-webkit-font-smoothing:antialiased}button,input{font:inherit}button{cursor:pointer;color:inherit}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--blue);outline-offset:3px}#app{width:min(100%,520px);min-height:100dvh;margin:0 auto;padding-bottom:100px;background:var(--bg);overflow:hidden;position:relative}.topbar{height:62px;padding:0 20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);background:var(--bg)}.brand{display:flex;align-items:baseline;gap:0;font:700 25px/1 Georgia,serif;letter-spacing:-1.5px}.brand em{font-weight:400}.brand small{font:700 9px/1 ui-sans-serif,system-ui;letter-spacing:.13em;text-transform:uppercase;color:var(--mute);margin-left:10px}.preview{font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#765400;background:#fff1bf;border:1px solid #f0d36c;border-radius:99px;padding:6px 9px}
main{padding:0 16px}.stophead{margin:0 -16px;padding:20px 20px 18px;background:var(--ink);color:#fff;border-bottom:5px solid var(--yellow)}.stop-meta{display:flex;justify-content:space-between;align-items:center;gap:12px}.stop-id{display:inline-flex;align-items:center;gap:7px;color:var(--ink);background:var(--yellow);padding:6px 9px;border-radius:7px;font-size:11px;font-weight:900;letter-spacing:.07em}.stop-status{font-size:10px;color:#c7d1dc;letter-spacing:.08em;text-transform:uppercase}.stophead h1{font-size:clamp(29px,8vw,39px);line-height:1.02;letter-spacing:-.045em;margin:17px 0 7px;font-weight:850}.stop-sub{color:#c3cfda;font-size:13px}.direction{display:flex;gap:8px;align-items:center;margin-top:12px;color:#fff;font-size:12px}.direction strong{color:var(--yellow)}.section-label{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:22px 2px 10px;font-size:11px;font-weight:850;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}.section-label span:last-child{font-size:10px;letter-spacing:0;font-weight:600;text-transform:none}.dest-empty{padding:15px 16px;background:var(--card);border:1px dashed #b9c5d5;border-radius:15px;color:var(--mute);font-size:12px}.dest-empty strong{display:block;color:var(--txt);font-size:13px;margin-bottom:3px}.arrival{margin-top:19px;background:var(--ink);color:#fff;border:2px solid var(--yellow);border-radius:19px;padding:16px;display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center}.arrival-kicker{font-size:10px;font-weight:850;letter-spacing:.12em;text-transform:uppercase;color:var(--yellow)}.arrival-title{font-size:18px;font-weight:800;margin-top:8px;letter-spacing:-.02em}.arrival-copy{font-size:12px;color:#c2ced9;margin-top:4px;max-width:250px}.arrival-time{font-size:25px;line-height:1.05;font-weight:900;text-align:right;color:var(--yellow);max-width:116px}.arrival-time small{display:block;font-size:10px;line-height:1.35;color:#fff;margin-top:7px;font-weight:650}.arrival-mark{width:58px;height:58px;border-radius:16px;background:var(--yellow);display:grid;place-items:center;color:var(--ink);font-weight:950;font-size:22px;margin-bottom:7px}.arrival-right{display:flex;flex-direction:column;align-items:flex-end}.routes{margin-top:10px;border-radius:17px;background:var(--card);border:1px solid var(--line);overflow:hidden}.route{display:grid;grid-template-columns:49px minmax(0,1fr) auto;align-items:center;gap:11px;padding:13px 13px;border-top:1px solid var(--line);min-height:76px}.route:first-child{border-top:0}.route-no{height:43px;border-radius:11px;background:var(--yellow);display:grid;place-items:center;color:var(--ink);font-weight:950;font-size:20px;letter-spacing:-.04em}.route-name{font-weight:800;font-size:14px;line-height:1.2}.route-branch{font-size:11px;color:var(--mute);margin-top:4px}.route-arrival{text-align:right;font-size:11px;color:#7a5600;font-weight:750;max-width:102px}.route-arrival strong{display:block;font-size:12px;color:var(--txt);font-weight:850}.map-card{margin-top:19px;border-radius:19px;overflow:hidden;background:#142333;border:1px solid #34495c;color:#fff}.map-head{display:flex;justify-content:space-between;align-items:center;padding:14px 15px 10px}.map-head strong{font-size:14px}.map-head span{font-size:10px;color:#d5e0eb}.map-art{display:block;width:100%;height:auto;background:#182b3b}.map-caption{padding:10px 14px 13px;font-size:10px;color:#c8d5e1;border-top:1px solid #ffffff20}.map-caption b{color:var(--yellow)}.notice{display:flex;gap:10px;margin-top:18px;padding:13px 14px;background:#fff7df;border:1px solid #f0d88d;border-radius:14px;color:#493b16;font-size:11px}.notice-mark{width:20px;height:20px;flex:none;border-radius:50%;background:var(--yellow);display:grid;place-items:center;font-weight:950}.notice strong{display:block;font-size:12px;margin-bottom:2px}.foot{margin:20px 3px 0;color:var(--mute);font-size:10px;text-align:center}.tabs{position:fixed;z-index:10;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;gap:3px;padding:6px;border:1px solid #d3dce7;border-radius:99px;background:rgba(255,255,255,.94);box-shadow:0 8px 30px #0e1a2620;backdrop-filter:blur(16px);width:min(360px,calc(100% - 40px))}.tabs button{flex:1;min-height:47px;border:0;border-radius:99px;background:transparent;color:#536174;font-size:11px;font-weight:750;display:flex;align-items:center;justify-content:center;gap:7px}.tabs button[aria-selected=true]{background:var(--ink);color:#fff}.tabs svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.panel{display:none}.panel.active{display:block;animation:enter .42s var(--ease) both}@keyframes enter{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}.map-panel{padding-top:18px}.map-panel .map-card{margin-top:0}.map-panel h2,.info-panel h2{font-size:26px;letter-spacing:-.04em;margin:10px 0}.info-panel{padding-top:22px}.info-box{background:var(--card);border:1px solid var(--line);border-radius:17px;padding:16px;margin-top:13px}.info-box h3{font-size:14px;margin:0 0 6px}.info-box p{font-size:12px;color:var(--mute);margin:0;line-height:1.6}
@media(min-width:700px){body{padding:24px 0}#app{border-radius:24px;min-height:calc(100dvh - 48px);box-shadow:0 20px 70px #0e1a2618}.tabs{bottom:26px}}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#0f141a;--card:#18212a;--soft:#202c37;--line:#33404c;--mute:#aab7c4;--txt:#f2f5f8}.topbar{background:var(--bg)}.preview{background:#453810;color:#ffe18a;border-color:#725d1c}.dest-empty{background:var(--card);border-color:#506070}.dest-empty strong{color:var(--txt)}.routes{background:var(--card)}.route-arrival{color:#ffe18a}.route-arrival strong{color:var(--txt)}.notice{background:#332b16;color:#f6e8bd;border-color:#75602a}.tabs{background:rgba(24,33,42,.95);border-color:#3b4855}.tabs button{color:#b7c2ce}.tabs button[aria-selected=true]{background:var(--yellow);color:var(--ink)}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
</style>
</head>
<body>
<div id="app">
<header class="topbar"><div class="brand">ya<em>viene</em><small>tu parada, más clara</small></div><span class="preview">Preview · no operativo</span></header>
<main>
<section class="panel active" id="panel-stop" aria-labelledby="stop-title">
<header class="stophead">
<div class="stop-meta"><span class="stop-id">PARADA VM-0001</span><span class="stop-status">Punto candidato · por validar</span></div>
<h1 id="stop-title">Av. Mitre y Laprida</h1>
<div class="stop-sub">Villa Martelli · Vicente López</div>
<div class="direction"><span aria-hidden="true">↗</span><span>Sentido: <strong>todavía no verificado</strong></span></div>
</header>
<div class="section-label"><span>Destinos de esta parada</span><span>Sin ranking disponible</span></div>
<div class="dest-empty"><strong>Estamos validando los recorridos.</strong> Todavía no hay destinos confirmados ni datos de uso para mostrar los más consultados. No vamos a inventar un ranking.</div>
<section class="arrival" aria-label="Próxima llegada">
<div><div class="arrival-kicker">Próxima llegada</div><div class="arrival-title">Sin datos en tiempo real</div><div class="arrival-copy">Todavía no hay una fuente de horarios o GPS validada para este punto.</div></div>
<div class="arrival-right"><div class="arrival-mark">—</div><div class="arrival-time">—<small>Sin ETA verificada</small></div></div>
</section>
<div class="section-label"><span>Líneas en investigación</span><span>Sin tiempos inventados</span></div>
<div class="routes" role="list" aria-label="Líneas candidatas">
<div class="route" role="listitem"><div class="route-no">67</div><div><div class="route-name">Línea 67</div><div class="route-branch">Parada y sentido pendientes de confirmar</div></div><div class="route-arrival"><strong>Sin datos</strong>No hay ETA</div></div>
<div class="route" role="listitem"><div class="route-no">161</div><div><div class="route-name">Línea 161</div><div class="route-branch">Parada y sentido pendientes de confirmar</div></div><div class="route-arrival"><strong>Sin datos</strong>No hay ETA</div></div>
</div>
<div class="map-card">
<div class="map-head"><strong>Ubicación de referencia</strong><span>Esquema ilustrativo</span></div>
<svg class="map-art" viewBox="0 0 360 188" role="img" aria-label="Esquema ilustrativo de calles, sin escala ni navegación">
<rect width="360" height="188" fill="#182b3b"/>
<g fill="#223b4c"><rect x="12" y="12" width="84" height="44" rx="7"/><rect x="112" y="12" width="91" height="44" rx="7"/><rect x="220" y="12" width="126" height="44" rx="7"/><rect x="12" y="130" width="84" height="44" rx="7"/><rect x="112" y="130" width="91" height="44" rx="7"/><rect x="220" y="130" width="126" height="44" rx="7"/></g>
<g stroke="#40576a" stroke-width="17" fill="none"><path d="M0 92H360"/><path d="M105 0V188"/></g><g stroke="#60788a" stroke-width="1.5" stroke-dasharray="5 5"><path d="M0 92H360"/><path d="M105 0V188"/></g>
<path d="M105 92H220" stroke="#ffc21a" stroke-width="5" stroke-linecap="round"/><circle cx="105" cy="92" r="14" fill="#ffc21a" opacity=".2"/><circle cx="105" cy="92" r="7" fill="#ffc21a" stroke="#fff" stroke-width="2.5"/>
<g fill="#e5edf4" font-family="system-ui,sans-serif" font-size="10" font-weight="700"><text x="14" y="82">AV. MITRE</text><text x="116" y="20">LAPRIDA</text><text x="120" y="112" fill="#ffc21a">PUNTO CANDIDATO</text></g>
</svg>
<div class="map-caption"><b>Importante:</b> no es un mapa cartográfico ni confirma la ubicación exacta de una parada.</div>
</div>
<div class="notice"><span class="notice-mark">!</span><div><strong>Información en validación</strong>Esta preview sirve para revisar el diseño. No la uses para planificar un viaje ni como información oficial.</div></div>
<p class="foot">Ya Viene · by Tábora · Datos operativos desactivados hasta su verificación.</p>
</section>
<section class="panel map-panel" id="panel-map" aria-labelledby="map-title">
<h2 id="map-title">Mapa de referencia</h2><div class="map-card"><div class="map-head"><strong>Av. Mitre y Laprida</strong><span>Sin escala</span></div><svg class="map-art" viewBox="0 0 360 230" role="img" aria-label="Esquema de referencia de calles, no es un mapa real"><rect width="360" height="230" fill="#182b3b"/><g fill="#223b4c"><rect x="12" y="12" width="80" height="56" rx="8"/><rect x="120" y="12" width="95" height="56" rx="8"/><rect x="235" y="12" width="112" height="56" rx="8"/><rect x="12" y="160" width="80" height="56" rx="8"/><rect x="120" y="160" width="95" height="56" rx="8"/><rect x="235" y="160" width="112" height="56" rx="8"/></g><g stroke="#40576a" stroke-width="18" fill="none"><path d="M0 112H360M105 0V230"/></g><path d="M105 112H255" stroke="#ffc21a" stroke-width="5" stroke-linecap="round"/><circle cx="105" cy="112" r="15" fill="#ffc21a" opacity=".2"/><circle cx="105" cy="112" r="7" fill="#ffc21a" stroke="#fff" stroke-width="2.5"/><g fill="#e5edf4" font-family="system-ui,sans-serif" font-size="10" font-weight="700"><text x="14" y="100">AV. MITRE</text><text x="116" y="22">LAPRIDA</text><text x="118" y="132" fill="#ffc21a">PUNTO CANDIDATO</text></g></svg><div class="map-caption">Esquema visual creado para esta preview. No consulta Google Maps ni ningún servicio externo.</div></div><div class="info-box"><h3>¿Por qué no ves un mapa real?</h3><p>Primero tenemos que validar coordenadas y paradas físicas. Cuando exista una fuente confiable, podremos incorporar cartografía sin enviar la IP del visitante a proveedores externos.</p></div>
</section>
<section class="panel info-panel" id="panel-info" aria-labelledby="info-title">
<h2 id="info-title">Sobre esta parada</h2>
<div class="info-box"><h3>Qué significa cada estado</h3><p><b>En vivo:</b> posición GPS reciente y validada.<br><b>Por horario:</b> horario programado de una fuente vigente.<br><b>Reportado:</b> aviso de un pasajero, identificado como tal.<br><b>Sin datos:</b> no hay información suficiente para estimar una llegada.</p></div>
<div class="info-box"><h3>¿Por qué faltan datos?</h3><p>La ubicación, las líneas, los sentidos y los horarios de cada parada deben verificarse antes de publicarse. Preferimos mostrar un estado honesto antes que una hora inventada.</p></div>
<div class="info-box"><h3>Privacidad</h3><p>Esta preview no solicita ubicación, no usa cookies de analítica, no carga Google Maps ni Google Fonts y no envía datos a APIs de terceros.</p></div>
</section>
</main>
<nav class="tabs" aria-label="Navegación principal"><button type="button" data-tab="stop" aria-selected="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8M5 10v10h14V10"/></svg>Parada</button><button type="button" data-tab="map" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></svg>Mapa</button><button type="button" data-tab="info" aria-selected="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>Info</button></nav>
</div>
<script>
(function(){
  var buttons=[].slice.call(document.querySelectorAll('[data-tab]'));
  var panels={stop:document.getElementById('panel-stop'),map:document.getElementById('panel-map'),info:document.getElementById('panel-info')};
  buttons.forEach(function(button){
    button.addEventListener('click',function(){
      var target=button.getAttribute('data-tab');
      buttons.forEach(function(item){item.setAttribute('aria-selected',String(item===button))});
      Object.keys(panels).forEach(function(key){panels[key].classList.toggle('active',key===target)});
      window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    });
  });
})();
</script>
</body>
</html>\`;
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, app: "ya-viene-preview", environment: "preview", data_status: "not_operational", third_party_apis: false }, {
        headers: { "Cache-Control": "no-store" }
      });
    }
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("No encontramos esa página.", {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" }
      });
    }
    return new Response(PAGE, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        "Content-Security-Policy": "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
      }
    });
  }
};