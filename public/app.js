(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
if(!document.querySelector('link[data-bondi-motion]')){
 var motionLink=document.createElement('link');
 motionLink.rel='stylesheet';
 motionLink.href='/motion.css';
 motionLink.dataset.bondiMotion='true';
 document.head.appendChild(motionLink);
}
var IC={pin:'M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12zM12 9a2 2 0 100 4 2 2 0 000-4z',home:'M3 11l9-8 9 8M5 10v10h14V10',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',act:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',bell:'M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',chev:'M9 6l6 6-6 6',card:'M3 6h18v12H3zM3 10h18M7 15h4',store:'M4 9l2-5h12l2 5M4 9v11h16V9M4 9c0 2 2 3 4 3s4-1 4-3c0 2 2 3 4 3s4-1 4-3M10 20v-5h4v5',help:'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17h.01',heart:'M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z',inbox:'M3 6h18v12H3zM3 7l9 6 9-6',lock:'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3',tag:'M3 12l9-9h8v8l-9 9zM15 9h.01',bus:'M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3'};
var ic=function(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>'};
var norm=function(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()};

/* ---- datos ---- */
var STOP={id:null,name:'Encontrá paradas cerca tuyo',ref:'Compartí tu ubicación para ver paradas verificadas.'};
var LINES=[
 {n:'67',end:'Destino no verificado',ram:'Recorrido pendiente',r:'Recorrido pendiente de validar',eta:null,src:'none',sub:null,path:[]},
 {n:'161',end:'Destino no verificado',ram:'Recorrido pendiente',r:'Recorrido pendiente de validar',eta:null,src:'none',sub:null,path:[]}];
var PTS=0;
// Sin comercios, promociones ni ranking reales: no mostrar ejemplos como beneficios canjeables.
var BEN=[];
var RK=[];
var S={tab:'home',sel:null,user:null,notif:true,share:false,act:[],sub:'v',pts:0,plus:false};
var API={stops:'/api/stops'};
async function findPublishedStop(query){
 try{
  var response=await fetch(API.stops+'?q='+encodeURIComponent(query),{headers:{Accept:'application/json'}});
  if(!response.ok)return null;
  var payload=await response.json();
  if(!payload||payload.ok!==true||payload.available!==true||!Array.isArray(payload.stops))return null;
  return payload.stops.find(function(stop){return stop&&stop.name&&(stop.stop_id||stop.id)&&Number.isFinite(Number(stop.lat))&&Number.isFinite(Number(stop.lon))})||null;
 }catch(_){return null}
}
function safeText(value){return String(value==null?'':value).replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]})}


