(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var ICONS={home:'M3 11l9-8 9 8M5 10v10h14V10',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',act:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',bell:'M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',chev:'M9 6l6 6-6 6',lock:'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3',bus:'M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3'};
var ic=function(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>'};
var state={tab:'home',location:null,theme:document.documentElement.dataset.theme||'dark'};
function escapeHtml(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var toastTimer;
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('on')},2800)}
function showSheet(content){$('sb').innerHTML=content;$('sheet').classList.add('on');$('scrim').classList.add('on')}
function closeSheet(){$('sheet').classList.remove('on','drag');$('sheet').style.transform='';$('scrim').classList.remove('on')}
function empty(title,detail){return '<div class="empty state-note"><strong>'+escapeHtml(title)+'</strong>'+escapeHtml(detail)+'</div>'}
function home(){
 $('s-home').innerHTML=
 '<div class="top"><button class="loc" data-a="loc"><i></i>'+(state.location?'Ubicación obtenida':'Usar mi ubicación')+ic('chev')+'</button><button class="bell" data-a="notices">'+ic('bell')+'Avisos</button></div>'+
 '<div class="wm">ya<span>viene</span></div>'+
 '<label class="search">'+ic('search')+'<input id="q" placeholder="¿A dónde vas?" aria-label="Buscar parada o línea" autocomplete="off"></label>'+
 '<section class="card" id="arr" aria-label="Paradas verificadas">'+empty('Todavía no hay paradas publicadas','Estamos preparando el catálogo verificado para tu zona. No mostramos paradas ni llegadas inventadas.')+'</section>'+
 '<div class="h">Información del servicio</div><div class="card">'+
 '<div class="ar"><span class="pl">'+ic('bus')+'</span><span class="at"><b>Horarios y recorridos</b><span>Se mostrarán cuando haya datos oficiales validados.</span></span></div>'+
 '<div class="ar"><span class="pl">'+ic('lock')+'</span><span class="at"><b>Sin ubicación permanente</b><span>Tu posición se consulta solo si tocás “Usar mi ubicación”.</span></span></div></div>'+
 '<div class="h">Mapa</div><div class="mapw card"><span class="chip">Sin cartografía verificada</span><div class="map-empty">El mapa se habilitará cuando tengamos coordenadas oficiales de paradas y recorridos.</div></div>';
 var q=$('q');q.addEventListener('keydown',function(e){if(e.key==='Enter')searchStops(q.value)});
 q.addEventListener('input',function(){if(!q.value.trim()){$('arr').innerHTML=empty('Todavía no hay paradas publicadas','No hay un catálogo verificado para buscar por ahora.')}});
}
async function getStops(query){
 var url='/api/stops'+(query?'?q='+encodeURIComponent(query):'');
 var response=await fetch(url,{headers:{Accept:'application/json'},cache:'no-store'});
 var data=await response.json().catch(function(){return null});
 if(!response.ok||!data||!Array.isArray(data.stops))throw new Error(data&&data.message?data.message:'El catálogo de paradas todavía no está disponible.');
 return data.stops;
}
async function searchStops(query){
 var q=String(query||'').trim();if(q.length<2){toast('Escribí al menos dos caracteres.');return}
 $('arr').innerHTML=empty('Buscando…','Consultando el catálogo publicado.');
 try{
  var stops=await getStops(q);
  $('arr').innerHTML=stops.length?stops.map(function(s){return '<button class="ar" data-a="stop" data-id="'+escapeHtml(s.stop_id)+'"><span class="pl">'+ic('bus')+'</span><span class="at"><b>'+escapeHtml(s.name)+'</b><span>'+escapeHtml((s.lines||[]).join(' · '))+'</span></span>'+ic('chev')+'</button>'}).join(''):empty('Sin resultados','No encontramos coincidencias en las paradas verificadas.');
 }catch(e){$('arr').innerHTML=empty('Búsqueda no disponible',e.message)}
}
function haversine(a,b){var rad=Math.PI/180,dLat=(b.lat-a.lat)*rad,dLon=(b.lon-a.lon)*rad,x=Math.sin(dLat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dLon/2)**2;return 6371000*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))}
function useLocation(){
 if(!('geolocation' in navigator)){toast('Este navegador no permite obtener la ubicación.');return}
 var btn=document.querySelector('[data-a="loc"]');if(btn)btn.setAttribute('aria-busy','true');
 navigator.geolocation.getCurrentPosition(async function(pos){
  state.location={lat:pos.coords.latitude,lon:pos.coords.longitude,accuracy:pos.coords.accuracy};
  if(btn)btn.setAttribute('aria-busy','false');
  home();
  if(pos.coords.accuracy>1000){showSheet('<h2>Ubicación aproximada</h2><p>La precisión del GPS es de aproximadamente '+Math.round(pos.coords.accuracy)+' metros. Podés volver a intentarlo en un lugar más despejado.</p>');return}
  try{
   var stops=await getStops('');
   var valid=stops.filter(function(s){return s.lat!==null&&s.lat!==undefined&&s.lat!==''&&s.lon!==null&&s.lon!==undefined&&s.lon!==''&&Number.isFinite(Number(s.lat))&&Number.isFinite(Number(s.lon))&&Math.abs(Number(s.lat))<=90&&Math.abs(Number(s.lon))<=180});
   if(!valid.length){showSheet('<h2>Ubicación obtenida</h2><p>El navegador compartió tu posición únicamente con esta página y no la enviamos al servidor. Todavía no hay paradas verificadas con coordenadas para calcular cuál queda más cerca.</p>');return}
   var here={lat:pos.coords.latitude,lon:pos.coords.longitude};
   valid.sort(function(a,b){return haversine(here,{lat:+a.lat,lon:+a.lon})-haversine(here,{lat:+b.lat,lon:+b.lon})});
   var nearest=valid.slice(0,3).map(function(s){return '<div class="ar"><span class="at"><b>'+escapeHtml(s.name)+'</b><span>A '+(haversine(here,{lat:+s.lat,lon:+s.lon})<1000?Math.round(haversine(here,{lat:+s.lat,lon:+s.lon}))+' m':(haversine(here,{lat:+s.lat,lon:+s.lon})/1000).toFixed(1)+' km')+'</span></span></div>'}).join('');
   showSheet('<h2>Paradas cercanas</h2><p>Distancias aproximadas en línea recta; no son tiempos de caminata.</p>'+nearest);
  }catch(e){showSheet('<h2>Ubicación obtenida</h2><p>Tu posición no salió del dispositivo. El catálogo de paradas verificadas todavía no está disponible, así que no podemos calcular la parada más cercana.</p>')}
 },function(err){if(btn)btn.setAttribute('aria-busy','false');var msg=err.code===1?'No diste permiso para acceder a la ubicación. Podés buscar manualmente.':err.code===2?'No pudimos obtener tu ubicación. Revisá el GPS e intentá de nuevo.':'La ubicación tardó demasiado. Intentá otra vez.';toast(msg)}, {enableHighAccuracy:true,timeout:12000,maximumAge:0});
}
function tabs(){
 $('tabs').innerHTML=[['home','home','Inicio'],['serv','grid','Beneficios'],['act','act','Actividad'],['acc','user','Cuenta']].map(function(t){return '<button class="'+(state.tab===t[0]?'on':'')+'" data-a="tab" data-t="'+t[0]+'" aria-label="'+t[2]+'">'+ic(t[1])+t[2]+'</button>'}).join('');
}
function benefits(){$('s-serv').innerHTML='<h1 class="big">Beneficios</h1><div class="h">Comercios cerca de tu parada</div><div class="card">'+empty('Todavía no hay beneficios activos','Los comercios y promociones aparecerán cuando existan acuerdos reales y campañas aprobadas. No hay cupones de demostración.')+'</div>'}
function activity(){$('s-act').innerHTML='<h1 class="big">Actividad</h1><div class="card">'+empty('Todavía no hay actividad','No sumamos puntos por tocar botones. El historial y los puntos se habilitarán cuando exista un sistema real de reportes y validación.')+'</div>'}
function account(){
 $('s-acc').innerHTML='<h1 class="big">Cuenta</h1><div class="card">'+
 '<div class="ar"><span class="pl">'+ic('lock')+'</span><span class="at"><b>Acceso todavía no disponible</b><span>El inicio de sesión no está conectado a un proveedor verificado.</span></span></div>'+
 '<p class="account-note">No ingreses una contraseña ni datos personales acá. Consultar información pública no requiere cuenta. Cuando la autenticación esté configurada y probada, habilitaremos este espacio.</p>'+
 '<div class="h">Privacidad</div><button class="blk" data-a="privacy"><div><b>Cómo usamos tu ubicación</b><span>Solo se solicita si tocás el botón. No se transmite ni almacena.</span></div>'+ic('chev')+'</button>'+
 '<div class="h">Apariencia</div><button class="blk" data-a="theme"><div><b>Modo '+(state.theme==='dark'?'oscuro':'claro')+'</b><span>Preferencia guardada solo en este dispositivo.</span></div>'+ic('chev')+'</button></div>';
}
function go(tab){
 state.tab=tab;['home','serv','act','acc'].forEach(function(k){$('s-'+k).classList.toggle('on',k===tab)});
 if(tab==='home')home();if(tab==='serv')benefits();if(tab==='act')activity();if(tab==='acc')account();tabs();window.scrollTo(0,0);
}
document.addEventListener('click',function(e){
 if(e.target.id==='scrim'){closeSheet();return}
 var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
 if(a==='tab')go(b.dataset.t);
 else if(a==='loc')useLocation();
 else if(a==='stop')showSheet('<h2>Parada</h2><p>El detalle estará disponible cuando se publique el catálogo verificado.</p>');
 else if(a==='notices')showSheet('<h2>Avisos</h2><p>No hay avisos activos.</p>');
 else if(a==='privacy')showSheet('<h2>Privacidad de ubicación</h2><p>La ubicación se solicita únicamente después de tu acción. Se procesa en memoria en este dispositivo para comparar distancias. No enviamos coordenadas al servidor ni las guardamos.</p>');
 else if(a==='theme'){state.theme=state.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=state.theme;try{localStorage.setItem('ya-viene-theme',state.theme)}catch(_){}account()}
});
$('grab').addEventListener('pointerdown',function(e){this.setPointerCapture(e.pointerId);this.dataset.y=e.clientY});
$('grab').addEventListener('pointerup',function(e){if(Math.abs(e.clientY-Number(this.dataset.y||0))>65)closeSheet()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet()});
try{var saved=localStorage.getItem('ya-viene-theme');if(saved==='light'||saved==='dark'){state.theme=saved;document.documentElement.dataset.theme=saved}}catch(_){}
home();tabs();
})();