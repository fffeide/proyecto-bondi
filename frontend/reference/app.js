(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var IC={home:'M3 11l9-8 9 8M5 10v10h14V10',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',act:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',bell:'M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',chev:'M9 6l6 6-6 6',card:'M3 6h18v12H3zM3 10h18M7 15h4',store:'M4 9l2-5h12l2 5M4 9v11h16V9M4 9c0 2 2 3 4 3s4-1 4-3c0 2 2 3 4 3s4-1 4-3M10 20v-5h4v5',help:'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17h.01',heart:'M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z',inbox:'M3 6h18v12H3zM3 7l9 6 9-6',lock:'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3',tag:'M3 12l9-9h8v8l-9 9zM15 9h.01',bus:'M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3'};
var ic=function(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>'};
var norm=function(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()};

/* ---- datos ---- */
var STOP={id:'VM-0001',name:'Av. Mitre y Laprida',ref:'Frente a Aquiles · Villa Martelli'};
var LINES=[
 {n:'67',end:'Constitución',ram:'Ramal Constitución',r:'Ramal Constitución',eta:210,src:'live',sub:'Subte C y trenes en Constitución',path:[[342,170],[180,170]]},
 {n:'161',end:'Plaza Italia',ram:'Ramal B · por Martelli',r:'Ramal B · Plaza Italia por Martelli',eta:420,src:'est',sub:'Subte D en Plaza Italia',path:[[18,170],[180,170]]}];
var PTS=10;
var BEN=[{n:'Helados Polo',d:'Heladería',p:'10% OFF',b:'10% OFF',c:'POLO10'},{n:'Doña Rosa',d:'Panadería',p:'2x1 en medialunas',b:'2x1',c:'ROSA2X1'},{n:'Natatorio Delta',d:'Natación',p:'Clase de prueba gratis',b:'Gratis',c:'DELTA1'},{n:'Café del Puente',d:'Cafetería',p:'15% OFF en café + tostada',b:'15% OFF',c:'PUENTE15'}];
var RK=[['Lucía M.',240],['Tomás R.',190],['Mica G.',170],['Nico P.',120],['Sofi A.',90]];
var S={tab:'home',sel:null,user:null,notif:true,share:false,act:[],sub:'v',pts:0};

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
 $('s-home').innerHTML='<div class="top"><button class="loc" data-a="stop"><i></i>'+STOP.name+ic('chev')+'</button><button class="bell" data-a="bell">'+ic('bell')+'Avisos</button></div>'+
 '<div class="wm">bondi<b>.</b></div>'+
 '<div class="search">'+ic('search')+'<input id="q" placeholder="¿A dónde vas?" aria-label="Destino" autocomplete="off"></div>'+
 '<section class="card" id="arr" aria-label="Colectivos de tu parada"></section>'+
 '<div class="bn" id="bn" aria-label="Novedades"><div class="sl y"><div><h3>Bondi+: alertas y acceso anticipado</h3><button class="btn" data-a="plus">Conocer · US$0,99</button></div>'+ill('plus')+'</div>'+
 '<div class="sl b"><div><h3>Colectivo + subte, pagá menos</h3><button class="btn" data-a="link">Ver Red SUBE</button></div>'+ill('card')+'</div>'+
 '<div class="sl g"><div><h3>¿Tenés un comercio cerca?</h3><button class="btn" data-a="shop">Sumalo a la parada</button></div>'+ill('store')+'</div></div><div class="dots" id="dots"><i class="on"></i><i></i><i></i></div>'+
 '<div class="h">Para vos <button class="circ" data-a="tab" data-t="serv" aria-label="Ver todos">'+ic('chev')+'</button></div>'+
 '<div class="rail">'+promos()+'</div>'+
 '<div class="h">Tu parada</div><div class="mapw" id="mapw"><span class="chip">Demo</span>'+mapSVG()+'</div>';
 arrivals();tick();
 $('q').addEventListener('keydown',function(e){if(e.key!=='Enter')return;var s=norm(this.value);if(s.length<3)return;
  var l=LINES.filter(function(x){return norm(x.end+' '+x.r).indexOf(s)>-1})[0];
  if(l){S.sel=l.n;arrivals();tick();$('mapw').scrollIntoView({block:'center',behavior:'smooth'})}else toast('Ese destino no está en las líneas de esta parada')});
 var bn=$('bn'),dots=$('dots').children;bn.addEventListener('scroll',function(){var i=Math.round(bn.scrollLeft/bn.clientWidth);for(var k=0;k<3;k++)dots[k].className=k===i?'on':''})}

/* ---- Beneficios / Actividad / Cuenta ---- */
function serv(){var h='<h1 class="big">Beneficios</h1><div class="h" style="margin-top:0">Para tus viajes</div><button class="blk" data-a="link" style="margin-top:0"><div><b>Red SUBE</b><span>Combiná y pagá menos. Trámite y condiciones en la web oficial.</span></div>'+ic('chev')+'</button><div class="h">Comercios cerca de tu parada</div><div class="card">';
 BEN.forEach(function(b,i){h+='<button class="ar" data-a="ben" data-i="'+i+'"><span class="pl in">'+b.n.charAt(0)+'</span><span class="at"><b>'+b.n+'</b><span>'+b.d+'</span><em class="live">'+b.p+'</em></span>'+ic('chev')+'</button>'});
 $('s-serv').innerHTML=h+'</div>'}
function actv(){var list=RK.concat([['Vos',S.pts]]).sort(function(a,b){return b[1]-a[1]}),pos=list.map(function(x){return x[0]}).indexOf('Vos')+1;
 var h='<h1 class="big">Actividad</h1><div class="blk" style="margin-top:0"><div><span>Tus puntos</span><b style="font-size:32px">'+S.pts+'</b></div><span style="text-align:right">+'+PTS+' por cada viaje<br>Puesto '+pos+'.º</span></div>'+
 '<div class="seg"><button class="'+(S.sub==='v'?'on':'')+'" data-a="sub" data-s="v">Viajes</button><button class="'+(S.sub==='r'?'on':'')+'" data-a="sub" data-s="r">Ranking</button></div>';
 if(S.sub==='r')h+='<div class="card">'+list.map(function(x,i){return '<div class="ar'+(x[0]==='Vos'?' sel':'')+'"><span class="pl in">'+(i+1)+'</span><span class="at"><b>'+x[0]+'</b></span><b style="font-size:16px">'+x[1]+' pts</b></div>'}).join('')+'</div><p style="color:var(--mute);font-size:13px;margin:10px 4px">Ranking de viajeros. Se suma un punto por cada viaje, sin hacer nada más.</p>';
 else if(!S.act.length)h+='<div class="empty">'+ic('act')+'<p style="margin:0;font-size:17px;color:var(--txt);font-weight:700">Todavía no hay viajes</p><p style="margin:6px 0 0">Seguí un colectivo y sumá puntos.</p></div>';
 else S.act.forEach(function(a){h+='<div class="act"><div class="dt">'+a.d+'</div><div class="ac"><span class="pl'+(a.n.length>2?' t':'')+'">'+a.n+'</span><div><b>'+a.end+'</b><span>'+a.h+' · +'+PTS+' pts</span></div></div></div>'});
 $('s-act').innerHTML=h}
function acc(){var u=S.user,h='';
 if(!u)h+='<h1 class="big">Registrate</h1><p style="color:var(--mute);margin:-6px 0 16px">Guardá tus puntos y tus viajes.</p><div style="display:grid;gap:10px"><button class="btn w" data-a="login">Continuar con Google</button><button class="btn l w" data-a="mail">Continuar con email</button></div><p style="text-align:center;color:var(--mute);font-size:12px;margin:12px 0 4px">¿Ya tenés cuenta? <button style="display:inline;text-decoration:underline" data-a="mail">Iniciá sesión</button></p>';
 else h+='<div class="top" style="margin-top:22px"><h1 class="big" style="margin:0">'+u.name+'</h1><div class="av">'+ic('user')+'</div></div>';
 h+='<button class="blk" data-a="plus"><div><b>Bondi+</b><span>Alertas y acceso anticipado · US$0,99</span></div>'+ic('chev')+'</button><button class="blk" data-a="priv"><div><b>Tu privacidad</b><span>Qué guardamos y qué no</span></div>'+ic('lock')+'</button>'+
 '<div class="blk"><span>Viajes seguidos</span><b style="font-size:24px">'+S.act.length+'</b></div><div class="blk"><span>Puntos</span><b style="font-size:24px">'+S.pts+'</b></div>';
 var T=function(k,t,s,on){return '<div class="set"><span>'+t+'<small>'+s+'</small></span><button class="sw" role="switch" aria-checked="'+on+'" aria-label="'+t+'" data-a="tg" data-k="'+k+'"></button></div>'};
 h+='<div class="h">Configuración</div><div class="card">'+T('light','Modo claro','Cambia el aspecto de la app',document.documentElement.dataset.theme==='light')+T('notif','Avisos de tu línea','Solo del colectivo que seguís',S.notif)+T('share','Compartir ubicación en el viaje','Apagado. Solo con la app abierta',S.share)+'</div>'+(u?'<button class="btn l w" style="margin-top:16px" data-a="out">Cerrar sesión</button>':'');
 $('s-acc').innerHTML=h}

/* ---- sheets ---- */
function sheet(h){$('sb').innerHTML=h;$('sheet').classList.add('on');$('scrim').classList.add('on')}
function close(){$('sheet').classList.remove('on','drag');$('sheet').style.transform='';$('scrim').classList.remove('on')}
function bus(n){var l=LINES.filter(function(x){return x.n===n})[0],t=txt(l);S.sel=n;arrivals();tick();
 sheet('<div style="display:flex;gap:14px;align-items:center;margin-bottom:12px"><span class="pl">'+l.n+'</span><div><h2 style="margin:0">'+l.end+'</h2><p style="margin:0">'+l.r+'</p></div></div><b style="color:var(--'+(t.k==='live'?'green':t.k==='est'?'txt':'mute')+')">'+t.t+'</b>'+
 '<div class="strip"><i class="me"></i><s></s><i></i><s></s><i></i><s></s><i class="end"></i></div><div style="display:flex;justify-content:space-between;color:var(--mute);font-size:14px"><span>Tu parada</span><span>'+l.end+'</span></div>'+
 '<div class="blk"><div><b>Conexión</b><span>'+(l.sub||'Esta línea no conecta con subte en su recorrido.')+'</span></div></div>'+
 '<div style="display:grid;gap:10px;margin-top:16px"><button class="btn y w" data-a="follow" data-n="'+n+'">Seguir este colectivo</button><button class="btn l w" data-a="map">Ver en el mapa</button></div>')}
function sube(){sheet('<h2>Red SUBE</h2><p>Combinar colectivos, subte y tren dentro de un tiempo límite da descuento en los viajes siguientes. Las condiciones cambian, por eso las mostramos con su fuente oficial.</p><button class="btn y w" data-a="link">Ver condiciones vigentes</button>')}
function shop(){sheet('<h2>Comercios cerca de tu parada</h2><p>Todavía no hay comercios sumados. Cuando los haya, sus descuentos aparecen acá y en “Para vos”.</p><button class="btn y w" data-a="toast" data-m="Gracias, te avisamos cuando abramos">Quiero sumar mi comercio</button>')}

function plus(){sheet('<h2>Bondi+</h2><p>US$0,99 por mes.</p><div class="card"><div class="set"><span>Alertas<small>Te avisamos cuando tu colectivo está por llegar</small></span></div><div class="set"><span>Acceso anticipado<small>Probá las funciones nuevas antes que nadie</small></span></div><div class="set"><span>Beneficios extra<small>Promos exclusivas en comercios</small></span></div></div><button class="btn y w" style="margin-top:16px" data-a="toast" data-m="Bondi+ llega pronto">Probar Bondi+</button>')}
function ben(i){var b=BEN[i];sheet('<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><span class="pl in">'+b.n.charAt(0)+'</span><div><h2 style="margin:0">'+b.n+'</h2><p style="margin:0">'+b.d+'</p></div></div><b style="color:var(--green);font-size:19px">'+b.p+'</b><p style="margin:10px 0 14px">Mostrá este código en el local.</p><div class="blk" style="margin:0 0 14px;justify-content:center"><b style="font-size:24px;letter-spacing:.1em">'+b.c+'</b></div><button class="btn y w" data-a="copy" data-c="'+b.c+'">Copiar código</button>')}
/* ---- navegación y eventos ---- */
function go(t){S.tab=t;var m={home:'home',serv:'grid',act:'act',acc:'user'};['home','serv','act','acc'].forEach(function(k){$('s-'+k).classList.toggle('on',k===t)});
 if(t==='serv')serv();if(t==='act')actv();if(t==='acc')acc();tabs();window.scrollTo(0,0)}
function tabs(){$('tabs').innerHTML=[['home','home','Inicio'],['serv','tag','Beneficios'],['act','act','Actividad'],['acc','user','Cuenta']].map(function(t){return '<button class="'+(S.tab===t[0]?'on':'')+'" data-a="tab" data-t="'+t[0]+'" aria-label="'+t[2]+'">'+ic(t[1])+t[2]+(t[0]==='acc'&&!S.user?'<b></b>':'')+'</button>'}).join('')}
document.addEventListener('click',function(e){if(e.target.id==='scrim'){close();return}var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,d=b.dataset;
 if(a==='tab'){close();go(d.t)}else if(a==='bus'){bus(d.n)}
 else if(a==='follow'){var l=LINES.filter(function(x){return x.n===d.n})[0],n=new Date();S.act.unshift({n:l.n,end:l.end,d:n.getDate()+' '+['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][n.getMonth()],h:('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2)});close();S.pts+=PTS;toast('Siguiendo el '+l.n+' · +'+PTS+' puntos')}
 else if(a==='map'){close();$('mapw').scrollIntoView({block:'center',behavior:'smooth'})}
 else if(a==='up'){window.scrollTo({top:0,behavior:'smooth'})}
 else if(a==='plus'){plus()}else if(a==='ben'){ben(+d.i)}else if(a==='sub'){S.sub=d.s;actv()}else if(a==='copy'){try{navigator.clipboard.writeText(d.c).then(function(){toast('Código copiado')},function(){toast('Código: '+d.c)})}catch(x){toast('Código: '+d.c)}}else if(a==='sube'){sube()}else if(a==='shop'){shop()}
 else if(a==='stop'){sheet('<h2>'+STOP.name+'</h2><p>'+STOP.ref+' · Parada '+STOP.id+'</p><p>Para cambiar de parada, escaneá el QR del cartel de otra parada.</p>')}
 else if(a==='bell'){toast('No hay avisos nuevos')}
 else if(a==='link'){window.open('https://www.argentina.gob.ar/redsube','_blank','noopener')}
 else if(a==='toast'){toast(d.m)}
 else if(a==='priv'){sheet('<h2>Tu privacidad</h2><p>No guardamos tu ubicación ni tus recorridos. Para ver horarios y reportar no hace falta cuenta. Si compartís ubicación en un viaje, es solo con la app abierta y lo podés apagar cuando quieras.</p>')}
 else if(a==='fav'){sheet('<h2>Paradas favoritas</h2><p>'+(S.user?STOP.name+' · '+STOP.id:'Ingresá para guardar tus paradas.')+'</p>')}
 else if(a==='login'){S.user={name:'Vecino',email:'vos@mail.com'};acc();tabs();toast('Sesión iniciada')}
 else if(a==='mail'){sheet('<h2>Tu email</h2><div class="search" style="min-height:56px"><input id="em" type="email" placeholder="vos@mail.com" aria-label="Email"></div><button class="btn y w" data-a="sendmail">Enviar código</button>')}
 else if(a==='sendmail'){var v=$('em').value||'vos@mail.com';S.user={name:v.split('@')[0]||'Vecino',email:v};close();acc();tabs();toast('Código verificado')}
 else if(a==='out'){S.user=null;acc();tabs()}
 else if(a==='tg'){var k=d.k;if(k==='light'){var r=document.documentElement;r.dataset.theme=r.dataset.theme==='light'?'dark':'light'}else S[k]=!S[k];acc()}
});
var g=$('grab'),y0=0,dy=0,t0=0;
g.addEventListener('pointerdown',function(e){g.setPointerCapture(e.pointerId);y0=e.clientY;t0=Date.now();$('sheet').classList.add('drag')});
g.addEventListener('pointermove',function(e){if(!g.hasPointerCapture(e.pointerId))return;dy=Math.max(0,e.clientY-y0);$('sheet').style.transform='translate(-50%,'+dy+'px)'});
g.addEventListener('pointerup',function(){var v=dy/(Date.now()-t0+1);$('sheet').classList.remove('drag');if(dy>110||v>.6)close();else $('sheet').style.transform='';dy=0});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
/* reloj: cuenta regresiva y banners */
var tk=0,bi=0,quiet=0;
setInterval(function(){tk++;LINES.forEach(function(l){if(l.eta==null)return;l.eta-=1;if(l.eta<-20)l.eta=600+Math.floor(Math.random()*900)});
 if(S.tab==='home'){tick();if(tk%5===0)arrivals()}
 if(tk%5===0&&S.tab==='home'&&Date.now()>quiet){var b=$('bn');if(b){bi=(bi+1)%3;b.scrollTo({left:bi*b.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}},1000);
document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('#bn')){quiet=Date.now()+9000;var b=$('bn');bi=Math.round(b.scrollLeft/b.clientWidth)}});
home();tabs();
})();