var mapInstance=null,placeMarker=null,userMarker=null,userAccuracy=null,userCoords=null,nearbyStops=[],searchTimer=null,searchController=null,lastPlaces=[],leafletLoading=false,pendingPlace=null,placeSearchCache=new Map(),lastPhotonRequestAt=0;
var MAP_HOME={lat:-34.5503634,lon:-58.510576},BA_BOUNDS={minLat:-34.85,maxLat:-34.30,minLon:-58.95,maxLon:-58.25};
function initMap(){if(!$('map'))return;if(!window.L){if(leafletLoading)return;leafletLoading=true;var css=document.createElement('link');css.rel='stylesheet';css.href='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';css.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';css.crossOrigin='anonymous';document.head.appendChild(css);var script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';script.crossOrigin='anonymous';script.onload=function(){leafletLoading=false;initMap();if(pendingPlace!==null){var i=pendingPlace;pendingPlace=null;choosePlace(i)}};script.onerror=function(){leafletLoading=false;toast('No pudimos cargar el mapa. Revisá tu conexión.')};document.head.appendChild(script);return}if(mapInstance){mapInstance.invalidateSize();return}mapInstance=L.map('map',{zoomControl:false,scrollWheelZoom:false,attributionControl:false}).setView([MAP_HOME.lat,MAP_HOME.lon],15);L.control.attribution({prefix:false}).addTo(mapInstance);L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Tiles &copy; Esri — Sources: Esri, DeLorme, HERE, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), MapmyIndia, Tomtom'}).addTo(mapInstance);L.control.zoom({position:'bottomright'}).addTo(mapInstance);var locateControl=L.control({position:'topleft'});locateControl.onAdd=function(){var button=L.DomUtil.create('button','leaflet-bar bondi-locate');button.type='button';button.title='Usar mi ubicación';button.setAttribute('aria-label','Usar mi ubicación');button.textContent='◎';L.DomEvent.disableClickPropagation(button);L.DomEvent.on(button,'click',locateUser);return button};locateControl.addTo(mapInstance);setTimeout(function(){if(mapInstance)mapInstance.invalidateSize()},120)}
function renderNearby(){var box=$('nearby');if(!box)return;if(!userCoords){box.innerHTML='<div class="nearby-empty"><b>Encontrá paradas cerca tuyo</b><p>Compartí tu ubicación para ver las paradas verificadas más próximas.</p><button class="btn y" data-a="locate">Usar mi ubicación</button></div>';return}if(!nearbyStops.length){box.innerHTML='<div class="nearby-empty"><b>No hay paradas publicadas cerca</b><p>El catálogo del piloto todavía no tiene paradas verificadas disponibles. No vamos a mostrar ubicaciones aproximadas como si fueran reales.</p></div>';return}box.innerHTML=nearbyStops.map(function(stop){var lines=(stop.routes||[]).map(function(route){return '<span class="route-pill">Línea '+safeText(route)+'</span>'}).join('');return '<article class="nearby-stop"><div class="nearby-stop-head"><span class="stop-pin">●</span><div><b>'+safeText(stop.name||'Parada')+'</b><small>'+safeText(stop.reference||stop.street||'Ubicación verificada')+'</small></div><strong>'+stop.distance.toFixed(0)+' m</strong></div><div class="nearby-lines">'+(lines||'<span class="route-pill">Líneas sin informar</span>')+'</div><p class="arrival-unavailable">Sin horarios ni llegada en vivo disponibles.</p></article>'}).join('')}
async function loadNearbyStops(){var box=$('nearby');if(box)box.innerHTML='<div class="nearby-empty"><b>Buscando paradas verificadas…</b><p>Tu ubicación se procesa en este dispositivo y no se envía a Bondi.</p></div>';try{var response=await fetch(API.stops,{headers:{Accept:'application/json'}});if(!response.ok)throw new Error('catalog');var payload=await response.json();if(!payload||payload.ok!==true||!Array.isArray(payload.stops))throw new Error('catalog');var lat0=userCoords.lat,lon0=userCoords.lon;function distance(stop){var rad=Math.PI/180,dLat=(Number(stop.lat)-lat0)*rad,dLon=(Number(stop.lon)-lon0)*rad,a=Math.sin(dLat/2)**2+Math.cos(lat0*rad)*Math.cos(Number(stop.lat)*rad)*Math.sin(dLon/2)**2;return 6371000*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))}nearbyStops=payload.stops.filter(function(stop){return stop&&stop.lat!==null&&stop.lon!==null&&stop.lat!==undefined&&stop.lon!==undefined&&Number.isFinite(Number(stop.lat))&&Number.isFinite(Number(stop.lon))&&stop.stop_id}).map(function(stop){return Object.assign({},stop,{distance:distance(stop)})}).filter(function(stop){return stop.distance<=5000}).sort(function(a,b){return a.distance-b.distance}).slice(0,3);renderNearby()}catch(_){nearbyStops=[];if(box)box.innerHTML='<div class="nearby-empty"><b>No pudimos cargar las paradas</b><p>Probá de nuevo más tarde. No mostramos datos sin verificar.</p><button class="btn l" data-a="locate">Volver a intentar</button></div>'}}
function locateUser(){var box=$('nearby');if(!navigator.geolocation){if(box)box.innerHTML='<div class="nearby-empty"><b>Tu dispositivo no permite compartir ubicación</b><p>Podés seguir buscando lugares y explorar el mapa sin activar este permiso.</p></div>';toast('Este dispositivo no permite compartir la ubicación.');return}if(box)box.innerHTML='<div class="nearby-empty"><b>Buscando tu ubicación…</b><p>Solo la usamos en este dispositivo para encontrar paradas cercanas.</p></div>';toast('Buscando tu ubicación…');navigator.geolocation.getCurrentPosition(function(position){var lat=position.coords.latitude,lon=position.coords.longitude,accuracy=Number(position.coords.accuracy)||0;userCoords={lat:lat,lon:lon};if(mapInstance){mapInstance.setView([lat,lon],16,{animate:true});if(userMarker)userMarker.remove();if(userAccuracy)userAccuracy.remove();userAccuracy=L.circle([lat,lon],{radius:Math.min(Math.max(accuracy,20),1500),color:'#2F6BFF',weight:1,fillColor:'#2F6BFF',fillOpacity:.10}).addTo(mapInstance);userMarker=L.circleMarker([lat,lon],{radius:8,color:'#fff',weight:3,fillColor:'#2F6BFF',fillOpacity:1}).addTo(mapInstance).bindPopup('Estás acá');userMarker.openPopup()}loadNearbyStops();toast('Ubicación encontrada. No la guardamos.')},function(error){var message=error.code===1?'No diste permiso para compartir tu ubicación.':error.code===2?'No pudimos determinar tu ubicación.':'La ubicación tardó demasiado. Probá otra vez.';if(box)box.innerHTML='<div class="nearby-empty"><b>'+safeText(message)+'</b><p>No hace falta compartirla para buscar un destino o mirar el mapa. Si cambiás de idea, podés volver a intentarlo.</p><button class="btn l" data-a="locate">Intentar de nuevo</button></div>';toast(message)},{enableHighAccuracy:true,timeout:12000,maximumAge:30000})}
function inBuenosAires(f){var c=f&&f.geometry&&f.geometry.coordinates;if(!c)return false;var lon=Number(c[0]),lat=Number(c[1]);return lat>=BA_BOUNDS.minLat&&lat<=BA_BOUNDS.maxLat&&lon>=BA_BOUNDS.minLon&&lon<=BA_BOUNDS.maxLon}
function placeKind(p){var k=p.osm_key||'',v=p.osm_value||p.type||'';if((k==='shop'&&v!=='vacant'&&v!=='disused'&&v!=='abandoned')||k==='amenity'||k==='office'||k==='craft'||k==='tourism')return 'Comercio';if(v==='street'||p.type==='street')return 'Calle';if(v==='house'||p.type==='house')return 'Domicilio';return 'Lugar'}
function streetLabel(p){var street=p.street||'',number=p.housenumber||'';if(!street&&p.name&&placeKind(p)==='Calle')street=p.name;if(!street)return number?'N.º '+number:'';var prefix=/^(av\.?|avenida|diag\.?|diagonal|pje\.?|pasaje|calle|ruta|autopista)\b/i.test(street)?'':'Calle ';return prefix+street+(number?' '+number:'')}
function placeLabel(p){var kind=placeKind(p),name=p.name||p.street||'Lugar',address=streetLabel(p);if(kind==='Calle')return /^(calle |avenida |av\.?|ruta |pasaje |diagonal )/i.test(name)?name:'Calle '+name;if(kind==='Domicilio')return address||name;if(kind==='Comercio')return name+(address?' · '+address:'');return name+(address?' · '+address:'')}
function placeTypeLabel(p){var k=p.osm_key||'',v=p.osm_value||p.type||'';if(k==='shop')return 'Comercio · '+(v==='supermarket'?'Supermercado':v==='bakery'?'Panadería':v==='convenience'?'Almacén':'Local');if(k==='amenity')return 'Comercio · '+(v==='restaurant'?'Restaurante':v==='fast_food'?'Comida rápida':v==='cafe'?'Cafetería':v==='bank'?'Banco':v==='pharmacy'?'Farmacia':'Servicio');if(v==='street'||p.type==='street')return 'Calle';if(v==='house'||p.type==='house')return 'Domicilio';return 'Lugar'}
function showPlaces(features,query){var q=norm(query),tokens=q.split(/\s+/).filter(Boolean),seen=new Set();var candidates=(features||[]).filter(function(f){if(!f||!inBuenosAires(f)||!f.geometry||!Array.isArray(f.geometry.coordinates))return false;var p=f.properties||{},name=norm(p.name||''),street=norm(p.street||''),number=norm(p.housenumber||''),hay=[name,street,number].join(' ');if(!name&&!street)return false;f._bondiHay=hay;f._bondiName=name;return true});var exact=candidates.filter(function(f){var words=f._bondiHay.split(/\s+/);return tokens.every(function(t){return words.indexOf(t)!==-1})});var source=exact.length?exact:candidates.filter(function(f){var words=f._bondiHay.split(/\s+/);return tokens.every(function(t){return words.some(function(w){return w.indexOf(t)===0})})});var ranked=source.filter(function(f){var p=f.properties||{},key=[f._bondiName,norm(p.street||''),norm(p.housenumber||''),norm(p.city||p.district||'')].join('|')||[Number(f.geometry.coordinates[0]).toFixed(3),Number(f.geometry.coordinates[1]).toFixed(3)].join('|');if(seen.has(key))return false;seen.add(key);f._bondiScore=f._bondiName===q?0:f._bondiName.indexOf(q)===0?1:2;return true}).sort(function(a,b){return a._bondiScore-b._bondiScore});lastPlaces=ranked.slice(0,5);var box=$('suggestions');if(!box)return;box.innerHTML=lastPlaces.length?lastPlaces.map(function(f,i){var p=f.properties||{};return '<button type="button" class="suggestion" data-a="place" data-i="'+i+'"><b>'+safeText(placeLabel(p))+'</b></button>'}).join(''):'<div class="suggestion empty-result">No encontramos coincidencias en Buenos Aires.</div>';box.classList.add('on')}
async function searchPlaces(query){
 var normalized=String(query||'').trim(),cacheKey=normalized.toLowerCase();
 if(cacheKey.length<3)return;
 if(placeSearchCache.has(cacheKey)){showPlaces(placeSearchCache.get(cacheKey),normalized);return}
 var now=Date.now();
 if(now-lastPhotonRequestAt<500)return;
 lastPhotonRequestAt=now;
 if(searchController)searchController.abort();
 searchController=new AbortController();
 var params=new URLSearchParams({q:normalized,limit:'8',lat:String(MAP_HOME.lat),lon:String(MAP_HOME.lon),bbox:[BA_BOUNDS.minLon,BA_BOUNDS.minLat,BA_BOUNDS.maxLon,BA_BOUNDS.maxLat].join(',')});
 try{
  var response=await fetch('https://photon.komoot.io/api/?'+params.toString(),{signal:searchController.signal,headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('search');
  var data=await response.json(),features=data.features||[];
  placeSearchCache.set(cacheKey,features);
  if(placeSearchCache.size>50)placeSearchCache.delete(placeSearchCache.keys().next().value);
  showPlaces(features,normalized)
 }catch(e){
  if(e.name!=='AbortError'){
   var box=$('suggestions');
   if(box){box.innerHTML='<div class="suggestion empty-result">No pudimos buscar ahora. Probá de nuevo.</div>';box.classList.add('on')}
  }
 }
}
function choosePlace(index){var f=lastPlaces[index];if(!f)return;if(!mapInstance){pendingPlace=index;return}var coords=f.geometry.coordinates,lon=Number(coords[0]),lat=Number(coords[1]),label=placeLabel(f.properties||{})||'Destino';if(!Number.isFinite(lat)||!Number.isFinite(lon))return;mapInstance.setView([lat,lon],17,{animate:true});if(placeMarker)placeMarker.remove();placeMarker=L.circleMarker([lat,lon],{radius:9,color:'#fff',weight:3,fillColor:'#2F6BFF',fillOpacity:1}).addTo(mapInstance).bindPopup(safeText(label));placeMarker.openPopup();var input=$('q');if(input)input.value=label;$('suggestions').classList.remove('on');var plan=$('routePlan');if(plan){plan.innerHTML='<div class="route-note"><b>Destino: '+safeText(label)+'</b><p>Encontramos el lugar y lo marcamos en el mapa. Todavía no hay suficientes recorridos y paradas verificadas para indicarte qué colectivo tomar, dónde subir o dónde bajar.</p><p>Las llegadas en tiempo real tampoco están disponibles.</p></div>'}toast('Destino ubicado. Planificación pendiente de datos verificados.')}
function bindPlaceSearch(){
 var input=$('q');if(!input)return;
 input.addEventListener('input',function(){
  var query=this.value.trim();lastPlaces=[];clearTimeout(searchTimer);
  if(searchController)searchController.abort();
  if(query.length<3){$('suggestions').classList.remove('on');return}
  searchTimer=setTimeout(function(){searchPlaces(query)},350)
 });
 input.addEventListener('keydown',function(e){
  if(e.key==='Enter'){
   e.preventDefault();
   if(lastPlaces.length)choosePlace(0);
   else if(this.value.trim().length>=3)searchPlaces(this.value.trim())
  }else if(e.key==='Escape')$('suggestions').classList.remove('on')
 })
}

/* ---- utilidades ---- */
var tt;function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2300)}
function mins(s){return s==null?null:s<=60?'Ya':Math.ceil(s/60)}
function txt(l){var m=mins(l.eta);if(m==null)return{k:'none',t:'Sin datos de llegada'};if(m==='Ya')return{k:l.src,t:'Llegando'};return l.src==='live'?{k:'live',t:'En vivo · '+m+' min'}:{k:'est',t:'Estimado · ~'+m+' min'}}
function byEta(){return LINES.slice().sort(function(a,b){return (a.eta==null)-(b.eta==null)||a.eta-b.eta})}
function ill(k){var I={plus:'<svg class="il" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 16c-18 0-30 14-30 32 0 24-10 30-10 30h80s-10-6-10-30c0-18-12-32-30-32z" fill="#111"/><path d="M50 88a10 10 0 0020 0z" fill="#111"/><circle cx="90" cy="30" r="17" fill="#fff"/><path d="M90 22v16M82 30h16" stroke="#111" stroke-width="5" stroke-linecap="round"/></svg>',
 bus:'<svg class="il" viewBox="0 0 120 120" aria-hidden="true"><rect x="14" y="22" width="92" height="70" rx="14" fill="#111"/><rect x="24" y="32" width="72" height="30" rx="6" fill="#FFC21A"/><rect x="24" y="68" width="14" height="8" rx="3" fill="#FFC21A"/><rect x="82" y="68" width="14" height="8" rx="3" fill="#FFC21A"/><circle cx="34" cy="98" r="9" fill="#111"/><circle cx="86" cy="98" r="9" fill="#111"/><rect x="40" y="38" width="40" height="18" rx="3" fill="#111"/><text x="60" y="53" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="17" fill="#FFC21A">161</text></svg>',
 card:'<svg class="il" viewBox="0 0 120 120" aria-hidden="true"><rect x="10" y="26" width="86" height="56" rx="10" fill="#fff" transform="rotate(-8 53 54)"/><rect x="10" y="40" width="86" height="12" fill="#2F6BFF" transform="rotate(-8 53 54)"/><rect x="34" y="52" width="76" height="52" rx="10" fill="#FFC21A"/><circle cx="52" cy="78" r="10" fill="#111"/><rect x="70" y="72" width="30" height="6" rx="3" fill="#111"/></svg>',
 store:'<svg class="il" viewBox="0 0 120 120" aria-hidden="true"><path d="M14 44l10-24h72l10 24z" fill="#111"/><path d="M14 44c0 8 8 12 16 12s16-4 16-12c0 8 8 12 16 12s16-4 16-12c0 8 8 12 16 12s16-4 16-12" fill="#2F8F5B"/><rect x="20" y="58" width="80" height="48" fill="#fff"/><rect x="50" y="72" width="22" height="34" fill="#111"/></svg>'};return I[k]}

