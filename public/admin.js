(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const state = {
    accessToken: null, refreshToken: null, user: null,
    stops: [], lines: [], links: [], paths: [], audit: [],
    stopMap: null, pathMap: null, stopMarkers: null, pathLayer: null,
    pathPoints: [], activeView: "overview"
  };
  const titles = {
    overview: ["Resumen del catálogo", "Tu base independiente de paradas y recorridos."],
    stops: ["Paradas físicas", "Cada punto tiene ubicación, lado de calle y procedencia."],
    lines: ["Líneas y ramales", "Definí los servicios que forman parte del piloto."],
    links: ["Servicios por parada", "Asociá cada parada con las líneas y sentidos que realmente la sirven."],
    paths: ["Recorridos en mapa", "Dibujá por separado ida y vuelta para cada línea o ramal."],
    audit: ["Historial de cambios", "Trazabilidad de las modificaciones del catálogo."]
  };

  const escapeHtml = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
  const labelStatus = (status) => ({
    draft: "Borrador", documentary: "Documental", field_verified: "Campo verificado",
    published: "Publicado", archived: "Archivado"
  }[status] || status || "Sin estado");
  const localDateTime = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()) +
      "T" + pad(date.getHours()) + ":" + pad(date.getMinutes());
  };
  const isoDateTime = (value) => value ? new Date(value).toISOString() : null;
  const toast = (message) => {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  async function api(path, options = {}, retried = false) {
    const headers = { Accept: "application/json", ...(options.headers || {}) };
    if (state.accessToken) headers.Authorization = "Bearer " + state.accessToken;
    if (options.body) headers["Content-Type"] = "application/json";
    const response = await fetch(path, { ...options, headers, cache: "no-store" });
    if (response.status === 401 && state.refreshToken && !retried && !path.includes("/auth/")) {
      const refreshed = await refreshSession();
      if (refreshed) return api(path, options, true);
    }
    let payload = {};
    try { payload = await response.json(); } catch (_) {}
    if (!response.ok || payload.ok === false) {
      const error = new Error(payload.message || "No se pudo completar la operación.");
      error.status = response.status;
      throw error;
    }
    return payload;
  }

  async function refreshSession() {
    try {
      const response = await fetch("/api/admin/auth/refresh", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: state.refreshToken }), cache: "no-store"
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) throw new Error("Sesión vencida");
      state.accessToken = payload.access_token;
      state.refreshToken = payload.refresh_token;
      return true;
    } catch (_) {
      clearSession();
      showLogin("La sesión venció. Ingresá de nuevo.");
      return false;
    }
  }

  function clearSession() {
    state.accessToken = null;
    state.refreshToken = null;
    state.user = null;
    $("user-label").textContent = "";
    $("logout").classList.add("hidden");
    $("admin-view").classList.add("hidden");
    $("login-view").classList.remove("hidden");
  }

  function showLogin(message = "") {
    $("login-view").classList.remove("hidden");
    $("admin-view").classList.add("hidden");
    $("login-message").textContent = message;
  }

  function showAdmin() {
    $("login-view").classList.add("hidden");
    $("admin-view").classList.remove("hidden");
    $("logout").classList.remove("hidden");
    $("user-label").textContent = state.user?.email || "Administrador";
    navigate("overview");
    loadAll().catch((error) => toast(error.message));
  }

  $("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $("email").value.trim().toLowerCase();
    $("send-code").disabled = true;
    $("login-message").textContent = "Enviando código…";
    try {
      const response = await fetch("/api/admin/auth/otp", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }), cache: "no-store"
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.message || "No se pudo enviar el código.");
      $("code-step").classList.remove("hidden");
      $("otp").focus();
      $("login-message").textContent = payload.message || "Revisá tu correo.";
    } catch (error) {
      $("login-message").textContent = error.message;
    } finally {
      $("send-code").disabled = false;
    }
  });

  $("verify-code").addEventListener("click", async () => {
    $("verify-code").disabled = true;
    $("login-message").textContent = "Verificando acceso…";
    try {
      const response = await fetch("/api/admin/auth/verify", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: $("email").value.trim().toLowerCase(), token: $("otp").value.trim() }),
        cache: "no-store"
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) throw new Error(payload.message || "No se pudo validar el código.");
      state.accessToken = payload.access_token;
      state.refreshToken = payload.refresh_token;
      state.user = payload.user;
      showAdmin();
    } catch (error) {
      $("login-message").textContent = error.message;
    } finally {
      $("verify-code").disabled = false;
    }
  });

  $("logout").addEventListener("click", async () => {
    try {
      if (state.accessToken) await fetch("/api/admin/auth/logout", { method: "POST", headers: { Authorization: "Bearer " + state.accessToken } });
    } catch (_) {}
    clearSession();
    $("login-message").textContent = "Sesión cerrada.";
  });

  function navigate(view) {
    if (!titles[view]) return;
    state.activeView = view;
    document.querySelectorAll(".view").forEach((node) => node.classList.add("hidden"));
    $("view-" + view).classList.remove("hidden");
    document.querySelectorAll(".nav-item").forEach((node) => node.classList.toggle("active", node.dataset.view === view));
    $("page-title").textContent = titles[view][0];
    $("page-description").textContent = titles[view][1];
    if (view === "stops") setTimeout(() => state.stopMap?.invalidateSize(), 80);
    if (view === "paths") setTimeout(() => state.pathMap?.invalidateSize(), 80);
  }

  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.view));
  });
  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.go));
  });

  async function loadResource(resource) {
    const payload = await api("/api/admin/catalog?resource=" + encodeURIComponent(resource));
    return payload.records || [];
  }

  async function loadAll() {
    const [stops, lines, links, paths, audit] = await Promise.all([
      loadResource("stops"), loadResource("lines"), loadResource("links"),
      loadResource("paths"), loadResource("audit")
    ]);
    state.stops = stops;
    state.lines = lines;
    state.links = links;
    state.paths = paths;
    state.audit = audit;
    renderAll();
  }

  function renderAll() {
    $("count-stops").textContent = state.stops.length;
    $("count-lines").textContent = state.lines.length;
    $("count-paths").textContent = state.paths.length;
    $("count-published").textContent = [
      ...state.stops, ...state.lines, ...state.links, ...state.paths
    ].filter((item) => item.status === "published").length;
    renderStopList();
    renderLineList();
    renderLinkList();
    renderPathList();
    renderAudit();
    renderSelects();
    renderStopMarkers();
    renderPathLayer();
  }

  function statusTag(status) {
    return '<span class="tag ' + escapeHtml(status) + '">' + escapeHtml(labelStatus(status)) + "</span>";
  }
  function editButton(resource, id) {
    return '<button class="button ghost small" data-edit="' + escapeHtml(resource) + '" data-id="' + escapeHtml(id) + '">Editar</button>';
  }

  function renderStopList() {
    const filter = ($("stop-filter")?.value || "").toLowerCase();
    const rows = state.stops.filter((stop) =>
      [stop.name, stop.street, stop.cross_street, stop.public_code].join(" ").toLowerCase().includes(filter)
    );
    $("stop-list").innerHTML = rows.length ? rows.map((stop) =>
      '<div class="record"><div class="record-main"><div class="record-title">' + escapeHtml(stop.name) + '</div><div class="record-sub">' +
      escapeHtml([stop.street, stop.cross_street].filter(Boolean).join(" y ")) + " · " +
      escapeHtml(stop.lat ?? "Sin lat.") + ", " + escapeHtml(stop.lon ?? "Sin lon.") +
      '</div></div><div class="record-actions">' + statusTag(stop.status) + editButton("stops", stop.id) + "</div></div>"
    ).join("") : '<div class="empty-state">Todavía no hay paradas. Creá la primera desde el formulario.</div>';
  }

  function renderLineList() {
    $("line-list").innerHTML = state.lines.length ? state.lines.map((line) =>
      '<div class="record"><div class="record-main"><div class="record-title">Línea ' + escapeHtml(line.code) +
      (line.branch ? " · Ramal " + escapeHtml(line.branch) : "") + '</div><div class="record-sub">' +
      escapeHtml(line.display_name) + '</div></div><div class="record-actions">' + statusTag(line.status) +
      editButton("lines", line.id) + "</div></div>"
    ).join("") : '<div class="empty-state">Todavía no hay líneas configuradas.</div>';
  }

  function renderLinkList() {
    const stopMap = new Map(state.stops.map((item) => [item.id, item]));
    const lineMap = new Map(state.lines.map((item) => [item.id, item]));
    $("link-list").innerHTML = state.links.length ? state.links.map((link) => {
      const stop = stopMap.get(link.stop_id), line = lineMap.get(link.line_id);
      return '<div class="record"><div class="record-main"><div class="record-title">' +
        escapeHtml(stop?.name || "Parada no encontrada") + " · Línea " + escapeHtml(line?.code || "—") +
        (line?.branch ? " / " + escapeHtml(line.branch) : "") + '</div><div class="record-sub">' +
        escapeHtml(link.direction) + " · " + escapeHtml(link.destination || "Destino pendiente") +
        '</div></div><div class="record-actions">' + statusTag(link.status) +
        editButton("links", link.id) + "</div></div>";
    }).join("") : '<div class="empty-state">Todavía no hay asociaciones. Vinculá líneas a paradas físicas.</div>';
  }

  function renderPathList() {
    const lineMap = new Map(state.lines.map((item) => [item.id, item]));
    $("path-list").innerHTML = state.paths.length ? state.paths.map((path) => {
      const line = lineMap.get(path.line_id);
      const count = path.geometry?.coordinates?.length || 0;
      return '<div class="record"><div class="record-main"><div class="record-title">Línea ' +
        escapeHtml(line?.code || "—") + (line?.branch ? " · " + escapeHtml(line.branch) : "") +
        " · " + escapeHtml(path.direction) + '</div><div class="record-sub">' + count +
        ' puntos de trazado</div></div><div class="record-actions">' + statusTag(path.status) +
        editButton("paths", path.id) + "</div></div>";
    }).join("") : '<div class="empty-state">Todavía no hay recorridos dibujados.</div>';
  }

  function renderAudit() {
    $("recent-audit").innerHTML = state.audit.length ? state.audit.slice(0, 6).map(auditRow).join("") :
      '<div class="empty-state">El historial aparecerá cuando se creen o modifiquen registros.</div>';
    if ($("audit-list")) $("audit-list").innerHTML = state.audit.length ? state.audit.map(auditRow).join("") :
      '<div class="empty-state">Sin movimientos registrados.</div>';
  }

  function auditRow(item) {
    const date = item.occurred_at ? new Date(item.occurred_at).toLocaleString("es-AR") : "";
    return '<div class="record"><div class="record-main"><div class="record-title">' +
      escapeHtml(item.action) + " · " + escapeHtml(item.table_name) +
      '</div><div class="record-sub">' + escapeHtml(item.record_id) + " · " + escapeHtml(date) +
      '</div></div><span class="tag">' + escapeHtml(item.status_after || item.status_before || "evento") + "</span></div>";
  }

  function renderSelects() {
    const stopOptions = state.stops.map((stop) => '<option value="' + escapeHtml(stop.id) + '">' +
      escapeHtml(stop.name + " · " + stop.street) + "</option>").join("");
    const lineOptions = state.lines.map((line) => '<option value="' + escapeHtml(line.id) + '">' +
      escapeHtml(line.code + (line.branch ? " · " + line.branch : "") + " — " + line.display_name) + "</option>").join("");
    const fill = (id, options, placeholder) => {
      const select = $(id), current = select.value;
      select.innerHTML = '<option value="">' + placeholder + "</option>" + options;
      if ([...select.options].some((option) => option.value === current)) select.value = current;
    };
    fill("link-stop", stopOptions, "Elegir parada");
    fill("link-line", lineOptions, "Elegir línea / ramal");
    fill("path-line", lineOptions, "Elegir línea / ramal");
  }

  function initMaps() {
    if (!window.L) {
      toast("No se pudo cargar el mapa. Revisá la conexión.");
      return;
    }
    const center = [-34.54605, -58.50022];
    if (!state.stopMap) {
      state.stopMap = L.map("stop-map", { scrollWheelZoom: true }).setView(center, 15);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19, attribution: "Tiles © Esri"
      }).addTo(state.stopMap);
      state.stopMarkers = L.layerGroup().addTo(state.stopMap);
      state.stopMap.on("click", (event) => {
        $("stop-lat").value = event.latlng.lat.toFixed(7);
        $("stop-lon").value = event.latlng.lng.toFixed(7);
        $("stop-coords").textContent = event.latlng.lat.toFixed(7) + ", " + event.latlng.lng.toFixed(7);
        renderStopMarkers();
      });
    }
    if (!state.pathMap) {
      state.pathMap = L.map("path-map", { scrollWheelZoom: true }).setView(center, 15);
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19, attribution: "Tiles © Esri"
      }).addTo(state.pathMap);
      state.pathLayer = L.layerGroup().addTo(state.pathMap);
      state.pathMap.on("click", (event) => {
        if (state.activeView !== "paths") return;
        state.pathPoints.push([event.latlng.lng, event.latlng.lat]);
        renderPathLayer();
        $("point-count").textContent = state.pathPoints.length + (state.pathPoints.length === 1 ? " punto" : " puntos");
        $("path-coords").textContent = event.latlng.lat.toFixed(7) + ", " + event.latlng.lng.toFixed(7);
      });
    }
    renderStopMarkers();
    renderPathLayer();
  }

  function renderStopMarkers() {
    if (!state.stopMarkers) return;
    state.stopMarkers.clearLayers();
    state.stops.filter((stop) => Number.isFinite(Number(stop.lat)) && Number.isFinite(Number(stop.lon))).forEach((stop) => {
      const marker = L.marker([Number(stop.lat), Number(stop.lon)]);
      marker.bindPopup("<b>" + escapeHtml(stop.name) + "</b><br>" + escapeHtml(stop.street));
      marker.addTo(state.stopMarkers);
    });
    const lat = Number($("stop-lat")?.value), lon = Number($("stop-lon")?.value);
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      L.circleMarker([lat, lon], { radius: 8, color: "#ffc21a", fillColor: "#ffc21a", fillOpacity: .9 }).addTo(state.stopMarkers);
    }
  }

  function renderPathLayer() {
    if (!state.pathLayer) return;
    state.pathLayer.clearLayers();
    state.paths.forEach((path) => {
      const coords = path.geometry?.coordinates;
      if (!Array.isArray(coords) || coords.length < 2) return;
      L.polyline(coords.map((point) => [point[1], point[0]]), { color: "#6b9cff", weight: 4, opacity: .55 }).addTo(state.pathLayer);
    });
    if (state.pathPoints.length) {
      L.polyline(state.pathPoints.map((point) => [point[1], point[0]]), { color: "#ffc21a", weight: 5 }).addTo(state.pathLayer);
      state.pathPoints.forEach((point, index) => {
        L.circleMarker([point[1], point[0]], { radius: 4, color: "#151515", weight: 2, fillColor: "#ffc21a", fillOpacity: 1 })
          .bindTooltip(String(index + 1)).addTo(state.pathLayer);
      });
    }
  }

  function resetForm(formId) {
    $(formId).reset();
    const hidden = $(formId).querySelector('input[type="hidden"]');
    if (hidden) hidden.value = "";
  }

  function editStop(id) {
    const stop = state.stops.find((item) => item.id === id); if (!stop) return;
    navigate("stops");
    $("stop-id").value = stop.id;
    $("stop-form-title").textContent = "Editar parada";
    $("stop-name").value = stop.name || "";
    $("stop-street").value = stop.street || "";
    $("stop-cross").value = stop.cross_street || "";
    $("stop-address").value = stop.address_hint || "";
    $("stop-code").value = stop.public_code || "";
    $("stop-side").value = stop.street_side || "unknown";
    $("stop-lat").value = stop.lat ?? "";
    $("stop-lon").value = stop.lon ?? "";
    $("stop-status").value = stop.status || "draft";
    $("stop-source").value = stop.source_type || "manual";
    $("stop-url").value = stop.source_url || "";
    $("stop-note").value = stop.source_note || "";
    $("stop-verified").value = localDateTime(stop.verified_at);
    $("stop-coords").textContent = stop.lat + ", " + stop.lon;
    if (stop.lat && stop.lon) state.stopMap?.setView([stop.lat, stop.lon], 18);
    renderStopMarkers();
  }

  function editLine(id) {
    const line = state.lines.find((item) => item.id === id); if (!line) return;
    navigate("lines");
    $("line-id").value = line.id;
    $("line-form-title").textContent = "Editar línea / ramal";
    $("line-code").value = line.code || "";
    $("line-branch").value = line.branch || "";
    $("line-name").value = line.display_name || "";
    $("line-operator").value = line.operator_name || "";
    $("line-status").value = line.status || "draft";
    $("line-source").value = line.source_type || "manual";
    $("line-url").value = line.source_url || "";
    $("line-note").value = line.source_note || "";
    $("line-verified").value = localDateTime(line.verified_at);
  }

  function editLink(id) {
    const link = state.links.find((item) => item.id === id); if (!link) return;
    navigate("links");
    $("link-id").value = link.id;
    $("link-form-title").textContent = "Editar asociación";
    $("link-stop").value = link.stop_id;
    $("link-line").value = link.line_id;
    $("link-direction").value = link.direction;
    $("link-destination").value = link.destination || "";
    $("link-status").value = link.status || "draft";
    $("link-source").value = link.source_type || "manual";
    $("link-url").value = link.source_url || "";
    $("link-note").value = link.source_note || "";
    $("link-verified").value = localDateTime(link.verified_at);
  }

  function editPath(id) {
    const path = state.paths.find((item) => item.id === id); if (!path) return;
    navigate("paths");
    $("path-id").value = path.id;
    $("path-form-title").textContent = "Editar recorrido";
    $("path-line").value = path.line_id;
    $("path-direction").value = path.direction;
    $("path-status").value = path.status || "draft";
    $("path-source").value = path.source_type || "manual";
    $("path-url").value = path.source_url || "";
    $("path-note").value = path.source_note || "";
    $("path-verified").value = localDateTime(path.verified_at);
    state.pathPoints = Array.isArray(path.geometry?.coordinates) ? path.geometry.coordinates.map((point) => [point[0], point[1]]) : [];
    $("point-count").textContent = state.pathPoints.length + " puntos";
    renderPathLayer();
    if (state.pathPoints.length) state.pathMap?.fitBounds(state.pathPoints.map((point) => [point[1], point[0]]), { padding: [30, 30] });
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit]");
    if (!button) return;
    const resource = button.dataset.edit, id = button.dataset.id;
    if (resource === "stops") editStop(id);
    if (resource === "lines") editLine(id);
    if (resource === "links") editLink(id);
    if (resource === "paths") editPath(id);
  });

  $("stop-filter").addEventListener("input", renderStopList);
  $("stop-lat").addEventListener("input", renderStopMarkers);
  $("stop-lon").addEventListener("input", renderStopMarkers);

  $("new-stop").addEventListener("click", () => {
    resetForm("stop-form"); $("stop-form-title").textContent = "Nueva parada";
    $("stop-coords").textContent = "Todavía no seleccionaste una ubicación.";
    renderStopMarkers();
  });
  $("new-line").addEventListener("click", () => { resetForm("line-form"); $("line-form-title").textContent = "Nueva línea / ramal"; });
  $("new-link").addEventListener("click", () => { resetForm("link-form"); $("link-form-title").textContent = "Asociar línea a parada"; });
  $("new-path").addEventListener("click", () => {
    resetForm("path-form"); $("path-form-title").textContent = "Dibujar recorrido";
    state.pathPoints = []; $("point-count").textContent = "0 puntos"; renderPathLayer();
  });
  $("undo-point").addEventListener("click", () => {
    state.pathPoints.pop(); $("point-count").textContent = state.pathPoints.length + " puntos"; renderPathLayer();
  });
  $("clear-path").addEventListener("click", () => {
    state.pathPoints = []; $("point-count").textContent = "0 puntos"; renderPathLayer();
  });

  function formValue(id) { return $(id).value.trim(); }
  function maybeVerified(value) {
    if (value) return isoDateTime(value);
    return null;
  }
  async function saveRecord(resource, id, record) {
    if (["field_verified", "published"].includes(record.status) && (!record.verified_at || !String(record.source_note || "").trim())) {
      throw new Error("Para verificar o publicar, indicá fecha y notas de verificación reales.");
    }
    if (resource === "stops" && ["field_verified", "published"].includes(record.status) && (record.lat === null || record.lon === null)) {
      throw new Error("Una parada verificada necesita coordenadas del poste físico.");
    }
    const method = id ? "PATCH" : "POST";
    const endpoint = "/api/admin/catalog?resource=" + resource + (id ? "&id=" + encodeURIComponent(id) : "");
    await api(endpoint, { method, body: JSON.stringify(record) });
    toast(id ? "Cambios guardados." : "Registro creado.");
    await loadAll();
  }

  $("stop-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const status = formValue("stop-status");
      const record = {
        name: formValue("stop-name"), street: formValue("stop-street"),
        cross_street: formValue("stop-cross") || null, address_hint: formValue("stop-address") || null,
        public_code: formValue("stop-code") || null, street_side: formValue("stop-side"),
        lat: formValue("stop-lat") === "" ? null : Number(formValue("stop-lat")),
        lon: formValue("stop-lon") === "" ? null : Number(formValue("stop-lon")),
        status, source_type: formValue("stop-source"), source_url: formValue("stop-url") || null,
        source_note: formValue("stop-note") || null,
        verified_at: maybeVerified(formValue("stop-verified"))
      };
      if (!Number.isFinite(record.lat) && record.lat !== null) throw new Error("La latitud no es válida.");
      if (!Number.isFinite(record.lon) && record.lon !== null) throw new Error("La longitud no es válida.");
      await saveRecord("stops", formValue("stop-id"), record);
      resetForm("stop-form"); $("stop-form-title").textContent = "Nueva parada";
    } catch (error) { toast(error.message); }
  });

  $("line-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const status = formValue("line-status");
      const record = {
        code: formValue("line-code"), branch: formValue("line-branch"),
        display_name: formValue("line-name"), operator_name: formValue("line-operator") || null,
        status, source_type: formValue("line-source"), source_url: formValue("line-url") || null,
        source_note: formValue("line-note") || null,
        verified_at: maybeVerified(formValue("line-verified"))
      };
      await saveRecord("lines", formValue("line-id"), record);
      resetForm("line-form"); $("line-form-title").textContent = "Nueva línea / ramal";
    } catch (error) { toast(error.message); }
  });

  $("link-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const status = formValue("link-status");
      const record = {
        stop_id: formValue("link-stop"), line_id: formValue("link-line"),
        direction: formValue("link-direction"), destination: formValue("link-destination") || null,
        status, source_type: formValue("link-source"), source_url: formValue("link-url") || null,
        source_note: formValue("link-note") || null,
        verified_at: maybeVerified(formValue("link-verified"))
      };
      await saveRecord("links", formValue("link-id"), record);
      resetForm("link-form"); $("link-form-title").textContent = "Asociar línea a parada";
    } catch (error) { toast(error.message); }
  });

  $("path-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      if (state.pathPoints.length < 2) throw new Error("Dibujá al menos dos puntos en el mapa.");
      const status = formValue("path-status");
      const record = {
        line_id: formValue("path-line"), direction: formValue("path-direction"),
        geometry: { type: "LineString", coordinates: state.pathPoints },
        status, source_type: formValue("path-source"), source_url: formValue("path-url") || null,
        source_note: formValue("path-note") || null,
        verified_at: maybeVerified(formValue("path-verified"))
      };
      await saveRecord("paths", formValue("path-id"), record);
      resetForm("path-form"); $("path-form-title").textContent = "Dibujar recorrido";
      state.pathPoints = []; $("point-count").textContent = "0 puntos"; renderPathLayer();
    } catch (error) { toast(error.message); }
  });

  async function restoreMagicLink() {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const accessToken = params.get("access_token");
    const refreshToken = params.get("refresh_token");
    const authError = params.get("error_description");
    if (accessToken && refreshToken) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      try {
        const payload = await api("/api/admin/auth/session", { method: "POST" });
        state.user = payload.user;
        showAdmin();
      } catch (error) {
        clearSession();
        showLogin(error.message);
      }
      return;
    }
    if (authError) showLogin(decodeURIComponent(authError.replace(/\+/g, " ")));
    else showLogin();
  }

  initMaps();
  restoreMagicLink();
})();