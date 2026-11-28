const PAGE = String.raw`<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="description" content="Ya Viene: encontrá paradas y consultá información de transporte. Vista de diseño con datos ilustrativos.">
<title>Ya Viene · Encontrá tu parada</title>
<style>
:root{font-family:Arial,Helvetica,sans-serif;color:#161616;background:#f4f4f2;font-synthesis:none;text-rendering:optimizeLegibility;--ink:#111;--muted:#777;--line:#e7e7e4;--paper:#fff;--yellow:#ffd21f;--map:#eeeee9;--road:#fff;--roadline:#d9d9d3}
*{box-sizing:border-box}html,body{margin:0;min-height:100%;}body{min-height:100dvh;background:#f4f4f2}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid #d0a900;outline-offset:2px}
#app{position:relative;max-width:560px;height:100dvh;min-height:620px;margin:0 auto;background:var(--map);overflow:hidden}
.map{position:absolute;inset:0;background:var(--map);overflow:hidden}
.map svg{width:100%;height:100%;display:block}
.top{position:absolute;z-index:3;top:0;left:0;right:0;padding:calc(env(safe-area-inset-top) + 13px) 16px 0;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.brand{font-size:24px;letter-spacing:-1.5px;font-weight:850;color:#111;background:#fff;border-radius:13px;padding:10px 13px;box-shadow:0 2px 12px #00000012;pointer-events:auto}.brand span{font-weight:400}
.account{width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:#111;box-shadow:0 2px 12px #00000012;display:grid;place-items:center;pointer-events:auto}
.account svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-width:1.8}
.searchbox{position:absolute;z-index:4;top:calc(env(safe-area-inset-top) + 78px);left:14px;right:14px;background:#fff;border-radius:18px;padding:15px 16px 13px;box-shadow:0 5px 24px #00000016}
.search-title{font-size:20px;letter-spacing:-.6px;font-weight:800;margin:0 0 12px}
.search-input{height:51px;background:#f4f4f2;border:1px solid #efefec;border-radius:12px;display:flex;align-items:center;gap:11px;padding:0 13px}
.search-input svg{width:20px;height:20px;stroke:#555;fill:none;stroke-width:2;flex:none}
.search-input input{border:0;outline:0;background:transparent;width:100%;font-size:15px;color:#111}
.search-input input::placeholder{color:#777}
.shortcuts{display:flex;gap:8px;margin-top:11px}
.shortcut{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 11px;font-size:12px;font-weight:700;color:#333}
.shortcut:active{background:#f5f5f2}
.map-label{position:absolute;z-index:2;left:50%;top:47%;transform:translate(-50%,-50%);background:#111;color:#fff;padding:8px 11px;border-radius:9px;font-size:11px;font-weight:750;box-shadow:0 3px 12px #0002;white-space:nowrap}
.map-label:after{content:"";position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid #111}
.map-dot{position:absolute;z-index:1;left:50%;top:51%;width:19px;height:19px;border:5px solid #fff;background:#111;border-radius:50%;box-shadow:0 2px 8px #0003}
.map-note{position:absolute;z-index:2;top:calc(env(safe-area-inset-top) + 143px);right:18px;background:#fff;border-radius:9px;padding:7px 9px;font-size:10px;color:#555;box-shadow:0 2px 10px #00000012}
.sheet{position:absolute;z-index:5;left:0;right:0;bottom:0;height:min(47%,430px);min-height:300px;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -5px 30px #00000012;display:flex;flex-direction:column;padding-bottom:calc(75px + env(safe-area-inset-bottom));transition:height .25s ease}
.sheet.expanded{height:min(76%,690px)}
.handle-area{height:28px;flex:none;display:grid;place-items:center;cursor:pointer}.handle{width:38px;height:4px;background:#d7d7d4;border-radius:99px}
.sheet-head{padding:0 20px 13px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.sheet-head h1{font-size:23px;line-height:1.05;letter-spacing:-.8px;margin:0;font-weight:850}
.sheet-head p{font-size:12px;color:#777;margin:5px 0 0}
.expand{border:0;background:#f3f3f1;width:35px;height:35px;border-radius:50%;font-size:17px;color:#222}
.content{overflow:auto;padding:0 16px 12px;overscroll-behavior:contain}
.demo-banner{display:flex;align-items:center;gap:8px;background:#fff8d9;border:1px solid #f1df91;color:#594800;border-radius:10px;padding:8px 10px;font-size:10px;font-weight:700;margin:0 2px 10px}
.demo-dot{width:7px;height:7px;background:#d3a900;border-radius:50%;flex:none}
.stop-row{display:flex;align-items:center;gap:12px;padding:13px 5px;border-top:1px solid var(--line);min-height:73px}
.stop-icon{width:42px;height:42px;flex:none;border-radius:13px;background:#f2f2ef;display:grid;place-items:center}
.stop-icon svg{width:21px;height:21px;stroke:#222;fill:none;stroke-width:1.8}
.stop-info{flex:1;min-width:0}
.stop-name{font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stop-detail{font-size:11px;color:#777;margin-top:4px}
.stop-right{font-size:11px;font-weight:800;color:#555;text-align:right}
.line-chip{display:inline-block;margin-left:4px;background:#f1f1ee;border-radius:5px;padding:4px 6px;color:#222;font-size:10px}
.nav{position:absolute;z-index:8;left:12px;right:12px;bottom:calc(9px + env(safe-area-inset-bottom));height:58px;background:#fff;border:1px solid #ededeb;border-radius:18px;display:flex;box-shadow:0 5px 25px #00000016;padding:5px}
.nav button{border:0;background:transparent;flex:1;border-radius:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#777;font-size:10px;font-weight:700}
.nav button[aria-current=page]{background:#f5f5f2;color:#111}
.nav svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.screen{display:none;position:absolute;inset:0;background:#f4f4f2;z-index:10;padding:calc(env(safe-area-inset-top) + 18px) 18px 95px;overflow:auto}
.screen.active{display:block}
.screen-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px}
.screen h2{font-size:29px;letter-spacing:-1px;margin:0 0 7px}
.screen .lead{font-size:13px;color:#777;margin:0 0 22px;line-height:1.5}
.back{border:0;background:#fff;border-radius:50%;width:42px;height:42px;font-size:20px}
.empty-card{background:#fff;border:1px solid var(--line);border-radius:17px;padding:18px;margin-top:14px}
.empty-card strong{font-size:14px;display:block;margin-bottom:5px}
.empty-card p{font-size:12px;line-height:1.5;color:#777;margin:0}
.account-card{background:#fff;border-radius:18px;padding:20px;margin-top:14px}
.account-card label{font-size:12px;font-weight:700;display:block;margin:16px 0 7px}
.account-card input{width:100%;height:48px;border:1px solid #ddd;border-radius:10px;padding:0 12px;background:#fafaf8}
.primary{width:100%;height:49px;border:0;border-radius:11px;background:#111;color:#fff;font-weight:800;margin-top:12px}
.account-note{font-size:11px;color:#777;line-height:1.5;margin-top:12px}
.search-results{position:absolute;z-index:9;top:calc(env(safe-area-inset-top) + 78px);left:14px;right:14px;max-height:45%;overflow:auto;background:#fff;border-radius:17px;box-shadow:0 5px 25px #0002;padding:12px;display:none}
.search-results.open{display:block}
.search-result{padding:12px 5px;border-top:1px solid var(--line);font-size:13px;font-weight:700}
.search-result small{display:block;color:#777;font-weight:400;margin-top:4px}.search-result{display:block;width:100%;text-align:left;background:#fff;border:0;cursor:pointer}.detail-card{background:#fff;border-radius:17px;padding:17px;margin:12px 0}.detail-route{display:flex;align-items:center;gap:12px;padding:13px 0;border-top:1px solid var(--line)}.route-number{width:42px;height:42px;border-radius:12px;background:#f1f1ee;display:grid;place-items:center;font-weight:850}.detail-muted{font-size:11px;color:#777;line-height:1.5}
@media(min-width:700px){body{padding:24px 0}#app{height:min(900px,calc(100dvh - 48px));min-height:620px;border-radius:25px;box-shadow:0 15px 60px #0002}.sheet{border-radius:24px 24px 0 0}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<div id="app">
<div class="map" aria-label="Mapa ilustrativo">
<svg viewBox="0 0 560 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Calles ilustrativas sin ubicación geográfica real">
<rect width="560" height="900" fill="#eeeee9"/>
<g fill="#e4e4de"><rect x="22" y="30" width="112" height="116" rx="8"/><rect x="160" y="30" width="115" height="116" rx="8"/><rect x="303" y="30" width="105" height="116" rx="8"/><rect x="438" y="30" width="100" height="116" rx="8"/><rect x="22" y="205" width="112" height="130" rx="8"/><rect x="160" y="205" width="115" height="130" rx="8"/><rect x="303" y="205" width="105" height="130" rx="8"/><rect x="438" y="205" width="100" height="130" rx="8"/><rect x="22" y="500" width="112" height="130" rx="8"/><rect x="160" y="500" width="115" height="130" rx="8"/><rect x="303" y="500" width="105" height="130" rx="8"/><rect x="438" y="500" width="100" height="130" rx="8"/><rect x="22" y="690" width="112" height="160" rx="8"/><rect x="160" y="690" width="115" height="160" rx="8"/><rect x="303" y="690" width="105" height="160" rx="8"/><rect x="438" y="690" width="100" height="160" rx="8"/></g>
<g stroke="#fff" stroke-width="23" fill="none"><path d="M0 174H560M0 365H560M0 665H560M145 0V900M290 0V900M423 0V900"/></g>
<g stroke="#d9d9d3" stroke-width="1.2" fill="none"><path d="M0 174H560M0 365H560M0 665H560M145 0V900M290 0V900M423 0V900"/></g>
<g fill="#aaa99f" font-family="Arial,sans-serif" font-size="11" font-weight="700"><text x="22" y="165">CALLE DE EJEMPLO</text><text x="306" y="355">AVENIDA DE MUESTRA</text><text x="165" y="190" transform="rotate(90 165 190)">CALLE</text></g>
<path d="M280 420 C280 465 280 500 280 535" stroke="#d4ad00" stroke-width="4" stroke-dasharray="7 7" fill="none"/>
<circle cx="280" cy="420" r="12" fill="#ffd21f" stroke="#fff" stroke-width="5"/>
</svg>
</div>
<header class="top"><div class="brand">ya<span>viene</span></div><button class="account" id="accountQuick" aria-label="Cuenta"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21c.8-4 3.3-6 7.5-6s6.7 2 7.5 6"/></svg></button></header>
<div class="searchbox" id="searchbox">
<h1 class="search-title">¿A dónde vas?</h1>
<div class="search-input"><svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg><input id="searchInput" type="search" placeholder="Buscá un destino, parada o línea" autocomplete="off"></div>
<div class="shortcuts"><button class="shortcut" data-query="parada">⌖ Buscar parada</button><button class="shortcut" data-query="línea">↗ Buscar línea</button></div>
</div>
<div class="map-label">Parada de muestra</div><div class="map-dot"></div><div class="map-note">Mapa ilustrativo · sin GPS</div>
<div class="search-results" id="searchResults"></div>
<section class="sheet" id="sheet">
<div class="handle-area" id="handle"><div class="handle"></div></div>
<div class="sheet-head"><div><h1 id="sheetTitle">Cerca de vos</h1><p id="sheetSub">Explorá paradas y líneas</p></div><button class="expand" id="expand" aria-label="Expandir panel">⌃</button></div>
<div class="content" id="sheetContent">
<div class="demo-banner"><span class="demo-dot"></span>DATOS DE MUESTRA · NO SON SERVICIOS REALES</div>
<div class="stop-row"><div class="stop-icon"><svg viewBox="0 0 24 24"><path d="M5 18h14M6 18V6.5A2.5 2.5 0 0 1 8.5 4h7A2.5 2.5 0 0 1 18 6.5V18M8 18v2m8-2v2M7 9h10M8 14h.01M16 14h.01"/></svg></div><div class="stop-info"><div class="stop-name">Parada de ejemplo · Esquina A</div><div class="stop-detail">Línea 00 <span class="line-chip">Ramal ilustrativo</span></div></div><div class="stop-right">Ver parada&nbsp; ›</div></div>
<div class="stop-row"><div class="stop-icon"><svg viewBox="0 0 24 24"><path d="M5 18h14M6 18V6.5A2.5 2.5 0 0 1 8.5 4h7A2.5 2.5 0 0 1 18 6.5V18M8 18v2m8-2v2M7 9h10M8 14h.01M16 14h.01"/></svg></div><div class="stop-info"><div class="stop-name">Parada de ejemplo · Esquina B</div><div class="stop-detail">Línea 00 <span class="line-chip">Ramal ilustrativo</span></div></div><div class="stop-right">Ver parada&nbsp; ›</div></div>
<div class="stop-row"><div class="stop-icon"><svg viewBox="0 0 24 24"><path d="M5 18h14M6 18V6.5A2.5 2.5 0 0 1 8.5 4h7A2.5 2.5 0 0 1 18 6.5V18M8 18v2m8-2v2M7 9h10M8 14h.01M16 14h.01"/></svg></div><div class="stop-info"><div class="stop-name">Línea de muestra · Ramal B</div><div class="stop-detail">Ejemplo de resultado de búsqueda</div></div><div class="stop-right">Explorar&nbsp; ›</div></div>
</div>
</section>
<section class="screen" id="detailScreen"><div class="screen-top"><div class="brand">ya<span>viene</span></div><button class="back" data-home>×</button></div><p class="lead" style="margin-bottom:8px">DETALLE DE PARADA · EJEMPLO</p><h2 id="detailTitle">Parada de muestra</h2><p class="lead">Ubicación y servicios ilustrativos. Esta pantalla no representa una parada verificada.</p><div class="demo-banner"><span class="demo-dot"></span>DATOS DE MUESTRA · SIN HORARIOS NI LLEGADAS REALES</div><div class="detail-card"><strong>Servicios que podrían mostrarse</strong><div class="detail-route"><div class="route-number">67</div><div><strong>Línea 67 · Ramal ilustrativo</strong><div class="detail-muted">Destino y sentido pendientes de validar</div></div></div><div class="detail-route"><div class="route-number">161</div><div><strong>Línea 161 · Ramal ilustrativo</strong><div class="detail-muted">Destino y sentido pendientes de validar</div></div></div></div><div class="empty-card"><strong>¿Cuándo llega?</strong><p>Las llegadas aparecerán cuando exista una fuente de horarios o posiciones validada. No mostramos minutos inventados.</p></div></section>
<section class="screen" id="savedScreen"><div class="screen-top"><div class="brand">ya<span>viene</span></div><button class="back" data-home>×</button></div><h2>Guardados</h2><p class="lead">Tus paradas y recorridos favoritos, siempre a mano.</p><div class="empty-card"><strong>Todavía no guardaste nada</strong><p>Cuando encuentres una parada que uses seguido, vas a poder guardarla acá.</p></div></section>
<section class="screen" id="accountScreen"><div class="screen-top"><div class="brand">ya<span>viene</span></div><button class="back" data-home>×</button></div><h2>Tu cuenta</h2><p class="lead">Iniciá sesión para sincronizar tus paradas favoritas y preferencias.</p><div class="account-card"><strong>Iniciar sesión</strong><label for="email">Correo electrónico</label><input id="email" type="email" placeholder="nombre@correo.com" autocomplete="email"><button class="primary" id="loginButton">Continuar</button><p class="account-note" id="loginNote">La pantalla de acceso está diseñada, pero la autenticación todavía no está conectada al servidor. No vamos a simular un inicio de sesión.</p></div></section>
<nav class="nav" aria-label="Navegación principal"><button aria-current="page" data-screen="home"><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z"/></svg>Inicio</button><button data-screen="saved"><svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4z"/></svg>Guardados</button><button data-screen="account"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21c.8-4 3.3-6 7.5-6s6.7 2 7.5 6"/></svg>Cuenta</button></nav>
</div>
<script>
(function(){
const app=document.getElementById('app'),sheet=document.getElementById('sheet'),expand=document.getElementById('expand'),handle=document.getElementById('handle'),search=document.getElementById('searchInput'),results=document.getElementById('searchResults');
const screens={home:null,saved:document.getElementById('savedScreen'),account:document.getElementById('accountScreen'),detail:document.getElementById('detailScreen')};
function show(name){Object.values(screens).forEach(s=>s&&s.classList.remove('active'));if(name!=='home')screens[name].classList.add('active');document.querySelectorAll('[data-screen]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.screen===name)));document.getElementById('searchbox').style.display=name==='home'?'':'none';document.querySelector('.map').style.display=name==='home'?'':'none';document.querySelector('.map-label').style.display=name==='home'?'':'none';document.querySelector('.map-dot').style.display=name==='home'?'':'none';document.querySelector('.map-note').style.display=name==='home'?'':'none';sheet.style.display=name==='home'?'':'none';results.classList.remove('open');}
document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.screen)));
document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click',()=>show('home')));
document.getElementById('accountQuick').addEventListener('click',()=>show('account'));
function toggleSheet(){sheet.classList.toggle('expanded');expand.textContent=sheet.classList.contains('expanded')?'⌄':'⌃';}
expand.addEventListener('click',toggleSheet);handle.addEventListener('click',toggleSheet);
const sample=[['Parada de ejemplo · Esquina A','Parada · líneas ilustrativas'],['Parada de ejemplo · Esquina B','Parada · líneas ilustrativas'],['Línea de muestra · Ramal B','Línea · recorrido ficticio']];
function doSearch(value){const q=value.trim().toLowerCase();if(!q){results.classList.remove('open');results.innerHTML='';return;}const found=sample.filter(x=>x.join(' ').toLowerCase().includes(q)||q.includes('parada')||q.includes('línea'));results.innerHTML=found.length?found.map((x,i)=>'<button class="search-result" data-open-detail="'+i+'">'+x[0]+'<small>'+x[1]+' · dato de muestra</small></button>').join(''):'<div class="search-result">No encontramos coincidencias en los datos de muestra.</div>';results.classList.add('open');}
search.addEventListener('input',()=>doSearch(search.value));
document.querySelectorAll('.stop-row').forEach((row,i)=>{row.style.cursor='pointer';row.setAttribute('role','button');row.setAttribute('tabindex','0');row.addEventListener('click',()=>openDetail(i));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openDetail(i);}});});
function openDetail(i){document.getElementById('detailTitle').textContent=i===0?'Parada de muestra · Esquina A':i===1?'Parada de muestra · Esquina B':'Línea de muestra · Ramal B';show('detail');}
results.addEventListener('click',e=>{const b=e.target.closest('[data-open-detail]');if(b)openDetail(Number(b.dataset.openDetail));});document.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{search.value=b.dataset.query;search.focus();doSearch(search.value);}));
document.addEventListener('click',e=>{if(!e.target.closest('#searchbox')&&!e.target.closest('#searchResults')&&!e.target.closest('[data-query]'))results.classList.remove('open')});
document.getElementById('loginButton').addEventListener('click',()=>{document.getElementById('loginNote').textContent='Todavía no está conectado el proveedor de autenticación. No se envió ningún correo ni se creó una sesión.';});
})();
</script>
</body>
</html>`;
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return Response.json({ ok: true, app: "ya-viene-preview", environment: "preview", data_status: "illustrative_only", authentication: "not_configured", third_party_apis: false }, { headers: { "Cache-Control": "no-store" } });
    if (url.pathname !== "/" && url.pathname !== "/index.html") return new Response("No encontramos esa página.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Content-Type-Options": "nosniff" } });
    return new Response(PAGE, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=60", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "Permissions-Policy": "camera=(), microphone=(), geolocation=()", "Content-Security-Policy": "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" } });
  }
};