/* ---- pantalla Inicio ---- */
function arrivals(){var h='';byEta().forEach(function(l){var t=txt(l);
 h+='<button class="ar'+(S.sel===l.n?' sel':'')+'" data-a="bus" data-n="'+l.n+'" aria-label="Línea '+l.n+' a '+l.end+'. '+t.t+'"><span class="pl'+(l.n.length>2?' t':'')+'">'+l.n+'</span><span class="at"><b>'+l.end+'</b><span>'+l.ram+'</span><em class="'+t.k+'">'+t.t+'</em></span>'+ic('chev')+'</button>'});
 $('arr').innerHTML=h}
var W=[[0,0]];
function pos(l){var P=l.path.slice().reverse(),d=Math.max(0,l.eta)*.3;
 for(var i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=L||i===P.length-2){var f=Math.min(1,d/L);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}d-=L}return P[0]}
function mapSVG(){
 var h='<svg viewBox="0 0 360 300" role="img" aria-label="Mapa de tu parada con los colectivos que se acercan"><rect width="360" height="300" fill="var(--m0)"/><rect x="20" y="30" width="90" height="70" rx="14" fill="var(--m2)"/><rect x="250" y="200" width="120" height="100" rx="18" fill="var(--m3)"/>'+
 '<g stroke="var(--m1)" fill="none" stroke-linecap="round"><path d="M0 170H360" stroke-width="16"/><path d="M180 0V300" stroke-width="14"/><path d="M0 40H360M0 250H360" stroke-width="7"/><path d="M80 0V300M260 0V300M330 0V300" stroke-width="7"/></g>'+
 '<g font-family="DM Sans" font-size="11" font-weight="700" fill="var(--mute)"><text x="8" y="196">Av. Mitre</text><text x="190" y="70">Laprida</text></g><g id="rts">';
 LINES.forEach(function(l){h+='<polyline id="rt'+l.n+'" points="'+l.path.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="var(--txt)" stroke-opacity=".28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'});
 h+='</g><circle class="ring" cx="180" cy="170" r="12" fill="#4C8DFF"/><circle cx="180" cy="170" r="8" fill="#4C8DFF" stroke="#fff" stroke-width="3"/><text x="194" y="190" font-family="DM Sans" font-size="12" font-weight="700" fill="var(--txt)">Tu parada</text>';
 LINES.forEach(function(l){h+='<g class="bm" id="bm'+l.n+'" style="transform:translate(180px,170px)"><rect x="-17" y="-12" width="34" height="24" rx="8" fill="var(--txt)" stroke="var(--bg)" stroke-width="2"/><text y="5" text-anchor="middle">'+l.n+'</text></g>'});
 return h+'</svg>'}
function tick(){if(!$('mapw'))return;LINES.forEach(function(l){var g=$('bm'+l.n);if(!g)return;
 if(l.eta==null){g.style.display='none'}else{g.style.display='';var p=pos(l);g.style.transform='translate('+p[0].toFixed(1)+'px,'+p[1].toFixed(1)+'px)'}
 var r=$('rt'+l.n);if(r){var s=S.sel===l.n;r.setAttribute('stroke',s?'#4C8DFF':'var(--txt)');r.setAttribute('stroke-opacity',s?1:.28);r.setAttribute('stroke-width',s?6:4)}})}
function promos(){return '<button class="pm" data-a="link"><em>Descuento</em><span class="c">'+ic('card')+'</span>Red SUBE</button>'+BEN.slice(0,3).map(function(b,i){return '<button class="pm" data-a="ben" data-i="'+i+'"><em>'+b.b+'</em><span class="c in">'+b.n.charAt(0)+'</span>'+b.n+'</button>'}).join('')}
function home(){
 $('s-home').innerHTML='<div class="top"><button class="locate-home" data-a="locate" aria-label="Usar mi ubicación" title="Usar mi ubicación">'+ic('pin')+'</button><button class="points-home" data-a="tab" data-t="act" aria-label="Tus puntos" title="Ver tus puntos"><span class="points-mark">★</span><span class="points-value"><b>'+(S.user?String(Number(S.pts)||0):'—')+'</b><small>puntos</small></span></button></div>'+
 '<div class="wm">bondi<b class="brand-mark">'+(S.plus?'+':'.')+'</b></div>'+
 '<div class="search">'+ic('search')+'<input id="q" placeholder="¿A dónde vas?" aria-label="Destino" autocomplete="off"><div id="suggestions" class="suggestions" role="listbox" aria-label="Lugares sugeridos"></div></div>'+
 '<section class="mobility-section"><div class="section-heading"><div><span class="eyebrow">CERCA TUYO</span><h2>Paradas cercanas</h2></div><button class="text-action" data-a="locate">Actualizar</button></div><div id="nearby" class="nearby-card"><div class="nearby-empty"><b>Encontrá paradas cerca tuyo</b><p>Compartí tu ubicación para ver las paradas verificadas más próximas.</p><button class="btn y" data-a="locate">Usar mi ubicación</button></div></div></section>'+
 '<section class="mobility-section"><div class="section-heading"><div><span class="eyebrow">TU VIAJE</span><h2>Cómo llegar</h2></div></div><div id="routePlan" class="route-plan"><p>Buscá un destino para empezar. Para recomendarte colectivos necesitamos recorridos y paradas verificados.</p></div></section>'+
 '<section class="card" id="arr" aria-label="Colectivos de tu parada"></section>'+
 '<div class="bn" id="bn" aria-label="Novedades"><div class="sl y"><div><h3>Bondi+: funciones en preparación</h3><button class="btn" data-a="plus">Conocer más</button></div>'+ill('plus')+'</div>'+
 '<div class="sl b"><div><h3>Colectivo + subte, pagá menos</h3><button class="btn" data-a="link">Ver Red SUBE</button></div>'+ill('card')+'</div>'+
 '<div class="sl g"><div><h3>¿Tenés un comercio cerca?</h3><button class="btn" data-a="shop">Sumalo a la parada</button></div>'+ill('store')+'</div></div><div class="dots" id="dots"><i class="on"></i><i></i><i></i></div>'+
 '<div class="h">Para vos <button class="circ" data-a="tab" data-t="serv" aria-label="Ver todos">'+ic('chev')+'</button></div>'+
 '<div class="rail">'+promos()+'</div>'+
 '<div class="h">Tu parada</div><div class="mapw" id="mapw"><div id="map" role="application" aria-label="Mapa interactivo de Villa Martelli"></div></div>';
 arrivals();initMap();bindPlaceSearch();
 var bn=$('bn'),dots=$('dots').children;bn.addEventListener('scroll',function(){var i=Math.round(bn.scrollLeft/bn.clientWidth);for(var k=0;k<3;k++)dots[k].className=k===i?'on':''})
}
/* ---- Beneficios / Actividad / Cuenta ---- */
function serv(){var h='<h1 class="big">Beneficios</h1><div class="h" style="margin-top:0">Para tus viajes</div><button class="blk" data-a="link" style="margin-top:0"><div><b>Red SUBE</b><span>Consultá combinaciones, descuentos y condiciones en el sitio oficial.</span></div>'+ic('chev')+'</button><div class="h">Comercios cerca de tu parada</div><div class="card">';
 if(!BEN.length)h+='<div class="empty"><p style="margin:0;font-size:16px;color:var(--txt);font-weight:700">Todavía no hay comercios adheridos</p><p style="margin:6px 0 0">Los beneficios aparecerán cuando existan acuerdos y promociones verificadas.</p></div>';
 BEN.forEach(function(b,i){h+='<button class="ar" data-a="ben" data-i="'+i+'"><span class="pl in">'+b.n.charAt(0)+'</span><span class="at"><b>'+b.n+'</b><span>'+b.d+'</span><em class="live">'+b.p+'</em></span>'+ic('chev')+'</button>'});
 $('s-serv').innerHTML=h+'</div>'}
function actv(){var h='<h1 class="big">Actividad</h1><div class="empty">'+ic('act')+'<p style="margin:0;font-size:17px;color:var(--txt);font-weight:700">Actividad todavía no disponible</p><p style="margin:6px 0 0">Los viajes, puntos y rankings se habilitarán cuando estén conectados y verificados los servicios de cuenta y seguimiento.</p></div>'; $('s-act').innerHTML=h}
function acc(){var u=S.user,h='';
 if(!u)h+='<h1 class="big">Cuenta</h1><p style="color:var(--mute);margin:-6px 0 16px">El acceso y el guardado de viajes todavía no están habilitados.</p><div style="display:grid;gap:10px"><button class="btn w" data-a="login">Continuar con Google</button><button class="btn l w" data-a="mail">Continuar con email</button></div><p style="text-align:center;color:var(--mute);font-size:12px;margin:12px 0 4px">¿Ya tenés cuenta? <button style="display:inline;text-decoration:underline" data-a="mail">Iniciá sesión</button></p>';
 else h+='<div class="top" style="margin-top:22px"><h1 class="big" style="margin:0">'+safeText(u.name)+'</h1><div class="av">'+ic('user')+'</div></div>';
 h+='<button class="blk" data-a="plus"><div><b>Bondi+</b><span>Funciones en preparación · todavía no disponible</span></div>'+ic('chev')+'</button><button class="blk" data-a="priv"><div><b>Tu privacidad</b><span>Información sobre ubicación y datos</span></div>'+ic('lock')+'</button>'+
 '<div class="blk"><span>Cuenta y actividad</span><b style="font-size:14px">En preparación</b></div>';
 var T=function(k,t,s,on){return '<div class="set"><span>'+t+'<small>'+s+'</small></span><button class="sw" role="switch" aria-checked="'+on+'" aria-label="'+t+'" data-a="tg" data-k="'+k+'"></button></div>'};
 h+='<div class="h">Configuración</div><div class="card">'+T('light','Modo claro','Cambia el aspecto de la app',document.documentElement.dataset.theme==='light')+'</div>'+(u?'<button class="btn l w" style="margin-top:16px" data-a="out">Cerrar sesión</button>':'');
 h+='<div style="display:flex;gap:16px;justify-content:center;padding:22px 8px 30px;font-size:12px;color:var(--mute)"><a href="/aviso-legal.html" target="_blank" rel="noopener">Aviso legal</a><a href="/privacidad.html" target="_blank" rel="noopener">Privacidad</a></div>';
 $('s-acc').innerHTML=h}

/* ---- sheets ---- */
var sheetReturnFocus=null;
function focusSheet(){
 var target=$('sheet').querySelector('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
 if(target)target.focus({preventScroll:true});
 else{$('sheet').setAttribute('tabindex','-1');$('sheet').focus({preventScroll:true})}
}
function sheet(h){
 if(!$('sheet').classList.contains('on'))sheetReturnFocus=document.activeElement;
 $('sb').innerHTML=h;
 $('sheet').classList.add('on');
 $('scrim').classList.add('on');
 focusSheet();
}
function close(){
 if(!$('sheet').classList.contains('on'))return;
 $('sheet').classList.remove('on','drag');
 $('sheet').style.transform='';
 $('scrim').classList.remove('on');
 var target=sheetReturnFocus;
 sheetReturnFocus=null;
 if(target&&target.isConnected&&typeof target.focus==='function')target.focus({preventScroll:true});
}
function bus(n){var l=LINES.filter(function(x){return x.n===n})[0],t=txt(l);S.sel=n;arrivals();tick();
 sheet('<div style="display:flex;gap:14px;align-items:center;margin-bottom:12px"><span class="pl">'+l.n+'</span><div><h2 style="margin:0">'+l.end+'</h2><p style="margin:0">'+l.r+'</p></div></div><b style="color:var(--mute)">'+t.t+'</b>'+
 '<div class="empty"><p style="margin:0;font-weight:700;color:var(--txt)">Recorrido pendiente de validar</p><p style="margin:6px 0 0">Todavía no hay geometría, paradas ni combinaciones verificadas para mostrar.</p></div>'+
 '<div style="display:grid;gap:10px;margin-top:16px"><button class="btn y w" data-a="follow" data-n="'+n+'">Seguir este colectivo</button><button class="btn l w" data-a="map">Ver en el mapa</button></div>')}
function sube(){sheet('<h2>Red SUBE</h2><p>Combinar colectivos, subte y tren dentro de un tiempo límite da descuento en los viajes siguientes. Las condiciones cambian, por eso las mostramos con su fuente oficial.</p><button class="btn y w" data-a="link">Ver condiciones vigentes</button>')}
function shop(){sheet('<h2>Comercios cerca de tu parada</h2><p>La adhesión de comercios todavía no está habilitada. No hay un formulario de alta ni una lista de espera activa; vamos a abrirla cuando estén listos los acuerdos y el panel de gestión.</p>')}

function plus(){sheet('<h2>Bondi+</h2><p>La suscripción todavía no está disponible. No hay precio ni beneficios activos para contratar.</p><div class="card"><div class="set"><span>Alertas<small>Se habilitarán cuando exista una fuente de datos verificada.</small></span></div><div class="set"><span>Acceso anticipado<small>Función pendiente de lanzamiento.</small></span></div><div class="set"><span>Beneficios extra<small>Se mostrarán cuando haya comercios adheridos.</small></span></div></div>')}
function ben(i){var b=BEN[i];sheet('<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><span class="pl in">'+b.n.charAt(0)+'</span><div><h2 style="margin:0">'+b.n+'</h2><p style="margin:0">'+b.d+'</p></div></div><b style="color:var(--green);font-size:19px">'+b.p+'</b><p style="margin:10px 0 14px">Mostrá este código en el local.</p><div class="blk" style="margin:0 0 14px;justify-content:center"><b style="font-size:24px;letter-spacing:.1em">'+b.c+'</b></div><button class="btn y w" data-a="copy" data-c="'+b.c+'">Copiar código</button>')}
/* ---- navegación y eventos ---- */
function go(t){S.tab=t;var m={home:'home',serv:'grid',act:'act',acc:'user'};['home','serv','act','acc'].forEach(function(k){$('s-'+k).classList.toggle('on',k===t)});
 if(t==='serv')serv();if(t==='act')actv();if(t==='acc')acc();tabs();window.scrollTo(0,0)}
function tabs(){$('tabs').innerHTML=[['home','home','Inicio'],['serv','tag','Beneficios'],['act','act','Actividad'],['acc','user','Cuenta']].map(function(t){return '<button class="'+(S.tab===t[0]?'on':'')+'" data-a="tab" data-t="'+t[0]+'" aria-label="'+t[2]+'">'+ic(t[1])+t[2]+(t[0]==='acc'&&!S.user?'<b></b>':'')+'</button>'}).join('')}
document.addEventListener('click',function(e){if(e.target.id==='scrim'){close();return}var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,d=b.dataset;
 if(a==='place'){choosePlace(+d.i)}else if(a==='tab'){close();go(d.t)}else if(a==='bus'){bus(d.n)}
 else if(a==='follow'){close();toast('Seguimiento no disponible: falta conectar una fuente GPS verificada.')}
 else if(a==='map'){close();$('map').scrollIntoView({block:'center',behavior:'smooth'})}else if(a==='locate'){locateUser()}else if(a==='theme'){var root=document.documentElement;root.dataset.theme=root.dataset.theme==='light'?'dark':'light';b.textContent=root.dataset.theme==='light'?'☾':'☀';b.setAttribute('aria-label',root.dataset.theme==='light'?'Cambiar a modo oscuro':'Cambiar a modo claro');b.title=b.getAttribute('aria-label');toast(root.dataset.theme==='light'?'Modo claro':'Modo oscuro')}
 else if(a==='up'){window.scrollTo({top:0,behavior:'smooth'})}
 else if(a==='plus'){plus()}else if(a==='brandplus'){S.plus=!S.plus;close();home();toast(S.plus?'Vista Bondi+ activada':'Vista Bondi normal')}else if(a==='ben'){ben(+d.i)}else if(a==='sub'){S.sub=d.s;actv()}else if(a==='copy'){try{navigator.clipboard.writeText(d.c).then(function(){toast('Código copiado')},function(){toast('Código: '+d.c)})}catch(x){toast('Código: '+d.c)}}else if(a==='sube'){sube()}else if(a==='shop'){shop()}
 else if(a==='stop'){sheet('<h2>'+safeText(STOP.name)+'</h2><p>'+safeText(STOP.ref)+'</p><p>La ubicación y el identificador de esta parada todavía no están verificados. No hay QR operativo.</p>')}
 else if(a==='bell'){toast('Los avisos todavía no están habilitados.')}
 else if(a==='link'){window.open('https://www.argentina.gob.ar/redsube','_blank','noopener')}
 else if(a==='toast'){toast(d.m)}
 else if(a==='priv'){sheet('<h2>Tu privacidad</h2><p>Responsable informada: Mariela Lois. Contacto: <a href="mailto:holatabora.ar@gmail.com">holatabora.ar@gmail.com</a>.</p><p>La ubicación solo se solicita cuando tocás el control de ubicación. Se usa en memoria para centrar el mapa y calcular, en este dispositivo, la distancia a las paradas publicadas. No se envía a la API de Bondi ni se guarda en una cuenta. El proveedor del mapa puede recibir solicitudes de teselas de la zona visible. Las búsquedas de lugares se envían a Photon.</p><p>El sitio utiliza Cloudflare, Esri, Photon/Komoot, jsDelivr, Google Fonts y Supabase para el catálogo. El código propio revisado no implementa cookies ni analítica; los proveedores externos pueden procesar datos técnicos conforme a sus propias políticas.</p><p><a href="/privacidad.html" target="_blank" rel="noopener">Leer política de privacidad completa</a></p><p><a href="/aviso-legal.html" target="_blank" rel="noopener">Leer aviso legal</a></p>')}
 else if(a==='fav'){sheet('<h2>Paradas favoritas</h2><p>'+(S.user?safeText(STOP.name)+' · '+safeText(STOP.id):'Ingresá para guardar tus paradas.')+'</p>')}
 else if(a==='login'){toast('El acceso con Google todavía no está conectado. No se inició ninguna sesión.')}
 else if(a==='mail'){sheet('<h2>Acceso por email</h2><p>El inicio de sesión por código todavía no está conectado. No ingreses datos personales: esta versión no envía ni verifica códigos.</p><button class="btn l w" data-a="toast" data-m="Acceso pendiente de integrar con Supabase Auth y Resend.">Entendido</button>')}
 else if(a==='sendmail'){toast('No se envió ni verificó ningún código. El acceso todavía no está conectado.')}
 else if(a==='out'){S.user=null;acc();tabs()}
 else if(a==='tg'){var k=d.k;if(k==='light'){var r=document.documentElement;r.dataset.theme=r.dataset.theme==='light'?'dark':'light';var homeTheme=document.querySelector('[data-a="theme"]');if(homeTheme){homeTheme.textContent=r.dataset.theme==='light'?'☾':'☀';homeTheme.setAttribute('aria-label',r.dataset.theme==='light'?'Cambiar a modo oscuro':'Cambiar a modo claro')}}else S[k]=!S[k];acc()}
});
var g=$('grab'),y0=0,dy=0,t0=0;
g.addEventListener('pointerdown',function(e){g.setPointerCapture(e.pointerId);y0=e.clientY;t0=Date.now();$('sheet').classList.add('drag')});
g.addEventListener('pointermove',function(e){if(!g.hasPointerCapture(e.pointerId))return;dy=Math.max(0,e.clientY-y0);$('sheet').style.transform='translate(-50%,'+dy+'px)'});
g.addEventListener('pointerup',function(){var v=dy/(Date.now()-t0+1);$('sheet').classList.remove('drag');if(dy>110||v>.6)close();else $('sheet').style.transform='';dy=0});
document.addEventListener('keydown',function(e){
 if(!$('sheet').classList.contains('on'))return;
 if(e.key==='Escape'){close();return}
 if(e.key!=='Tab')return;
 var focusable=Array.prototype.slice.call($('sheet').querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function(el){return el.getClientRects().length>0});
 if(!focusable.length){e.preventDefault();$('sheet').focus();return}
 var first=focusable[0],last=focusable[focusable.length-1];
 if(!$('sheet').contains(document.activeElement)){e.preventDefault();(e.shiftKey?last:first).focus();return}
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
/* Rotación visual de banners: no simula ETAs ni movimiento de colectivos. */
var bi=0,quiet=0;
setInterval(function(){
 if(S.tab==='home'&&Date.now()>quiet){var b=$('bn');if(b){bi=(bi+1)%3;b.scrollTo({left:bi*b.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
},5000);
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('#bn')){quiet=Date.now()+9000;var b=$('bn');bi=Math.round(b.scrollLeft/b.clientWidth)}});
home();tabs();
})();
