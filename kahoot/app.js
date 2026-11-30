/* Quiz SWA · modo Kahoot
 * Lee window.BANCO_PREGUNTAS (banco.js, generado por scripts/kahoot_banco.py).
 * Parámetros por URL opcionales: index.html?n=30&t=20&temas=4-disponibilidad,5-seguridad
 */
(() => {
  "use strict";

  const BANCO = window.BANCO_PREGUNTAS || [];
  const FORMAS = ["▲", "◆", "●", "■"];
  const TECLAS = ["1", "2", "3", "4"];
  const TIEMPOS_KAHOOT = [5, 10, 20, 30, 60, 90, 120, 240];
  const LS_CONFIG = "quizswa.config";
  const LS_FALLADAS = "quizswa.falladas";
  const NOMBRES_MODULO = {
    "1-fundamentos": "1. Fundamentos",
    "2-atributos-de-calidad": "2. Atributos de calidad",
    "3-tecnicas-de-arquitectura": "3. Técnicas de arquitectura",
    "4-tendencias-de-arquitectura": "4. Tendencias de arquitectura",
    "5-estilos-de-arquitectura": "5. Estilos de arquitectura",
  };
  // Nombres legibles para mazos sin numeración o con siglas.
  const NOMBRES_MAZO = {
    "actor-model": "Actor Model",
    "async-api": "AsyncAPI",
    "cell-based-architecture": "Cell-Based Architecture",
    "edge-computing": "Edge Computing",
    "graphql": "GraphQL",
    "mcp": "MCP (Model Context Protocol)",
    "microfrontends": "Micro Frontends",
    "monolitos-modulares": "Monolitos modulares",
    "open-telemetry": "OpenTelemetry",
    "platform-architecture": "Platform Architecture",
    "policy-as-code": "Policy as Code",
    "rag-and-vector-databases": "RAG y bases de datos vectoriales",
    "slm": "SLM (Small Language Models)",
  };

  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, ...hijos) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else n.setAttribute(k, v);
    }
    hijos.forEach((h) => n.append(h));
    return n;
  };
  const barajar = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const nombreMazo = (m) => {
    if (NOMBRES_MAZO[m]) return NOMBRES_MAZO[m];
    const [, num, resto] = m.match(/^(\d+)-(.*)$/) || [, "", m];
    const texto = resto.replace(/-/g, " ");
    return `${num ? num + " · " : ""}${texto.charAt(0).toUpperCase()}${texto.slice(1)}`;
  };
  const ref = (q) => `(${q.mazo}, diap. ${q.diap})`;

  // ---------- Estado ----------
  let juego = null;
  let temporizador = null;

  function mostrar(id) {
    document.querySelectorAll(".pantalla").forEach((p) => p.classList.remove("activa"));
    $(id).classList.add("activa");
    window.scrollTo(0, 0);
  }

  // ---------- Configuración ----------
  function leerConfigGuardada() {
    const params = new URLSearchParams(location.search);
    let cfg = {};
    try { cfg = JSON.parse(localStorage.getItem(LS_CONFIG)) || {}; } catch { /* sin config */ }
    if (params.has("n")) cfg.n = parseInt(params.get("n"), 10);
    if (params.has("t")) cfg.t = parseInt(params.get("t"), 10);
    if (params.has("temas")) cfg.temas = params.get("temas").split(",");
    return cfg;
  }

  function construirTemas(seleccion) {
    const cont = $("lista-temas");
    cont.innerHTML = "";
    const porModulo = {};
    BANCO.forEach((q) => {
      porModulo[q.modulo] ??= {};
      porModulo[q.modulo][q.mazo] = (porModulo[q.modulo][q.mazo] || 0) + 1;
    });
    Object.keys(porModulo).sort().forEach((mod) => {
      const bloque = el("div", { class: "modulo-temas" }, el("h4", { text: NOMBRES_MODULO[mod] || mod }));
      Object.keys(porModulo[mod]).sort().forEach((mazo) => {
        const cb = el("input", { type: "checkbox", value: mazo });
        cb.checked = !seleccion || seleccion.includes(mazo);
        cb.addEventListener("change", actualizarDisponibles);
        bloque.append(el("label", {}, cb, `${nombreMazo(mazo)} (${porModulo[mod][mazo]})`));
      });
      cont.append(bloque);
    });
  }

  const temasMarcados = () =>
    [...document.querySelectorAll("#lista-temas input:checked")].map((c) => c.value);

  function falladasGuardadas() {
    try { return JSON.parse(localStorage.getItem(LS_FALLADAS)) || []; } catch { return []; }
  }

  function candidatas() {
    const temas = temasMarcados();
    let lista = BANCO.filter((q) => temas.includes(q.mazo));
    if ($("solo-falladas").checked) {
      const ids = new Set(falladasGuardadas());
      lista = lista.filter((q) => ids.has(q.id));
    }
    return lista;
  }

  function actualizarDisponibles() {
    const n = candidatas().length;
    $("disponibles").textContent = `${n} disponibles con estos filtros`;
    $("boton-empezar").disabled = n === 0;
  }

  function iniciarConfig() {
    const cfg = leerConfigGuardada();
    $("n-preguntas").value = cfg.n || 30;
    $("segundos").value = cfg.t || 20;
    construirTemas(cfg.temas);
    const nf = falladasGuardadas().length;
    $("n-falladas").textContent = nf ? `(${nf})` : "(no hay)";
    $("solo-falladas").disabled = nf === 0;
    $("solo-falladas").addEventListener("change", actualizarDisponibles);
    $("todos-temas").addEventListener("click", () => {
      document.querySelectorAll("#lista-temas input").forEach((c) => (c.checked = true));
      actualizarDisponibles();
    });
    $("ningun-tema").addEventListener("click", () => {
      document.querySelectorAll("#lista-temas input").forEach((c) => (c.checked = false));
      actualizarDisponibles();
    });
    $("form-config").addEventListener("submit", (e) => {
      e.preventDefault();
      empezar();
    });
    actualizarDisponibles();
  }

  // ---------- Juego ----------
  function empezar(listaForzada) {
    const n = Math.max(1, parseInt($("n-preguntas").value, 10) || 30);
    const t = Math.min(240, Math.max(5, parseInt($("segundos").value, 10) || 20));
    const temas = temasMarcados();
    localStorage.setItem(LS_CONFIG, JSON.stringify({ n, t, temas }));

    const base = listaForzada || candidatas();
    const preguntas = barajar(base).slice(0, n).map((q) => {
      const orden = q.opciones.map((_, i) => i);
      const ordenFinal = $("mezclar-opciones").checked && q.opciones.length === 4 ? barajar(orden) : orden;
      return { ...q, orden: ordenFinal };
    });

    juego = { preguntas, t, i: 0, puntaje: 0, racha: 0, mejorRacha: 0, respuestas: [] };
    siguientePregunta();
  }

  function siguientePregunta() {
    if (juego.i >= juego.preguntas.length) return terminar();
    const q = juego.preguntas[juego.i];
    $("progreso-pregunta").textContent = `${juego.i + 1} / ${juego.preguntas.length}`;
    $("tema-pregunta").textContent = nombreMazo(q.mazo);
    $("marcador").textContent = `${juego.puntaje.toLocaleString("es-CO")} pts`;
    $("texto-pregunta").textContent = q.pregunta;
    $("racha").textContent = juego.racha >= 2 ? `🔥 ${juego.racha}` : "";

    const cont = $("opciones");
    cont.innerHTML = "";
    cont.classList.toggle("dos", q.opciones.length === 2);
    q.orden.forEach((idxOriginal, pos) => {
      const b = el("button", { class: `opcion c${pos}`, type: "button" },
        el("span", { class: "forma", text: FORMAS[pos] }),
        el("span", { text: q.opciones[idxOriginal] }),
        el("span", { class: "tecla", text: TECLAS[pos] }));
      b.addEventListener("click", () => responder(pos));
      cont.append(b);
    });

    juego.respondida = false;
    mostrar("pantalla-pregunta");
    arrancarReloj();
  }

  function arrancarReloj() {
    const inicio = performance.now();
    const limite = juego.t * 1000;
    juego.inicio = inicio;
    const reloj = $("reloj");
    const relleno = $("relleno-tiempo");
    clearInterval(temporizador);
    const tick = () => {
      const pasado = performance.now() - inicio;
      const restante = Math.max(0, limite - pasado);
      reloj.textContent = Math.ceil(restante / 1000);
      reloj.classList.toggle("urgente", restante <= 5000);
      relleno.style.width = `${(restante / limite) * 100}%`;
      if (restante <= 0) responder(null);
    };
    tick();
    temporizador = setInterval(tick, 100);
  }

  function responder(pos) {
    if (!juego || juego.respondida || !$("pantalla-pregunta").classList.contains("activa")) return;
    juego.respondida = true;
    clearInterval(temporizador);
    const q = juego.preguntas[juego.i];
    const tiempo = Math.min(juego.t * 1000, performance.now() - juego.inicio);
    const elegida = pos === null ? null : q.orden[pos];
    const acierto = elegida === q.correcta;

    let puntos = 0;
    let bono = 0;
    if (acierto) {
      // Como en Kahoot: hasta 1000 puntos, menos mientras más tardes (mínimo 500).
      puntos = Math.round(1000 * (1 - tiempo / (juego.t * 1000) / 2));
      bono = Math.min(500, juego.racha * 100);
      juego.racha += 1;
      juego.mejorRacha = Math.max(juego.mejorRacha, juego.racha);
    } else {
      juego.racha = 0;
    }
    juego.puntaje += puntos + bono;
    juego.respuestas.push({ q, elegida, acierto, tiempo, puntos: puntos + bono });

    // Marcar opciones
    [...$("opciones").children].forEach((b, p) => {
      if (q.orden[p] !== q.correcta) b.classList.add("apagada");
      if (p === pos) b.classList.add("elegida");
    });

    setTimeout(() => mostrarFeedback(acierto, pos === null, puntos, bono), 700);
  }

  function mostrarFeedback(acierto, sinTiempo, puntos, bono) {
    const q = juego.preguntas[juego.i];
    const banner = $("banner");
    banner.className = `banner ${acierto ? "ok" : "mal"}`;
    banner.innerHTML = "";
    banner.append(acierto ? "¡Correcto!" : sinTiempo ? "¡Se acabó el tiempo!" : "Incorrecto");
    const detalle = acierto
      ? `+${puntos}${bono ? ` · bono de racha +${bono}` : ""} · racha 🔥 ${juego.racha}`
      : "Racha perdida";
    banner.append(el("small", { text: detalle }));
    $("fb-pregunta").textContent = q.pregunta;
    $("fb-correcta").textContent = q.opciones[q.correcta];
    $("fb-explicacion").textContent = q.explicacion;
    $("fb-ref").textContent = ref(q);
    mostrar("pantalla-feedback");
    $("boton-siguiente").focus();
  }

  function terminar() {
    const r = juego.respuestas;
    const aciertos = r.filter((x) => x.acierto).length;
    $("final-puntaje").textContent = juego.puntaje.toLocaleString("es-CO");
    $("final-aciertos").textContent = `${aciertos}/${r.length}`;
    $("final-racha").textContent = juego.mejorRacha;
    const medio = r.reduce((s, x) => s + x.tiempo, 0) / r.length / 1000;
    $("final-tiempo").textContent = `${medio.toFixed(1)} s`;

    // Por tema
    const porTema = {};
    r.forEach((x) => {
      porTema[x.q.mazo] ??= { ok: 0, total: 0 };
      porTema[x.q.mazo].total += 1;
      if (x.acierto) porTema[x.q.mazo].ok += 1;
    });
    const cont = $("por-tema");
    cont.innerHTML = "";
    Object.entries(porTema)
      .sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total)
      .forEach(([mazo, v]) => {
        const pct = Math.round((v.ok / v.total) * 100);
        const color = pct >= 80 ? "var(--verde)" : pct >= 60 ? "var(--amarillo)" : "var(--rojo)";
        const barra = el("div", { class: "tema-barra" }, el("div", { style: `width:${pct}%;background:${color}` }));
        cont.append(el("div", { class: "tema-fila" },
          el("span", { text: nombreMazo(mazo) }), barra, el("span", { text: `${v.ok}/${v.total}` })));
      });

    // Falladas
    const falladas = r.filter((x) => !x.acierto);
    localStorage.setItem(LS_FALLADAS, JSON.stringify(falladas.map((x) => x.q.id)));
    const lista = $("lista-falladas");
    lista.innerHTML = "";
    $("bloque-falladas").style.display = falladas.length ? "" : "none";
    falladas.forEach((x) => {
      lista.append(el("li", {},
        el("strong", { text: x.q.pregunta }), el("br"),
        `✔ ${x.q.opciones[x.q.correcta]}`,
        x.elegida === null ? " · (sin responder)" : ` · tu respuesta: ${x.q.opciones[x.elegida]}`,
        el("span", { class: "ref", text: `${x.q.explicacion} ${ref(x.q)}` })));
    });
    $("boton-falladas").disabled = falladas.length === 0;
    $("msg-copiado").textContent = "";
    mostrar("pantalla-final");
  }

  // ---------- Exportar ----------
  function textoResultado() {
    const r = juego.respuestas;
    const aciertos = r.filter((x) => x.acierto).length;
    const hoy = new Date().toISOString().slice(0, 10);
    const porTema = {};
    r.forEach((x) => {
      porTema[x.q.mazo] ??= { ok: 0, total: 0 };
      porTema[x.q.mazo].total += 1;
      if (x.acierto) porTema[x.q.mazo].ok += 1;
    });
    const lineas = [
      `RESULTADO KAHOOT ${hoy}`,
      `Preguntas: ${r.length} · ${juego.t} s por pregunta`,
      `Aciertos: ${aciertos}/${r.length} (${Math.round((aciertos / r.length) * 100)}%) · Puntaje: ${juego.puntaje} · Mejor racha: ${juego.mejorRacha}`,
      "Por tema:",
      ...Object.entries(porTema).map(([m, v]) => `- ${m}: ${v.ok}/${v.total}`),
      "Falladas:",
      ...r.filter((x) => !x.acierto).map((x) =>
        `- [${x.q.mazo}, diap. ${x.q.diap}] ${x.q.pregunta} → correcta: ${x.q.opciones[x.q.correcta]}` +
        (x.elegida === null ? " (sin responder)" : ` | respondí: ${x.q.opciones[x.elegida]}`)),
    ];
    return lineas.join("\n");
  }

  async function copiarResultado() {
    const texto = `/kahoot resultados\n${textoResultado()}`;
    try {
      await navigator.clipboard.writeText(texto);
      $("msg-copiado").textContent = "Copiado. Pégalo en Claude Code para actualizar tu progreso.";
    } catch {
      const ta = el("textarea");
      ta.value = texto;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      $("msg-copiado").textContent = "Copiado (modo compatibilidad). Pégalo en Claude Code.";
    }
  }

  function descargarCSV() {
    const tiempo = TIEMPOS_KAHOOT.reduce((a, b) => (Math.abs(b - juego.t) < Math.abs(a - juego.t) ? b : a));
    const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
    const filas = [["Question", "Answer 1", "Answer 2", "Answer 3", "Answer 4", "Time limit (sec)", "Correct answer(s)"]];
    juego.preguntas.forEach((q) => {
      const ops = [...q.opciones, "", "", ""].slice(0, 4);
      filas.push([q.pregunta, ...ops, tiempo, q.correcta + 1]);
    });
    const csv = "﻿" + filas.map((f) => f.map(esc).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = el("a", { href: url, download: `kahoot-swa-${new Date().toISOString().slice(0, 10)}.csv` });
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---------- Eventos globales ----------
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if ($("pantalla-pregunta").classList.contains("activa")) {
      const mapa = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const pos = mapa[e.key.toLowerCase()];
      if (pos !== undefined && pos < juego.preguntas[juego.i].opciones.length) responder(pos);
    } else if ($("pantalla-feedback").classList.contains("activa") && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      $("boton-siguiente").click();
    }
  });

  $("boton-siguiente").addEventListener("click", () => {
    if (!$("pantalla-feedback").classList.contains("activa")) return;
    juego.i += 1;
    siguientePregunta();
  });
  $("boton-repetir").addEventListener("click", () => {
    $("n-falladas").textContent = `(${falladasGuardadas().length})`;
    $("solo-falladas").disabled = falladasGuardadas().length === 0;
    $("solo-falladas").checked = false;
    actualizarDisponibles();
    mostrar("pantalla-config");
  });
  $("boton-falladas").addEventListener("click", () => {
    const ids = new Set(falladasGuardadas());
    empezar(BANCO.filter((q) => ids.has(q.id)));
  });
  $("boton-copiar").addEventListener("click", copiarResultado);
  $("boton-csv").addEventListener("click", descargarCSV);

  if (!BANCO.length) {
    $("form-config").innerHTML = "<p>No hay preguntas. Genera <code>banco.js</code> con <code>python3 scripts/kahoot_banco.py</code>.</p>";
  } else {
    iniciarConfig();
  }
})();
