(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var ICONS = {
    home: 'M3 11l9-8 9 8M5 10v10h14V10',
    benefits: 'M3 6h18v12H3zM3 10h18M7 15h4',
    activity: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    account: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
    search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
    chevron: 'M9 6l6 6-6 6',
    lock: 'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3'
  };
  var icon = function (name) {
    return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[name] + '"/></svg>';
  };
  var escapeHtml = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  };
  var state = { tab: 'home', stops: [], theme: 'dark', loading: false, message: '' };
  try {
    var savedTheme = localStorage.getItem('bondi-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') state.theme = savedTheme;
  } catch (_) {}
  document.documentElement.dataset.theme = state.theme;

  var toastTimer;
  function toast(message) {
    var node = $('toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { node.classList.remove('on'); }, 2600);
  }

  function emptyState(title, message) {
    return '<div class="empty">' + icon('search') +
      '<p style="margin:0;font-size:17px;color:var(--txt);font-weight:700">' + escapeHtml(title) + '</p>' +
      '<p style="margin:7px 0 0">' + escapeHtml(message) + '</p></div>';
  }

  function renderTabs() {
    var tabs = [
      ['home', 'home', 'Inicio'],
      ['benefits', 'benefits', 'Beneficios'],
      ['activity', 'activity', 'Actividad'],
      ['account', 'account', 'Cuenta']
    ];
    $('tabs').innerHTML = tabs.map(function (item) {
      return '<button class="' + (state.tab === item[0] ? 'on' : '') +
        '" data-action="tab" data-tab="' + item[0] + '" aria-current="' +
        (state.tab === item[0] ? 'page' : 'false') + '">' +
        icon(item[1]) + item[2] + '</button>';
    }).join('');
  }

  function renderStops(message) {
    var container = $('arr');
    if (!container) return;
    if (state.loading) {
      container.innerHTML = emptyState('Buscando paradas…', 'Consultando el catálogo publicado.');
      return;
    }
    if (!state.stops.length) {
      container.innerHTML = emptyState(
        'Todavía no hay paradas verificadas',
        message || state.message || 'Las paradas de Laprida se están revisando con datos comunitarios de OpenStreetMap. Publicaremos solo las verificadas.'
      );
      return;
    }
    container.innerHTML = state.stops.map(function (stop, index) {
      var name = stop.name || stop.stop_name || stop.stop_name_es || stop.id || stop.stop_id || 'Parada';
      var detail = stop.description || stop.reference || stop.stop_desc || 'Parada publicada';
      return '<button class="ar" data-action="stop" data-index="' + index + '">' +
        '<span class="pl in">' + icon('search') + '</span>' +
        '<span class="at"><b>' + escapeHtml(name) + '</b><span>' + escapeHtml(detail) +
        '</span></span>' + icon('chevron') + '</button>';
    }).join('');
  }

  async function loadStops(query) {
    state.loading = true;
    state.message = '';
    renderStops();
    try {
      var url = '/api/stops';
      if (query) url += '?q=' + encodeURIComponent(query);
      var response = await fetch(url, { method: 'GET', headers: { Accept: 'application/json' } });
      var payload = await response.json().catch(function () { return {}; });
      if (!response.ok || payload.available === false) {
        state.stops = [];
        state.message = payload.message || 'El catálogo de paradas verificadas todavía no está disponible.';
        renderStops();
        return;
      }
      state.stops = Array.isArray(payload.stops) ? payload.stops.filter(function (item) { return item && typeof item === 'object'; }) : [];
      state.message = payload.message || '';
      renderStops();
    } catch (_) {
      state.stops = [];
      state.message = 'No se pudo conectar con el servicio. Probá de nuevo más tarde.';
      renderStops();
    } finally {
      state.loading = false;
      renderStops();
    }
  }

  function renderHome() {
    $('s-home').innerHTML =
      '<div class="top"><div class="loc" aria-label="Zona piloto">Piloto · calle Laprida</div>' +
      '<button class="bell" data-action="privacy">' + icon('lock') + 'Privacidad</button></div>' +
      '<div class="wm">bondi<b>.</b></div>' +
      '<form class="search" id="searchForm">' + icon('search') +
      '<input id="searchInput" type="search" placeholder="Buscá una parada o línea" aria-label="Buscar parada o línea" autocomplete="off">' +
      '<button class="btn" type="submit">Buscar</button></form>' +
      '<div class="h">Paradas verificadas</div>' +
      '<section class="card" id="arr" aria-live="polite"></section>' +
      '<div class="h">Mapa</div>' +
      '<div class="mapw"><div class="map-empty"><strong>Mapa no disponible todavía</strong>' +
      '<span>Se mostrará cuando tengamos paradas y cartografía verificadas para el corredor.</span></div></div>' +
      '<div class="h">Información del piloto</div>' +
      '<div class="blk"><div><b>Villa Martelli · Laprida</b>' +
      '<span>Estamos preparando el catálogo oficial de paradas y recorridos.</span></div></div>';
    $('searchForm').addEventListener('submit', function (event) {
      event.preventDefault();
      loadStops(($('searchInput').value || '').trim());
    });
    loadStops('');
  }

  function renderBenefits() {
    $('s-serv').innerHTML =
      '<h1 class="big">Beneficios</h1>' +
      emptyState('Todavía no hay beneficios activos', 'Los comercios y promociones aparecerán cuando existan acuerdos reales y campañas aprobadas.') +
      '<div class="blk"><div><b>Red SUBE</b><span>Consultá las condiciones oficiales de combinación de viajes.</span></div>' +
      '<button class="btn l" data-action="redsube">Ver</button></div>';
  }

  function renderActivity() {
    $('s-act').innerHTML =
      '<h1 class="big">Actividad</h1>' +
      emptyState('Todavía no hay actividad', 'Los viajes, reportes y puntos no están habilitados. No sumamos puntos ficticios.');
  }

  function renderAccount() {
    $('s-acc').innerHTML =
      '<h1 class="big">Cuenta</h1>' +
      '<div class="blk"><div><b>Consulta sin registro</b>' +
      '<span>Para consultar información de paradas no necesitás crear una cuenta.</span></div></div>' +
      '<div class="empty-card"><strong>Acceso todavía no habilitado</strong>' +
      '<p>El inicio de sesión se activará cuando la autenticación real esté configurada y probada. No vamos a simular un registro.</p></div>' +
      '<div class="h">Preferencias</div>' +
      '<div class="card"><div class="set"><span>Modo claro / oscuro<small>Se guarda solo en este dispositivo.</small></span>' +
      '<button class="sw" role="switch" aria-checked="' + (state.theme === 'light') +
      '" aria-label="Cambiar tema" data-action="theme"></button></div></div>' +
      '<button class="blk" data-action="privacy"><div><b>Privacidad</b><span>Qué hace y qué no hace esta versión.</span></div>' + icon('lock') + '</button>';
  }

  function renderAll() {
    renderHome();
    renderBenefits();
    renderActivity();
    renderAccount();
    renderTabs();
  }

  function go(tab) {
    state.tab = tab;
    ['home', 'serv', 'act', 'acc'].forEach(function (key) {
      $('s-' + key).classList.toggle('on', key === tabMap[tab]);
    });
    renderTabs();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  var tabMap = { home: 'home', benefits: 'serv', activity: 'act', account: 'acc' };

  function openSheet(title, body) {
    $('sb').innerHTML = '<h2>' + escapeHtml(title) + '</h2>' + body;
    $('sheet').classList.add('on');
    $('scrim').classList.add('on');
  }
  function closeSheet() {
    $('sheet').classList.remove('on', 'drag');
    $('sheet').style.transform = '';
    $('scrim').classList.remove('on');
  }

  document.addEventListener('click', function (event) {
    if (event.target.id === 'scrim') { closeSheet(); return; }
    var button = event.target.closest('[data-action]');
    if (!button) return;
    var action = button.dataset.action;
    if (action === 'tab') {
      var next = button.dataset.tab;
      if (next === 'home') { state.tab = 'home'; $('s-home').classList.add('on'); $('s-serv').classList.remove('on'); $('s-act').classList.remove('on'); $('s-acc').classList.remove('on'); renderTabs(); }
      else if (next === 'benefits') { state.tab = next; $('s-home').classList.remove('on'); $('s-serv').classList.add('on'); $('s-act').classList.remove('on'); $('s-acc').classList.remove('on'); renderTabs(); }
      else if (next === 'activity') { state.tab = next; $('s-home').classList.remove('on'); $('s-serv').classList.remove('on'); $('s-act').classList.add('on'); $('s-acc').classList.remove('on'); renderTabs(); }
      else if (next === 'account') { state.tab = next; $('s-home').classList.remove('on'); $('s-serv').classList.remove('on'); $('s-act').classList.remove('on'); $('s-acc').classList.add('on'); renderTabs(); }
    } else if (action === 'theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = state.theme;
      try { localStorage.setItem('bondi-theme', state.theme); } catch (_) {}
      renderAccount();
    } else if (action === 'privacy') {
      openSheet('Privacidad', '<p>Esta preview no almacena tu ubicación continua ni tu IP para analítica. La ubicación del dispositivo no se solicita. Consultar el catálogo no requiere registro.</p>');
    } else if (action === 'redsube') {
      window.open('https://www.argentina.gob.ar/redsube', '_blank', 'noopener,noreferrer');
    } else if (action === 'stop') {
      var stop = state.stops[Number(button.dataset.index)];
      if (stop) {
        var name = stop.name || stop.stop_name || stop.stop_name_es || stop.id || stop.stop_id || 'Parada';
        openSheet(name, '<p>' + escapeHtml(stop.description || stop.reference || 'Información publicada del punto.') + '</p>');
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeSheet();
  });
  $('grab').addEventListener('click', closeSheet);
  renderAll();
})();