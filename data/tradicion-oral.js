/*
  Asignatura: Músicas españolas de tradición oral y urbana (RCSMM), curso 2026-2027
  Fuente principal: apuntes de clase compartidos («Músicas españolas de tradición oral y urbana — Apuntes»,
  sesiones 1-8, 18/09-28/11/2026). Pendiente de completar con los PowerPoint del profesor.
  Cada dato: [texto, [claves de fuente]].
*/
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "tradicion-oral",
  corto: "Tradición oral y urbana",
  titulo: "Músicas españolas de tradición oral y urbana",
  curso: "Máster RCSMM · 2026-2027",
  color: "#2b5a6b",
  etiquetaUnidades: "Géneros",
  pendiente: "Contenido tomado de los apuntes de clase compartidos (sesiones 1-8). Falta completarlo con los PowerPoint del profesor y añadir las audiciones.",
  campos: [
    { k: "definicion", t: "Qué es" },
    { k: "rasgos", t: "Rasgos musicales y literarios" },
    { k: "estructura", t: "Estructura, tipos y variantes" },
    { k: "obras", t: "Ejemplos vistos en clase" },
    { k: "ejemplos", t: "Audiciones" }
  ],
  cortoEtiquetas: { compas: "Métrica", modo: "Armonía", pos: "Incisos melódicos", familia: "Tipo" },
  cortoPreguntas: { compas: "¿Qué métrica tiene", modo: "¿Qué armonía tiene", pos: "¿Cuántos incisos melódicos tiene" },

  fuentes: {
    apto: { tipo: "apuntes", corto: "Apuntes", txt: "Apuntes de clase compartidos, «Músicas españolas de tradición oral y urbana — Apuntes», sesiones 1-8 (18/09-28/11/2026)." }
  },

  intro: [
    ["La música popular está muy a menudo ligada a otra actividad: el trabajo, el rito, la fiesta o el juego. Se transmite de generación en generación y cambia constantemente, porque se adapta a las circunstancias y necesidades de cada momento.", ["apto"]],
    ["Cuando una tradición deja de ser útil, una generación deja de practicarla y se pierde; después es difícil mantenerla o recuperarla.", ["apto"]]
  ],

  /* ---------- TEORÍA (secciones) ---------- */
  secciones: [
    { id: "disciplinas", titulo: "Disciplinas y autores de referencia", bloques: [
      { items: [
        ["Musicología → etnomusicología → antropología de la música. La invención del fonógrafo permitió grabar la música y estudiarla de forma científica.", ["apto"]],
        ["Folklore: término acuñado por un británico a partir de folk (pueblo) y lore (saber, historia).", ["apto"]],
        ["Gran parte de la música académica o más elaborada surgió de la Iglesia y de otras instituciones con más medios.", ["apto"]],
        ["Algunas músicas tradicionales son mucho más estáticas que otras. Influyen varios factores; uno de ellos es el contexto de uso (por ejemplo, un contexto ritual frente a uno festivo popular).", ["apto"]]
      ]},
      { sub: "Autores y obras", lista: [
        ["Alan Lomax — Manifiesto de la equidad cultural: da valor a cualquier música, sea cual sea su origen geográfico o social. Desarrolla la cantometría, que relaciona comportamientos socioculturales con comportamientos musicales.", ["apto"]],
        ["Alan P. Merriam — The Anthropology of Music.", ["apto"]],
        ["John Blacking — How Musical is Man?: la música como «sonido humanamente organizado».", ["apto"]],
        ["Steven Feld — Sound and Sentiment: entre los kaluli, los niños que mueren se convierten en pájaros.", ["apto"]],
        ["Nigel Barley — El antropólogo inocente: la antropología vista desde una experiencia personal.", ["apto"]],
        ["Enrique Cámara — Etnomusicología.", ["apto"]],
        ["SEM — Society for Ethnomusicology.", ["apto"]]
      ]},
      { sub: "Etnomusicología en España", lista: [
        ["Institución Milà i Fontanals (CSIC), Barcelona: Josep Martí, musicólogo; web musicatradicional.eu.", ["apto"]],
        ["Manuel García Matos (hacia 1950): durante el franquismo se le encargaron grabaciones folclóricas por toda España. Magna antología del folklore musical de España (10 CD); cancioneros de Extremadura, Cáceres y Madrid.", ["apto"]],
        ["Miguel Manzano: Cancionero popular de Burgos, de Zamora, Leonés; Cancionero básico de Castilla y León; La jota como género musical (1995).", ["apto"]],
        ["Joaquín Díaz — Urueña (Valladolid): museo de instrumentos de España y del mundo; Revista de Folklore; Romances populares.", ["apto"]],
        ["Martí tiene un enfoque muy antropológico y Manzano uno muy musicológico, por eso a veces chocan. Otras referencias de clase: polifonías de Córcega y Cerdeña.", ["apto"]]
      ]}
    ]},
    { id: "clasificacion", titulo: "Clasificación de la música tradicional", bloques: [
      { items: [["La música tradicional rara vez se puede ordenar cronológicamente, así que se usan otros criterios.", ["apto"]]] },
      { lista: [
        ["Geográfico (el más común): los cancioneros recogen la música de una región; cuenta el lugar donde se recogió la canción, no tanto su origen. Los romanceros musicales recogen solo romances.", ["apto"]],
        ["Por estructura musical: jota, fandango, seguidilla…", ["apto"]],
        ["Cantos y bailes por separado; los cantos se ordenan según el ciclo festivo.", ["apto"]]
      ]}
    ]},
    { id: "ritos", titulo: "Ritos y ciclo festivo", bloques: [
      { sub: "Tipos de rito", lista: [
        ["Rito de purificación: todo el mal se concentra en un elemento que luego se destruye, normalmente quemándolo. Ejemplos: la quema del pelele o del Judas en Semana Santa; las hogueras de San Juan (algo se quema para que algo nazca).", ["apto"]],
        ["Rito de paso: marca la transición de un estado a otro, importante para la comunidad. Se supone que ocurre una sola vez en la vida, y no realizarlo puede excluir a la persona. Ejemplos: primera comunión, quinceañera, mutilación genital femenina.", ["apto"]],
        ["Rito de inversión: se adopta un papel distinto del habitual. Ejemplos: el Carnaval; Santa Águeda, cuando las mujeres asumen el papel tradicional de los hombres.", ["apto"]]
      ]},
      { sub: "Ejemplos del ciclo festivo", lista: [
        ["Semana Santa: la película Secretos del corazón (1997), costumbrista; las Siete Palabras de Cristo, la carraca o carrañaca (percusión), la quema del pelele.", ["apto"]],
        ["Navidad: Aguinaldos tradicionales de Vilches, que se usaban para pedir dinero. Tronco de Navidad (Cataluña): los jóvenes buscan un tronco en el campo y lo meten en casa, en contacto con el más pequeño y el más anciano; se bendice con un canto recitativo, se trocea, calienta la casa y sirve de amuleto; las cenizas se esparcen por los cultivos.", ["apto"]],
        ["Enero: Jarramplas (Piornal, Extremadura), 20 de enero: va tamborileando mientras le tiran nabos; rito de purificación con canto propio («A los veinte de enero, cuando más nieva…»). Figuras parecidas: el Cipotegato y el Marquitos. Hogueras de San Sebastián (Castelserás), con charangas.", ["apto"]],
        ["Carnaval de Bielsa: rito de purificación e inversión. Los hombres se disfrazan con cuernos, las mujeres de blanco, y a un personaje vestido de oso lo «apalean hasta la muerte» porque simboliza el mal.", ["apto"]],
        ["Mayo: cruces de mayo (Andalucía), cada plaza saca y engalana su cruz. Plantar el mayo: los quintos (quienes cumplen 18 años) cortan un tronco, cuanto más alto y grueso mejor, que representa a su quinta; se ha interpretado como símbolo de fertilidad o fálico; los de otras quintas pueden atacarlo y los quintos lo defienden; la Iglesia se inspiró en ello para las cruces de mayo. Mayos de Guadalaviar: sorteo para emparejar a mozos y mozas, que se deben al menos el primer baile de las fiestas; los hombres cantan rondas delante de las casas; la canción de los mayos es una canción seriada.", ["apto"]],
        ["Rogativas del agua: antes se hacían en procesión por las calles, sacando al santo al que se pedía; también las hay dentro de la iglesia, con instrumentos como el rabel.", ["apto"]],
        ["Cencerrada: ligada a la trashumancia, para ahuyentar malos espíritus, como celebración o como censura popular (por ejemplo, cuando se casaba una viuda).", ["apto"]]
      ]},
      { sub: "Música e instrumentos ligados a actividades", lista: [
        ["Toques de campana: cambian según el evento o aviso.", ["apto"]],
        ["Las panaderas (Mayalde): ritmo con las manos sobre la mesa, como al amasar el pan, pero también como juego; se canta sobre ese ritmo.", ["apto"]],
        ["Rabel: violín pastoril artesanal de 1 a 4 cuerdas, tocado con arco. Suele acompañar ritmos alternantes de troqueo/yambo (larga-corta / corta-larga).", ["apto"]],
        ["Zanfoña: por ejemplo, en el romance Marianica fue a lavar.", ["apto"]]
      ]}
    ]},
    { id: "texto-musica", titulo: "Texto y música", bloques: [
      { sub: "Metaplasmos (cambios de sílabas en la palabra)", tabla: { cab: ["", "Al principio", "En medio", "Al final"], filas: [["Se añade una sílaba", "Prótesis", "Epéntesis", "Paragoge"], ["Se quita una sílaba", "Aféresis", "Síncopa", "Apócope"]] }, f: ["apto"] },
      { sub: "Anisorritmia", items: [["En la música tradicional, con mucha frecuencia los acentos métricos del texto no coinciden con los acentos musicales. A esto se le llama anisorritmia (o anorritmia).", ["apto"]]] },
      { sub: "Estructura", lista: [
        ["Estructura simple: solo estrofa, sin estribillo.", ["apto"]],
        ["Estructura compuesta: estrofa más estribillo, o alguna sección contrastante larga. Al pasar de la estrofa al estribillo es habitual un cambio de modo o de ritmo.", ["apto"]],
        ["Estribillo imbricado: el estribillo empieza antes de que termine la estrofa.", ["apto"]],
        ["Muletilla (o bordón): unas pocas sílabas que se añaden detrás de cada verso. Ejemplo: Don Gato.", ["apto"]]
      ]},
      { sub: "Ritmo", items: [["Cambios de compás, compases quinarios, canciones de ritmo libre (nanas, cantos para acompañar a los bueyes…) y canciones de trabajo, que suelen tener un ritmo muy marcado.", ["apto"]]] },
      { sub: "Tipos de canción narrativa", lista: [
        ["Canción seriada: por ejemplo, los mayos de Guadalaviar.", ["apto"]],
        ["Canción enumerativa: va contando 1, 2, 3… Ejemplo: Los sacramentos de amor (de ronda).", ["apto"]],
        ["Canción acumulativa: cada estrofa suma un elemento a los anteriores (como El pollito pío). Ejemplo: Estando la mora en su moral.", ["apto"]],
        ["Estos tres tipos suelen ser romances: cantos narrativos que cuentan una historia.", ["apto"]]
      ]}
    ]},
    { id: "modalidad", titulo: "Modalidad", bloques: [
      { lista: [
        ["Casi todo el repertorio tradicional es tonal, pero hay melodías modales. Las piezas modales probablemente son anteriores a las tonales.", ["apto"]],
        ["Los modos se nombran por su nota final: modo de La, de Re, de Mi, de Sol (mixolidio), de Do… Ejemplo: modo de Do♯, la melodía descansa en do♯ y solo lleva ese sostenido.", ["apto"]],
        ["Modo defectivo: le falta alguna nota de la escala.", ["apto"]],
        ["Ámbito plagal: la melodía no se mueve solo por encima de la nota final (eje), sino también por debajo.", ["apto"]]
      ]}
    ]},
    { id: "analizar", titulo: "Cómo analizar música tradicional", bloques: [
      { sub: "Convenciones", lista: [
        ["MAYÚSCULAS para la música (frases o incisos melódicos); debajo, en minúsculas, el esquema del texto (versos).", ["apto"]],
        ["Cursiva para los estribillos; e = estribillo; m = muletilla; ← = estribillo imbricado; // separa secciones.", ["apto"]]
      ]},
      { sub: "Ejemplos analizados en clase", analisis: [
        { t: "Ramito de laurel", d: "Modo de La · anisorritmia · estribillo imbricado", m: "A B   A B' ← //  C   C'", x: "a b   a d          e   e'\n                   m   m'" },
        { t: "La mala suegra", d: "Modo de Re · ritmos alternantes troqueo/yambo · acompañamiento de rabel · romance · forma compuesta con variación en relación con el texto · desarrollo melódico sobre octosílabos", m: "A B   C D  //  E F   E F", x: "a b   c d      e f   g h" },
        { t: "La primera que canto", d: "Modo de Sol (mixolidio)", m: "A B   C D  //  A B'   C D'   C D''", x: "a b   c d      e f    g h    i j" },
        { t: "Canciones de siega, trilla y escabaneo", d: "Modo de Do♯", m: "A  B  C  A  B'  C'  D  E", x: "a  a  b  c  c   d   d  a" },
        { t: "El testamento del serrano", d: "Modo de Do o Fa mayor defectivo · romance", m: "A B   A' C C   (incompleto en los apuntes)", x: "" }
      ], f: ["apto"] }
    ]},
    { id: "comparativa", titulo: "Jota, fandango y seguidilla: comparativa", bloques: [
      { sub: "Rasgos comunes", lista: [
        ["Originalmente eran piezas de baile.", ["apto"]],
        ["En ternario (3/4) o 6/8, lo que permite el juego de la hemiolia. Manzano suele transcribirlas en 6/8, pero muchas aparecen en 3/4.", ["apto"]],
        ["Es muy frecuente el ritmo de bolero.", ["apto"]],
        ["Jota y fandango se basan en cuartetas octosilábicas; la seguidilla tiene su propia métrica.", ["apto"]]
      ]},
      { sub: "Tabla comparativa", tabla: { cab: ["", "Jota", "Fandango", "Seguidilla"], filas: [
        ["Incisos melódicos", "7 (en la jota aragonesa; hay más tipos)", "6", "5"],
        ["Métrica", "Cuarteta octosilábica (puede ser quintilla)", "Cuarteta octosilábica (puede ser quintilla)", "Seguidilla 7-5-7-5; compuesta: 4 + 3 versos"],
        ["Armonía", "I – V – I – V – I – V – I", "I – IV – I – V – I – III", "Tonal (mayor/menor)"],
        ["Forma", "Según el tipo (clasificación de Manzano)", "Copla con variaciones instrumentales", "Intro – salida – [vuelta – copla] ×3; alterna instrumento y voz"],
        ["Estribillo", "Algunos tipos lo llevan", "Poco común (más en Castilla y León)", "Poco común (más en Castilla y León)"],
        ["Orden de los versos", "2 – 1 – 2 – 3 – 4 – 4 – 1", "1 – 1 – 2 – 3 – 4 – 1", "Sin completar en los apuntes"]
      ]}, f: ["apto"] }
    ]}
  ],

  /* ---------- GÉNEROS ---------- */
  temas: [
    {
      id: "romance", nombre: "Romance", familia: "Canción narrativa", examen: true,
      corto: { compas: "Hexadecasílabos (8+8), rima asonante en los pares", modo: "Modal o tonal; binario o ternario", pos: "Variable (cuatro estilos de Manzano)", familia: "Canción narrativa" },
      resumen: [["Serie indeterminada de versos hexadecasílabos (8 + 8) que narra una historia. Musicalmente hay mucha variedad: modal o tonal, binario o ternario.", ["apto"]]],
      definicion: [
        ["Serie indeterminada de versos hexadecasílabos (8 + 8) que narra una historia.", ["apto"]],
        ["Romancillo: igual que el romance, pero con versos más cortos, hexasílabos (6 + 6). Ejemplo: Don Bueso o la hermana cautiva. (En otra sesión aparece como dodecasílabos; ambos datos son compatibles, 6 + 6 = 12.)", ["apto"]],
        ["Versión: cuenta la misma historia, pero la melodía es completamente distinta. Variante: la melodía es la misma o muy parecida, con algunas diferencias.", ["apto"]]
      ],
      rasgos: [
        ["Rima: al principio se mantenía la misma rima en todo el romance, pero luego dejó de ser siempre así. Contando por hemistiquios octosílabos, el esquema típico es asonante en los pares: - a - a.", ["apto"]],
        ["Normalmente silábico, aunque los hay melismáticos. A veces alterna partes cantadas y partes recitadas.", ["apto"]],
        ["Rara vez se baila, salvo en Canarias, donde hay romances para acompañar el baile. En la música sefardí eran muy comunes como canciones de cuna.", ["apto"]],
        ["Hay romances con otras métricas: en seguidilla, en cuartetas alternas de 8 y 6 sílabas…", ["apto"]],
        ["Acompañamiento: zanfoña, guitarra, rabel. Para piano no hay; para guitarra, alguno.", ["apto"]]
      ],
      estructura: [
        ["Los cuatro estilos de romance según Miguel Manzano: 1) narrativo severo, casi sin desarrollo melódico; 2) narrativo melódico, algo más de desarrollo melódico; 3) narrativo lírico, con tesitura amplia, ornamentación y cromatismo, donde la melodía acompaña la expresividad del texto; 4) próximo a la tonadilla vulgar.", ["apto"]],
        ["Las canciones seriadas, enumerativas y acumulativas suelen ser romances.", ["apto"]]
      ],
      obras: [
        ["Romances escuchados en clase: Marianica fue a lavar (canto y zanfoña); Romance de la cristiana cautiva (con guitarra); Romance de la doncella guerrera (Romances populares, Joaquín Díaz); Don Bueso o la hermana cautiva (romancillo); Romance de Tamar; La mala suegra; El testamento del serrano.", ["apto"]]
      ],
      ejemplos: [],
      sub: [],
      fuentes: ["apto"]
    },
    {
      id: "seguidilla", nombre: "Seguidilla", familia: "Pieza de baile", examen: true,
      corto: { compas: "7-5-7-5 (compuesta: 4 + 3 versos)", modo: "Tonal (mayor/menor)", pos: "5 incisos", familia: "Pieza de baile" },
      resumen: [["Copla de versos alternos de 7 y 5 sílabas, con su propia métrica; musicalmente más libre, literariamente más estricta.", ["apto"]]],
      definicion: [
        ["Versos alternos de 7 y 5 sílabas (7-5-7-5). Es habitual que la copla empiece por el verso corto.", ["apto"]],
        ["Seguidilla compuesta: estrofa de 4 versos más estrofa de 3.", ["apto"]],
        ["Originalmente pieza de baile, en ternario (3/4) o 6/8, con juego de hemiolia y ritmo de bolero frecuente.", ["apto"]]
      ],
      rasgos: [
        ["Suele tener 5 incisos melódicos. Musicalmente es más libre, pero literariamente más estricta.", ["apto"]],
        ["Armonía tonal (mayor o menor). El estribillo es poco común (más en Castilla y León).", ["apto"]]
      ],
      estructura: [
        ["Forma: introducción – salida – [vuelta – copla] tres veces; alternan instrumento y voz.", ["apto"]],
        ["Sevillanas: siguen la estructura de la seguidilla; cada sevillana encadena 4 seguidillas. También existen sevillanas bíblicas.", ["apto"]],
        ["Seguidilla canaria: introducción – salida – vuelta – copla, cada vez.", ["apto"]],
        ["Pendiente: las partes en que se divide tradicionalmente y el orden de los versos en la copla quedaron confusos en los apuntes (parecen recoger tres esquemas: 2-1-2-1-2 / 2-3-2-3-4 / 2-1-2-3-4).", ["apto"]]
      ],
      obras: [["Ejemplos de clase: Muchacha y la vergüenza; Seguidilla de las mujeres y cuerdas.", ["apto"]]],
      ejemplos: [], sub: [], fuentes: ["apto"]
    },
    {
      id: "jota", nombre: "Jota", familia: "Pieza de baile", examen: true,
      corto: { compas: "Cuarteta octosilábica (o quintilla)", modo: "I – V – I – V – I – V – I", pos: "7 incisos (jota aragonesa)", familia: "Pieza de baile" },
      resumen: [["Pieza de baile en ternario con 7 incisos melódicos sobre una cuarteta octosilábica; muy típico de la jota aragonesa el final melódico en el tercer grado.", ["apto"]]],
      definicion: [
        ["Originalmente pieza de baile, en ternario (3/4) o 6/8, lo que permite el juego de la hemiolia; ritmo de bolero frecuente.", ["apto"]],
        ["Variedades: jota navarra, aragonesa, castellana… En Canarias, las isas (más lentas).", ["apto"]]
      ],
      rasgos: [
        ["Suele tener 7 incisos melódicos sobre I – V – I – V – I – V – I.", ["apto"]],
        ["Va sobre una cuarteta octosilábica de rima asonante en los pares. Ejemplo de clase: «Me dices que no me quieres (8-) / y es mentira, y es mentira (8a) / que estoy leyendo en tus ojos (8-) / lo que me quiere tu alma (8a)».", ["apto"]],
        ["Orden de los versos en los incisos: 2 – 1 – 2 – 3 – 4 – 4 – 1 (en los apuntes aparece también 2-1-3-4-4-1; se toma el de 7, que cuadra con los 7 incisos).", ["apto"]],
        ["Muy típico de la jota aragonesa: el final melódico en el tercer grado.", ["apto"]],
        ["No siempre es así: hay jotas con otro número de incisos y no tonales. Ejemplo: la jota de Burgos, con pandero y sonajas, y con estribillo porque una estrofa se repite con regularidad.", ["apto"]]
      ],
      estructura: [
        ["Clasificación de Miguel Manzano (La jota como género musical, 1995).", ["apto"]],
        ["Vocales (pueden llevar instrumentos rítmicos): 1) copla sola, melodía única sin estribillo (ej.: Isoba con San Isidro); 2) copla y bordón o muletilla, sin estribillo; 3) copla con estribillo corto; 4) copla y estribillo normal; 5) copla normal y estribillo imbricado.", ["apto"]],
        ["Mixtas (voz más instrumentos melódicos o armónicos): 6) estribillo instrumental y copla vocal; 7) estribillo instrumental en aire normal y coplas cantadas en ritmo lento: las jotas aragonesas de estilo, las de los certámenes, algunas muy melismáticas y que pueden acabar con un gran calderón; 8) preludios e interludios instrumentales, con coplas y estribillos vocales.", ["apto"]],
        ["Instrumentales.", ["apto"]]
      ],
      obras: [["Isoba con San Isidro; jota de Burgos.", ["apto"]]],
      ejemplos: [], sub: [], fuentes: ["apto"]
    },
    {
      id: "fandango", nombre: "Fandango", familia: "Pieza de baile", examen: true,
      corto: { compas: "Cuarteta octosilábica (o quintilla)", modo: "I – IV – I – V – I – III (mayor); bimodal", pos: "6 incisos", familia: "Pieza de baile" },
      resumen: [["Pieza de baile con 6 incisos melódicos sobre I – IV – I – V – I – III; copla tonal y variaciones instrumentales en modo de Mi (bimodalidad).", ["apto"]]],
      definicion: [
        ["Originalmente pieza de baile, en ternario (3/4) o 6/8, con hemiolia y ritmo de bolero frecuente; se basa en cuartetas octosilábicas.", ["apto"]]
      ],
      rasgos: [
        ["6 incisos melódicos sobre I – IV – I – V – I – III (mayor).", ["apto"]],
        ["Bimodalidad: la copla cantada es tonal, y las variaciones instrumentales van en modo de Mi o en tonal con cadencia frigia.", ["apto"]],
        ["Cuarteta octosilábica → orden de versos 1 – 1 – 2 – 3 – 4 – 1. A veces quintilla → 1 – 1 – 2 – 3 – 4 – 5.", ["apto"]]
      ],
      estructura: [
        ["Forma: copla con variaciones instrumentales. Estribillo poco común (más en Castilla y León).", ["apto"]],
        ["Trovos alpujarreños (Alpujarras de Granada y Almería): se improvisan versos sobre la estructura del fandango.", ["apto"]],
        ["Minera y cartagenera: tienen estructura de fandango y nacen de cantos de trabajo.", ["apto"]]
      ],
      obras: [["Trovos alpujarreños; mineras y cartageneras.", ["apto"]]],
      ejemplos: [], sub: [], fuentes: ["apto"]
    }
  ],

  /* ---------- GLOSARIO ---------- */
  glosario: [
    { t: "Anisorritmia", d: [["Los acentos métricos del texto no coinciden con los acentos musicales; muy frecuente en la música tradicional. También anorritmia.", ["apto"]]] },
    { t: "Prótesis / epéntesis / paragoge", d: [["Metaplasmos que añaden una sílaba al principio, en medio o al final de la palabra.", ["apto"]]] },
    { t: "Aféresis / síncopa / apócope", d: [["Metaplasmos que quitan una sílaba al principio, en medio o al final de la palabra.", ["apto"]]] },
    { t: "Estribillo imbricado", d: [["El estribillo empieza antes de que termine la estrofa. En el análisis se marca con ←.", ["apto"]]] },
    { t: "Muletilla (bordón)", d: [["Unas pocas sílabas que se añaden detrás de cada verso. Ejemplo: Don Gato. En el análisis, m.", ["apto"]]] },
    { t: "Estructura simple / compuesta", d: [["Simple: solo estrofa. Compuesta: estrofa más estribillo o sección contrastante larga, a menudo con cambio de modo o de ritmo.", ["apto"]]] },
    { t: "Canción seriada", d: [["Por ejemplo, los mayos de Guadalaviar.", ["apto"]]] },
    { t: "Canción enumerativa", d: [["Va contando 1, 2, 3… Ejemplo: Los sacramentos de amor.", ["apto"]]] },
    { t: "Canción acumulativa", d: [["Cada estrofa suma un elemento a los anteriores. Ejemplo: Estando la mora en su moral.", ["apto"]]] },
    { t: "Modo (nomenclatura)", d: [["Se nombra por su nota final: modo de La, de Re, de Mi, de Sol (mixolidio), de Do…", ["apto"]]] },
    { t: "Modo defectivo", d: [["Al modo le falta alguna nota de la escala.", ["apto"]]] },
    { t: "Ámbito plagal", d: [["La melodía se mueve por encima y por debajo de la nota final (eje).", ["apto"]]] },
    { t: "Hemiolia", d: [["Juego rítmico propio del ternario (3/4) o 6/8 de jotas, fandangos y seguidillas; la jota va a 3, pero se acentúa a menudo a 2.", ["apto"]]] },
    { t: "Troqueo / yambo", d: [["Ritmos alternantes larga-corta / corta-larga, frecuentes con el rabel.", ["apto"]]] },
    { t: "Rabel", d: [["Violín pastoril artesanal de 1 a 4 cuerdas, tocado con arco.", ["apto"]]] },
    { t: "Zanfoña", d: [["Instrumento que acompaña, por ejemplo, el romance Marianica fue a lavar.", ["apto"]]] },
    { t: "Cancionero / romancero", d: [["Cancionero: recoge la música de una región. Romancero musical: recoge solo romances.", ["apto"]]] },
    { t: "Cantometría", d: [["Método de Alan Lomax que relaciona comportamientos socioculturales con comportamientos musicales.", ["apto"]]] },
    { t: "Folklore", d: [["Término acuñado por un británico a partir de folk (pueblo) y lore (saber, historia).", ["apto"]]] },
    { t: "Rito de purificación", d: [["El mal se concentra en un elemento que se destruye, normalmente quemándolo (pelele, hogueras de San Juan, Jarramplas).", ["apto"]]] },
    { t: "Rito de paso", d: [["Marca la transición de un estado a otro; ocurre una vez en la vida (primera comunión, quinceañera).", ["apto"]]] },
    { t: "Rito de inversión", d: [["Se adopta un papel distinto del habitual (Carnaval, Santa Águeda).", ["apto"]]] },
    { t: "Romancillo", d: [["Romance de versos hexasílabos (6 + 6). Ejemplo: Don Bueso o la hermana cautiva.", ["apto"]]] },
    { t: "Versión / variante", d: [["Versión: misma historia con melodía completamente distinta. Variante: misma melodía o muy parecida, con diferencias.", ["apto"]]] }
  ],

  /* ---------- EXAMEN ---------- */
  control: {
    texto: [
      ["Trabajo 1 (14 de noviembre): una pieza o fragmento que toquemos, relacionado con una grabación de música tradicional. Enfoque descriptivo-analítico; se entrega con las grabaciones y un comentario y se expone oralmente (máximo 5 minutos).", ["apto"]],
      ["Trabajo 2 (12 de diciembre): una pieza o fragmento en partitura, relacionado con una partitura de uno o varios cancioneros.", ["apto"]],
      ["Examen (19 de diciembre): averiguar la modalidad de una melodía (1 punto), análisis (2 puntos) y preguntas teóricas (¿qué es una anisorritmia?, ¿una jota?, ¿una seguidilla?).", ["apto"]],
      ["En ambos trabajos hay que buscar qué relación existe entre la obra que tocamos y la música tradicional oral.", ["apto"]]
    ],
    bloques: [
      { t: "Modalidad: nombrar el modo por su nota final, defectivo, ámbito plagal", ir: "teoria" },
      { t: "Análisis: convenciones (mayúsculas, minúsculas, e, m, ←, //) y ejemplos de clase", ir: "teoria" },
      { t: "Teoría: anisorritmia, jota, seguidilla, fandango, romance", ir: "palos" }
    ]
  },
  noLocalizadas: [
    "Seguidilla: partes en que se divide y orden de los versos (confuso en los apuntes).",
    "Ritmo de bolero: falta el esquema rítmico.",
    "Jota: faltan las secciones de jota navarra, aragonesa y castellana (sesión 7).",
    "El testamento del serrano: análisis incompleto.",
    "Modalidad: la frase «se suele utilizar la nomenclatura…» quedó cortada."
  ],
  tituloNoLocalizadas: "Huecos por completar (con los PowerPoint del profesor)"
});
