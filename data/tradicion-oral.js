/*
  Asignatura: Músicas españolas de tradición oral y urbana (RCSMM)
  PLANTILLA: todavía sin apuntes. Para rellenarla, copia la estructura de data/flamenco.js.

  Campos que entiende la app (todos opcionales salvo id, corto y titulo):
  - fuentes: { clave: { tipo: "apuntes" | "web" | "biblio", txt, url?, ruta?, corto? } }
  - intro, reflexion, clasica: [ [texto, [claves de fuente]], ... ]
  - historia: [ { fecha, titulo, items: [[texto, [fuentes]]] } ]
  - glosario: [ { t: "Término", d: [[texto, [fuentes]]] } ]
  - temas (o palos): fichas de estudio. Cada ficha: { id, nombre, familia, examen, corto: {compas, modo, pos, familia},
      resumen, <un array [texto, fuentes] por cada campo>, ejemplos: [{ id: "<id de YouTube>", t, who, ap, nota }], sub, fuentes }
  - campos: lista de apartados de cada ficha, p. ej. [{ k: "contexto", t: "Contexto" }, { k: "ejemplos", t: "Audiciones" }]
  - etiquetaUnidades: nombre de las fichas en el menú (p. ej. "Temas" o "Audiciones")
  - control: { texto, bloques: [{ t, ir }] }
*/
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "tradicion-oral",
  corto: "Tradición oral y urbana",
  titulo: "Músicas españolas de tradición oral y urbana",
  curso: "Máster RCSMM · 2026-2027",
  color: "#2b5a6b",
  pendiente: "Asignatura preparada para añadir los apuntes. Cuando los tengas, pásaselos a Claude para que rellene este archivo (data/tradicion-oral.js) con el mismo formato que Flamenco.",
  etiquetaUnidades: "Temas",
  campos: [
    { k: "contexto", t: "Contexto histórico y cultural" },
    { k: "rasgos", t: "Rasgos musicales (ámbito, modo, ritmo, métrica, forma)" },
    { k: "fuentesCampo", t: "Fuentes de campo y colecciones" },
    { k: "ejemplos", t: "Audiciones" }
  ],
  fuentes: {},
  temas: []
});
