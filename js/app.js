// ============================================================
// app.js — Router, render y lógica de interacción
// Arquitectura: HTML/CSS/JS puro, sin build step, sin backend.
// Los Temas 5-9 se podrán sumar simplemente agregando un
// archivo js/data/temaN.js con la misma forma y agregando su
// id a TEMA_ORDER, sin tocar el resto del motor.
// ============================================================
(function () {
  "use strict";

  // Orden de temas disponible. Para incorporar Temas 5-9 en el
  // futuro: crear js/data/temaN.js con la misma estructura de
  // datos, incluir el <script> en index.html, y agregar el id
  // acá abajo en el orden deseado. Nada más debe modificarse.
  const TEMA_ORDER = ["tema1", "tema2", "tema3", "tema4", "tema5", "tema6", "tema7", "tema8", "tema9"];

  const LEVEL_NAMES = { 1: "Nivel 1 · Muy básico", 2: "Nivel 2 · Básico", 3: "Nivel 3 · Intermedio", 4: "Nivel 4 · Examen/parcial" };

  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  // ---------------- Data helpers ----------------
  function getTemasList() {
    return TEMA_ORDER.filter((id) => window.TEMAS && window.TEMAS[id]).map((id) => window.TEMAS[id]);
  }
  function getTema(id) { return window.TEMAS ? window.TEMAS[id] : null; }
  function getSeccion(temaId, secId) {
    const t = getTema(temaId);
    if (!t) return null;
    return t.secciones.find((s) => s.id === secId) || null;
  }
  function totalExercises(tema) { return tema.secciones.reduce((a, s) => a + s.ejercicios.length, 0); }
  function doneExercises(tema) {
    let n = 0;
    tema.secciones.forEach((s) => s.ejercicios.forEach((e) => { if (Store.isExerciseDone(tema.id, e.id)) n++; }));
    return n;
  }
  function progressPct(tema) {
    const t = totalExercises(tema);
    if (t === 0) return 0;
    return Math.round((doneExercises(tema) / t) * 100);
  }
  function allFormulas() {
    const out = [];
    getTemasList().forEach((t) => t.secciones.forEach((s) => s.formulas.forEach((f) => out.push(Object.assign({}, f, { temaId: t.id, temaTitulo: t.titulo, temaIcono: t.icono, seccionTitulo: s.titulo })))));
    return out;
  }
  function allExercisesOf(tema) {
    const out = [];
    tema.secciones.forEach((s) => s.ejercicios.forEach((e) => out.push(Object.assign({}, e, { seccionId: s.id, seccionTitulo: s.titulo }))));
    return out;
  }
  function esc(str) {
    if (str === undefined || str === null) return "";
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ---------------- Router ----------------
  function parseHash() {
    let h = location.hash.replace(/^#\/?/, "");
    if (!h) return { route: "home", params: [] };
    const parts = h.split("/").filter(Boolean);
    return { route: parts[0], params: parts.slice(1) };
  }

  function render() {
    const { route, params } = parseHash();
    const main = $("#main-content");
    let html = "";
    switch (route) {
      case "home": html = renderHome(); break;
      case "tema": html = params[1] ? renderSeccion(params[0], params[1]) : renderTema(params[0]); break;
      case "formulas": html = renderFormulas(); break;
      case "repaso": html = params[0] ? renderRepasoTema(params[0]) : renderRepasoPicker(); break;
      case "simulacro": html = renderSimulacro(); break;
      case "ejercicios": html = params[0] ? renderEjerciciosTema(params[0]) : renderEjerciciosPicker(); break;
      case "progreso": html = renderProgreso(); break;
      default: html = renderHome();
    }
    main.innerHTML = html;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    updateSidebarActive(route, params);
    closeMobileSidebar();
  }

  function updateSidebarActive(route, params) {
    $$(".nav-item").forEach((el) => el.classList.remove("active"));
    let key = route === "tema" && params[0] ? "tema:" + params[0] : route;
    const active = $(`.nav-item[data-route="${key}"]`);
    if (active) active.classList.add("active");
  }

  // ---------------- Sidebar ----------------
  function buildSidebar() {
    const temas = getTemasList();
    let temaItems = temas.map((t) => {
      const pct = progressPct(t);
      return `<button class="nav-item" data-route="tema:${t.id}" onclick="App.go('tema/${t.id}')">
        <span class="ic">${t.icono}</span> Tema ${t.numero} — ${esc(t.titulo)}
        <span class="nn">${pct}%</span>
      </button>`;
    }).join("");

    return `
      <div class="brand">
        <span class="brand-led"></span>
        <span class="brand-text">Electricidad y Medidas<br/>Eléctricas II<span>Estación de estudio personal</span></span>
      </div>
      <div class="nav-group">
        <button class="nav-item" data-route="home" onclick="App.go('')"><span class="ic">🏠</span> Inicio</button>
      </div>
      <div class="nav-group">
        <div class="nav-label">Temas 1–4</div>
        ${temaItems}
      </div>
      <div class="nav-group">
        <div class="nav-label">Herramientas</div>
        <button class="nav-item" data-route="repaso" onclick="App.go('repaso')"><span class="ic">📚</span> Repaso rápido</button>
        <button class="nav-item" data-route="ejercicios" onclick="App.go('ejercicios')"><span class="ic">🧠</span> Ejercicios</button>
        <button class="nav-item" data-route="simulacro" onclick="App.go('simulacro')"><span class="ic">📝</span> Simulacro de parcial</button>
        <button class="nav-item" data-route="formulas" onclick="App.go('formulas')"><span class="ic">📐</span> Fórmulas</button>
        <button class="nav-item" data-route="progreso" onclick="App.go('progreso')"><span class="ic">📊</span> Mi progreso</button>
      </div>
    `;
  }

  function closeMobileSidebar() {
    $("#sidebar").classList.remove("open");
    $("#scrim").classList.remove("show");
  }

  // ================================================================
  // HOME
  // ================================================================
  function renderHome() {
    const temas = getTemasList();
    const cards = temas.map((t) => {
      const pct = progressPct(t);
      return `
      <button class="tema-card" onclick="App.go('tema/${t.id}')">
        <div class="tc-top">
          <span class="tc-icon">${t.icono}</span>
          <span class="tc-num">TEMA ${t.numero}</span>
        </div>
        <h3>${esc(t.titulo)}</h3>
        <p>${esc(t.descripcion)}</p>
        <div class="tc-progress-track"><div class="tc-progress-fill" style="width:${pct}%"></div></div>
        <span class="tc-progress-label">${pct}% completado · ${doneExercises(t)}/${totalExercises(t)} ejercicios</span>
      </button>`;
    }).join("");

    return `
      <div class="hero">
        <div class="hero-inner">
          <div class="hero-kicker">Tecnicatura Universitaria en Telecomunicaciones</div>
          <h1>Electricidad y Medidas Eléctricas II</h1>
          <p>Tu estación personal de estudio para los Temas 1 a 4: magnetismo, corriente alterna, transformadores y componentes de circuito. Concepto → lógica → procedimiento → ejemplo → ejercicio → corrección → repaso.</p>
        </div>
      </div>

      <div class="page-eyebrow">Temas del programa</div>
      <div class="card-grid">${cards}</div>

      <div class="page-eyebrow">Modos de estudio</div>
      <div class="tool-grid">
        <button class="tool-card" onclick="App.go('repaso')"><span class="ti">📚</span><span><span class="tt">Repaso</span><br/><span class="ts">Preguntas cortas con respuesta</span></span></button>
        <button class="tool-card" onclick="App.go('ejercicios')"><span class="ti">🧠</span><span><span class="tt">Ejercicios</span><br/><span class="ts">Practicá por tema y nivel</span></span></button>
        <button class="tool-card" onclick="App.go('simulacro')"><span class="ti">📝</span><span><span class="tt">Simulacro de parcial</span><br/><span class="ts">Mezcla Temas 1–4</span></span></button>
        <button class="tool-card" onclick="App.go('formulas')"><span class="ti">📐</span><span><span class="tt">Fórmulas</span><br/><span class="ts">Con significado y unidades</span></span></button>
        <button class="tool-card" onclick="App.go('progreso')"><span class="ti">📊</span><span><span class="tt">Mi progreso</span><br/><span class="ts">Avance por tema</span></span></button>
      </div>
      <div class="footer-note">Todo tu progreso se guarda solo en este navegador (localStorage). No hay cuentas ni servidores.</div>
    `;
  }

  // ================================================================
  // TEMA (listado de secciones)
  // ================================================================
  function renderTema(temaId) {
    const t = getTema(temaId);
    if (!t) return emptyState("No se encontró el tema.");
    const rows = t.secciones.map((s, i) => {
      const doneCount = s.ejercicios.filter((e) => Store.isExerciseDone(t.id, e.id)).length;
      return `<button class="section-row" onclick="App.go('tema/${t.id}/${s.id}')">
        <span class="sr-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="sr-title">${esc(s.titulo)}</span>
        <span class="sr-meta">${doneCount}/${s.ejercicios.length} ejerc. · ${s.formulas.length} fórm.</span>
      </button>`;
    }).join("");

    return `
      <div class="page-head">
        <div class="page-eyebrow">Tema ${t.numero}</div>
        <h1 class="page-title">${t.icono} ${esc(t.titulo)}</h1>
        <p class="page-sub">${esc(t.descripcion)} — ${progressPct(t)}% completado.</p>
      </div>
      <div class="section-list">${rows}</div>
    `;
  }

  // ================================================================
  // SECCIÓN (contenido completo de un subtema)
  // ================================================================
  function renderSeccion(temaId, secId) {
    const t = getTema(temaId);
    const s = getSeccion(temaId, secId);
    if (!t || !s) return emptyState("No se encontró la sección.");

    const idx = t.secciones.findIndex((x) => x.id === secId);
    const prev = t.secciones[idx - 1];
    const next = t.secciones[idx + 1];

    return `
      <div class="page-head">
        <div class="page-eyebrow"><a href="#/tema/${t.id}" style="color:var(--cyan)">Tema ${t.numero} — ${esc(t.titulo)}</a> · Subtema ${idx + 1}/${t.secciones.length}</div>
        <h1 class="page-title">${esc(s.titulo)}</h1>
      </div>

      <div class="panel">
        <div class="panel-title"><span class="num-chip">Teoría</span> Explicación</div>
        <p class="lede">${esc(s.explicacion)}</p>
        <ul class="pill-list">${s.conceptos.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>

      ${s.formulas.length ? `
      <div class="panel">
        <div class="panel-title"><span class="num-chip">Fórmulas</span> Fórmulas de este subtema</div>
        ${s.formulas.map(renderFormulaCard).join("")}
      </div>` : ""}

      ${s.ejemploResuelto ? `
      <div class="panel">
        <div class="panel-title"><span class="num-chip">Ejemplo</span> Ejemplo resuelto paso a paso</div>
        <p class="lede"><strong>Enunciado:</strong> ${esc(s.ejemploResuelto.enunciado)}</p>
        <div class="datos-pide">
          <div><b>Datos</b>${s.ejemploResuelto.datos.map((d) => `<div>· ${esc(d)}</div>`).join("")}</div>
          <div><b>Se pide</b><div>${esc(s.ejemploResuelto.pide)}</div></div>
        </div>
        <div class="steps">
          ${s.ejemploResuelto.pasos.map((p) => `
            <div class="step">
              <h5>${esc(p.titulo)}</h5>
              <div>${esc(p.contenido)}</div>
              <div class="por-que"><b>Por qué:</b> ${esc(p.porQue)}</div>
            </div>`).join("")}
        </div>
        <div class="result-box">✅ Resultado: ${esc(s.ejemploResuelto.resultado)}</div>
      </div>` : ""}

      <div class="panel">
        <div class="panel-title"><span class="num-chip">⚠</span> Errores comunes</div>
        <ul class="error-list">${s.erroresComunes.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
      </div>

      <div class="panel">
        <div class="panel-title"><span class="num-chip">🧭</span> Cómo pensar este tipo de ejercicio</div>
        <ul class="pill-list">${s.comoPensar.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>

      ${s.video ? `
      <div class="panel">
        <div class="panel-title"><span class="num-chip">🎥</span> Video recomendado</div>
        <div class="video-card">
          <span class="vi">▶️</span>
          <div>
            <h4>${esc(s.video.titulo)}</h4>
            <div class="vc-channel">${esc(s.video.canal)}</div>
            <p>${esc(s.video.ayuda)}</p>
            <p style="margin-top:8px"><a href="${esc(s.video.url)}" target="_blank" rel="noopener">Ver en YouTube ↗</a></p>
          </div>
        </div>
      </div>` : ""}

      <div class="panel">
        <div class="panel-title"><span class="num-chip">🧠</span> Ejercicios para resolver</div>
        ${renderLevelTabs("exlist-" + s.id)}
        <div id="exlist-${s.id}">
          ${s.ejercicios.map((e) => renderExercise(e, t.id)).join("")}
        </div>
      </div>

      <div class="footer-note" style="display:flex; justify-content:space-between; gap:10px;">
        <span>${prev ? `<a href="#/tema/${t.id}/${prev.id}">← ${esc(prev.titulo)}</a>` : "<span></span>"}</span>
        <span>${next ? `<a href="#/tema/${t.id}/${next.id}">${esc(next.titulo)} →</a>` : "<span></span>"}</span>
      </div>
    `;
  }

  function renderLevelTabs(containerId) {
    return `<div class="level-tabs">
      <button class="level-tab active" onclick="App.filterLevel(this,'${containerId}','all')">Todos</button>
      <button class="level-tab" onclick="App.filterLevel(this,'${containerId}','1')">Nivel 1</button>
      <button class="level-tab" onclick="App.filterLevel(this,'${containerId}','2')">Nivel 2</button>
      <button class="level-tab" onclick="App.filterLevel(this,'${containerId}','3')">Nivel 3</button>
      <button class="level-tab" onclick="App.filterLevel(this,'${containerId}','4')">Nivel 4 (examen)</button>
    </div>`;
  }

  function renderFormulaCard(f) {
    const fav = Store.isFavFormula(f.id);
    return `
    <div class="formula-card">
      <div class="formula-card-head">
        <h4>${esc(f.nombre)}</h4>
        <button class="star-btn ${fav ? "active" : ""}" id="star-${f.id}" onclick="App.toggleFav(this,'${f.id}')">${fav ? "★ Importante" : "☆ Marcar importante"}</button>
      </div>
      <div class="readout">
        <div class="readout-formula">${esc(f.expresion)}</div>
        <div class="readout-name">${esc(f.calcula)}</div>
      </div>
      <table class="var-table">
        <thead><tr><th>Var.</th><th>Significado</th><th>Unidad</th></tr></thead>
        <tbody>${f.variables.map((v) => `<tr><td class="sym">${esc(v.simbolo)}</td><td>${esc(v.significado)}</td><td class="unit">${esc(v.unidad)}</td></tr>`).join("")}</tbody>
      </table>
      <div class="usage-grid">
        <div class="usage-box si"><b>✓ Cuándo usarla</b>${esc(f.cuandoUsar)}</div>
        <div class="usage-box no"><b>✗ Cuándo NO usarla</b>${esc(f.cuandoNoUsar)}</div>
      </div>
      <div class="concept-box" style="margin-top:10px;"><b>Ejemplo</b>${esc(f.ejemplo)}</div>
    </div>`;
  }

  function renderExercise(e, temaId) {
    const done = Store.isExerciseDone(temaId, e.id);
    const hintsHtml = e.pistas.map((p, i) => `<div class="hint-box" id="hint-${e.id}-${i}" style="display:none"><b>Pista ${i + 1}</b>${esc(p)}</div>`).join("");
    const resolucionHtml = e.resolucion.map((r) => `<div>· ${esc(r)}</div>`).join("");
    return `
    <div class="exercise" data-level="${e.nivel}">
      <div class="exercise-head">
        <span class="level-badge n${e.nivel}">${esc(LEVEL_NAMES[e.nivel])}</span>
        <label class="exercise-done-chip"><input type="checkbox" ${done ? "checked" : ""} onchange="App.toggleDone('${temaId}','${e.id}',this.checked)"/> Resuelto</label>
      </div>
      <div class="enunciado">${esc(e.enunciado)}</div>
      <div class="datos-pide">
        <div><b>Datos</b>${e.datos.map((d) => `<div>· ${esc(d)}</div>`).join("")}</div>
        <div><b>Se pide</b><div>${esc(e.pide)}</div></div>
      </div>
      <div>
        <button class="hint-btn" data-next="0" onclick="App.revealHint(this,'${e.id}',${e.pistas.length})">Ver pista 1 de ${e.pistas.length}</button>
        <button class="btn btn-primary" id="solbtn-${e.id}" onclick="App.toggleSolution('${e.id}')">Ver resolución paso a paso</button>
      </div>
      ${hintsHtml}
      <div class="solution-wrap" id="sol-${e.id}" style="display:none">
        <div><b style="font-family:var(--font-mono); font-size:11px; color:var(--text-faint); text-transform:uppercase;">Resolución</b></div>
        ${resolucionHtml}
        <div class="result-box">✅ ${esc(e.resultado)}</div>
        <div class="concept-box"><b>Explicación conceptual</b>${esc(e.explicacion)}</div>
      </div>
    </div>`;
  }

  // ================================================================
  // FÓRMULAS
  // ================================================================
  let formulaFilter = { tema: "all", onlyFav: false };
  function renderFormulas() {
    const temas = getTemasList();
    const formulas = allFormulas().filter((f) => {
      if (formulaFilter.tema !== "all" && f.temaId !== formulaFilter.tema) return false;
      if (formulaFilter.onlyFav && !Store.isFavFormula(f.id)) return false;
      return true;
    });
    const grouped = {};
    formulas.forEach((f) => { (grouped[f.temaId] = grouped[f.temaId] || []).push(f); });

    const tabs = `<div class="level-tabs">
      <button class="level-tab ${formulaFilter.tema === "all" ? "active" : ""}" onclick="App.setFormulaTema('all')">Todas</button>
      ${temas.map((t) => `<button class="level-tab ${formulaFilter.tema === t.id ? "active" : ""}" onclick="App.setFormulaTema('${t.id}')">${t.icono} Tema ${t.numero}</button>`).join("")}
      <button class="level-tab ${formulaFilter.onlyFav ? "active" : ""}" onclick="App.toggleFormulaFav()">★ Solo importantes</button>
    </div>`;

    const body = temas.filter((t) => grouped[t.id] && grouped[t.id].length).map((t) => `
      <div class="panel">
        <div class="panel-title"><span class="num-chip">T${t.numero}</span> ${t.icono} ${esc(t.titulo)}</div>
        ${grouped[t.id].map(renderFormulaCard).join("")}
      </div>`).join("");

    return `
      <div class="page-head">
        <div class="page-eyebrow">Referencia rápida</div>
        <h1 class="page-title">📐 Fórmulas</h1>
        <p class="page-sub">Cada fórmula con su significado físico, unidades, cuándo usarla y cuándo no.</p>
      </div>
      ${tabs}
      ${body || emptyState("No hay fórmulas que coincidan con el filtro.")}
    `;
  }

  // ================================================================
  // REPASO RÁPIDO
  // ================================================================
  function renderRepasoPicker() {
    const temas = getTemasList();
    const cards = temas.map((t) => `
      <button class="tema-card" onclick="App.go('repaso/${t.id}')">
        <div class="tc-top"><span class="tc-icon">${t.icono}</span><span class="tc-num">TEMA ${t.numero}</span></div>
        <h3>${esc(t.titulo)}</h3>
        <p>${(window.REPASO[t.id] || []).length} preguntas de repaso</p>
      </button>`).join("");
    return `
      <div class="page-head">
        <div class="page-eyebrow">Modo estudio</div>
        <h1 class="page-title">📚 Repaso rápido</h1>
        <p class="page-sub">Elegí un tema. Tocá cada pregunta para ver la respuesta.</p>
      </div>
      <div class="card-grid">${cards}</div>
    `;
  }
  function renderRepasoTema(temaId) {
    const t = getTema(temaId);
    const preguntas = window.REPASO[temaId] || [];
    if (!t) return emptyState("Tema no encontrado.");
    const cards = preguntas.map((p, i) => `
      <div class="flash" onclick="this.classList.toggle('open')">
        <div class="flash-q">${i + 1}. ${esc(p.pregunta)}</div>
        <div class="flash-a">${esc(p.respuesta)}</div>
        <div class="flash-hint">Tocá para ${"" /* toggled via CSS */}ver / ocultar la respuesta</div>
      </div>`).join("");
    return `
      <div class="page-head">
        <div class="page-eyebrow"><a href="#/repaso" style="color:var(--cyan)">Repaso rápido</a></div>
        <h1 class="page-title">${t.icono} ${esc(t.titulo)}</h1>
        <p class="page-sub">${preguntas.length} preguntas cortas de repaso.</p>
      </div>
      ${cards || emptyState("Todavía no hay preguntas de repaso para este tema.")}
    `;
  }

  // ================================================================
  // EJERCICIOS (navegador por tema, agrupado y con niveles)
  // ================================================================
  function renderEjerciciosPicker() {
    const temas = getTemasList();
    const cards = temas.map((t) => `
      <button class="tema-card" onclick="App.go('ejercicios/${t.id}')">
        <div class="tc-top"><span class="tc-icon">${t.icono}</span><span class="tc-num">TEMA ${t.numero}</span></div>
        <h3>${esc(t.titulo)}</h3>
        <p>${totalExercises(t)} ejercicios · ${doneExercises(t)} resueltos</p>
      </button>`).join("");
    return `
      <div class="page-head">
        <div class="page-eyebrow">Modo estudio</div>
        <h1 class="page-title">🧠 Ejercicios</h1>
        <p class="page-sub">Elegí un tema para practicar todos sus ejercicios, filtrando por nivel de dificultad.</p>
      </div>
      <div class="card-grid">${cards}</div>
    `;
  }
  function renderEjerciciosTema(temaId) {
    const t = getTema(temaId);
    if (!t) return emptyState("Tema no encontrado.");
    const bySeccion = t.secciones.map((s) => `
      <div class="panel">
        <div class="panel-title"><span class="num-chip">${esc(s.titulo)}</span></div>
        ${renderLevelTabs("exall-" + s.id)}
        <div id="exall-${s.id}">${s.ejercicios.map((e) => renderExercise(e, t.id)).join("")}</div>
      </div>`).join("");
    return `
      <div class="page-head">
        <div class="page-eyebrow"><a href="#/ejercicios" style="color:var(--cyan)">Ejercicios</a></div>
        <h1 class="page-title">${t.icono} ${esc(t.titulo)}</h1>
        <p class="page-sub">${doneExercises(t)}/${totalExercises(t)} ejercicios resueltos en este tema.</p>
      </div>
      ${bySeccion}
    `;
  }

  // ================================================================
  // SIMULACRO DE PARCIAL
  // ================================================================
  let exam = null; // { questions:[{...ex, temaId, temaTitulo}], current, correct, incorrect, errores:{temaId:count} }

  function buildExam() {
    const temas = getTemasList();
    let pool = [];
    temas.forEach((t) => {
      const altos = allExercisesOf(t).filter((e) => e.nivel >= 3);
      shuffle(altos);
      altos.slice(0, 2).forEach((e) => pool.push(Object.assign({}, e, { temaId: t.id, temaTitulo: t.titulo, temaIcono: t.icono })));
    });
    shuffle(pool);
    exam = { questions: pool, current: 0, correct: 0, incorrect: 0, respondidas: [], errores: {} };
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function renderSimulacro() {
    if (!exam || exam.finished) {
      return `
      <div class="page-head">
        <div class="page-eyebrow">Evaluación</div>
        <h1 class="page-title">📝 Simulacro de parcial</h1>
        <p class="page-sub">Mezcla ejercicios de nivel 3 y 4 de los Temas 1 a 4. Resolvé cada uno, mirá la resolución y marcá honestamente si acertaste.</p>
      </div>
      <div class="panel" style="text-align:center; padding:36px;">
        <p class="lede" style="margin-bottom:16px;">El simulacro tiene 8 ejercicios (2 por tema), elegidos al azar entre los de nivel intermedio y examen.</p>
        <button class="btn btn-primary" style="font-size:15px; padding:12px 22px;" onclick="App.startExam()">Comenzar simulacro</button>
      </div>`;
    }
    if (exam.current >= exam.questions.length) return renderExamResults();

    const q = exam.questions[exam.current];
    const dots = exam.questions.map((_, i) => {
      let cls = "exam-dot";
      if (i < exam.current) cls += exam.respondidas[i] ? " correct" : " incorrect";
      else if (i === exam.current) cls += " current";
      return `<div class="${cls}"></div>`;
    }).join("");

    return `
      <div class="page-head">
        <div class="page-eyebrow">Simulacro de parcial — pregunta ${exam.current + 1} de ${exam.questions.length}</div>
        <h1 class="page-title">${q.temaIcono} ${esc(q.temaTitulo)}</h1>
      </div>
      <div class="exam-progress">${dots}</div>
      <div class="panel">
        <span class="level-badge n${q.nivel}">${esc(LEVEL_NAMES[q.nivel])}</span>
        <div class="enunciado" style="margin-top:10px;">${esc(q.enunciado)}</div>
        <div class="datos-pide">
          <div><b>Datos</b>${q.datos.map((d) => `<div>· ${esc(d)}</div>`).join("")}</div>
          <div><b>Se pide</b><div>${esc(q.pide)}</div></div>
        </div>
        <button class="btn btn-primary" id="examsolbtn" onclick="App.toggleExamSolution()">Ver resolución</button>
        <div id="examsol" style="display:none; margin-top:14px;">
          ${q.resolucion.map((r) => `<div>· ${esc(r)}</div>`).join("")}
          <div class="result-box">✅ ${esc(q.resultado)}</div>
          <div class="concept-box"><b>Explicación conceptual</b>${esc(q.explicacion)}</div>
        </div>
        <div style="margin-top:18px; padding-top:14px; border-top:1px dashed var(--line);">
          <p class="lede" style="margin-bottom:10px;">¿Lo resolviste correctamente?</p>
          <button class="btn" style="border-color:var(--green-ok); color:var(--green-ok);" onclick="App.answerExam(true)">✓ Acerté</button>
          <button class="btn btn-danger" onclick="App.answerExam(false)">✗ Me equivoqué</button>
        </div>
      </div>
    `;
  }

  function renderExamResults() {
    const total = exam.questions.length;
    const pct = Math.round((exam.correct / total) * 100);
    const temasConError = Object.keys(exam.errores).filter((k) => exam.errores[k] > 0);
    const recomendaciones = temasConError.map((tid) => {
      const t = getTema(tid);
      return `<li>Repasá <a href="#/tema/${tid}">${t.icono} ${esc(t.titulo)}</a> (${exam.errores[tid]} error${exam.errores[tid] > 1 ? "es" : ""})</li>`;
    }).join("");

    return `
      <div class="page-head">
        <div class="page-eyebrow">Resultado</div>
        <h1 class="page-title">📝 Simulacro finalizado</h1>
      </div>
      <div class="result-summary">
        <div class="stat-box"><div class="sv">${exam.correct}</div><div class="sl">Correctas</div></div>
        <div class="stat-box"><div class="sv">${exam.incorrect}</div><div class="sl">Incorrectas</div></div>
        <div class="stat-box"><div class="sv">${pct}%</div><div class="sl">Puntaje</div></div>
      </div>
      <div class="panel">
        <div class="panel-title">Recomendaciones</div>
        ${temasConError.length ? `<ul class="pill-list">${recomendaciones}</ul>` : `<p class="lede">¡Muy bien! No tuviste errores en este simulacro.</p>`}
      </div>
      <button class="btn btn-primary" onclick="App.startExam()">Repetir simulacro</button>
      <button class="btn" onclick="App.go('progreso')">Ver mi progreso</button>
    `;
  }

  // ================================================================
  // PROGRESO
  // ================================================================
  function renderProgreso() {
    const temas = getTemasList();
    const rows = temas.map((t) => {
      const pct = progressPct(t);
      const on = Math.round(pct / 10);
      const blocks = Array.from({ length: 10 }, (_, i) => `<i class="${i < on ? "on" : ""}"></i>`).join("");
      return `
      <div class="progress-row">
        <div class="pr-head"><b>${t.icono} Tema ${t.numero} — ${esc(t.titulo)}</b><span>${doneExercises(t)}/${totalExercises(t)} · ${pct}%</span></div>
        <div class="meter">${blocks}</div>
      </div>`;
    }).join("");

    const totalEx = temas.reduce((a, t) => a + totalExercises(t), 0);
    const doneEx = temas.reduce((a, t) => a + doneExercises(t), 0);
    const history = Store.getExamHistory();
    const historyRows = history.slice(0, 5).map((h) => `<li>${new Date(h.date).toLocaleDateString()} — ${h.correct}/${h.total} correctas (${Math.round((h.correct / h.total) * 100)}%)</li>`).join("");

    return `
      <div class="page-head">
        <div class="page-eyebrow">Seguimiento</div>
        <h1 class="page-title">📊 Mi progreso</h1>
        <p class="page-sub">Avance general: ${doneEx}/${totalEx} ejercicios resueltos (${totalEx ? Math.round((doneEx / totalEx) * 100) : 0}%).</p>
      </div>
      <div class="panel">${rows}</div>
      ${history.length ? `<div class="panel"><div class="panel-title">Historial de simulacros</div><ul class="pill-list">${historyRows}</ul></div>` : ""}
      <div class="panel">
        <div class="panel-title">Reiniciar</div>
        <p class="lede" style="margin-bottom:12px;">Esto borra el progreso de ejercicios, fórmulas marcadas e historial de simulacros guardados en este navegador.</p>
        <button class="btn btn-danger" onclick="App.resetProgress()">Reiniciar todo mi progreso</button>
      </div>
    `;
  }

  function emptyState(msg) {
    return `<div class="empty-state"><div class="es-ic">🔎</div><p>${esc(msg)}</p></div>`;
  }

  // ================================================================
  // API pública (usada por atributos onclick en el HTML generado)
  // ================================================================
  window.App = {
    go(path) { location.hash = "#/" + path; },

    toggleMobileNav() {
      $("#sidebar").classList.toggle("open");
      $("#scrim").classList.toggle("show");
    },

    filterLevel(btn, containerId, level) {
      const container = document.getElementById(containerId);
      if (!container) return;
      Array.from(btn.parentElement.querySelectorAll(".level-tab")).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      Array.from(container.querySelectorAll(".exercise")).forEach((it) => {
        it.style.display = level === "all" || it.dataset.level === level ? "" : "none";
      });
    },

    revealHint(btn, exId, total) {
      const next = parseInt(btn.dataset.next || "0", 10);
      if (next >= total) return;
      const el = document.getElementById("hint-" + exId + "-" + next);
      if (el) el.style.display = "block";
      const newNext = next + 1;
      btn.dataset.next = String(newNext);
      if (newNext >= total) { btn.textContent = "Ya viste todas las pistas"; btn.disabled = true; }
      else { btn.textContent = "Ver pista " + (newNext + 1) + " de " + total; }
    },

    toggleSolution(exId) {
      const el = document.getElementById("sol-" + exId);
      const btn = document.getElementById("solbtn-" + exId);
      if (!el) return;
      const showing = el.style.display === "block";
      el.style.display = showing ? "none" : "block";
      if (btn) btn.textContent = showing ? "Ver resolución paso a paso" : "Ocultar resolución";
    },

    toggleDone(temaId, exId, checked) {
      Store.setExerciseDone(temaId, exId, checked);
    },

    toggleFav(btn, formulaId) {
      const active = Store.toggleFavFormula(formulaId);
      btn.classList.toggle("active", active);
      btn.textContent = active ? "★ Importante" : "☆ Marcar importante";
    },

    setFormulaTema(temaId) { formulaFilter.tema = temaId; render(); },
    toggleFormulaFav() { formulaFilter.onlyFav = !formulaFilter.onlyFav; render(); },

    startExam() { buildExam(); render(); },
    toggleExamSolution() {
      const el = document.getElementById("examsol");
      const btn = document.getElementById("examsolbtn");
      if (!el) return;
      const showing = el.style.display === "block";
      el.style.display = showing ? "none" : "block";
      if (btn) btn.textContent = showing ? "Ver resolución" : "Ocultar resolución";
    },
    answerExam(correct) {
      const q = exam.questions[exam.current];
      exam.respondidas[exam.current] = correct;
      if (correct) exam.correct++;
      else {
        exam.incorrect++;
        exam.errores[q.temaId] = (exam.errores[q.temaId] || 0) + 1;
      }
      exam.current++;
      if (exam.current >= exam.questions.length) {
        exam.finished = true;
        Store.addExamResult({ date: Date.now(), correct: exam.correct, incorrect: exam.incorrect, total: exam.questions.length, porTema: exam.errores });
      }
      render();
    },

    resetProgress() {
      if (confirm("¿Seguro que querés borrar todo tu progreso guardado? Esta acción no se puede deshacer.")) {
        Store.resetAll();
        render();
      }
    }
  };

  // ---------------- Init ----------------
  document.addEventListener("DOMContentLoaded", () => {
    $("#sidebar-content").innerHTML = buildSidebar();
    $("#burger").addEventListener("click", () => App.toggleMobileNav());
    $("#scrim").addEventListener("click", () => App.toggleMobileNav());
    window.addEventListener("hashchange", render);
    render();
  });
})();
