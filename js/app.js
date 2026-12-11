/* Estudio Máster RCSMM — app de estudio sin dependencias.
   Rutas por hash: #inicio, #historia, #conceptos, #palos, #palo-<id>, #compas, #practicar, #control, #fuentes
   Con varias asignaturas: #<asignatura>-<ruta> (p. ej. #tradicion-oral-inicio). */
{
const AS = (window.ASIGNATURAS || []).filter(a => a && a.id);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const store = {
  get(k, d) { try { const v = localStorage.getItem("em:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("em:" + k, JSON.stringify(v)); } catch (e) {} }
};
// En el visor de artefactos de Claude no se pueden incrustar vídeos: se dejan solo los enlaces.
const SIN_EMBED = /claude|anthropic/i.test(location.hostname) || /claude/i.test(document.referrer);

let A = AS.find(a => a.id === store.get("asig", "")) || AS[0];
const CAMPOS_DEF = [
  { k: "origen", t: "¿Cómo surge? (origen)" },
  { k: "familiaTxt", t: "Familia de palos y antecedentes" },
  { k: "posiciones", t: "Posiciones (por arriba, por medio…)" },
  { k: "estructura", t: "Estructura" },
  { k: "compas", t: "Compás y palmas (ritmo)" },
  { k: "modo", t: "Modo" },
  { k: "ejemplos", t: "Audiciones" }
];
const campos = () => A.campos || CAMPOS_DEF;
const unidades = () => A.palos || A.temas || [];
const etiqueta = () => A.etiquetaUnidades || "Palos";
const ET = () => Object.assign({ compas: "Compás", modo: "Modo", pos: "Posición", familia: "Familia" }, A.cortoEtiquetas || {});
const unidadSing = () => (A.etiquetaUnidades || "Palos").replace(/s$/, "").toLowerCase();

/* ---------- fuentes ---------- */
function fuenteInfo(k) {
  const f = (A.fuentes || {})[k];
  if (!f) return { lab: k, url: "", cls: "", cita: k };
  if (f.tipo === "apuntes") { const m = f.txt.match(/(\d{2})\/(\d{2})/); return { lab: f.corto ? f.corto : "Ap." + (m ? " " + m[1] + "/" + m[2] : " control"), url: "", cls: "ap", cita: f.txt }; }
  if (f.tipo === "web") { const u = (A.fpBase || "") + f.ruta; return { lab: "FP · " + f.txt.replace(/^.*: /, ""), url: u, cls: "fp", cita: (A.fpCita || "{t}. {u}").replace("{t}", f.txt).replace("{u}", u) }; }
  return { lab: f.corto || f.txt.slice(0, 24), url: f.url || "", cls: "bib", cita: f.txt };
}
function chips(ks) {
  if (!ks || !ks.length) return "";
  return '<span class="f">' + ks.map(k => { const i = fuenteInfo(k); return i.url ? `<a class="${i.cls}" href="${esc(i.url)}" target="_blank" rel="noopener" title="${esc(i.cita)}">${esc(i.lab)}</a>` : `<span class="${i.cls}" title="${esc(i.cita)}">${esc(i.lab)}</span>`; }).join("") + "</span>";
}
const esAmp = f => { const k = (f || [])[0], x = (A.fuentes || {})[k]; return !!x && x.tipo !== "apuntes"; };
const par = arr => (arr || []).map(([t, f]) => `<p${esAmp(f) ? ' class="amp"' : ""}>${esc(t)}${chips(f)}</p>`).join("");
const linea = arr => (arr || []).map(([t, f]) => `${esc(t)}${chips(f)}`).join(" ");

/* ---------- vídeos ---------- */
function videoHTML(v) {
  const url = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
  const pant = SIN_EMBED ? "" : `<div class="pant"><button type="button" data-yt="${esc(v.id)}" aria-label="Reproducir ${esc(v.t)}"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#ffffff22" stroke="#fff" stroke-width="2"/><path d="M19 15l15 9-15 9z" fill="#fff"/></svg>Escuchar aquí</button></div>`;
  return `<div class="video">${pant}<div class="txt"><b>${esc(v.t)}</b>${esc(v.who || "")}${v.ap ? ' <span class="chip">Citado en clase</span>' : ""}${v.nota ? `<div class="sub">${esc(v.nota)}</div>` : ""}<a href="${url}" target="_blank" rel="noopener">Abrir en YouTube ↗</a></div></div>`;
}
const videos = arr => arr && arr.length ? `<div class="videos">${arr.map(videoHTML).join("")}</div>` : "";
document.addEventListener("click", e => {
  const b = e.target.closest("button[data-yt]"); if (!b) return;
  const f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.dataset.yt) + "?autoplay=1&rel=0";
  f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; f.title = b.getAttribute("aria-label") || "Vídeo";
  b.replaceWith(f);
});


/* ---------- notación rítmica (SVG propio) ---------- */
function parseBar(str, base) {
  const out = []; let g = base || 0, inG = false;
  str.replace(/\[/g, " [ ").replace(/\]/g, " ] ").trim().split(/\s+/).forEach(t => {
    if (t === "[") { inG = true; g++; return; } if (t === "]") { inG = false; return; }
    const m = t.match(/^(r?)(16|8\.|8|4\.|4|2)(?::([^>]*))?(>?)$/); if (!m) return;
    const dur = { "16": 1, "8": 2, "8.": 3, "4": 4, "4.": 6, "2": 8 }[m[2]];
    out.push({ r: !!m[1], d: dur, dot: m[2].endsWith("."), l: m[3] || "", a: !!m[4], g: inG ? g : 0 });
  });
  return out;
}
function notaSVG(bars) {
  const Y = 64, TOP = 30, parts = [], ev = [];
  let x = 10;
  parts.push(`<rect x="${x}" y="${Y - 12}" width="3" height="24"/><rect x="${x + 6}" y="${Y - 12}" width="3" height="24"/>`); x += 22;
  let lastTs = "";
  bars.forEach((b, bi) => {
    if (b.ts && b.ts !== lastTs) { const [n, d] = b.ts.split("/"); parts.push(`<text class="ts" x="${x + 8}" y="${Y - 4}" text-anchor="middle">${esc(n)}</text><text class="ts" x="${x + 8}" y="${Y + 18}" text-anchor="middle">${esc(d)}</text>`); x += 28; lastTs = b.ts; }
    x += 8;
    const notes = parseBar(b.s, (bi + 1) * 100);
    notes.forEach(n => { n.x = x; ev.push(n); x += 14 + 9 * n.d; });
    const fin = bi === bars.length - 1;
    parts.push(fin ? `<rect x="${x}" y="${Y - 20}" width="1.5" height="40"/><rect x="${x + 5}" y="${Y - 20}" width="4.5" height="40"/>` : `<rect x="${x}" y="${Y - 20}" width="1.5" height="40"/>`);
    x += fin ? 12 : 4;
  });
  ev.forEach((n, i) => {
    const sx = n.x + 5.6;
    if (n.r) {
      if (n.d === 2) parts.push(`<circle cx="${n.x + 1}" cy="${Y - 7}" r="3.2"/><path d="M${n.x + 1} ${Y - 7}q4 3 7 -1l-6 17" fill="none" stroke="currentColor" stroke-width="1.8"/>`);
      else if (n.d === 4) parts.push(`<path d="M${n.x - 2} ${Y - 17}l7 8l-5 6l6 7q-8 -3 -5 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>`);
      else parts.push(`<rect x="${n.x - 3}" y="${Y - 7}" width="15" height="7"/>`);
    } else {
      parts.push(`<ellipse cx="${n.x}" cy="${Y}" rx="6.6" ry="4.7" transform="rotate(-20 ${n.x} ${Y})"/><rect x="${sx - 0.8}" y="${TOP}" width="1.6" height="${Y - TOP - 1}"/>`);
      if (n.dot) parts.push(`<circle cx="${n.x + 13}" cy="${Y - 3}" r="2.3"/>`);
      if (n.d < 4 && !n.g) parts.push(`<path d="M${sx - 0.8} ${TOP}c2 7 11 9 8 21c0 -9 -5 -11 -8 -13z"/>`);
    }
    if (n.a) parts.push(`<text class="acc" x="${n.r ? n.x + 3 : sx}" y="${TOP - 8}" text-anchor="middle">&gt;</text>`);
    if (n.l) parts.push(`<text class="cnt" x="${n.x + 3}" y="${Y + 40}" text-anchor="middle">${esc(n.l)}</text>`);
  });
  const grupos = {};
  ev.forEach((n, i) => { if (n.g && !n.r) (grupos[n.g] = grupos[n.g] || []).push(n); });
  Object.values(grupos).forEach(gr => {
    if (gr.length < 2) { const n = gr[0]; parts.push(`<path d="M${n.x + 4.8} ${TOP}c2 7 11 9 8 21c0 -9 -5 -11 -8 -13z"/>`); return; }
    const a = gr[0].x + 5.6, b = gr[gr.length - 1].x + 5.6;
    parts.push(`<rect x="${a - 0.8}" y="${TOP}" width="${b - a + 1.6}" height="5"/>`);
    gr.forEach((n, i) => { if (n.d === 1) { const nx = gr[i + 1], pv = gr[i - 1];
      if (nx && nx.d === 1) parts.push(`<rect x="${n.x + 4.8}" y="${TOP + 8}" width="${nx.x - n.x + 1.6}" height="4.5"/>`);
      else if (!(pv && pv.d === 1)) parts.push(`<rect x="${(pv ? n.x - 4 : n.x + 4.8)}" y="${TOP + 8}" width="9" height="4.5"/>`); } });
  });
  return `<svg class="nota" viewBox="0 0 ${x + 6} 116" style="width:100%;max-width:${x + 6}px;min-width:${Math.min(x + 6, 420)}px;height:auto" role="img" aria-label="Notación rítmica"><line x1="6" x2="${x}" y1="${Y}" y2="${Y}" stroke="currentColor" stroke-width="1"/><g fill="currentColor">${parts.join("")}</g></svg>`;
}
function notacionHTML(k) {
  const l = (A.notacion || {})[k]; if (!l) return "";
  return l.map(n => `<figure class="ritmoFig"><figcaption><b>${esc(n.tit)}</b>${chips(n.f)}</figcaption><div class="scroll">${notaSVG(n.bars)}</div>${n.nota ? `<p class="sub">${esc(n.nota)}</p>` : ""}</figure>`).join("");
}

/* ---------- reloj de compás (SVG) ---------- */
function relojSVG(r, id) {
  const n = r.tiempos, cx = 200, cy = 200, R = 150, items = [];
  for (let i = 0; i < n; i++) {
    const num = ((r.empieza - 1 + i) % n) + 1;
    const ang = (i / n) * 2 * Math.PI - Math.PI / 2;
    const x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
    const ac = r.acentos.includes(num), sil = (r.silencio || []).includes(num);
    items.push(`<g data-b="${num}"><circle class="${ac ? "ac" : "db"}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${ac ? 24 : 17}" ${sil ? 'stroke-dasharray="4 4" fill="none" stroke="currentColor"' : ""}/><text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" ${ac ? 'style="fill:#fff"' : ""}>${num}</text></g>`);
  }
  return `<svg class="reloj" id="${id}" viewBox="0 0 400 400" role="img" aria-label="Reloj de compás de ${esc(r.nombre)}: acentos en ${r.acentos.join(", ")}"><circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="2"/><text x="200" y="196" text-anchor="middle" style="font:650 24px Literata,serif">${esc(r.nombre)}</text><text x="200" y="222" text-anchor="middle" style="font-size:14px;opacity:.7">acentos: ${r.acentos.join(" · ")}</text>${items.join("")}</svg>`;
}

/* ---------- audio de palmas ---------- */
let ctx = null, timer = null, paso = 0;
function palma(fuerte) {
  if (!ctx) return;
  const len = 0.09, buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4);
  const s = ctx.createBufferSource(); s.buffer = buf;
  const fl = ctx.createBiquadFilter(); fl.type = "bandpass"; fl.frequency.value = fuerte ? 1700 : 900; fl.Q.value = 0.9;
  const g = ctx.createGain(); g.gain.value = fuerte ? 1.0 : 0.28;
  s.connect(fl).connect(g).connect(ctx.destination); s.start();
}
function parar() { if (timer) clearInterval(timer); timer = null; document.querySelectorAll(".on").forEach(e => e.classList.remove("on")); }
function tocar(r, bpm, svgId, cuentaId) {
  parar();
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) { ctx = null; }
  paso = 0;
  const tick = () => {
    const num = ((r.empieza - 1 + paso) % r.tiempos) + 1;
    document.querySelectorAll(".on").forEach(e => e.classList.remove("on"));
    const g = document.querySelector(`#${svgId} g[data-b="${num}"] circle`); if (g) g.classList.add("on");
    const c = document.querySelector(`#${cuentaId} [data-b="${num}"]`); if (c) c.classList.add("on");
    if (!(r.silencio || []).includes(num)) palma(r.acentos.includes(num));
    paso++;
  };
  tick(); timer = setInterval(tick, 60000 / bpm);
}

/* ---------- vistas ---------- */
const V = {};
V.inicio = () => {
  const ps = unidades(), hechos = store.get("hechos-" + A.id, []);
  const r0 = A.ritmos && (A.ritmos.solea || Object.values(A.ritmos)[0]);
  const ex = ps.filter(p => p.examen);
  return `<section class="hero"><div><p class="chip v">${esc(A.curso || "")}</p><h1>${esc(A.titulo)}</h1>
  ${A.control ? `<p class="sub">Para el control: ${A.control.bloques.map(b => esc(b.t.split(":")[0])).join(" · ")}.</p>` : ""}
  <div class="btns"><a class="b" href="${h("palos")}">Estudiar los ${esc(etiqueta().toLowerCase())}</a>${A.ritmos ? `<a class="b sec" href="${h("compas")}">Practicar el compás</a>` : ""}${ps.length ? `<a class="b sec" href="${h("practicar")}">Ponerme a prueba</a>` : ""}</div>
  ${ps.length ? `<p class="sub">Llevas ${hechos.filter(x => ps.some(p => p.id === x)).length} de ${ps.length} ${esc(etiqueta().toLowerCase())} marcados como estudiados.</p>` : ""}</div>
  <div>${r0 ? relojSVG(r0, "relojInicio") : ""}</div></section>
  ${A.pendiente ? `<div class="aviso">${esc(A.pendiente)}</div>` : ""}
  ${ex.length ? `<h2>Entran en el control</h2><div class="rej">${ex.map(ficha).join("")}</div>` : ""}
  ${ps.filter(p => !p.examen).length ? `<h2>Resto de ${esc(etiqueta().toLowerCase())}</h2><div class="rej">${ps.filter(p => !p.examen).map(ficha).join("")}</div>` : ""}
  ${A.intro ? `<h2>${esc(A.introTitulo || "Introducción")}</h2><div class="lect">${par(A.intro)}</div>` : ""}`;
};
function ficha(p) {
  const hechos = store.get("hechos-" + A.id, []);
  const c = p.corto || {};
  return `<a class="ficha" href="${h("palo-" + p.id)}">${hechos.includes(p.id) ? '<span class="est">✓ estudiado</span>' : ""}<h3>${esc(p.nombre)}</h3>
  ${p.examen ? '<span class="chip">Entra en el control</span> ' : ""}<span class="chip g">${esc(p.familia)}</span>
  ${c.compas ? `<dl><dt>${ET().compas}</dt><dd>${esc(c.compas)}</dd><dt>${ET().modo}</dt><dd>${esc(c.modo)}</dd><dt>${ET().pos}</dt><dd>${esc(c.pos)}</dd></dl>` : ""}</a>`;
}
const miniRitmos = p => {
  const l = p.ritmo && A.notacion ? A.notacion[p.ritmo] : null;
  if (!l) return '<p class="sinR">Ritmo libre: sin palmas.</p>';
  return `<div class="miniR">${l.map(n => `<figure><figcaption>${esc(n.tit)}${chips(n.f)}</figcaption>${notaSVG(n.bars)}</figure>`).join("")}</div>`;
};
V.tabla = () => {
  const T = A.tablaPalos; if (!T) return V.palos();
  const filas = unidades().filter(p => T.filas[p.id]);
  const conF = store.get("tabla-fuentes", false);
  return `<div class="hoja-cab"><h1>Tabla de palos</h1>
  <label class="chk"><input type="checkbox" id="verFuentes" ${conF ? "checked" : ""}> Mostrar fuentes</label></div>
  <p class="sub">Cada fila es un palo; pulsa el nombre para abrir su ficha. Celdas en gris: dato de Flamencópolis (los apuntes no lo dan).</p>
  <div class="hoja${conF ? "" : " sinF"}"><table><thead><tr><th>Palo</th>${T.columnas.map(([, t]) => `<th>${esc(t)}</th>`).join("")}</tr></thead><tbody>
  ${filas.map(p => `<tr><th rowspan="2"><a href="${h("palo-" + p.id)}">${esc(p.nombre)}</a></th>${T.columnas.map(([k]) => { const c = T.filas[p.id][k]; return c ? `<td${esAmp(c[1]) ? ' class="amp"' : ""}>${esc(c[0])}${chips(c[1])}</td>` : "<td>—</td>"; }).join("")}</tr>
  <tr class="filaR"><td colspan="${T.columnas.length}">${miniRitmos(p)}</td></tr>`).join("")}
  </tbody></table></div>${tablaPalmasHTML()}`;
};
const tablaPalmasHTML = () => {
  const P = A.tablaPalmas; if (!P) return "";
  const celda = c => c ? `<td${esAmp(c[1]) ? ' class="amp"' : ""}>${esc(c[0])}${chips(c[1])}</td>` : "<td>—</td>";
  return `<h2 id="palmas">Tabla de palmas</h2>
  <div class="hoja hojaP${store.get("tabla-fuentes", false) ? "" : " sinF"}"><table><thead><tr><th>Palo</th>${P.columnas.map(([, t]) => `<th>${esc(t)}</th>`).join("")}<th>Ritmo</th></tr></thead><tbody>
  ${P.filas.map(f => `<tr><th><a href="${h("palo-" + f.id)}">${esc(f.nombre)}</a></th>${P.columnas.map(([k]) => celda(f[k])).join("")}<td class="celR">${miniRitmos({ ritmo: f.ritmo })}</td></tr>`).join("")}
  </tbody></table></div>`;
};
V.palos = () => `<h1>${esc(etiqueta())}</h1>${A.criterio ? `<p class="sub criterio">${esc(A.criterio)}</p>` : ""}${A.familiasTexto ? `<div class="lect">${par(A.familiasTexto)}</div>` : ""}${A.tablaPalos ? `<p><a class="b sec" href="${h("tabla")}">Ver todos los palos en una tabla</a></p>` : ""}<div class="rej">${unidades().map(ficha).join("")}</div>`;
V.palo = id => {
  const p = unidades().find(x => x.id === id); if (!p) return V.palos();
  const hechos = store.get("hechos-" + A.id, []), c = p.corto || {};
  const r = p.ritmo && A.ritmos ? A.ritmos[p.ritmo] : null;
  const cs = campos();
  const cuerpo = k => {
    if (k === "ejemplos") return videos(p.ejemplos);
    let html = par(p[k]);
    if (k === "compas" && p.ritmo) html += notacionHTML(p.ritmo);
    if (k === "compas" && r) html += `<div class="btns"><a class="b sec" href="${h("compas")}" data-ritmo="${esc(p.ritmo)}">Escuchar el compás de ${esc(r.nombre)} con palmas</a></div>`;
    return html || '<p class="sub">Sin datos en los apuntes ni en las fuentes consultadas.</p>';
  };
  return `<p><a href="${h("palos")}">← ${esc(etiqueta())}</a></p>
  <div class="cab"><h1>${esc(p.nombre)}</h1>${p.examen ? '<span class="chip">Entra en el control</span>' : ""}<span class="chip g">Familia: ${esc(p.familia)}</span></div>
  <p class="resumen">${linea(p.resumen)}</p>
  ${c.compas ? `<div class="resumenTab"><div><b>${ET().compas}</b>${esc(c.compas)}</div><div><b>${ET().modo}</b>${esc(c.modo)}</div><div><b>${ET().pos}</b>${esc(c.pos)}</div><div><b>${ET().familia}</b>${esc(c.familia)}</div></div>` : ""}
  <label class="marcar"><input type="checkbox" id="hecho" ${hechos.includes(p.id) ? "checked" : ""}> Marcar como estudiado</label>
  <nav class="indice" aria-label="Apartados">${cs.map(x => `<a href="#" data-ir="c-${x.k}">${esc(x.t.split(" (")[0])}</a>`).join("")}${p.sub && p.sub.length ? '<a href="#" data-ir="c-sub">Subestilos</a>' : ""}</nav>
  ${cs.map(x => `<section class="campo" id="c-${x.k}"><h2>${esc(x.t)}</h2><div class="cuerpo">${cuerpo(x.k)}</div></section>`).join("")}
  ${p.sub && p.sub.length ? `<section class="campo" id="c-sub"><h2>Subestilos de la familia</h2><div class="cuerpo">${p.sub.map(s => `<details class="subest"><summary>${esc(s.nombre)}</summary>${par(s.txt)}${videos(s.ej)}</details>`).join("")}</div></section>` : ""}
  <section class="campo"><h2>Fuentes de esta ficha</h2><div class="cuerpo"><ul class="biblio">${(p.fuentes || []).map(k => { const i = fuenteInfo(k); return `<li>${i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.cita)}</a>` : esc(i.cita)}</li>`; }).join("")}</ul></div></section>`;
};
V.historia = () => `<h1>Origen e historia</h1>
  ${A.historia ? `<ol class="linea">${A.historia.map(e => `<li><span class="fecha">${esc(e.fecha)}</span> — <b>${esc(e.titulo)}</b>${par(e.items)}</li>`).join("")}</ol>` : ""}
  ${A.reflexion ? `<h2>Para reflexionar</h2><div class="lect">${par(A.reflexion)}</div>` : ""}
  ${A.clasica ? `<h2>Relación del flamenco con la música clásica</h2><div class="lect">${par(A.clasica)}</div>${videos(A.clasicaEjemplos)}` : ""}`;
V.conceptos = () => {
  const t = A.terminologia, P = A.posiciones, F = A.forma;
  const gl = A.glosario || [], gClase = gl.filter(g => g.clase), gResto = gl.filter(g => !g.clase);
  const art = g => `<article id="g-${slug(g.t)}"><h3>${esc(g.t)}</h3>${par(g.d)}</article>`;
  return `<h1>${esc(A.etiquetaConceptos || "Conceptos")}</h1>${A.criterio ? `<p class="sub criterio">${esc(A.criterio)}</p>` : ""}
  ${gClase.length ? `<h2>Vocabulario técnico de clase</h2><div class="glos">${gClase.map(art).join("")}</div>` : ""}
  ${t ? `<h2>Género, estilo, variante y versión</h2><div class="lect">${par(t.texto)}</div>
    <div class="esquema"><div><b>Género</b>${esc(t.esquema.genero)}</div><div><b>Estilo</b>${esc(t.esquema.estilo)}</div>${t.esquema.variantes.map(v => `<div><b>Variante</b>${esc(v.v)}<br><span class="sub">Versiones: ${v.versiones.map(esc).join("; ")}</span></div>`).join("")}</div><p class="sub">Esquema de los apuntes${chips(t.esquema.fuente)}</p>` : ""}
  ${P ? `<h2>Posiciones de la guitarra</h2><div class="lect">${par(P.texto)}</div>
    <table class="stack"><thead><tr><th>Posición</th><th>Suena</th><th>Uso</th></tr></thead><tbody>${P.tabla.map(r => `<tr><td><b>${esc(r.pos)}</b></td><td>${esc(r.nota)}</td><td>${esc(r.uso)}${chips(r.f)}</td></tr>`).join("")}</tbody></table>
    ${P.apuntes ? `<div class="aviso">${par(P.apuntes)}</div>` : ""}` : ""}
  ${F ? `<h2>Forma de un cante</h2><ol class="pasos">${F.pasos.map(s => `<li>${esc(s)}</li>`).join("")}</ol><div class="lect">${par(F.texto)}</div>` : ""}
  ${gResto.length ? `<h2>${gClase.length ? "Más términos" : "Glosario"}</h2><div class="glos">${gResto.map(art).join("")}</div>` : ""}`;
};
V.teoria = () => {
  const S = A.secciones || [];
  const lista = l => `<ul class="lect">${l.map(([t, f]) => `<li>${esc(t)}${chips(f)}</li>`).join("")}</ul>`;
  const tabla = t => `<div class="scroll"><table class="stack"><thead><tr>${t.cab.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.filas.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><b>${esc(c)}</b></td>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const anal = l => l.map(a => `<div class="analisis"><p><b>${esc(a.t)}</b> — ${esc(a.d)}</p><pre>Música: ${esc(a.m)}${a.x ? "\nTexto:  " + esc(a.x).replace(/\n/g, "\n        ") : ""}</pre></div>`).join("");
  const TIT = { ap: "Lo que añade Ap. N.", fp: "Ampliación (Flamencópolis y bibliografía)" };
  const bloque = b => `<div class="bloque${b.tipo ? " bl-" + b.tipo : ""}">${b.tipo ? `<p class="etq">${TIT[b.tipo]}</p>` : ""}${b.sub ? `<h3>${esc(b.sub)}</h3>` : ""}${b.items ? `<div class="lect">${par(b.items)}</div>` : ""}${b.lista ? lista(b.lista) : ""}${b.tabla ? tabla(b.tabla) + (b.f ? `<p class="sub">Fuente${chips(b.f)}</p>` : "") : ""}${b.analisis ? anal(b.analisis) + (b.f ? `<p class="sub">Fuente${chips(b.f)}</p>` : "") : ""}${b.videos ? videos(b.videos) : ""}</div>`;
  return `<h1>Teoría</h1>${A.criterio ? `<p class="sub criterio">${esc(A.criterio)}</p>` : ""}${A.intro ? `<div class="lect">${par(A.intro)}</div>` : ""}
  <nav class="indice" aria-label="Apartados">${S.map(x => `<a href="#" data-ir="t-${esc(x.id)}">${esc(x.titulo)}</a>`).join("")}</nav>
  ${S.map(x => `<section id="t-${esc(x.id)}"><h2>${esc(x.titulo)}</h2>${x.bloques.map(bloque).join("")}</section>`).join("")}`;
};
V.audiciones = () => {
  const G = A.audiciones || [];
  const fila = a => `<article class="aud"><h3>${esc(a.palo)}</h3><p>${esc(a.who || "—")}${a.cante ? " · " + esc(a.cante) : ""}${a.ir ? ` · <a href="${h("palo-" + a.ir)}">ficha</a>` : ""}</p>${a.nota ? `<p class="sub">${esc(a.nota)}</p>` : ""}${a.id ? videoHTML({ id: a.id, t: "", who: "" }) : '<p class="noloc">No localizada en YouTube</p>'}</article>`;
  return `<h1>Audiciones</h1><p class="sub">Las audiciones que se pusieron en clase, en el orden de los apuntes. Son las que con más probabilidad salen en la parte práctica del control.</p>
  ${G.map(g => `<h2>${esc(g.grupo)}${chips(g.f)}</h2><div class="auds">${g.items.map(fila).join("")}</div>`).join("")}`;
};
const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
V.compas = () => {
  if (!A.ritmos) return "<h1>Compás</h1><p>Esta asignatura no tiene ritmos todavía.</p>";
  const sel = store.get("ritmo", "solea"), k = A.ritmos[sel] ? sel : Object.keys(A.ritmos)[0], r = A.ritmos[k];
  return `<h1>Compás y palmas</h1><div class="compas"><div>${relojSVG(r, "relojC")}</div><div class="ctrl">
  <label>Palo<select id="selRitmo">${Object.entries(A.ritmos).map(([id, x]) => `<option value="${esc(id)}" ${id === k ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}</select></label>
  <label><span>Velocidad: <b id="bpmV">${r.bpm}</b> golpes por minuto</span><input type="range" id="bpm" min="40" max="280" value="${r.bpm}"></label>
  <div class="btns"><button class="b" id="play" type="button">▶ Tocar palmas</button><button class="b sec" id="stop" type="button">■ Parar</button></div>
  <div class="cuenta" id="cuentaC">${Array.from({ length: r.tiempos }, (_, i) => { const n = ((r.empieza - 1 + i) % r.tiempos) + 1; return `<span data-b="${n}" class="${r.acentos.includes(n) ? "ac" : ""} ${(r.silencio || []).includes(n) ? "sil" : ""}">${n}</span>`; }).join("")}</div>
  <div>${par(r.txt)}</div>${notacionHTML(k)}<p class="sub">Golpe fuerte = palma sonora en los acentos; golpe suave = palma sorda. La velocidad es orientativa.</p></div></div>`;
};
V.control = () => A.control ? `<h1>El control</h1><div class="lect">${par(A.control.texto)}</div><div class="rej">${A.control.bloques.map(b => `<a class="ficha" href="${h(b.ir)}"><h3>${esc(b.t.split(":")[0])}</h3><p>${esc(b.t.includes(":") ? b.t.split(":").slice(1).join(":") : "")}</p></a>`).join("")}</div>
  <h2>Guion para responder por un palo</h2><ol class="pasos"><li>Origen</li><li>Familia y antecedentes</li><li>Compás</li><li>Armonía (modo y posición)</li><li>Estructura</li><li>Ejemplos (intérprete y obra)</li></ol>
  <div class="rej">${unidades().filter(p => p.examen).map(ficha).join("")}</div>
  ${A.noLocalizadas ? `<h2>${esc(A.tituloNoLocalizadas || "Audiciones de clase no localizadas en YouTube")}</h2><ul>${A.noLocalizadas.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}` : "<h1>Control</h1><p>Sin información todavía.</p>";
V.fuentes = () => {
  const F = A.fuentes || {}, ks = Object.keys(F);
  const grupo = (tipo, tit) => { const l = ks.filter(k => F[k].tipo === tipo).map(k => fuenteInfo(k)); return l.length ? `<h2>${tit}</h2><ul class="biblio">${l.map(i => `<li>${i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.cita)}</a>` : esc(i.cita)}</li>`).join("")}</ul>` : ""; };
  return `<h1>Fuentes</h1><div class="lect"><p>Cada dato de la app lleva una etiqueta con su fuente: <span class="f"><span class="ap">Ap.</span></span> son tus apuntes de clase (con la fecha), <span class="f"><a class="fp" href="#">FP</a></span> enlaza a la página de Flamencópolis de donde sale, y el resto remite a la bibliografía. Las referencias siguen la norma ISO 690.</p>
  <p>Los vídeos son los que enlaza el propio Flamencópolis en cada palo o los que se citaron en clase; se comprobó que estaban disponibles el 8 de diciembre de 2026.</p></div>
  ${grupo("biblio", "Bibliografía")}${grupo("apuntes", "Apuntes de clase")}${grupo("web", "Flamencópolis (Faustino Núñez)")}`;
};

/* ---------- práctica ---------- */
let modo = store.get("modoPractica", "test"), punt = { ok: 0, n: 0 }, pex = { ok: 0, n: 0, aud: 0 };
V.practicar = () => `<h1>Ponerme a prueba</h1><div class="modos" role="group" aria-label="Tipo de práctica">
  ${[["test", "Test de características"], ["tarjetas", "Tarjetas de repaso"], ["audicion", "Adivina el palo (audición)"], ["examen", "Examen de prueba"]].map(([m, t]) => `<button type="button" data-modo="${m}" aria-pressed="${modo === m}">${t}</button>`).join("")}</div><div id="zona"></div>`;
function preguntaTest() {
  const ps = unidades().filter(p => p.corto);
  const tipos = [];
  const QP = Object.assign({ compas: "¿Qué compás tiene", modo: "¿En qué modo se canta y se toca", pos: "¿En qué posición de la guitarra se toca" }, A.cortoPreguntas || {});
  const attrs = [["compas", QP.compas], ["modo", QP.modo], ["pos", QP.pos]];
  attrs.forEach(([a, q]) => tipos.push(() => { const p = pick(ps); const otros = shuffle([...new Set(ps.filter(x => x.corto[a] !== p.corto[a]).map(x => x.corto[a]))]).slice(0, 3); return { q: `${q} «${p.nombre}»?`, ok: p.corto[a], ops: shuffle([p.corto[a], ...otros]), ir: "palo-" + p.id }; }));
  const subs = ps.flatMap(p => (p.sub || []).map(s => ({ s, p })));
  if (subs.length) tipos.push(() => { const { s, p } = pick(subs); return { q: `¿A qué familia pertenece «${s.nombre}»?`, ok: p.nombre, ops: shuffle([p.nombre, ...shuffle(ps.filter(x => x !== p).map(x => x.nombre)).slice(0, 3)]), ir: "palo-" + p.id }; });
  const gl = A.glosario || [];
  if (gl.length > 3) tipos.push(() => { const g = pick(gl); const def = x => x.d[0][0].split(/(?<=\.)\s/)[0]; return { q: `¿Qué es «${g.t}»?`, ok: def(g), ops: shuffle([def(g), ...shuffle(gl.filter(x => x !== g)).slice(0, 3).map(def)]), ir: "conceptos" }; });
  tipos.push(() => { const p = pick(ps); const pista = `${p.corto.compas} · ${p.corto.modo}`; return { q: `¿Qué ${unidadSing()} es? ${pista}`, ok: p.nombre, ops: shuffle([p.nombre, ...shuffle(ps.filter(x => x !== p && `${x.corto.compas} · ${x.corto.modo}` !== pista).map(x => x.nombre)).slice(0, 3)]), ir: "palo-" + p.id }; });
  return pick(tipos)();
}

const normT = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n").trim();
function casa(resp, claves) {
  const r = " " + normT(resp).replace(/[^a-z0-9/]+/g, " ") + " ";
  if (r.trim().length === 0) return false;
  return (claves || []).some(k => { k = normT(k); return k.length <= 3 ? r.includes(" " + k + " ") : r.includes(" " + k); });
}
const EXAM_CAMPOS = [
  { k: "palo", t: "Palo", ph: "¿Qué palo suena?", sol: p => p.nombre },
  { k: "familia", t: "Familia de palos", ph: "¿A qué familia pertenece?", sol: p => p.corto.familia },
  { k: "compas", t: "Compás", ph: "Ej.: 12 tiempos, binario, libre…", sol: p => p.corto.compas },
  { k: "modo", t: "Modo", ph: "Ej.: modo flamenco, mayor…", sol: p => p.corto.modo },
  { k: "pos", t: "Posición de la guitarra", ph: "Ej.: por arriba, por medio…", sol: p => p.corto.pos }
];
function pintarExamen(z) {
  if (SIN_EMBED) { z.innerHTML = '<div class="aviso"><p>El examen de prueba necesita reproducir YouTube dentro de la página, y esta vista no lo permite. Ábrelo desde GitHub Pages.</p></div>'; return; }
  const noVale = v => v.clasica || /Faustino|Flamencópolis|Aprendiz|Larrocha|Berganza|Baile|RTVE/i.test(v.who || "");
  const enPractica = unidades().filter(p => p.practica);
  const ps = (enPractica.length ? enPractica : unidades()).filter(p => p.claves && (p.ejemplos || []).some(v => !noVale(v)));
  if (!ps.length) { z.innerHTML = '<div class="aviso"><p>Esta asignatura todavía no tiene audiciones para el examen de prueba.</p></div>'; return; }
  const p = pick(ps), vs = p.ejemplos.filter(v => !noVale(v)), deClase = vs.filter(v => v.ap);
  const v = deClase.length && Math.random() < 0.7 ? pick(deClase) : pick(vs);
  const campos = EXAM_CAMPOS.filter(c => p.claves[c.k]);
  const total = campos.length + 1;
  z.innerHTML = `<div class="preg examen"><p class="marcador" id="mEx">${pex.aud ? `Llevas ${pex.ok} de ${pex.n} respuestas correctas en ${pex.aud} audiciones` : "Escucha la audición y rellena los campos. Suenan los palos de la parte práctica del control (tango, seguiriya, fandango, soleá, alegrías y rumba), con preferencia por las audiciones citadas en clase."}</p>
    <div class="video oculta" style="max-width:560px"><div class="pant"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1&controls=0&rel=0" allow="autoplay; encrypted-media" title="Audición"></iframe></div><div class="tapa" id="tapa">Sonando… (el título está tapado)<br><small>Si no suena, toca aquí para destapar el reproductor y darle al play</small></div></div>
    <form id="fEx" autocomplete="off">
    ${campos.map(c => `<label class="campoEx" id="l-${c.k}"><span>${c.t}</span><input name="${c.k}" placeholder="${esc(c.ph)}"><output></output></label>`).join("")}
    <label class="campoEx" id="l-origen"><span>¿Cómo surge? (origen)</span><textarea name="origen" rows="3" placeholder="Escribe lo que recuerdes de su origen"></textarea><output></output></label>
    <div class="btns"><button class="b" type="submit">Corregir</button><button class="b sec" type="button" id="saltar">Otra audición</button></div></form>
    <div id="resEx" hidden></div></div>`;
  $("#tapa").onclick = () => $("#tapa").remove();
  $("#saltar").onclick = () => pintarExamen(z);
  $("#fEx").onsubmit = e => {
    e.preventDefault();
    const f = e.target; if (f.dataset.hecho) return; f.dataset.hecho = 1;
    let ok = 0;
    campos.forEach(c => {
      const bien = casa(f[c.k].value, p.claves[c.k]); if (bien) ok++;
      const l = $("#l-" + c.k); l.classList.add(bien ? "ok" : "ko");
      l.querySelector("output").textContent = (bien ? "✓ " : "✗ ") + "Respuesta de la ficha: " + c.sol(p);
      f[c.k].readOnly = true;
    });
    const t = $("#tapa"); if (t) t.remove();
    const lo = $("#l-origen"); f.origen.readOnly = true;
    lo.querySelector("output").innerHTML = `Respuesta de la ficha: ${linea(p.origen.slice(0, 2))}<span class="autoev">¿Lo tenías bien? <button type="button" class="b sec" data-ev="1">Sí</button><button type="button" class="b sec" data-ev="0">No</button></span>`;
    f.querySelector("[type=submit]").disabled = true;
    const cerrar = extra => {
      pex.ok += ok + extra; pex.n += total; pex.aud++;
      $("#mEx").textContent = `Llevas ${pex.ok} de ${pex.n} respuestas correctas en ${pex.aud} ${pex.aud === 1 ? "audición" : "audiciones"}`;
      lo.classList.add(extra ? "ok" : "ko");
      $("#resEx").hidden = false;
      $("#resEx").innerHTML = `<p class="q">${ok + extra} de ${total} en esta audición</p><p>Sonaba: <b>${esc(v.t)}</b>${v.who ? " (" + esc(v.who) + ")" : ""}.</p><div class="btns"><button class="b" type="button" id="sigEx">Siguiente audición</button><a class="b sec" href="${h("palo-" + p.id)}">Repasar la ficha de ${esc(p.nombre)}</a></div>`;
      $("#sigEx").onclick = () => pintarExamen(z); $("#sigEx").focus();
    };
    lo.querySelectorAll("[data-ev]").forEach(b => b.onclick = () => { lo.querySelector(".autoev").remove(); cerrar(+b.dataset.ev); });
  };
}
function pintarPractica() {
  const z = $("#zona"); if (!z) return;
  if (!unidades().length) { z.innerHTML = '<p class="sub">Todavía no hay contenido para practicar en esta asignatura.</p>'; return; }
  if ((modo === "examen" || modo === "audicion") && !navigator.onLine) { z.innerHTML = '<div class="aviso"><p>Este modo necesita conexión porque las audiciones se reproducen desde YouTube. Sin red puedes usar el test de características y las tarjetas de repaso.</p></div>'; return; }
  if (modo === "examen") return pintarExamen(z);
  if (modo === "test") {
    const P = preguntaTest();
    z.innerHTML = `<div class="preg"><p class="marcador">Aciertos: ${punt.ok} de ${punt.n}</p><p class="q">${esc(P.q)}</p><div class="ops">${P.ops.map(o => `<button type="button">${esc(o)}</button>`).join("")}</div><div class="btns" id="trasResp" hidden><button class="b" id="sig" type="button">Siguiente pregunta</button><a class="b sec" href="${h(P.ir)}">Repasar en la ficha</a></div></div>`;
    z.querySelectorAll(".ops button").forEach(b => b.onclick = () => {
      if (z.querySelector(".ops .ok")) return;
      punt.n++; const bien = b.textContent === P.ok; if (bien) punt.ok++;
      z.querySelectorAll(".ops button").forEach(x => { if (x.textContent === P.ok) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
      z.querySelector(".marcador").textContent = `Aciertos: ${punt.ok} de ${punt.n}`;
      z.querySelector("#trasResp").hidden = false; z.querySelector("#sig").focus();
      z.querySelector("#sig").onclick = pintarPractica;
    });
  } else if (modo === "tarjetas") {
    const cartas = [...(A.glosario || []).map(g => ({ f: g.t, d: g.d.map(x => x[0]).join(" ") })), ...unidades().filter(p => p.corto).map(p => ({ f: p.nombre, d: `${ET().familia}: ${p.corto.familia}. ${ET().compas}: ${p.corto.compas}. ${ET().modo}: ${p.corto.modo}. ${ET().pos}: ${p.corto.pos}.` }))];
    const c = pick(cartas); let vuelta = false;
    z.innerHTML = `<button class="tarjeta" type="button" id="carta"><span class="fr">${esc(c.f)}</span><span class="sub">Toca para ver la respuesta</span></button><div class="btns"><button class="b" id="sig" type="button">Otra tarjeta</button></div>`;
    $("#carta").onclick = () => { vuelta = !vuelta; $("#carta").innerHTML = vuelta ? `<span class="sub">${esc(c.f)}</span><span>${esc(c.d)}</span>` : `<span class="fr">${esc(c.f)}</span><span class="sub">Toca para ver la respuesta</span>`; };
    $("#sig").onclick = pintarPractica;
  } else {
    const ps = unidades().filter(p => (p.ejemplos || []).length);
    if (SIN_EMBED) { z.innerHTML = '<div class="aviso"><p>La audición necesita reproducir YouTube dentro de la página, y esta vista no lo permite. Ábrela desde GitHub Pages.</p></div>'; return; }
    const expl = v => /Faustino|Flamencópolis|Aprendiz/i.test(v.who || "");
    const ps2 = ps.filter(p => p.ejemplos.some(v => !expl(v) && !v.clasica)); if (!ps2.length) { z.innerHTML = '<div class="aviso"><p>Esta asignatura todavía no tiene audiciones.</p></div>'; return; } const p = pick(ps2), vs = p.ejemplos.filter(v => !expl(v) && !v.clasica), dc = vs.filter(v => v.ap), v = dc.length && Math.random() < 0.7 ? pick(dc) : pick(vs);
    z.innerHTML = `<div class="preg"><p class="marcador">Aciertos: ${punt.ok} de ${punt.n}</p><p class="q">Escucha y di qué palo es</p>
      <div class="video oculta" style="max-width:560px"><div class="pant"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1&controls=0&rel=0" allow="autoplay; encrypted-media" title="Audición"></iframe></div><div class="tapa" id="tapa">Sonando… (el título está tapado)<br><small>Si no suena, toca aquí para destapar el reproductor y darle al play</small></div></div>
      <div class="ops" style="margin-top:12px">${shuffle(unidades().filter(x => x.ejemplos && x.ejemplos.length)).map(x => `<button type="button" data-id="${esc(x.id)}">${esc(x.nombre)}</button>`).join("")}</div>
      <div class="btns" id="trasResp" hidden><button class="b" id="sig" type="button">Otra audición</button><a class="b sec" href="${h("palo-" + p.id)}">Ver la ficha</a></div><p id="sol" class="sub"></p></div>`;
    $("#tapa").onclick = () => { $("#tapa").remove(); };
    z.querySelectorAll(".ops button").forEach(b => b.onclick = () => {
      if (z.querySelector(".ops .ok")) return;
      punt.n++; if (b.dataset.id === p.id) punt.ok++;
      z.querySelectorAll(".ops button").forEach(x => { if (x.dataset.id === p.id) x.classList.add("ok"); else if (x === b) x.classList.add("ko"); });
      z.querySelector(".marcador").textContent = `Aciertos: ${punt.ok} de ${punt.n}`;
      $("#sol").textContent = `Era: ${v.t}${v.who ? " (" + v.who + ")" : ""}.`;
      const t = $("#tapa"); if (t) t.remove();
      z.querySelector("#trasResp").hidden = false; z.querySelector("#sig").onclick = pintarPractica;
    });
  }
}

/* ---------- búsqueda ---------- */
function buscar(q) {
  const box = $("#resBuscar"); q = q.trim().toLowerCase();
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  if (q.length < 2) { box.hidden = true; return; }
  const n = norm(q), out = [];
  unidades().forEach(p => {
    const texto = norm(JSON.stringify(p));
    if (norm(p.nombre).includes(n)) out.push({ t: p.nombre, s: etiqueta().slice(0, -1) || "Ficha", u: h("palo-" + p.id), w: 3 });
    else if (texto.includes(n)) out.push({ t: p.nombre, s: "Aparece en la ficha", u: h("palo-" + p.id), w: 1 });
    (p.sub || []).forEach(s => { if (norm(s.nombre).includes(n)) out.push({ t: s.nombre, s: "Subestilo de " + p.nombre, u: h("palo-" + p.id), w: 2 }); });
  });
  (A.glosario || []).forEach(g => { if (norm(g.t).includes(n) || norm(JSON.stringify(g.d)).includes(n)) out.push({ t: g.t, s: A.etiquetaConceptos || "Glosario", u: h("conceptos"), w: norm(g.t).includes(n) ? 2 : 1 }); });
  out.sort((a, b) => b.w - a.w);
  box.innerHTML = out.length ? out.slice(0, 12).map(r => `<a href="${r.u}">${esc(r.t)}<small>${esc(r.s)}</small></a>`).join("") : '<p class="sub" style="padding:10px">Sin resultados.</p>';
  box.hidden = false;
}

/* ---------- navegación ---------- */
const SECC = [["inicio", "Inicio"], ["teoria", "Teoría"], ["palos", null], ["tabla", "Tabla"], ["audiciones", "Audiciones"], ["historia", "Historia"], ["conceptos", "Conceptos"], ["compas", "Compás"], ["practicar", "Practicar"], ["control", "Control"], ["fuentes", "Fuentes"]];
const h = r => "#" + (AS.length > 1 && A !== AS[0] ? A.id + "-" : "") + r;
function ruta() {
  let r = decodeURIComponent(location.hash.slice(1)) || "inicio";
  const otra = AS.find(a => a !== AS[0] && (r.startsWith(a.id + "-") || r === a.id));
  if (otra) { A = otra; r = r.slice(otra.id.length + 1) || "inicio"; } else A = AS[0];
  store.set("asig", A.id);
  return r;
}
function render() {
  parar();
  const r = ruta();
  $("#selAsig").innerHTML = AS.map(a => `<option value="${esc(a.id)}" ${a === A ? "selected" : ""}>${esc(a.corto)}</option>`).join("");
  document.documentElement.style.setProperty("--asig", A.color || "#7a1f2b");
  const visibles = SECC.filter(([k]) => (k !== "compas" || A.ritmos) && (k !== "control" || A.control) && (k !== "historia" || A.historia) && (k !== "teoria" || A.secciones) && (k !== "conceptos" || A.glosario || A.posiciones) && (k !== "audiciones" || A.audiciones) && (k !== "tabla" || A.tablaPalos));
  const base = r.startsWith("palo-") ? "palos" : r;
  $("#nav").innerHTML = visibles.map(([k, t]) => `<a href="${h(k)}" ${k === base ? 'aria-current="page"' : ""}>${esc(k === "conceptos" ? (A.etiquetaConceptos || t) : (t || etiqueta()))}</a>`).join("");
  const vista = r.startsWith("palo-") ? V.palo(r.slice(5)) : (V[r] || V.inicio)();
  $("#vista").innerHTML = vista;
  $("#vista").classList.toggle("ancho", r === "tabla");
  document.title = (r.startsWith("palo-") ? (unidades().find(p => p.id === r.slice(5)) || {}).nombre + " · " : "") + A.corto + " · Estudio Máster";
  window.scrollTo(0, 0);
  if (r === "practicar") pintarPractica();
  const vf = $("#verFuentes"); if (vf) vf.addEventListener("change", () => { store.set("tabla-fuentes", vf.checked); document.querySelectorAll(".hoja").forEach(x => x.classList.toggle("sinF", !vf.checked)); });
}
window.addEventListener("hashchange", render);
$("#selAsig").addEventListener("change", e => { A = AS.find(a => a.id === e.target.value) || AS[0]; store.set("asig", A.id); location.hash = h("inicio").slice(1); render(); });
$("#fBuscar").addEventListener("submit", e => { e.preventDefault(); const a = $("#resBuscar a"); if (a) { location.hash = a.getAttribute("href"); $("#resBuscar").hidden = true; } });
$("#q").addEventListener("input", e => buscar(e.target.value));
document.addEventListener("click", e => {
  if (!e.target.closest("#resBuscar") && !e.target.closest("#fBuscar")) $("#resBuscar").hidden = true;
  if (e.target.closest("#resBuscar a")) { $("#resBuscar").hidden = true; $("#q").value = ""; }
  const ir = e.target.closest("[data-ir]"); if (ir) { e.preventDefault(); const t = document.getElementById(ir.dataset.ir); if (t) t.scrollIntoView({ behavior: "smooth" }); }
  const rt = e.target.closest("[data-ritmo]"); if (rt) store.set("ritmo", rt.dataset.ritmo);
  const m = e.target.closest("[data-modo]"); if (m) { modo = m.dataset.modo; store.set("modoPractica", modo); document.querySelectorAll("[data-modo]").forEach(x => x.setAttribute("aria-pressed", x === m)); pintarPractica(); }
  if (e.target.id === "play") { const r = A.ritmos[$("#selRitmo").value]; tocar(r, +$("#bpm").value, "relojC", "cuentaC"); }
  if (e.target.id === "stop") parar();
});
document.addEventListener("change", e => {
  if (e.target.id === "hecho") { const k = "hechos-" + A.id; let l = store.get(k, []); const id = location.hash.split("palo-")[1]; l = e.target.checked ? [...new Set([...l, id])] : l.filter(x => x !== id); store.set(k, l); }
  if (e.target.id === "selRitmo") { store.set("ritmo", e.target.value); render(); }
});
document.addEventListener("input", e => { if (e.target.id === "bpm") { $("#bpmV").textContent = e.target.value; if (timer) { const r = A.ritmos[$("#selRitmo").value]; tocar(r, +e.target.value, "relojC", "cuentaC"); } } });
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#resBuscar").hidden = true; });
if ("serviceWorker" in navigator && !SIN_EMBED && (location.protocol === "https:" || location.hostname === "localhost")) { try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {} }
const avisoRed = () => { let a = $("#sinRed"); if (navigator.onLine) { if (a) a.remove(); return; } if (!a) { a = document.createElement("div"); a.id = "sinRed"; a.className = "sinRed"; a.textContent = "Sin conexión: puedes estudiar todo, pero los vídeos de YouTube no se reproducen hasta que vuelva la red."; document.body.prepend(a); } };
window.addEventListener("online", () => { avisoRed(); if (location.hash.includes("practicar")) pintarPractica(); });
window.addEventListener("offline", avisoRed); avisoRed();
if (!AS.length) $("#vista").innerHTML = "<p>No se han cargado los datos.</p>";
else { const g = store.get("asig", ""); if (!location.hash && g && AS[0].id !== g && AS.some(a => a.id === g)) location.hash = g + "-inicio"; else render(); }
}
