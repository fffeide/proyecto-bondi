const PAGE = String.raw`<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#10231d">
  <meta name="description" content="Proyecto Bondi: información clara para esperar el colectivo. Preview del piloto en Laprida, Villa Martelli.">
  <title>Proyecto Bondi — Tu parada, más clara</title>
  <style>
    :root{color-scheme:dark;--bg:#0b1512;--panel:#13231d;--panel2:#192c24;--line:#294237;--text:#f2f5ed;--muted:#a5b6aa;--lime:#c6f36a;--mint:#86d8ad;--amber:#f2c879;--max:1120px}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:radial-gradient(ellipse at 85% 4%,#203a2b 0,transparent 36%),var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.5}
    a{color:inherit}button{font:inherit}.wrap{width:min(var(--max),calc(100% - 40px));margin:auto}.top{height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff13}.brand{display:flex;align-items:center;gap:12px;text-decoration:none;font-weight:750;letter-spacing:-.03em}.mark{width:36px;height:36px;border-radius:12px;background:var(--lime);display:grid;place-items:center;color:#102018;font-size:20px;font-weight:900}.brand small{display:block;color:var(--muted);font-size:10px;letter-spacing:.13em;text-transform:uppercase;font-weight:650}.nav{display:flex;gap:25px;align-items:center;color:var(--muted);font-size:13px}.nav a{text-decoration:none}.nav a:hover{color:var(--lime)}.preview{border:1px solid #d5ef9d55;color:var(--lime);padding:7px 11px;border-radius:99px;font-size:11px;font-weight:750;letter-spacing:.08em;text-transform:uppercase}
    .hero{padding:82px 0 64px;display:grid;grid-template-columns:1.1fr .9fr;gap:55px;align-items:center}.eyebrow{display:flex;align-items:center;gap:9px;color:var(--lime);font-size:12px;font-weight:750;letter-spacing:.14em;text-transform:uppercase}.dot{width:7px;height:7px;border-radius:50%;background:var(--lime);box-shadow:0 0 14px #c6f36a88}.hero h1{font-size:clamp(42px,6vw,72px);line-height:.99;letter-spacing:-.065em;margin:20px 0 22px;max-width:660px}.hero h1 em{font-style:normal;color:var(--lime)}.lead{color:#bac9bd;font-size:17px;max-width:540px;line-height:1.7}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:12px;padding:13px 18px;text-decoration:none;font-size:13px;font-weight:750;border:1px solid var(--line)}.btn.primary{background:var(--lime);color:#142018;border-color:var(--lime)}.btn.secondary{color:var(--text);background:#ffffff08}.fine{color:#809589;font-size:11px;margin-top:18px}
    .status-card{background:linear-gradient(150deg,#1c3328,#12221b);border:1px solid #45604d;border-radius:24px;padding:24px;box-shadow:0 28px 80px #0005;position:relative;overflow:hidden}.status-card:after{content:"";position:absolute;width:210px;height:210px;border:1px solid #c6f36a22;border-radius:50%;right:-80px;top:-95px;box-shadow:0 0 0 25px #c6f36a08,0 0 0 55px #c6f36a05}.card-head{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12px;color:var(--muted)}.pill{border-radius:99px;padding:6px 9px;background:#f2c87918;color:var(--amber);font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.stop-name{font-size:28px;font-weight:780;letter-spacing:-.04em;margin:24px 0 2px}.sub{font-size:12px;color:var(--muted)}.route-row{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #ffffff17;padding:15px 0;margin-top:16px}.route-left{display:flex;align-items:center;gap:12px}.route-number{width:43px;height:38px;display:grid;place-items:center;border-radius:10px;background:#263e30;color:var(--lime);font-weight:850;font-size:16px}.route-label{font-size:13px;font-weight:700}.route-meta{font-size:11px;color:var(--muted)}.state{font-size:10px;color:var(--amber);text-align:right}.card-foot{border-top:1px solid #ffffff17;padding-top:15px;color:#a6b7aa;font-size:11px;display:flex;gap:8px;align-items:flex-start}.info{font-size:16px;color:var(--lime);line-height:1}
    .section{padding:64px 0;border-top:1px solid #ffffff12}.section-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:28px}.kicker{color:var(--lime);font-size:11px;text-transform:uppercase;letter-spacing:.15em;font-weight:800}.section h2{font-size:clamp(28px,4vw,42px);letter-spacing:-.05em;line-height:1.05;margin:10px 0 0}.section-intro{max-width:400px;color:var(--muted);font-size:13px}
    .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.step{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:22px}.step-no{font-size:11px;color:var(--lime);font-weight:850;letter-spacing:.12em}.step h3{font-size:17px;margin:19px 0 8px;letter-spacing:-.02em}.step p{font-size:13px;color:var(--muted);margin:0;line-height:1.65}
    .corridor{display:grid;grid-template-columns:1fr 1fr;gap:18px}.corridor-main{background:var(--panel2);border:1px solid var(--line);border-radius:20px;padding:25px}.corridor-main h3{font-size:22px;margin:12px 0 6px;letter-spacing:-.04em}.corridor-main p{color:var(--muted);font-size:13px;max-width:460px}.tagline{display:inline-block;border:1px solid #c6f36a55;color:var(--lime);padding:6px 9px;border-radius:99px;font-size:10px;text-transform:uppercase;letter-spacing:.09em;font-weight:800}.route-list{display:grid;gap:10px}.route-item{display:flex;align-items:center;gap:14px;background:var(--panel);border:1px solid var(--line);border-radius:15px;padding:15px}.route-item strong{font-size:16px;color:var(--lime)}.route-item span{display:block;font-size:12px;color:var(--muted)}.route-item .pending{margin-left:auto;font-size:10px;color:var(--amber);text-align:right}
    .honest{display:grid;grid-template-columns:36px 1fr;gap:15px;padding:20px;border:1px solid #d6b56b55;background:#f2c8790b;border-radius:16px;margin-top:18px}.honest .symbol{width:32px;height:32px;border-radius:10px;background:#f2c87920;color:var(--amber);display:grid;place-items:center;font-weight:900}.honest strong{font-size:13px}.honest p{margin:5px 0 0;color:var(--muted);font-size:12px}
    .bottom{padding:38px 0 50px;border-top:1px solid #ffffff12;display:flex;justify-content:space-between;gap:20px;align-items:center;color:var(--muted);font-size:11px}.bottom strong{color:var(--text)}.bottom a{color:var(--lime);text-decoration:none}
    @media(max-width:760px){.wrap{width:min(100% - 30px,var(--max))}.nav{display:none}.hero{grid-template-columns:1fr;gap:34px;padding:58px 0 48px}.hero h1{font-size:clamp(43px,13vw,62px)}.lead{font-size:15px}.status-card{padding:20px}.section{padding:48px 0}.section-head{display:block}.section-intro{margin-top:14px}.steps{grid-template-columns:1fr}.step{padding:19px}.corridor{grid-template-columns:1fr}.bottom{align-items:flex-start;flex-direction:column}.preview{font-size:9px}}
  </style>
</head>
<body>
<header class="wrap top" id="top">
  <a class="brand" href="#" aria-label="Proyecto Bondi, inicio"><span class="mark">↗</span><span>proyecto bondi<small>movilidad más clara · by tábora</small></span></a>
  <nav class="nav" aria-label="Navegación"><a href="#como-funciona">Cómo funciona</a><a href="#piloto">El piloto</a><a href="#datos">Datos</a></nav>
  <span class="preview">Preview · no operativo</span>
</header>
<main>
  <section class="wrap hero">
    <div>
      <div class="eyebrow"><span class="dot"></span> Una forma más clara de esperar</div>
      <h1>Tu parada.<br><em>Menos dudas.</em></h1>
      <p class="lead">Escaneás un QR en la parada y encontrás la información del colectivo en un solo lugar. Sin bajar una app. Sin vueltas.</p>
      <div class="actions"><a class="btn primary" href="#piloto">Conocer el piloto <span aria-hidden="true">↗</span></a><a class="btn secondary" href="#como-funciona">Cómo funciona</a></div>
      <p class="fine">Estamos construyendo y validando la información antes de ponerla en la calle.</p>
    </div>
    <aside class="status-card" aria-label="Ejemplo de información de una parada">
      <div class="card-head"><span>VISTA DE PARADA · DEMOSTRACIÓN</span><span class="pill">Datos en validación</span></div>
      <div class="stop-name">Laprida</div><div class="sub">Villa Martelli · Vicente López</div>
      <div class="route-row"><div class="route-left"><div class="route-number">67</div><div><div class="route-label">Línea candidata</div><div class="route-meta">Servicio y parada por confirmar</div></div></div><div class="state">Sin ETA<br>verificada</div></div>
      <div class="route-row"><div class="route-left"><div class="route-number">161</div><div><div class="route-label">Línea candidata</div><div class="route-meta">Servicio y parada por confirmar</div></div></div><div class="state">Sin ETA<br>verificada</div></div>
      <div class="card-foot"><span class="info">ⓘ</span><span>Esta vista es ilustrativa. No representa una parada física confirmada ni publica horarios o llegadas inventadas.</span></div>
    </aside>
  </section>
  <section class="section" id="como-funciona">
    <div class="wrap">
      <div class="section-head"><div><div class="kicker">Simple desde el primer toque</div><h2>La información,<br>más cerca.</h2></div><p class="section-intro">La idea es que cualquier persona pueda consultar lo necesario desde el celular, incluso si no usa apps de transporte.</p></div>
      <div class="steps">
        <article class="step"><div class="step-no">01 / ESCANEÁ</div><h3>Apuntá la cámara</h3><p>Un QR identifica una parada física. No necesitás crear una cuenta ni instalar nada.</p></article>
        <article class="step"><div class="step-no">02 / CONSULTÁ</div><h3>Encontrá tu línea</h3><p>La página reúne las líneas y los sentidos que realmente paran en ese punto, con la fuente de cada dato.</p></article>
        <article class="step"><div class="step-no">03 / DECIDÍ</div><h3>Esperá con contexto</h3><p>Cuando haya información confiable, vas a poder distinguir horarios programados, datos en vivo y reportes.</p></article>
      </div>
    </div>
  </section>
  <section class="section" id="piloto">
    <div class="wrap">
      <div class="section-head"><div><div class="kicker">Primer corredor</div><h2>Empezamos por<br>Laprida.</h2></div><p class="section-intro">Un piloto acotado para hacer bien lo importante: identificar cada parada, verificar sus líneas y publicar solo información respaldada.</p></div>
      <div class="corridor">
        <div class="corridor-main"><span class="tagline">Zona de estudio</span><h3>Francisco Narciso de Laprida</h3><p>Villa Martelli, partido de Vicente López. El relevamiento comprende toda la calle Laprida dentro de la localidad.</p><p><strong>Estado:</strong> investigación documental. El inventario físico y los permisos todavía están pendientes.</p></div>
        <div class="route-list" aria-label="Líneas en investigación">
          <div class="route-item"><strong>67</strong><div>Línea en investigación<span>Recorrido y paradas actuales por confirmar</span></div><span class="pending">PENDIENTE</span></div>
          <div class="route-item"><strong>161</strong><div>Línea en investigación<span>Recorrido y paradas actuales por confirmar</span></div><span class="pending">PENDIENTE</span></div>
          <div class="route-item"><strong>—</strong><div>Otras líneas<span>Se incorporan solo con evidencia verificable</span></div><span class="pending">SIN CONFIRMAR</span></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="datos">
    <div class="wrap">
      <div class="section-head"><div><div class="kicker">Primero, la confianza</div><h2>Si no está verificado,<br>no lo inventamos.</h2></div><p class="section-intro">Un horario viejo o un colectivo fantasma no ayudan a nadie. Preferimos mostrar menos información antes que mostrarla mal.</p></div>
      <div class="honest"><div class="symbol">!</div><div><strong>Esta preview no brinda información operativa de colectivos.</strong><p>No hay horarios, ubicaciones de paradas, frecuencias ni posiciones GPS validadas para mostrar todavía. Las etiquetas “en vivo” se habilitarán únicamente cuando la cobertura y la frescura de los datos estén comprobadas.</p></div></div>
    </div>
  </section>
</main>
<footer class="wrap bottom"><div><strong>Proyecto Bondi</strong> · by Tábora<br>Una preview de desarrollo. No es un servicio oficial de transporte.</div><div>Hecho para probar la experiencia, con datos reales solo cuando estén verificados. <a href="#top">Volver arriba ↑</a></div></footer>
</body>
</html>`;
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, app: "proyecto-bondi", environment: "preview", data_status: "not_operational" }, {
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
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        "Content-Security-Policy": "default-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
      }
    });
  }
};
