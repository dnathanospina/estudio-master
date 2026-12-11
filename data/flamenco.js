/*
  Asignatura: El flamenco y su presencia en la música clásico-académica española
  Máster en Interpretación e Investigación Performativa de Música Española (RCSMM), curso 2026-2027

  Criterio de redacción (10/12/2026):
    1.º apuntes de Marina (clave "apc"), que mandan;
    2.º lo que añaden los apuntes propios (claves "apDDMM" y "apctl");
    3.º lo que falta, tomado de Flamencópolis (claves "fp:…") y de la bibliografía.
  Cada dato lleva su fuente: [texto, [claves de fuente]]. Los textos están redactados
  a partir de las fuentes, no copiados. Los vídeos se comprobaron disponibles en YouTube.
*/
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "flamenco",
  corto: "Flamenco",
  titulo: "El flamenco y su presencia en la música clásico-académica española",
  curso: "Máster RCSMM · 2026-2027",
  color: "#7a1f2b",
  etiquetaConceptos: "Vocabulario",
  criterio: "Orden de cada apartado: primero Ap. M. (apuntes de Marina); después lo que añade Ap. N. (tus apuntes); por último, en gris, la ampliación de Flamencópolis o de la bibliografía.",

  fuentes: {
    ap1809: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 18/09/2026 (introducción, ¿cuándo nace el flamenco?)." },
    ap2309: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 23/09/2026 (modo flamenco, relación con la música clásica, terminología, palos principales, tonás)." },
    ap0210: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 02/10/2026 (soleá)." },
    ap1610: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 16/10/2026 (soleá flamenca, caña y polo, bulerías)." },
    ap1311: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 13/11/2026 (tangos)." },
    ap1411: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 14/11/2026 (seguiriya)." },
    ap2011: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 20/11/2026 (alegrías)." },
    ap2911: { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase, 29/11/2026 (fandango)." },
    apc: { tipo: "apuntes", corto: "Ap. M.", txt: "Apuntes de clase de Marina (compañera), «Flamenco en la música clásica — Apuntes» (sesiones del 18/09 al 20/11/2026), documento compartido el 8/12/2026. Fuente prioritaria de la app." },
    apctl:  { tipo: "apuntes", corto: "Ap. N.", txt: "Tus apuntes de clase: indicaciones del profesor para el control." },
    lf21: { tipo: "biblio", corto: "Fernández Marín 2021", txt: "FERNÁNDEZ MARÍN, Lola. La terminología musical del flamenco: el sistema modal y los modos en la música flamenca. Revista de Flamencología. Jerez de la Frontera: Cátedra de Flamencología, n.º 30, pp. 9-38. [Año 2021 según los apuntes de clase.]", url: "https://ia903103.us.archive.org/25/items/revista_de_flamencologia-30/RDF_30-05-LA_TERMINOLOGIA_MUSICAL_DEL_FLAMENCO-LOLA_FERNANDEZ_MARIN.pdf" },
    lf15: { tipo: "biblio", corto: "Fernández Marín 2015", txt: "FERNÁNDEZ MARÍN, María Dolores. Estructuras de la música popular andaluza, preflamenca y flamenca en «Iberia» de Isaac Albéniz [tesis doctoral]. Directora: Victoria Eli Rodríguez. Madrid: Universidad Complutense de Madrid, 2015 (defensa 14/12/2015; depósito 2017).", url: "https://hdl.handle.net/20.500.14352/21985" },
    "fp:pagina:compas": { tipo: "web", txt: "Compás", ruta: "id_pagina=compas" },
    "fp:pagina:armonia": { tipo: "web", txt: "Armonía", ruta: "id_pagina=armonia" },
    "fp:pagina:formas": { tipo: "web", txt: "Formas", ruta: "id_pagina=formas" },
    "fp:pagina:terminologia": { tipo: "web", txt: "Terminología (glosario)", ruta: "id_pagina=terminologia" },
    "fp:pagina:viva-lo-flamenco": { tipo: "web", txt: "Historia: Viva lo flamenco", ruta: "id_pagina=viva-lo-flamenco" },
    "fp:pagina:cafes-cantante": { tipo: "web", txt: "Historia: Cafés cantante", ruta: "id_pagina=cafes-cantante" },
    "fp:pagina:edad-de-oro": { tipo: "web", txt: "Historia: Edad de oro", ruta: "id_pagina=edad-de-oro" },
    "fp:pagina:flamencologia": { tipo: "web", txt: "Historia: Flamencología", ruta: "id_pagina=flamencologia" },
    "fp:pagina:clasicismo-y-vanguardia": { tipo: "web", txt: "Historia: Clasicismo y vanguardia", ruta: "id_pagina=clasicismo-y-vanguardia" },
    "fp:pagina:majos-y-boleros": { tipo: "web", txt: "Historia: Majos y boleros", ruta: "id_pagina=majos-y-boleros" },
    "fp:palo:tonas": { tipo: "web", txt: "Tonás", ruta: "id_palo=tonas" },
    "fp:palo:debla": { tipo: "web", txt: "Debla", ruta: "id_palo=debla" },
    "fp:palo:carcelera": { tipo: "web", txt: "Carcelera", ruta: "id_palo=carcelera" },
    "fp:palo:martinetes": { tipo: "web", txt: "Martinetes", ruta: "id_palo=martinetes" },
    "fp:palo:saeta": { tipo: "web", txt: "Saeta", ruta: "id_palo=saeta" },
    "fp:palo:nanas": { tipo: "web", txt: "Nanas", ruta: "id_palo=nanas" },
    "fp:palo:pregones": { tipo: "web", txt: "Pregones", ruta: "id_palo=pregones" },
    "fp:palo:soleares": { tipo: "web", txt: "Soleares", ruta: "id_palo=soleares" },
    "fp:palo:cana": { tipo: "web", txt: "Caña", ruta: "id_palo=cana" },
    "fp:palo:polos": { tipo: "web", txt: "Polos", ruta: "id_palo=polos" },
    "fp:palo:bulerias": { tipo: "web", txt: "Bulerías", ruta: "id_palo=bulerias" },
    "fp:palo:bulerias-por-solea": { tipo: "web", txt: "Bulerías por soleá", ruta: "id_palo=bulerias-por-solea" },
    "fp:palo:tangos": { tipo: "web", txt: "Tangos", ruta: "id_palo=tangos" },
    "fp:palo:tientos": { tipo: "web", txt: "Tientos", ruta: "id_palo=tientos" },
    "fp:palo:tanguillos": { tipo: "web", txt: "Tanguillos", ruta: "id_palo=tanguillos" },
    "fp:palo:farruca": { tipo: "web", txt: "Farruca", ruta: "id_palo=farruca" },
    "fp:palo:zambra": { tipo: "web", txt: "Zambra", ruta: "id_palo=zambra" },
    "fp:palo:rumbas": { tipo: "web", txt: "Rumbas", ruta: "id_palo=rumbas" },
    "fp:palo:seguiriyas": { tipo: "web", txt: "Seguiriyas", ruta: "id_palo=seguiriyas" },
    "fp:palo:livianas": { tipo: "web", txt: "Livianas", ruta: "id_palo=livianas" },
    "fp:palo:serrana": { tipo: "web", txt: "Serrana", ruta: "id_palo=serrana" },
    "fp:palo:cabales": { tipo: "web", txt: "Cabales", ruta: "id_palo=cabales" },
    "fp:palo:alegrias": { tipo: "web", txt: "Alegrías", ruta: "id_palo=alegrias" },
    "fp:palo:cantinas": { tipo: "web", txt: "Cantiñas", ruta: "id_palo=cantinas" },
    "fp:palo:caracoles": { tipo: "web", txt: "Caracoles", ruta: "id_palo=caracoles" },
    "fp:palo:romeras": { tipo: "web", txt: "Romeras", ruta: "id_palo=romeras" },
    "fp:palo:mirabras": { tipo: "web", txt: "Mirabrás", ruta: "id_palo=mirabras" },
    "fp:palo:juguetillos": { tipo: "web", txt: "Juguetillos", ruta: "id_palo=juguetillos" },
    "fp:palo:fandangos-de-huelva": { tipo: "web", txt: "Fandangos de Huelva", ruta: "id_palo=fandangos-de-huelva" },
    "fp:palo:fandangos-locales": { tipo: "web", txt: "Fandangos locales", ruta: "id_palo=fandangos-locales" },
    "fp:palo:fandangos-personales": { tipo: "web", txt: "Fandangos personales", ruta: "id_palo=fandangos-personales" },
    "fp:palo:malaguenas": { tipo: "web", txt: "Malagueñas", ruta: "id_palo=malaguenas" },
    "fp:palo:rondenas": { tipo: "web", txt: "Rondeñas", ruta: "id_palo=rondenas" },
    "fp:ant:jotas": { tipo: "web", txt: "Antecedentes: Jotas", ruta: "id_antecedente=jotas" },
    "fp:ant:jaleos-siglo-xix": { tipo: "web", txt: "Antecedentes: Jaleos siglo XIX", ruta: "id_antecedente=jaleos-siglo-xix" },
    "fp:ant:playeras": { tipo: "web", txt: "Antecedentes: Playeras", ruta: "id_antecedente=playeras" },
    "fp:ant:seguidillas-gitanas": { tipo: "web", txt: "Antecedentes: Seguidillas gitanas", ruta: "id_antecedente=seguidillas-gitanas" },
    "fp:ant:fandango-antiguo": { tipo: "web", txt: "Antecedentes: Fandango antiguo", ruta: "id_antecedente=fandango-antiguo" },
    "fp:ant:tango-americano": { tipo: "web", txt: "Antecedentes: Tango americano", ruta: "id_antecedente=tango-americano" },
    "fp:ant:polos": { tipo: "web", txt: "Antecedentes: Polos", ruta: "id_antecedente=polos" }
  },
  fpBase: "https://expoflamenco.com/flamencopolis/index.php?",
  fpCita: "NÚÑEZ, Faustino. {t}. En: Flamencópolis [en línea]. ExpoFlamenco [consulta: 8 diciembre 2026]. Disponible en: {u}",
  /* ---------- TEORÍA (estructura de los apuntes de Marina) ---------- */
  secciones: [
    { id: "que-es", titulo: "Qué es el flamenco", bloques: [
      { items: [
        ["Es un arte identificable que se manifiesta en la música, la literatura, la danza o la moda. Está considerado Patrimonio de la Humanidad y despierta mucho interés fuera de España, por ejemplo en Japón.", ["apc"]],
        ["Se ha transmitido de forma oral y por imitación.", ["apc"]],
        ["Es un arte mestizo, con influencias del folclore ibérico y de las músicas gitana, judía y árabe.", ["apc"]],
        ["Los estereotipos musicales y sociales, sobre todo los ligados a la influencia gitana, han alejado al mundo clásico del flamenco.", ["apc"]],
        ["Hoy ha evolucionado mucho e incluye fusiones con el jazz y con otros géneros.", ["apc"]],
        ["A finales del siglo XIX y principios del XX influye en compositores clásicos como Albéniz o Falla.", ["apc"]]
      ]},
      { sub: "Tres componentes", lista: [
        ["Cante: el más difícil de entender, por el lenguaje y por su sonido crudo.", ["apc"]],
        ["Toque: muy evolucionado hoy en día.", ["apc"]],
        ["Baile: muy visual y bien recibido en todo el mundo.", ["apc"]]
      ]},
      { sub: "Género, palo, variante y versión", items: [
        ["El flamenco es un género musical que se articula en estilos, palos o cantes. Cada palo tiene ritmo, tempo, armonía, estrofa, melodía, forma y tímbrica propios, y el compás recibe el nombre del palo.", ["apc"]],
        ["Cada palo tiene variantes, personales (a partir de un autor) o regionales y geográficas (a partir de un lugar), cada una con contornos melódicos distintos. Cada artista interpreta además su versión, con sus datos y fechas.", ["apc"]]
      ], tabla: { cab: ["Nivel", "Ejemplo"], filas: [
        ["Género", "Flamenco"], ["Estilo o palo", "Soleá"],
        ["Variante", "Mellizo 1 → versiones de Pastora (1913) y Tomás (1947)"],
        ["Variante", "Serneta 3 → versiones de Chacón (1913) y Torres (1923)"]
      ]}, f: ["ap2309"] },
      { tipo: "ap", items: [
        ["Su sonoridad se apoya en una secuencia de acordes, la cadencia andaluza, y cada cantaor tiene sus letras. Ojo con no confundir la seguiriya, que es un palo, con la seguidilla.", ["ap1809"]],
        ["¿Es folclore? Sus melodías son de estilo oriental, con melismas y bastante regularidad. Hay improvisación en la parte instrumental, aunque con frases hechas y patrones concretos para cerrar frases o secciones.", ["ap1809"]],
        ["Se planteó como una expresión nacida de la mezcla de músicas, con la idea de que la música no se crea ni se destruye, sino que se transforma; con esa misma idea abre Flamencópolis su sección de historia.", ["ap1809", "fp:pagina:viva-lo-flamenco"]]
      ]}
    ]},

    { id: "caracteristicas", titulo: "Características musicales", bloques: [
      { items: [
        ["Modo: la sonoridad y la armonía proceden del modo frigio, el construido sobre Mi. Se usan sobre todo dos modos: el jónico y el frigio, a veces con la tercera mayorizada (frigio mayorizado o modo flamenco).", ["apc"]],
        ["La melodía se piensa de manera modal y se combina con una armonización pensada de manera tonal.", ["apc"]],
        ["La cadencia andaluza es la base de la sonoridad flamenca. Durante mucho tiempo se ha tocado en la cadencia que acaba en Mi (por arriba, en la guitarra) y en la que acaba en La (por medio); con la cejilla se adapta a la tesitura del cantaor, por ejemplo a tres por medio.", ["apc"]],
        ["El flamenco no se mide en compases sino en ciclos rítmico-armónicos, muchos de 12 tiempos, formados por combinaciones de 2 y 3 en las que coinciden ritmo y armonía. Esto enlaza con las jácaras, chaconas, folías y zarabandas, en las que se glosaba sobre un patrón repetido.", ["apc"]],
        ["Son frecuentes los comienzos acéfalos y los cambios de acorde (acentos armónicos) que no coinciden con la parte fuerte.", ["apc"]],
        ["Los enlaces armónicos no siguen las normas de conducción de voces de la armonía tonal clásica, y la novena menor tiene una presencia muy característica.", ["apc"]],
        ["Las melodías son muy largas, melismáticas y ornamentadas. A veces la letra no parece tener sentido porque no son canciones sino cantes: pequeños poemas (tercios) que se van cantando.", ["apc"]],
        ["El flamenco tiene una nomenclatura propia, distinta de la de la música clásica.", ["apc"]]
      ]},
      { tipo: "ap", items: [
        ["Se trabaja de manera modal con función tonal. Al armonizar la tercera del frigio para que quede «mayorizado» se acabó usando el término modo flamenco, en el que la dominante sería el II grado.", ["ap2309"]]
      ]},
      { tipo: "fp", items: [
        ["Lola Fernández distingue el modo flamenco, un frigio armonizado para el acompañamiento con la tónica mayorizada, del frigio mayorizado, un modo melódico en el que la tercera se eleva en ciertos giros.", ["lf21"]],
        ["Esquema general de un cante según Flamencópolis: introducción de la guitarra, temple y salida (ayes u otras glosolalias), tercio de preparación, falseta, tercio valiente, variación, remate (cambio o macho) y cierre de guitarra. No es fijo, pero casi todos los palos giran en torno a él; las tandas suelen ir de los tonos graves a los agudos.", ["fp:pagina:formas"]]
      ]}
    ]},

    { id: "origen", titulo: "Origen e historia", bloques: [
      { items: [
        ["Época de gestación o preflamenco, 1800-1850. Se suele decir que nace como reacción a la invasión napoleónica de 1808, en un tiempo dominado por el gusto francés (la Ilustración, la moda). Su antecedente es el cante andaluz gitano. Es también la época del orientalismo romántico y del gusto por lo árabe, el llamado alhambrismo.", ["apc"]],
        ["Materiales de partida: lo que ya existía en la península desde el Renacimiento (jotas, folías, seguidillas, boleros, tonás, danzas y canciones) y lo llegado de América, los cantes de ida y vuelta (guajiras, milongas…).", ["apc"]],
        ["Lugar: el triángulo Sevilla-Jerez-Cádiz.", ["apc"]],
        ["Espacios: sobre todo los cafés cantantes, lo más parecido hoy a un club de jazz, además de fiestas y celebraciones privadas. Su máxima expansión se da entre 1860 y 1910.", ["apc"]],
        ["Origen social humilde: clases bajas, a veces rozando la marginalidad, como los gitanos.", ["apc"]],
        ["Silverio Franconetti fue uno de los primeros flamencos: cantaor sevillano de ascendencia italiana que pasó también por América.", ["apc"]]
      ]},
      { tipo: "ap", items: [
        ["Se produce una apropiación de «lo nuestro» frente a la invasión francesa. Sevilla, Cádiz y Jerez eran ciudades y puertos con mucha influencia árabe, americana y africana.", ["ap1809"]]
      ]},
      { tipo: "fp", lista: [
        ["Siglo XVIII. La España de mediados de siglo imita a los majos frente a la moda francoitaliana de la corte; en las tonadillas lo gitano tiene mucha presencia, con quejidos y guitarra punteada como preludio.", ["fp:pagina:majos-y-boleros"]],
        ["1847. Primer uso localizado de «flamenco» para nombrar un género musical (El Espectador, Madrid, 6 de junio), aplicado a Lázaro Quintana y a Dolores la Gitanilla. En las décadas anteriores destaca El Planeta, «rey de los polos».", ["fp:pagina:viva-lo-flamenco"]],
        ["1860-1910. En los cafés cantantes nace el cante «para escuchar»: el público calla y los artistas se profesionalizan. Los de Sevilla (el de Silverio, el del Burrero) funcionaron como escuelas; los hubo también en Cádiz, Jerez, Málaga, Madrid o Barcelona.", ["fp:pagina:cafes-cantante"]],
        ["1900-1936, edad de oro. Una orden gubernativa cierra los cafés en 1908. Brillan Antonio Chacón, Pastora Pavón (Niña de los Peines), el Niño de Marchena, Ramón Montoya o Antonia Mercé.", ["fp:pagina:edad-de-oro"]],
        ["1922. Concurso de Cante Jondo de Granada, con seguiriyas, martinetes, carceleras, cañas, polos, saetas, soleares, serranas y una sección de tonás.", ["fp:palo:tonas"]],
        ["1954. Antología del cante flamenco de Hispavox, dirigida por Perico el del Lunar, que recupera cantes casi perdidos ordenados por familias.", ["fp:pagina:flamencologia"]],
        ["1962-1963. Antonio Mairena recibe la Llave de Oro del Cante y publica con Ricardo Molina Mundo y formas del cante flamenco.", ["fp:pagina:clasicismo-y-vanguardia"]],
        ["Años setenta. Camarón y Paco de Lucía renuevan la bulería y, con ella, la rítmica del flamenco.", ["fp:palo:bulerias"]]
      ]}
    ]},

    { id: "clasica", titulo: "El flamenco en la música clásica", bloques: [
      { sub: "Formas en que aparece en las obras clásicas", lista: [
        ["Imitación de elementos del flamenco en determinados pasajes.", ["apc"]],
        ["Elaboración distinta del mismo material.", ["apc"]],
        ["Presencia de la cadencia andaluza.", ["apc"]]
      ]},
      { items: [
        ["Lola Fernández concluye que en Iberia, más que flamenco, hay preflamenco.", ["apc", "lf15"]]
      ]},
      { tipo: "ap", items: [
        ["Los materiales flamencos inspiran a Albéniz, Falla o Turina, que los tratan con herramientas académicas (impresionismo). Los estilos que más aparecen son la malagueña y el fandango, en su variante folclórica y en la flamenca.", ["ap2309"]],
        ["«El Polo» de Iberia no es flamenco como tal, sino preflamenco.", ["ap1610", "lf15"]]
      ]},
      { sub: "Obras para escuchar", videos: [
        { id: "qGy1JEXi0Ss", t: "Sarasate: Playera, op. 23 n.º 1", who: "Josef Hassid y Gerald Moore (1940)", ap: true, nota: "Citada en clase con el origen de la seguiriya (playeras)." },
        { id: "dS6ZNQ2k8ng", t: "Granados: Goyescas, «El fandango de candil»", who: "Alicia de Larrocha", ap: true, nota: "Ejemplo de fandango antiguo en los apuntes." },
        { id: "43KTuuz40ZE", t: "Albéniz: «Rumores de la Caleta» (malagueña)", who: "Alfred Cortot (1930)", ap: true, nota: "Fandango flamenco con ritornello y sección cantable en mayor." },
        { id: "F2ksNyyuViQ", t: "Lecuona: Malagueña (suite Andalucía)", who: "Ernesto Lecuona (1954)", ap: true, nota: "Malagueña instrumental clásica." },
        { id: "Wi8TNFuw6sg", t: "Albéniz: Iberia, «El Polo»", who: "Alicia de Larrocha", ap: true, nota: "Polo preflamenco en el piano (cuaderno III)." },
        { id: "DRxNbAc0Cyk", t: "Falla: «Polo» (Siete canciones populares españolas)", who: "Teresa Berganza", nota: "Ampliación: Flamencópolis lo enlaza en la página del polo." },
        { id: "co--I0CFqsw", t: "Scarlatti y la caña flamenca", who: "Flamencópolis", nota: "Ampliación: explicación de Faustino Núñez." }
      ]}
    ]},

    { id: "autores", titulo: "Autores y bibliografía", bloques: [
      { lista: [
        ["Flamencópolis, la web de Faustino Núñez.", ["apc"]],
        ["José Manuel Gamboa, productor y escritor.", ["apc"]],
        ["Lola Fernández: Teoría musical del flamenco y libros sobre flamenco al piano; el artículo sobre la terminología y el sistema modal del flamenco; y su trabajo sobre las estructuras preflamencas y flamencas en la música de Albéniz (Iberia).", ["apc"]],
        ["Guillermo Castro Buendía: De playeras y seguiriyas.", ["apc"]],
        ["Norberto Torres y los hermanos Gertrudix Lara.", ["apc"]],
        ["Otros nombres citados: Israel Galván (bailaor) y Juan Manuel Cañizares (guitarrista), con El mito de la caverna.", ["apc"]]
      ]},
      { tipo: "fp", sub: "Referencias completas localizadas", lista: [
        ["FERNÁNDEZ MARÍN, Lola. La terminología musical del flamenco: el sistema modal y los modos en la música flamenca. Revista de Flamencología, n.º 30, pp. 9-38.", ["lf21"]],
        ["FERNÁNDEZ MARÍN, María Dolores. Estructuras de la música popular andaluza, preflamenca y flamenca en «Iberia» de Isaac Albéniz [tesis doctoral]. Universidad Complutense de Madrid, 2015.", ["lf15"]]
      ]}
    ]},

    { id: "palos-principales", titulo: "Palos principales", bloques: [
      { items: [
        ["Fandangos; soleá o soleares; seguiriya; tangos; bulerías; alegrías o cantiñas (provincia de Cádiz); cantes de ida y vuelta; cantes de Levante o mineros; cantes aflamencados; y tonás, los más antiguos, cantados a palo seco. Cada uno tiene su ficha en la pestaña Palos.", ["apc", "ap2309"]]
      ]}
    ]}
  ],

  /* ---------- VOCABULARIO ---------- */
  glosario: [
    { clase: true, t: "Palo", d: [["Cada estilo o forma del flamenco: la soleá, la seguiriya o el tango son palos.", ["apc"]], ["Flamencópolis usa «palo» y «estilo» como sinónimos y define cada estilo por su melodía, armonía, métrica, ritmo y forma.", ["fp:pagina:terminologia"]]] },
    { clase: true, t: "Tercio", d: [["Cada estrofa o verso cantado de un cante.", ["apc"]], ["En el esquema básico hay un tercio de preparación, otro valiente y otro de cierre; en los fandangos se llama tercio a cada verso melódico.", ["ap2309", "fp:pagina:terminologia"]]] },
    { clase: true, t: "Falseta", d: [["Intervención solista de la guitarra entre tercios.", ["apc"]], ["Tiene dos funciones: el cantaor descansa y el guitarrista se luce; a cada guitarrista se le conoce por sus falsetas.", ["ap1610"]], ["Tiene sentido musical propio, a diferencia de la variación, que solo enlaza los cantes.", ["fp:pagina:formas"]]] },
    { clase: true, t: "Ayeo", d: [["«Ay» melismático con que el cantaor entra o prepara el cante.", ["apc"]], ["La caña y el polo se reconocen precisamente por sus ayeos.", ["ap1610"]]] },
    { clase: true, t: "Temple", d: [["Ayeos o «lerelés» del principio con los que el cantaor calienta la voz y encuentra el tono de la guitarra antes del primer tercio; de ahí la expresión «templarse».", ["apc"]], ["Puede hacerse con quejíos o con glosolalias.", ["fp:pagina:formas"]]] },
    { clase: true, t: "Tercio valiente / macho", d: [["Tercio final en el que el cantaor sube de registro.", ["apc"]], ["En la soleá es el tercer tercio: el cantaor «se viene arriba».", ["ap1610"]], ["En la caña, la copla corta de cambio con que se remata recibe el nombre de macho.", ["fp:palo:cana"]]] },
    { clase: true, t: "Escobilla", d: [["Ostinato final que va acelerando.", ["apc"]], ["En el baile es una de las secciones de la forma, junto a la salida, el marcaje, la llamada o el desplante.", ["fp:pagina:formas"]]] },
    { clase: true, t: "Paseíllos", d: [["Ayeos característicos de la caña (seis) y del polo (cinco), que suelen repetirse dos o tres veces a modo de estribillo.", ["apc"]]] },
    { clase: true, t: "Juguetillos", d: [["Estrofas de seguidilla (7-5-7-5) para rematar las alegrías.", ["apc", "ap2011"]], ["Estribillo breve que se añade a la copla en las cantiñas.", ["fp:palo:juguetillos"]]] },
    { clase: true, t: "Glosolalias", d: [["Juegos de palabras sobre el tirititrán de las alegrías.", ["apc"]], ["Sílabas sin significado con que el cantaor sale al cante; la esencial es el «ay».", ["fp:pagina:terminologia"]]] },
    { clase: true, t: "Ritmo abandolao", d: [["Ritmo de bolero propio de los fandangos folclóricos.", ["apc", "ap2911"]], ["Patrón en 3/4 que acompaña los fandangos de las provincias orientales de Andalucía: verdiales, rondeñas, fandangos de Granada o Almería.", ["fp:pagina:terminologia"]]] },
    { clase: true, t: "Por arriba", d: [["Tocar sobre la cadencia que acaba en Mi.", ["apc"]], ["El nombre alude al lugar del diapasón donde se forma el acorde.", ["fp:pagina:terminologia"]]] },
    { clase: true, t: "Por medio", d: [["Tocar sobre la cadencia que acaba en La.", ["apc", "apctl"]]] },
    { clase: true, t: "Por abajo", d: [["Tocar en Re mayor.", ["apc", "apctl"]], ["Matiz: el glosario de Flamencópolis titula una entrada «Por medio (abajo)», como si fueran sinónimos, y en Armonía menciona un tono de Re natural de creación reciente.", ["fp:pagina:terminologia", "fp:pagina:armonia"]]] },
    { clase: true, t: "Al 2 por arriba", d: [["Subir dos trastes con la cejilla y tocar en la posición de Mi.", ["apc"]], ["En tus apuntes del control: 2 por arriba suena Fa♯.", ["apctl"]], ["Flamencópolis lo llama tono de taranta (tarantas, tarantos, mineras, cartageneras).", ["fp:pagina:armonia"]]] },
    { clase: true, t: "A 3 por medio", d: [["Subir tres trastes con la cejilla y tocar en la posición de La.", ["apc"]], ["En tus apuntes del control: 3 por medio suena Do mayor.", ["apctl", "fp:pagina:terminologia"]]] },
    { t: "3 por arriba", d: [["Cejilla en el tercer traste sobre la posición de Mi: suena Sol.", ["apctl", "fp:pagina:terminologia"]]] },
    { t: "Cadencia andaluza", d: [["Base de la sonoridad flamenca; por arriba acaba en Mi y por medio, en La.", ["apc"]], ["Por arriba: La menor – Sol – Fa – Mi.", ["ap1809", "fp:pagina:terminologia"]]] },
    { t: "Modo flamenco", d: [["Frigio con la tercera mayorizada (frigio mayorizado).", ["apc"]], ["Su dominante sería el II grado.", ["ap2309"]], ["Lola Fernández distingue el modo flamenco (armónico, con la tónica mayorizada) del frigio mayorizado (melódico).", ["lf21"]]] },
    { t: "Bimodalidad", d: [["En el fandango cantable, la parte instrumental va en modo flamenco y la cantada, en modo mayor.", ["apc", "ap2911"]], ["Lola Fernández la define como la alternancia sucesiva de dos modos en un mismo palo.", ["lf21"]]] },
    { t: "Compás acéfalo", d: [["El ciclo empieza sin apoyo en la parte fuerte: en la soleá se cuenta desde el 12.", ["apc", "ap1610"]]] },
    { t: "A palo seco", d: [["Cante sin acompañamiento de guitarra, como las tonás.", ["apc", "ap2309"]], ["La expresión viene de la jerga marinera: navegar sin velas.", ["fp:pagina:terminologia"]]] },
    { t: "Cuarteta octosilábica", d: [["Estrofa de cuatro versos de ocho sílabas (abcb), la más habitual: tonás, soleá grande, alegrías, fandango.", ["apc"]]] },
    { t: "Tirititrán", d: [["Fórmula típica de las alegrías que funciona igual que los ayeos.", ["apc"]], ["Vendría de un cantaor que olvidó la letra.", ["ap2011"]], ["La tradición atribuye la improvisación al gaditano Ignacio Ezpeleta.", ["fp:pagina:terminologia"]]] },
    { t: "Cambio", d: [["Letra que remata el cante con un cambio melódico o armónico; muy propia de la seguiriya.", ["fp:pagina:terminologia"]]] },
    { t: "Remate", d: [["Cadencia de cierre: en el cante, la letra con que acaba una tanda; en la guitarra, los acentos del último compás.", ["fp:pagina:terminologia"]]] },
    { t: "Amalgama (no hemiolia)", d: [["Alternancia regular de 6/8 y 3/4 (o al revés, en la seguiriya) durante todo el palo. Flamencópolis reserva «hemiolia» para medir ocasionalmente un ternario como binario.", ["fp:pagina:compas"]], ["En los apuntes, la jota «va a 3 pero se acentúa a 2» (hemiolias).", ["apc"]]] },
    { t: "Cante jondo", d: [["Cantes de mayor dramatismo (soleares, seguiriyas, tonás) frente a estilos en apariencia más ligeros.", ["fp:pagina:terminologia"]]] },
    { t: "Antología de Hispavox", d: [["Antología del cante flamenco (1954), dirigida por Perico el del Lunar; en clase se citó como «antología magna».", ["ap2309", "fp:pagina:flamencologia"]]] }
  ],
  posiciones: {
    texto: [
      ["Durante mucho tiempo se ha tocado en la cadencia que acaba en Mi (por arriba) y en la que acaba en La (por medio); con la cejilla se adapta el tono a la tesitura del cantaor.", ["apc"]],
      ["Montoya y Borrull añadieron tonos nuevos para usar todo el mástil sin cejilla.", ["fp:pagina:armonia"]]
    ],
    tabla: [
      { pos: "Por arriba", nota: "Mi", uso: "Cadencia que acaba en Mi. Soleá, serrana, liviana, malagueñas, fandangos (copla en Do)", f: ["apc", "fp:pagina:armonia"] },
      { pos: "Por medio", nota: "La", uso: "Cadencia que acaba en La. Seguiriya, bulerías, tientos, tangos, fandangos (copla en Fa)", f: ["apc", "fp:pagina:armonia"] },
      { pos: "Por abajo", nota: "Re", uso: "Tocar en Re mayor", f: ["apc", "apctl"] },
      { pos: "Al 2 por arriba", nota: "Fa♯", uso: "Cejilla al 2 sobre la posición de Mi (tono de taranta)", f: ["apc", "apctl", "fp:pagina:armonia"] },
      { pos: "A 3 por medio", nota: "Do", uso: "Cejilla al 3 sobre la posición de La", f: ["apc", "apctl"] },
      { pos: "3 por arriba", nota: "Sol", uso: "Cejilla al 3 sobre la posición de Mi", f: ["apctl", "fp:pagina:terminologia"] },
      { pos: "Dos por medio (granaína)", nota: "Si", uso: "Granaína", f: ["fp:pagina:armonia"] },
      { pos: "Cuatro por medio (rondeña)", nota: "Do♯", uso: "Rondeña de concierto, con scordatura (6.ª en Re)", f: ["fp:pagina:armonia", "apc"] }
    ]
  },

  /* ---------- AUDICIONES (tabla de los apuntes de Marina) ---------- */
  audiciones: [
    { grupo: "Audiciones citadas en clase", f: ["apc"], items: [
      { palo: "Toná chica", who: "Rafael Romero", cante: "«No te rebeles serrana»", id: "Kj5RjxfdbCk", ir: "tonas" },
      { palo: "Toná grande", who: "Enrique Morente", cante: "«No te rebeles serrana»", id: "9l_juUIaHSc", ir: "tonas" },
      { palo: "Pregón", who: "Miguel Poveda", cante: "«El uvero»", id: "lXi60bQ2BKc", ir: "tonas" },
      { palo: "Debla", who: "Gabriel Moreno", cante: "«Murió Tomás»", id: "OdgQfg9HNF4", ir: "tonas", nota: "La debla va del 0:24 al 1:40." },
      { palo: "Carcelera", who: "Antonio Ranchal", cante: "«En el primer calabozo»", id: "N3E4DISfsyQ", ir: "tonas" },
      { palo: "Martinete", who: "Manuel Valencia", cante: "«Por qué le pegas tú a mi pare»", ir: "tonas", nota: "Martinete de Perico el Tito." },
      { palo: "Martinete de Jerez", who: "El Borrico de Jerez", cante: "«A mí me llaman el loco»", id: "a03NxSIpdR8", ir: "tonas", nota: "Los apuntes no dan intérprete; se usa esta versión." },
      { palo: "Saeta", who: "Manuel Mairena", cante: "«Contemplemos el Gran Poder»", ir: "tonas", nota: "En la ficha de tonás hay otras saetas suyas." },
      { palo: "Soleá", who: "Gabriel Moreno", cante: "«No encuentro el remedio»", id: "lWcsYNdfHf0", ir: "solea" },
      { palo: "Caña", who: "Enrique Morente", cante: "«A mí me pueden mandar»", id: "tXUz671-wLQ", ir: "solea" },
      { palo: "Bulería", who: "Paco de Lucía", cante: "«Soniquete»", id: "x8-fweuMRws", ir: "bulerias" },
      { palo: "Tangos de Málaga", who: "La Repompa de Málaga", id: "x_W6Up8Ogbg", ir: "tangos" },
      { palo: "Tangos de Málaga", who: "Antonio el Chaqueta", id: "mKMOFeAcfHQ", ir: "tangos" },
      { palo: "Tanguillo de Cádiz", who: "Rafael Ortega", cante: "«Los duros antiguos»", id: "kTymgdfYGws", ir: "tangos", nota: "Los apuntes no dan intérprete; se usa esta versión." },
      { palo: "Seguiriya", who: "Camarón de la Isla", cante: "«Si acaso muero»", id: "7MSHyF4D-yk", ir: "seguiriya" },
      { palo: "Liviana", who: "Pepe de la Matrona", cante: "«De quién son estos machos»", id: "4vpLB_rj_6w", ir: "seguiriya" },
      { palo: "Malagueña", who: "el Canario", id: "P1o-owTyJkk", ir: "fandangos", nota: "No hay grabación antigua localizada; se usa «Recuerdos del Canario», de Rocío Márquez, que está en tus apuntes." }
    ]},
    { grupo: "Obras clásicas citadas en los apuntes", f: ["apc"], items: [
      { palo: "Playera (seguiriya)", who: "Sarasate", cante: "Playera para violín y piano", id: "qGy1JEXi0Ss", ir: "seguiriya" },
      { palo: "Fandango antiguo", who: "Granados", cante: "«El fandango de candil»", id: "dS6ZNQ2k8ng", ir: "fandangos" },
      { palo: "Fandango flamenco", who: "Albéniz", cante: "«Rumores de la Caleta»", id: "43KTuuz40ZE", ir: "fandangos" },
      { palo: "Malagueña", who: "Lecuona", cante: "Malagueña", id: "F2ksNyyuViQ", ir: "fandangos" }
    ]},
    { grupo: "Otras audiciones de tus apuntes", f: ["ap1610", "ap1411", "ap2011", "ap2911"], items: [
      { palo: "Bulerías", who: "Camarón de la Isla", cante: "«Turronero»", id: "K0gw3sLpnt4", ir: "bulerias" },
      { palo: "Polo", who: "Albéniz (Alicia de Larrocha)", cante: "Iberia, «El Polo»", id: "Wi8TNFuw6sg", ir: "solea" },
      { palo: "Liviana y serrana", who: "Mayte Martín", id: "i3ES_XBs9ZI", ir: "seguiriya" },
      { palo: "Alegrías", who: "Chano Lobato", id: "vH8QtRsSUu4", ir: "alegrias" },
      { palo: "Alegrías", who: "David Palomar", cante: "«Calle de la Palma»", id: "FH9UErDU8P8", ir: "alegrias" },
      { palo: "Alegrías (guitarra)", who: "Paco de Lucía", cante: "«Barrio La Viña»", id: "4Gb1JG9XvxM", ir: "alegrias" },
      { palo: "Fandango de Huelva", who: "Paco Toronjo", id: "YRCIn0GHxig", ir: "fandangos" }
    ]}
  ],

  /* ---------- RITMOS (para el entrenador de compás) ---------- */
  ritmos: {
    solea: { nombre: "Soleá", tiempos: 12, empieza: 12, acentos: [3, 6, 8, 10, 12], bpm: 100,
      txt: [["Ciclo de 12 tiempos agrupados 3+3+2+2+2, con acentos en 3, 6, 8, 10 y 12. Se cuenta empezando en 12: por eso se habla de compás acéfalo.", ["ap1610"]], ["Amalgama de 6/8 y 3/4. En el «reloj flamenco» los acentos caen en las 12, las 3, las 6, las 8 y las 10.", ["fp:pagina:compas"]]] },
    alegrias: { nombre: "Alegrías / cantiñas", tiempos: 12, empieza: 12, acentos: [3, 6, 8, 10, 12], bpm: 150,
      txt: [["Mismo compás que la soleá, un poco más rápido.", ["ap2011", "fp:pagina:compas"]]] },
    bulerias: { nombre: "Bulerías", tiempos: 12, empieza: 12, acentos: [3, 6, 8, 10, 12], bpm: 220,
      txt: [["Ritmo de la soleá en tiempo rápido; la acentuación en 7-8 la instauró Paco de Lucía. A esta velocidad se suele marcar a dos o a tres.", ["ap1610", "fp:pagina:compas"]]] },
    seguiriya: { nombre: "Seguiriya", tiempos: 12, empieza: 1, acentos: [1, 3, 5, 8, 11], bpm: 160,
      txt: [["Ciclo de 12 tiempos en grupos 2+2+3+3+2.", ["ap1411"]], ["Es la soleá invertida: primero el 3/4 y después el 6/8.", ["fp:pagina:compas", "fp:palo:seguiriyas"]]] },
    tangos: { nombre: "Tangos", tiempos: 4, empieza: 1, acentos: [2, 3, 4], silencio: [1], bpm: 110,
      txt: [["Compás binario (2/4 o 4/4). El primer tiempo se deja en silencio y las palmas marcan los tres siguientes.", ["ap1311", "fp:pagina:compas"]]] },
    rumba: { nombre: "Rumba", tiempos: 4, empieza: 1, acentos: [2, 4], bpm: 150,
      txt: [["Binario: los graves marcan el 1 y el 3 (célula de habanera) y las palmas acentúan el 2 y el 4.", ["fp:palo:rumbas"]]] },
    fandango: { nombre: "Fandango de Huelva", tiempos: 6, empieza: 1, acentos: [1, 4], bpm: 150,
      txt: [["Compás ternario de 3/4. En Huelva se marca a tres aunque la frase se estructura en seis, como pregunta y respuesta; sin guitarra se acompaña con los nudillos (palilleo).", ["ap2911", "fp:palo:fandangos-de-huelva"]]] }
  },


  /* ---------- NOTACIÓN (transcrita de las partituras de Flamencópolis) ----------
     Cada compás: { ts: "6/8", s: "fichas" }. Ficha: duración[:cuenta][>]; r = silencio; [ ] = notas unidas por barra.
     Duraciones: 16 semicorchea, 8 corchea, 8. corchea con puntillo, 4 negra, 4. negra con puntillo, 2 blanca. */
  notacion: {
    solea: [
      { tit: "Compás de soleá: 6/8 + 3/4", f: ["fp:pagina:compas"], nota: "Cuenta tradicional de Flamencópolis: el 12 se dice «dos» y el 11, «uno». Acentos (>) del reloj flamenco: 12, 3, 6, 8 y 10.",
        bars: [{ ts: "6/8", s: "[8:(2)> 8:1 8:2] [8:3> 8:4 8:5]" }, { ts: "3/4", s: "[8:6> 8:7] [8:8> 8:9] [8:10> 8:(1)]" }] }
    ],
    alegrias: [
      { tit: "Compás de alegrías (el mismo de la soleá, más ligero)", f: ["fp:pagina:compas", "fp:palo:alegrias"], nota: "Acentos en 12, 3, 6, 8 y 10.",
        bars: [{ ts: "6/8", s: "[8:(2)> 8:1 8:2] [8:3> 8:4 8:5]" }, { ts: "3/4", s: "[8:6> 8:7] [8:8> 8:9] [8:10> 8:(1)]" }] }
    ],
    bulerias: [
      { tit: "Palmas por bulerías de Jerez", f: ["fp:palo:bulerias"], nota: "Patrón que Flamencópolis propone para el aire jerezano, que se mide a seis.",
        bars: [{ ts: "3/4", s: "r8 8 [8 8] [8 8]" }, { ts: "3/4", s: "r8 8 [8 8] [8 8]" }] },
      { tit: "Palmas por bulerías de Cádiz", f: ["fp:palo:bulerias"], nota: "Patrón propuesto para las bulerías gaditanas, a tres y con aire bailable.",
        bars: [{ ts: "3/4", s: "r8 8 8 r8 [8 8]" }, { ts: "3/4", s: "r8 8 8 r8 [8 8]" }] },
      { tit: "Aire de Lebrija / bulerías por soleá", f: ["fp:palo:bulerias-por-solea", "fp:palo:bulerias"], nota: "Compás ternario «machacón», cercano al abandolao pero más sincopado; con él se acompañarían los antiguos jaleos.",
        bars: [{ ts: "3/4", s: "[8 8] 4 r4" }, { ts: "3/4", s: "[8 8] 4 r4" }, { ts: "3/4", s: "[8 8] 4 r4" }, { ts: "3/4", s: "4 r2" }] }
    ],
    seguiriya: [
      { tit: "Compás de seguiriya: 3/4 + 6/8", f: ["fp:pagina:compas"], nota: "La soleá invertida. Debajo, la cuenta en corcheas (2+2+3+3+2 desde el 1 de los apuntes: acentos en 1, 3, 5, 8 y 11).",
        bars: [{ ts: "3/4", s: "4:1> 4:3> 4:5>" }, { ts: "6/8", s: "4.:8> 4.:11>" }] }
    ],
    tangos: [
      { tit: "Palmas por tangos", f: ["fp:pagina:compas"], nota: "El primer tiempo queda en silencio y las palmas marcan los tres siguientes.",
        bars: [{ ts: "2/4", s: "r8:1 8:2 [8:3 8:4]" }, { ts: "2/4", s: "r8:1 8:2 [8:3 8:4]" }] },
      { tit: "Remate con la clave del son (3+3+2)", f: ["fp:pagina:compas", "ap1311"], nota: "Pista para reconocer los tangos; en los apuntes, la agrupación 3+3+2.",
        bars: [{ ts: "4/4", s: "[8.:3 8.:3 8:2] r8 [8 8] r8" }] }
    ],
    rumba: [
      { tit: "Palmas por rumba", f: ["fp:palo:rumbas"], nota: "Binario: los graves marcan el 1 y el 3 y las palmas acentúan el 2 y el 4.", bars: [{ ts: "4/4", s: "r4:1 4:2> r4:3 4:4>" }, { ts: "4/4", s: "r4:1 4:2> r4:3 4:4>" }] }
    ],
    fandango: [
      { tit: "Palilleo del fandango de Huelva", f: ["fp:pagina:compas", "fp:palo:fandangos-de-huelva"], nota: "Un patrón de bolero y medio (el segundo cortado); se marca con los nudillos.",
        bars: [{ ts: "3/4", s: "[8 16 16] [8 16 16] [8 8]" }, { ts: "3/4", s: "[8 16 16] 4 r4" }] },
      { tit: "Patrón de bolero o compás abandolao", f: ["fp:pagina:compas", "ap2911"], nota: "Base de verdiales, rondeñas y fandangos de las provincias orientales.",
        bars: [{ ts: "3/4", s: "[8 16 16] [8 16 16] [8 8]" }, { ts: "3/4", s: "[8 16 16] [8 16 16] [8 8]" }] }
    ]
  },

  /* ---------- VISTA GENERAL DE LOS PALOS (tabla resumen) ---------- */
  tablaPalos: {
    columnas: [["compas", "Compás y palmas"], ["origen", "Origen"], ["familia", "Familia y antecedentes"], ["estructura", "Estructura"], ["modo", "Modo"], ["pos", "Posición"]],
    filas: {
      tonas: {
        origen: ["De los cantes más antiguos; «toná» viene de tonada. Algunas eran cantos de trabajo mezclados con el folclore.", ["apc"]],
        familia: ["Toná chica y grande, pregón, debla, carcelera, martinete, saeta y nana. Antecedentes: romances y tonadas a palo seco.", ["apc", "fp:palo:tonas"]],
        compas: ["Ritmo libre, sin palmas (a palo seco). El martinete lleva patrón de seguiriya.", ["apc"]],
        estructura: ["Cuarteta octosilábica (abcb), a veces con terceto de remate; dos a cuatro tercios. La grande alarga los tercios con más melisma.", ["apc"]],
        modo: ["Parte frigia y parte jónica. Debla, saeta y nana en frigio; carcelera en jónico.", ["apc"]],
        pos: ["Sin guitarra.", ["apc"]]
      },
      solea: {
        origen: ["Hacia 1800-1850, al «agitanar» o jalear la música andaluza (jaleos, boleros jaleados). Cádiz, desde 1800.", ["apc", "ap0210"]],
        familia: ["Soleá, caña y polo; emparentadas: alegrías, bulerías, soleá por bulerías. Antecedentes: polo (3/8), jaleos, jotas, seguidillas, fandangos.", ["apc", "ap0210"]],
        compas: ["12 tiempos: 3+3+2+2+2. Acéfalo (se cuenta desde el 12), cierra en el 10, tensión en el 3.", ["apc", "ap1610"]],
        estructura: ["Introducción y ayeo; tercios (cuarteta y terceto) con falsetas; tercio valiente o macho; puede acabar en escobilla.", ["apc"]],
        modo: ["Tonalidad flamenca (frigio mayorizado, en Mi).", ["apc", "ap1610"]],
        pos: ["Por arriba (Mi).", ["fp:palo:soleares"]]
      },
      bulerias: {
        origen: ["Jerez: la soleá se terminaba acelerando. Primera grabada: la Niña de los Peines; datos desde 1910.", ["apc", "ap1610"]],
        familia: ["Familia de la soleá. Antecedentes: jaleos, chuflas y tiranas. Forma mixta: soleá por bulerías.", ["apc"]],
        compas: ["Compás de soleá rápido, se siente en 6 (6/8 + 3/4). Acentos en el 7 y el 8 desde «Soniquete».", ["apc", "ap1610"]],
        estructura: ["Admite casi todo en estrofas y temas.", ["ap1610"]],
        modo: ["Modo flamenco; algún ejemplo en mayor.", ["apc", "ap1610"]],
        pos: ["Por medio (La).", ["fp:pagina:armonia"]]
      },
      tangos: {
        origen: ["De América (Antillas, Caribe) y antes de África (-ngo), llegado con la esclavitud; se aflamenca a partir del tanguillo de Cádiz.", ["apc", "ap1311"]],
        familia: ["Tientos (más lento), rumba (más rápida) y tanguillo (precursor). Mismo compás: farruca, zambra y milonga.", ["apc"]],
        compas: ["Binario: 4/4 (también 8/8). Primer tiempo en silencio; cierre 3+3+2.", ["apc", "ap1311"]],
        estructura: ["Introducción de guitarra, coplas (soleares cortas o grandes) y remate.", ["fp:palo:tangos"]],
        modo: ["Modo flamenco; algunas variantes en mayor o menor.", ["fp:palo:tangos"]],
        pos: ["Por medio (La).", ["fp:palo:tangos"]]
      },
      rumba: {
        origen: ["El tango más rápido, con aires afrocubanos. Flamencópolis: de la guaracha cubana, a principios del XX.", ["apc", "fp:palo:rumbas"]],
        familia: ["Familia del tango. Antecedentes: guaracha y rumba cubana.", ["apc", "fp:palo:rumbas"]],
        compas: ["Binario, más rápido que el tango, con tumbao; palmas en el 2 y el 4.", ["apc", "fp:palo:rumbas"]],
        estructura: ["Palo de canción y de fiesta: entra todo tipo de letras.", ["fp:palo:rumbas"]],
        modo: ["Modo flamenco, mayor o menor.", ["fp:palo:rumbas"]],
        pos: ["Sin posición propia en las fuentes.", ["fp:palo:rumbas"]]
      },
      seguiriya: {
        origen: ["Principios del XIX, como playera (de plañideras) o seguidilla gitana ralentizada; o del martinete armonizado. Antecedente: la endecha.", ["apc"]],
        familia: ["Liviana, serrana, cabales y seguiriya. Antecedentes: endecha, seguidilla gitana, tonás.", ["apc", "fp:palo:seguiriyas"]],
        compas: ["12 tiempos: 2+2+3+3+2 (La-Sol-Fa-Mi-Mi), es decir, 3/4 + 6/8.", ["apc", "fp:pagina:compas"]],
        estructura: ["Versos 7a-5b-7c-5b, rima asonante en los pares; empieza con ayeos o tiritis.", ["apc"]],
        modo: ["Modo flamenco; cabales en mayor.", ["apc"]],
        pos: ["Por medio (La); liviana y serrana, por arriba.", ["fp:palo:livianas"]]
      },
      alegrias: {
        origen: ["Cádiz. 1866: Paco el Gandul (primera noticia); 1909: el Pena (primera grabación). De la soleá y los jaleos, sobre todo de la jota.", ["apc"]],
        familia: ["Cantiñas: alegrías, caracoles, romeras, mirabrás, panaderos, la rosa. Antecedentes: soleá, jaleos, jota, seguidilla, fandango.", ["apc"]],
        compas: ["Compás de soleá más ágil; marca el 7 y el 8 (acentos en 3, 6, 8, 10 y 12).", ["apc", "ap2011"]],
        estructura: ["Tirititrán, cuartetas octosilábicas y juguetillos (7-5-7-5); una vuelta sobre la V y otra sobre la I.", ["apc", "ap2011"]],
        modo: ["Mayor.", ["apc"]],
        pos: ["Mi mayor o La mayor; a 3 por medio suena Do.", ["fp:palo:mirabras", "apc"]]
      },
      fandangos: {
        origen: ["De América, con posible ascendencia africana (fanda = fiesta); anterior al flamenco. Antiguo (instrumental, 3/4) y cantable (folclórico desde el XVIII, flamenco desde finales del XIX).", ["apc"]],
        familia: ["Malagueña, rondeña, granadina, minera, cartagenera, fandangos de Huelva y personales.", ["apc", "fp:palo:fandangos-personales"]],
        compas: ["3/4 con ritmo abandolao (ciclo de dos compases); la copla flamenca, libre. En Huelva, palilleo de nudillos.", ["apc", "fp:palo:fandangos-de-huelva"]],
        estructura: ["Copla de seis frases (I-IV-I-V-I-IV) con ritornello; cuarteta o quintilla octosilábica.", ["apc"]],
        modo: ["Bimodal: instrumental en modo flamenco, copla en mayor.", ["apc"]],
        pos: ["Por arriba (copla en Do) o por medio (copla en Fa); rondeña con la 6.ª en Re.", ["fp:palo:fandangos-de-huelva", "apc"]]
      }
    }
  },

  /* ---------- TABLA DE PALMAS ---------- */
  tablaPalmas: {
    columnas: [["compas", "Compás"], ["acentos", "Ciclo y acentos"], ["palmas", "Cómo se marcan las palmas"]],
    filas: [
      { id: "tonas", nombre: "Tonás", ritmo: null,
        compas: ["Libre (a palo seco).", ["apc"]], acentos: ["Sin compás.", ["apc"]], palmas: ["Sin palmas.", ["fp:palo:tonas"]] },
      { id: "solea", nombre: "Soleá", ritmo: "solea",
        compas: ["6/8 + 3/4: ciclo de 12 tiempos (3+3+2+2+2).", ["apc", "fp:pagina:compas"]],
        acentos: ["3, 6, 8, 10 y 12. Acéfalo: se cuenta desde el 12 y cierra en el 10.", ["apc", "ap1610"]],
        palmas: ["Se marcan los acentos del ciclo; a veces el 7 en lugar del 6, y en el 12 suele haber un golpe en la caja de la guitarra.", ["apc"]] },
      { id: "alegrias", nombre: "Alegrías", ritmo: "alegrias",
        compas: ["Compás de soleá, más ágil.", ["apc"]],
        acentos: ["3, 6, 8, 10 y 12; marca el 7 y el 8.", ["ap2011", "apc"]],
        palmas: ["Como en la soleá, más ligeras.", ["ap2011", "fp:pagina:compas"]] },
      { id: "bulerias", nombre: "Bulerías", ritmo: "bulerias",
        compas: ["Compás de soleá rápido (6/8 + 3/4); se siente en 6.", ["apc", "ap1610"]],
        acentos: ["Los de la soleá; acentuar el 7 y el 8 se generaliza desde «Soniquete».", ["apc", "ap1610"]],
        palmas: ["A esta velocidad se marca a dos o a tres; las de Jerez tienen un repique característico.", ["fp:pagina:compas", "fp:palo:bulerias"]] },
      { id: "seguiriya", nombre: "Seguiriya", ritmo: "seguiriya",
        compas: ["3/4 + 6/8: ciclo de 12 tiempos (2+2+3+3+2).", ["apc", "fp:pagina:compas"]],
        acentos: ["1, 3, 5, 8 y 11, contando desde el 1.", ["ap1411"]],
        palmas: ["La soleá invertida: primero el 3/4 y después el 6/8.", ["fp:pagina:compas"]] },
      { id: "tangos", nombre: "Tangos", ritmo: "tangos",
        compas: ["Binario: 2/4 o 4/4 (sentido también en 8/8).", ["apc", "ap1311"]],
        acentos: ["Primer tiempo en silencio; cierre 3+3+2.", ["ap1311"]],
        palmas: ["Callan el 1 y marcan el 2, el 3 y el 4.", ["ap1311", "fp:pagina:compas"]] },
      { id: "rumba", nombre: "Rumba", ritmo: "rumba",
        compas: ["Binario, más rápido que el tango, con tumbao.", ["apc"]],
        acentos: ["Graves en el 1 y el 3 (célula de habanera).", ["fp:palo:rumbas"]],
        palmas: ["Acentúan el 2 y el 4.", ["fp:palo:rumbas"]] },
      { id: "fandangos", nombre: "Fandangos", ritmo: "fandango",
        compas: ["3/4 con ritmo abandolao; la copla flamenca, libre.", ["apc"]],
        acentos: ["Se marca a tres y se estructura en seis (ciclo de dos compases).", ["apc", "fp:palo:fandangos-de-huelva"]],
        palmas: ["En Huelva, palilleo con los nudillos, sin guitarra.", ["fp:palo:fandangos-de-huelva"]] }
    ]
  },

  /* ---------- FAMILIAS Y PALOS ---------- */
  familiasTexto: [
    ["Palos principales según los apuntes: fandangos, soleá, seguiriya, tangos, bulerías, alegrías o cantiñas, cantes de ida y vuelta, cantes de Levante o mineros, cantes aflamencados y tonás. Aquí están las fichas de los que se han visto en clase.", ["apc", "ap2309"]]
  ],
  palos: [
    /* ======================= TONÁS ======================= */
    {
      id: "tonas", nombre: "Tonás", familia: "Tonás (cantes a palo seco)", examen: false,
      claves: { palo: ["tona", "tonas"], familia: ["tona"], compas: ["libre", "palo seco", "sin compas"], modo: ["mayor", "menor", "frigio", "jonico"], pos: ["sin guitarra", "ninguna", "palo seco", "no tiene", "no lleva"] },
      corto: { modo: "Frigio y jónico (según la toná)", compas: "Libre (a palo seco)", pos: "Sin guitarra", familia: "Tonás" },
      resumen: [["Cante muy antiguo. «Toná» viene de tonada, es decir, cante o canción (del latín tonus; en inglés, tune). No suele llevar acompañamiento instrumental.", ["apc"]]],
      origen: [
        ["Es de los cantes más antiguos; algunas tonás se mezclan con el folclore por haber sido cantos de trabajo.", ["apc"]],
        ["Es el palo más antiguo de los vistos en clase.", ["ap2309"]],
        ["No hay un modelo único sino una larga serie de tonadas, muchas perdidas: la leyenda gitana hablaba de 33, Demófilo contó 26 en 1881 y hoy se cantan sobre todo la grande, la chica y la del Cristo. Hacia 1830 se disolverían en los patrones que dan lugar a las escuelas seguiriyeras. Antonio Mairena y Rafael Romero «El Gallina» fueron claves en su recuperación.", ["fp:palo:tonas"]]
      ],
      familiaTxt: [
        ["Familia: toná chica, toná grande, pregón, debla, carcelera, martinete, saeta y nana.", ["apc", "ap2309"]],
        ["Antecedentes: romances y tonadas bajoandaluzas cantadas a palo seco; muchas cuartetas son fragmentos de romances.", ["fp:palo:tonas", "fp:pagina:terminologia"]]
      ],
      posiciones: [["Sin posición: no suelen llevar acompañamiento instrumental.", ["apc", "ap2309"]]],
      estructura: [
        ["Toná chica: cuarteta octosilábica (abcb), a veces rematada con un terceto; dos a cuatro tercios y un rango de hasta una sexta.", ["apc"]],
        ["Toná grande: misma métrica, ritmo y modo que la chica; cambia la interpretación, que alarga más los tercios, con más melismas y más aguante del aire.", ["apc", "ap2309"]],
        ["Una tanda puede ir de una toná de preparación a otra valiente y a una tercera de cambio.", ["fp:palo:tonas"]]
      ],
      compas: [
        ["Ritmo libre.", ["apc"]],
        ["Sin palmas. Hoy muchos las cantan sobre el compás de seguiriya por influencia del baile del martinete de Antonio Ruiz.", ["fp:palo:tonas"]]
      ],
      ritmo: null,
      modo: [
        ["Toná chica y grande: una parte frigia y otra jónica. Cada miembro de la familia tiene su modo (ver los subestilos).", ["apc", "ap2309"]],
        ["Siempre a medio camino entre el frigio y el mayor o menor: el martinete tiende al mayor y la debla, al frigio.", ["fp:palo:tonas"]]
      ],
      ejemplos: [
        { id: "Kj5RjxfdbCk", t: "Rafael Romero – Tonás (toná chica)", who: "Rafael Romero «El Gallina»", ap: true, nota: "Audición de clase: toná chica, «No te rebeles serrana»." },
        { id: "9l_juUIaHSc", t: "Enrique Morente – No te rebeles serrana", who: "Enrique Morente", ap: true, nota: "Audición de clase: toná grande." },
        { id: "zSdzHYoeifY", t: "José Menese – Tonás", who: "José Menese" },
        { id: "X7vpU5zLl-A", t: "Rito y geografía del cante: Las tonás", who: "RTVE (documental)" },
        { id: "Ut2BGve_T08", t: "Antonio Reyes por tonás", who: "Antonio Reyes" }
      ],
      sub: [
        { nombre: "Pregón", txt: [["Viene de los anuncios públicos a viva voz en los pueblos, que algunos pregoneros entonaban. Cuarteta octosilábica, rango de hasta una quinta, modo frigio y frigio mayorizado.", ["apc", "ap2309"]], ["Cante silábico y sin métrica; el más famoso, el de los caramelos de Macandé, va en mayor. Hay pregones dentro de los caracoles o el mirabrás.", ["fp:palo:pregones"]]],
          ej: [{ id: "lXi60bQ2BKc", t: "Miguel Poveda – El uvero", who: "Miguel Poveda", ap: true }, { id: "URWbsWiofS4", t: "Chano Lobato – Pregón de Macandé (a palo seco)", who: "Chano Lobato" }] },
        { nombre: "Debla", txt: [["Cante de pena, fatiga y tragedia, profundo y serio, que sirve para demostrar facultades vocales: rango mayor de una sexta. Cuando el cantaor se viene arriba se dice «macho». Modo frigio.", ["apc"]], ["Ámbito hasta la novena; cante de gran potencia, «valiente».", ["ap2309"]], ["El nombre vendría de la toná de Blas Barea («de Bla»); se creía perdida hasta que la grabó Tomás Pavón en 1950. Matiz: la página de la debla la describe en menor con cadencia final al frigio.", ["fp:palo:debla"]]],
          ej: [{ id: "OdgQfg9HNF4", t: "Gabriel Moreno – «Murió Tomás» (debla de Tomás Pavón)", who: "Gabriel Moreno", ap: true, nota: "La debla va del 0:24 al 1:40." }, { id: "gZM31VP4Xvs", t: "Juan Valderrama por martinete y debla", who: "Juan Valderrama" }] },
        { nombre: "Carcelera", txt: [["Canta las penas de estar preso. Rango amplio; modo jónico.", ["apc"]], ["Ámbito alto (octava y novena, hasta la décima); temas de cárcel, calabozo, pena y muerte.", ["ap2309"]], ["Modalidad de martinete con temática y cadencia propias; libre, sobre estrofas octosilábicas de cuatro o cinco versos.", ["fp:palo:carcelera"]]],
          ej: [{ id: "N3E4DISfsyQ", t: "Carcelera – Antonio Ranchal (1991)", who: "Antonio Ranchal", ap: true, nota: "Audición de clase: «En el primer calabozo»." }] },
        { nombre: "Martinete", txt: [["Ligado a los cantos de trabajo de la fragua (el martinete es un gran martillo) y acompañado a menudo con el sonido de un martillo. Patrón rítmico de seguiriya, que los apuntes anotan 2-2-2-3-3. Modo jónico y frigio.", ["apc", "ap2309"]], ["Toná de las fraguas de Cádiz, Jerez y Triana; suele empezar con un «tran-tran» que imita el martillo y se cantaba en los descansos, no mientras se trabajaba.", ["fp:palo:martinetes"]]],
          ej: [{ id: "a03NxSIpdR8", t: "El Borrico – «A mí me llaman el loco» (martinete de Jerez)", who: "El Borrico de Jerez", ap: true, nota: "Audición de clase (martinete de Jerez). La de Manuel Valencia no se ha localizado." }, { id: "ZabPPGMtcMo", t: "Fosforito – Martinete (1969)", who: "Fosforito" }, { id: "vxClJJxlbVs", t: "Agujetas – Martinete (Flamenco, de Carlos Saura)", who: "Manuel Agujetas" }] },
        { nombre: "Saeta", txt: [["Saeta significa flecha. Se canta a una imagen, sobre todo a una Virgen, en procesión y desde un balcón, con los tambores de la banda tocando suave de fondo. El cantaor se luce y a veces remata un cante con otro. Modo frigio.", ["apc", "ap2309"]], ["Documentada en Sevilla desde 1862; la flamenca se canta por martinete, por carcelera o por seguiriya.", ["fp:palo:saeta"]]],
          ej: [{ id: "2v5zZXwBrrw", t: "Manuel Mairena – Saeta (Exaltación de la Saeta, 1996)", who: "Manuel Mairena", ap: true, nota: "En clase: «Contemplemos el Gran Poder», no localizada; esta es otra saeta suya." }, { id: "cH-DX93Bv_U", t: "Saeta – Manuel Mairena (1993)", who: "Manuel Mairena", ap: true }, { id: "LIAh5cyvw6c", t: "Camarón – La saeta", who: "Camarón de la Isla" }] },
        { nombre: "Nana", txt: [["Originalmente, cante a palo seco para dormir al niño; hoy hay elaboraciones artísticas con acompañamiento. Modo frigio.", ["apc", "ap2309"]], ["Entró en el repertorio con la Antología de Hispavox (1954).", ["fp:palo:nanas"]]],
          ej: [{ id: "qtygzAfkMK4", t: "Nana – José Menese (1996)", who: "José Menese" }] }
      ],
      fuentes: ["apc", "ap2309", "fp:palo:tonas", "fp:palo:debla", "fp:palo:carcelera", "fp:palo:martinetes", "fp:palo:saeta", "fp:palo:nanas", "fp:palo:pregones"]
    },

    /* ======================= SOLEÁ ======================= */
    {
      practica: true,
      id: "solea", nombre: "Soleá", familia: "Soleares", examen: true,
      claves: { palo: ["solea", "soleares"], familia: ["solea", "soleares"], compas: ["12", "amalgama", "6/8", "3+3+2+2+2"], modo: ["flamenco", "frigio"], pos: ["arriba", "mi"] },
      corto: { modo: "Tonalidad flamenca (frigio mayorizado)", compas: "12 tiempos (3+3+2+2+2)", pos: "Por arriba (Mi)", familia: "Soleares" },
      resumen: [["Se reconoce por el compás, la tonalidad flamenca, la melodía melismática y la profundidad. Es uno de los palos más identificativos; normalmente solo guitarra y voz, con ritmo flexible.", ["apc"]], ["Soledad, en plural soleares.", ["ap0210"]]],
      origen: [
        ["No está claro. Los estudios más recientes lo sitúan en la práctica de «agitanar» o jalear (cantar a la manera gitana: los jaleos) la música andaluza hacia 1800-1850: jotas, seguidillas, fandangos, cañas, polos…", ["apc", "ap0210"]],
        ["Las crónicas la ligan a los jaleos y a las danzas boleras («boleros jaleados»). Cañas, polos, seguidillas y fandangos ya aparecían en la música escrita de la época, en las tonadillas escénicas.", ["apc"]],
        ["El polo como antecedente: en 3/8, acentúa las partes 2 y 3 y todavía es tonal. Todo esto se aflamenca y da lugar a la familia de la soleá: soleá, caña y polo.", ["apc"]],
        ["Hay noticia de soleá en 1851 y habría cristalizado en esa década; la tradición señala a La Andonda como la soleaera más antigua. Para José Manuel Gamboa nace en Cádiz, pasa por Jerez y florece en Triana.", ["fp:palo:soleares"]]
      ],
      familiaTxt: [
        ["Palos emparentados: alegrías (en modo mayor), soleá por bulerías (más rápida), bulerías, caña y polo.", ["apc"]],
        ["Numerosas variantes locales: Alcalá, Cádiz, Triana, Córdoba.", ["apc"]],
        ["Antecedentes: jotas, seguidillas, fandangos y seguiriyas; y, ya previos al flamenco, la caña y el polo.", ["ap0210", "ap1610"]],
        ["Una tanda puede empezar por Alcalá, seguir con Cádiz y rematar con Triana; también hay variantes de Jerez o Utrera.", ["fp:palo:soleares", "fp:pagina:formas"]]
      ],
      posiciones: [["Hoy se toca por arriba (Mi); según Manuel Cano, la tonalidad primitiva era por medio (La).", ["fp:palo:soleares"]]],
      estructura: [
        ["1) Introducción de guitarra con ayeo del cantaor. 2) Primer tercio: cuarteta octosilábica (abcb), estrofa de soleá grande. 3) Falseta: el cantaor descansa y el guitarrista se luce. 4) Segundo tercio: terceto octosilábico (aba), soleá corta. 5) Falseta. 6) Tercer tercio, el valiente o macho: el cantaor sube de registro. 7) Falseta. 8) Cuarto tercio, otro terceto.", ["apc", "ap1610"]],
        ["Rango amplio, incluso más de una octava por el tercio valiente. Al final de la pieza puede aparecer la escobilla, un ostinato que va acelerando.", ["apc"]],
        ["La solearilla acorta el primer verso a tres o cinco sílabas.", ["fp:palo:soleares"]]
      ],
      compas: [
        ["Ciclo de 12 tiempos agrupados 3+3+2+2+2. Empieza de forma acéfala y la frase se cierra en el 10.", ["apc"]],
        ["Tensión máxima en el 3, donde está el II del modo flamenco (equivale a la V tonal), que se resuelve en el 10 (en el I o, a veces, en el IV). En algunos casos se acentúa el 7 en vez del 6, y en el 12 es normal un golpe en la caja de la guitarra.", ["apc"]],
        ["Se empieza a contar en el 12.", ["ap1610"]],
        ["Amalgama de 6/8 y 3/4, modelo para muchos otros palos.", ["fp:palo:soleares", "fp:pagina:compas"]]
      ],
      ritmo: "solea",
      modo: [
        ["Tonalidad flamenca.", ["apc"]],
        ["Tonalidad de Mi, modo frigio mayorizado.", ["ap1610"]],
        ["Predomina el modo flamenco, con incursiones al mayor e incluso al menor.", ["fp:palo:soleares"]]
      ],
      ejemplos: [
        { id: "lWcsYNdfHf0", t: "Gabriel Moreno – «No encuentro el remedio» (soleares de Tomás Pavón)", who: "Gabriel Moreno", ap: true, nota: "Audición de clase." },
        { id: "OlsjySXhapE", t: "Reloj flamenco: soleá", who: "Faustino Núñez", nota: "Para practicar el compás." },
        { id: "SkHG1JFCZzg", t: "El Pele – Soleá pa mis nietos", who: "El Pele", nota: "Flamencópolis la usa para el esquema formal." },
        { id: "wqmmesZcWWY", t: "Manolo Caracol y Melchor de Marchena – Soleá", who: "Caracol / Melchor de Marchena" },
        { id: "6CjLkLWH-EU", t: "Juanito Valderrama – Soleá (1967)", who: "Juanito Valderrama" },
        { id: "MNXo3XcieZg", t: "Análisis de tablao: Soleá (Güito)", who: "Baile" }
      ],
      sub: [
        { nombre: "Caña", txt: [["Armonía en gran parte como la de la soleá, pero con un acorde que cambia (breve paso por el modo mayor). Se reconoce por sus paseíllos: seis ayeos que suelen repetirse dos o tres veces como estribillo.", ["apc", "ap1610"]], ["De los primeros cantes inequívocamente flamencos de las crónicas (caña con «ayes» en 1812); Chacón le dio su forma actual.", ["fp:palo:cana"]]],
          ej: [{ id: "tXUz671-wLQ", t: "Caña – «A mí me pueden mandar», Enrique Morente (1994)", who: "Enrique Morente", ap: true, nota: "Audición de clase." }, { id: "PxYBZiywKTE", t: "Baile por caña – Manuela Vargas", who: "Manuela Vargas" }] },
        { nombre: "Polo", txt: [["Como la caña, pero con cinco ayeos (paseíllos). Antecedente de la soleá: en 3/8, acentúa las partes 2 y 3 y todavía es tonal.", ["apc", "ap1610"]], ["«El Polo» de Iberia es preflamenco.", ["ap1610"]], ["Género de tonadilla del XVIII que fijó Manuel García («Yo que soy contrabandista»); el polo flamenco se documenta en Cádiz en 1824.", ["fp:palo:polos", "fp:ant:polos"]]],
          ej: [{ id: "_X1cU1npj9Q", t: "José Menese – Polo", who: "José Menese" }, { id: "u4QJPEYcef0", t: "Caña y polo – Enrique Morente (1990)", who: "Enrique Morente" }, { id: "Wi8TNFuw6sg", t: "Albéniz: Iberia, «El Polo»", who: "Alicia de Larrocha", ap: true, clasica: true }] },
        { nombre: "Soleá por bulerías (bulerías por soleá)", txt: [["Forma mixta, más rápida que la soleá.", ["apc"]], ["En clase: su ritmo es el mismo que el de la soleá.", ["ap1610"]], ["Más que una soleá rápida es una bulería «para escuchar»; Jerez es su centro y a menudo se añade medio compás para cuadrar el cante.", ["fp:palo:bulerias-por-solea"]]],
          ej: [{ id: "xboGsA4d2Eg", t: "El medio compás en las bulerías por soleá", who: "Flamencópolis" }, { id: "WoyFEvaJk7g", t: "El Agujetas – Soleá por bulerías", who: "Agujetas" }] }
      ],
      fuentes: ["apc", "ap0210", "ap1610", "fp:palo:soleares", "fp:palo:cana", "fp:palo:polos", "fp:palo:bulerias-por-solea", "fp:pagina:compas"]
    },

    /* ======================= BULERÍAS ======================= */
    {
      id: "bulerias", nombre: "Bulerías", familia: "Soleares (derivado festero)", examen: true,
      claves: { palo: ["buleria"], familia: ["solea", "soleares"], compas: ["12", "amalgama", "6/8", "3/4", "solea"], modo: ["flamenco", "frigio"], pos: ["medio", "la"] },
      corto: { modo: "Modo flamenco (algún ejemplo en mayor)", compas: "Compás de soleá, tempo rápido (se siente en 6)", pos: "Por medio (La)", familia: "Soleares" },
      resumen: [["Compás de soleá, modo flamenco, algunas ruedas de acordes características y tempo rápido. Se siente en 6.", ["apc"]]],
      origen: [
        ["El nombre vendría de bullería (bulla), burlería (burla) o bulo.", ["apc"]],
        ["Origen probable: en Jerez, la soleá se terminaba acelerando el tempo. La primera bulería grabada es de la Niña de los Peines.", ["apc", "ap1610"]],
        ["Hay datos desde 1910; dentro del flamenco tardó en surgir. También se ha relacionado el nombre con «bolero».", ["ap1610"]],
        ["Flamencópolis apunta a Jerez o a Cádiz (a partir de los remates de las alegrías). El disco de Pastora Pavón de 1910 es el primero que las rotula como bulerías.", ["fp:palo:bulerias"]]
      ],
      familiaTxt: [
        ["Antecedentes: los jaleos, las chuflas (algo banal o sin importancia) y las tiranas.", ["apc", "ap1610"]],
        ["Formas mixtas: soleá por bulerías y bulerías por soleá.", ["apc"]],
        ["Derivados: cuplés por bulerías o fandangos por bulerías; escuelas de Jerez, Cádiz, Utrera, Lebrija, Triana o Morón.", ["fp:palo:bulerias"]]
      ],
      posiciones: [["Se acompaña habitualmente por medio (La).", ["fp:pagina:armonia"]]],
      estructura: [
        ["Admite «casi todo» en cuanto a estrofas y temas.", ["ap1610"]],
        ["Es un «cajón de sastre» que asimila cantiñas, tangos, cuplés o fandangos; la letra más habitual es la tercerilla octosilábica.", ["fp:palo:bulerias", "fp:palo:bulerias-por-solea"]]
      ],
      compas: [
        ["Compás de soleá a tempo rápido; se siente en 6. Acentuar el 7 y el 8 se generaliza sobre todo a partir de «Soniquete», de Paco de Lucía.", ["apc"]],
        ["Se escribe 6/8 + 3/4 con los acentos de la soleá.", ["ap1610"]],
        ["Al principio se tocaba en 3/4, cerca del abandolao; hoy se suele marcar a dos o a tres. Las palmas de Jerez tienen un repique característico.", ["fp:palo:bulerias", "fp:pagina:compas"]]
      ],
      ritmo: "bulerias",
      modo: [
        ["Suele estar en modo flamenco, aunque hay algún ejemplo en modo mayor.", ["apc", "ap1610"]],
        ["En Cádiz abundan las de modo mayor; si se mete por bulerías una canción en menor, se queda en menor.", ["fp:palo:bulerias"]]
      ],
      ejemplos: [
        { id: "x8-fweuMRws", t: "Paco de Lucía – Soniquete (bulerías), en directo 1990", who: "Paco de Lucía", ap: true, nota: "Audición de clase: con esta bulería se generaliza acentuar el 7 y el 8." },
        { id: "K0gw3sLpnt4", t: "Camarón – Turronero (Paco Cepero y Paco de Lucía)", who: "Camarón de la Isla", ap: true, nota: "Ejemplo de tus apuntes." },
        { id: "16i4OXJTPW8", t: "Paco de Lucía – Bulería", who: "Paco de Lucía" },
        { id: "mXxv8Gd6vjM", t: "Perla de Cádiz – Bulerías", who: "La Perla de Cádiz" },
        { id: "5ahBSuWLxgk", t: "Baile por bulerías – Farruco", who: "Farruco" },
        { id: "EaOuEtmiTAQ", t: "¡Viva Jerez y su compás!", who: "Jerez" }
      ],
      sub: [],
      fuentes: ["apc", "ap1610", "fp:palo:bulerias", "fp:pagina:compas", "fp:pagina:armonia"]
    },

    /* ======================= TANGOS ======================= */
    {
      practica: true,
      id: "tangos", nombre: "Tangos", familia: "Tangos", examen: true,
      claves: { palo: ["tango"], familia: ["tango"], compas: ["binario", "2/4", "4/4", "8/8"], modo: ["flamenco", "frigio"], pos: ["medio", "la"] },
      corto: { modo: "Modo flamenco (algunos mayor o menor)", compas: "Binario: 4/4 (sentido también en 8/8)", pos: "Por medio (La)", familia: "Tangos" },
      resumen: [["Ritmo binario (4/4, sentido también en 8/8) llegado de Centroamérica, las Antillas y el Caribe, y probablemente antes de África (terminación -ngo). En España se aflamenca. Es un cante de fiesta.", ["apc"]]],
      origen: [
        ["Llega de América y, antes, probablemente de África; en España se aflamenca. El precursor que se aflamenca es el tango de Cádiz o tanguillo.", ["apc", "ap1311"]],
        ["Habría llegado a través de la esclavitud y hoy es de los ritmos más importantes.", ["ap1311"]],
        ["El patrón de habanera o tango llega a Cádiz a principios del XIX como «tango americano» y se usa en las zarzuelas. Los tangos flamencos surgen al «binarizar» el melos flamenco y meterlo por medio; entre los pioneros, Enrique el Mellizo, Manuel Torre, Chacón y, sobre todo, Pastora Pavón.", ["fp:palo:tangos", "fp:ant:tango-americano"]]
      ],
      familiaTxt: [
        ["Familia: los tientos (el mismo palo, más lento), la rumba (el mismo palo, más rápido, con tumbao y elementos afrocubanos) y el tanguillo de Cádiz (el precursor).", ["apc", "ap1311"]],
        ["Con el mismo compás: farruca (algo más lenta y en menor), zambra (más reposada, con melodías de estilo morisco) y milonga (3-3-2, cuenta historias largas de penas).", ["apc"]],
        ["La zambra viene de Granada.", ["ap1311"]],
        ["Del tango derivan también el garrotín, la vidalita o la mariana; hay tangos de Cádiz, Triana, Málaga, Granada, Extremadura…", ["fp:palo:tangos"]]
      ],
      posiciones: [["Por medio (La), en modo flamenco.", ["fp:palo:tangos", "fp:pagina:armonia"]]],
      estructura: [
        ["En tus apuntes se marca el cierre del compás de 4/4 con la agrupación 3+3+2.", ["ap1311"]],
        ["Introducción de guitarra, coplas y remate; las estrofas son soleares cortas o grandes. El remate con la clave del son cubano ayuda a reconocerlos.", ["fp:palo:tangos"]]
      ],
      compas: [
        ["Binario: 4/4, sentido también en 8/8.", ["apc"]],
        ["El primer tiempo queda en silencio; agrupación 3+3+2 en el cierre.", ["ap1311"]],
        ["Nace del 6/8 de tanguillos y tientos, que al acelerarse pasa a 2/4. Las palmas callan el primer tiempo y marcan los tres siguientes.", ["fp:palo:tangos", "fp:pagina:compas"]]
      ],
      ritmo: "tangos",
      modo: [["La mayoría en modo flamenco; algunas variantes de Triana o Granada pasan por el mayor o el menor.", ["fp:palo:tangos"]]],
      ejemplos: [
        { id: "x_W6Up8Ogbg", t: "Tangos de la Repompa de Málaga", who: "La Repompa de Málaga", ap: true, nota: "Audición de clase: tangos de Málaga." },
        { id: "mKMOFeAcfHQ", t: "Antonio el Chaqueta – Cositas que nadie sabe (tangos)", who: "Antonio el Chaqueta", ap: true, nota: "Audición de clase: tangos de Málaga." },
        { id: "ibzjUKyTVYU", t: "Compás de tango, historia de un patrón rítmico", who: "Faustino Núñez", nota: "Explicación del origen del patrón." },
        { id: "RldFPCQGOwk", t: "Camarón – Rosa María (tangos)", who: "Camarón de la Isla" },
        { id: "vT8OBl_E08Q", t: "Camarón y Tomatito por tangos", who: "Camarón / Tomatito" },
        { id: "ccXc3vadc3E", t: "Antonio de Canillas – Tangos del Piyayo", who: "Antonio de Canillas", nota: "Tangos de Málaga." },
        { id: "pI4loaeMm4Y", t: "Paco de Lucía – Sólo quiero caminar", who: "Paco de Lucía y sexteto" },
        { id: "-Uj4NCPa7os", t: "Baile por tangos", who: "Baile" }
      ],
      sub: [
        { nombre: "Tientos", txt: [["El mismo palo que el tango, más lento.", ["apc", "ap1311"]], ["Tango gaditano ralentizado y metido en modo flamenco, por medio, probablemente por Enrique el Mellizo; el nombre viene de la letra «Me tiraste muchos tientos».", ["fp:palo:tientos"]]],
          ej: [{ id: "Ez3UeB45U9c", t: "La Perla de Cádiz – Tientos", who: "La Perla de Cádiz" }, { id: "QAQKzW5UI3g", t: "Carmen Linares por tientos", who: "Carmen Linares" }] },
        { nombre: "Tanguillo de Cádiz", txt: [["Precursor que se aflamenca. En 2/4, 6/8 (lo más actual) o 3/4; en modo mayor, menor o flamenco. Hoy casi solo se toca en los carnavales de Cádiz. Ejemplo: «Los duros antiguos».", ["apc"]], ["Lo que llegó a España fue el tango de Cádiz, en 6/8.", ["ap1311"]], ["Tango de los coros de carnaval de finales del XIX; se empezó a llamar tanguillo hacia 1944.", ["fp:palo:tanguillos"]]],
          ej: [{ id: "kTymgdfYGws", t: "Los duros antiguos (tanguillos de Cádiz)", who: "Rafael Ortega", ap: true }, { id: "irWxjq8Yqww", t: "«Los duros antiguos» por Beni de Cádiz", who: "Beni de Cádiz", ap: true }, { id: "LMdW3TgpOlM", t: "Pepa Montes y Chano Lobato – Tanguillos", who: "Chano Lobato" }, { id: "MHrlle86DFs", t: "Reloj flamenco: tanguillo", who: "Faustino Núñez" }] },
        { nombre: "Farruca", txt: [["Mismo compás que el tango, algo más lenta y en modo menor.", ["apc", "ap1311"]], ["Tangos lentos con aire de tiento-zambra; el nombre alude a gallegos y asturianos, aunque su origen gallego es improbable.", ["fp:palo:farruca"]]],
          ej: [{ id: "fBefsNiLrhg", t: "Antonio Gades – Farruca (1969)", who: "Antonio Gades" }] },
        { nombre: "Zambra", txt: [["Mismo compás que el tango, de carácter más reposado y con melodías de estilo morisco.", ["apc"]], ["Procede de Granada.", ["ap1311"]], ["Variedad de tango del Sacromonte que popularizaron Manolo Caracol y Lola Flores desde 1944.", ["fp:palo:zambra"]]],
          ej: [{ id: "IcCaPOADijE", t: "Manolo Caracol y Lola Flores (zambra)", who: "Caracol / Lola Flores" }] },
        { nombre: "Milonga", txt: [["Mismo compás que el tango, con agrupación 3-3-2; cuenta historias largas de penas.", ["apc"]]], ej: [] },
        { nombre: "Rumba", txt: [["El mismo palo que el tango, más rápido, con tumbao y elementos afrocubanos. Tiene ficha propia porque entra en la parte práctica del control.", ["apc"]]],
          ej: [{ id: "2oyhlad64-s", t: "Paco de Lucía – Entre dos aguas (1976)", who: "Paco de Lucía" }] }
      ],
      fuentes: ["apc", "ap1311", "fp:palo:tangos", "fp:palo:tientos", "fp:palo:tanguillos", "fp:palo:farruca", "fp:palo:zambra", "fp:palo:rumbas", "fp:ant:tango-americano"]
    },

    /* ======================= RUMBA ======================= */
    {
      id: "rumba", nombre: "Rumba", familia: "Tangos", examen: true, practica: true,
      claves: { palo: ["rumba"], familia: ["tango"], compas: ["binario", "2/4", "4/4", "tumbao"], modo: ["flamenco", "mayor", "menor", "frigio"] },
      corto: { modo: "Modo flamenco, mayor o menor", compas: "Binario, más rápido que el tango (tumbao)", pos: "No la especifican las fuentes", familia: "Tangos" },
      resumen: [["El mismo palo que el tango, pero más rápido, con tumbao y elementos afrocubanos.", ["apc"]]],
      origen: [
        ["Forma parte de la familia del tango.", ["apc", "ap1311"]],
        ["Género de origen afrocubano, incluido entre los cantes de ida y vuelta. Habría surgido a principios del siglo XX de la disolución de la guaracha con elementos de los tangos, en piezas llamadas rumbitas, rumbas o chuflas. Como fandango o tango, la palabra designó primero una reunión festiva.", ["fp:palo:rumbas"]]
      ],
      familiaTxt: [
        ["Familia del tango: tientos (más lentos), rumba (más rápida) y tanguillo de Cádiz (precursor).", ["apc", "ap1311"]],
        ["Antecedentes: la guaracha y la rumba cubana; de ahí la rumba flamenca y, más tarde, la catalana.", ["fp:palo:rumbas"]]
      ],
      posiciones: [["Las fuentes no fijan una posición propia; admite los tres modos.", ["fp:palo:rumbas"]]],
      estructura: [["Como por bulerías, por rumba entra todo tipo de letras: es un palo de canción y de fiesta.", ["fp:palo:rumbas"]]],
      compas: [
        ["Binario, más rápido que el tango, con tumbao.", ["apc"]],
        ["La célula de habanera reparte los acentos: 1 y 3 en el grave; las palmas marcan el 2 y el 4.", ["fp:palo:rumbas"]]
      ],
      ritmo: "rumba",
      modo: [["Puede usar las tres tonalidades del flamenco: modo flamenco, mayor y menor.", ["fp:palo:rumbas"]]],
      ejemplos: [
        { id: "2oyhlad64-s", t: "Paco de Lucía – Entre dos aguas (1976)", who: "Paco de Lucía" },
        { id: "tlEZmMgfviU", t: "Camarón – Volando voy", who: "Camarón de la Isla" },
        { id: "r3vyQayxgO8", t: "Rumba – Chano Lobato", who: "Chano Lobato" },
        { id: "5ziRT62mRqw", t: "Rumba catalana – Peret", who: "Peret" },
        { id: "Zajky6pW69E", t: "Lola Flores y «El Pescaílla»", who: "Lola Flores / El Pescaílla" }
      ],
      sub: [],
      fuentes: ["apc", "ap1311", "fp:palo:rumbas"]
    },

    /* ======================= SEGUIRIYA ======================= */
    {
      practica: true,
      id: "seguiriya", nombre: "Seguiriya", familia: "Seguiriyas", examen: true,
      claves: { palo: ["seguiriya", "siguiriya", "seguirilla"], familia: ["seguiriya", "siguiriya", "seguirilla"], compas: ["12", "3/4", "amalgama", "2+2+3+3+2"], modo: ["flamenco", "frigio"], pos: ["medio", "la"] },
      corto: { modo: "Modo flamenco (cabales en mayor)", compas: "12 tiempos (2+2+3+3+2)", pos: "Por medio (La)", familia: "Seguiriyas" },
      resumen: [["Palo muy profundo: tristeza, penalidades, muerte, tragedia, fatiga. Empieza con ayeos o tiritis.", ["apc"]]],
      origen: [
        ["Difuso. Se cree que surge a principios del XIX con el nombre de playera (de plañideras) o de seguidillas gitanas.", ["apc", "ap1411"]],
        ["Hipótesis: la seguidilla gitana en 3/4 se fue ralentizando con letras sentidas hasta convertirse en seguiriya; o bien viene de armonizar el ritmo del martinete.", ["apc"]],
        ["Antecedente: la endecha, por su temática triste y su métrica; un canto que ha estado siempre en el folclore, desde la literatura antigua, y que el flamenco ha conservado.", ["apc", "ap1411"]],
        ["Ojo: en Cádiz las playeras son música de playa, bailable y alegre. Obra clásica: Playera de Sarasate, para violín y piano.", ["apc"]],
        ["García Matos relaciona «playera» con las plañideras de los velorios y deriva el cante de la seguidilla castellana. Falla consideraba la seguiriya el arquetipo del cante flamenco; una de las más antiguas es la del Planeta.", ["fp:palo:seguiriyas", "fp:ant:playeras"]]
      ],
      familiaTxt: [
        ["Liviana: más suave y silábica, con menos melisma y algo más ágil; métrica de la seguidilla tradicional con remate 5-7-5.", ["apc"]],
        ["Serrana: como la caña y el polo, pero en ritmo de seguiriya y con temática de sierra.", ["apc"]],
        ["Cabales: en modo mayor o con inflexiones al mayor. Seguiriya: la más utilizada.", ["apc"]],
        ["Las referencias a la liviana se remontan a 1827.", ["ap1411", "fp:palo:livianas"]],
        ["Antecedentes: tonás, romances, playeras y seguidillas gitanas.", ["fp:palo:seguiriyas", "fp:ant:seguidillas-gitanas"]]
      ],
      posiciones: [
        ["Los apuntes no fijan posición; el ciclo armónico lo anotan con los acordes La, Sol, Fa y Mi.", ["apc"]],
        ["Flamencópolis: la seguiriya se acompaña por medio (La); la liviana y la serrana, por arriba (Mi).", ["fp:palo:livianas", "fp:palo:serrana"]]
      ],
      estructura: [
        ["Métrica: versos de 7 y 5 sílabas (7a-5b-7c-5b), con rima asonante en los pares; también hexasílabos o heptasílabos.", ["apc", "ap1411"]],
        ["Matiz: Flamencópolis cita a Rodríguez Marín, para quien la copla tiene cuatro versos de 6-6-11-6 (el tercero, el «verso largo», partido en 5+6), y reserva el 7-5-7-5 para la liviana y la serrana. La tanda suele rematar con un cambio o con una cabal en mayor.", ["fp:palo:seguiriyas", "fp:pagina:formas"]]
      ],
      compas: [
        ["Ciclo rítmico-armónico de 12 tiempos: 2 (La) + 2 (Sol) + 3 (Fa) + 3 (Mi) + 2 (Mi).", ["apc", "ap1411"]],
        ["Invierte la amalgama de la soleá: 3/4 seguido de 6/8.", ["fp:palo:seguiriyas", "fp:pagina:compas"]]
      ],
      ritmo: "seguiriya",
      modo: [["Modo flamenco; las cabales van en mayor o con inflexiones al mayor.", ["apc", "fp:palo:seguiriyas", "fp:palo:cabales"]]],
      ejemplos: [
        { id: "7MSHyF4D-yk", t: "Camarón – Si acaso muero (seguiriyas de Cádiz, 1969)", who: "Camarón de la Isla", ap: true, nota: "Audición de clase." },
        { id: "qGy1JEXi0Ss", t: "Sarasate: Playera, op. 23 n.º 1", who: "Josef Hassid y Gerald Moore (1940)", ap: true, clasica: true, nota: "Obra clásica citada con el origen de la seguiriya." },
        { id: "OEuI68IPcaI", t: "Reloj flamenco: seguiriya", who: "Faustino Núñez" },
        { id: "T2Kfn4g1ipw", t: "Antonio Mairena – Seguiriyas", who: "Antonio Mairena" },
        { id: "i3ES_XBs9ZI", t: "Mayte Martín – Liviana, serrana, bambera, abandolao (Nîmes 2015)", who: "Mayte Martín", ap: true, nota: "Liviana y serrana." },
        { id: "RPNOj5YyZnY", t: "Análisis de tablao: Seguiriya (Lucero Tena)", who: "Baile" }
      ],
      sub: [
        { nombre: "Liviana", txt: [["Más suave y silábica, con menos melisma y algo más ágil; métrica de la seguidilla tradicional con remate 5-7-5. Ejemplo: Pepe de la Matrona, «De quién son estos machos».", ["apc"]], ["Cante «aliviado» que servía de preámbulo a la serrana; por arriba.", ["fp:palo:livianas"]]],
          ej: [{ id: "4vpLB_rj_6w", t: "Pepe de la Matrona – Liviana (Antología de Hispavox, 1954)", who: "Pepe de la Matrona", ap: true, nota: "Audición de clase: «De quién son estos machos»." }, { id: "9hMlw7rcfos", t: "Antonio Mairena – Liviana y toná liviana", who: "Antonio Mairena" }] },
        { nombre: "Serrana", txt: [["Como la caña y el polo, pero en ritmo de seguiriya; temática de sierra.", ["apc"]], ["Silverio unió liviana, serrana y macho en un solo cante; contrabandistas, pastores y bandoleros. Por arriba.", ["fp:palo:serrana"]]],
          ej: [{ id: "uku6Pg1MgBg", t: "Fosforito por serranas", who: "Fosforito" }] },
        { nombre: "Cabales", txt: [["En modo mayor o con inflexiones al mayor.", ["apc"]], ["Seguiriyas de cambio, muy agudas, que suelen cerrar la tanda; atribuidas a El Planeta, El Fillo y Silverio.", ["fp:palo:cabales"]]],
          ej: [{ id: "9P9gSUsOn7Y", t: "Terremoto de Jerez – Moritos a caballo (cabales)", who: "Terremoto de Jerez" }] }
      ],
      fuentes: ["apc", "ap1411", "fp:palo:seguiriyas", "fp:palo:livianas", "fp:palo:serrana", "fp:palo:cabales", "fp:ant:playeras"]
    },

    /* ======================= ALEGRÍAS ======================= */
    {
      practica: true,
      id: "alegrias", nombre: "Alegrías", familia: "Cantiñas", examen: true,
      claves: { palo: ["alegria", "cantina"], familia: ["cantina"], compas: ["12", "amalgama", "solea"], modo: ["mayor"], pos: ["mi mayor", "la mayor", "arriba", "medio"] },
      corto: { modo: "Mayor", compas: "Compás de soleá, más ágil (marca el 7 y el 8)", pos: "Mi mayor o La mayor (p. ej. a 3 por medio = Do)", familia: "Cantiñas" },
      resumen: [["Cantes de Cádiz de la familia de las cantiñas: compás de soleá, más ágil y en modo mayor.", ["apc"]], ["Se puede decir que son una jota dentro de una soleá.", ["ap2011"]]],
      origen: [
        ["1866: Paco el Gandul, primera noticia de alegrías. 1909: el Pena (padre), primera grabación.", ["apc", "ap2011"]],
        ["Vienen de la soleá y de los jaleos, con influencias de la seguidilla, el fandango y, sobre todo, la jota: sus melodías son las mismas que las de jotas de la península. La jota es un baile movido en muchas zonas, mientras que en otras, como Aragón, es un cante reposado a pleno pulmón; va a 3, pero se acentúa a menudo a 2 (hemiolias).", ["apc", "ap2011"]],
        ["Flamencópolis precisa que la noticia de 1866 es de Córdoba (Paco el Gandul cantó «canto alegre»), que El Quiqui cantó «por alegre» en Cádiz en 1869 y que la grabación de 1909 se anunció como jaleos. Enrique el Mellizo marcó su forma flamenca.", ["fp:palo:alegrias", "fp:palo:cantinas"]]
      ],
      familiaTxt: [
        ["Familia de las cantiñas: alegrías, caracoles, romeras, mirabrás, panaderos, la rosa y cantiñas personales.", ["apc", "ap2011"]],
        ["Principales intérpretes: Fosforito, Manolo Caracol, la Perla de Cádiz, Chano Lobato y Camarón de la Isla.", ["apc"]],
        ["Tus apuntes añaden a Enrique el Mellizo y a Paco de Lucía.", ["ap2011"]],
        ["Antecedentes: jota, jaleos, panaderos, pregones bajoandaluces, seguidillas y el antiguo fandango de Cádiz.", ["fp:palo:alegrias", "fp:ant:jotas", "fp:ant:jaleos-siglo-xix"]]
      ],
      posiciones: [
        ["La espera del cante (empieza la guitarra y después entra el cantaor) se hace sobre I-V.", ["ap2011"]],
        ["Las cantiñas se acompañan en mayor, por arriba (Mi mayor) o por medio (La mayor); «alegrías a 3 por medio» suenan en Do mayor.", ["fp:palo:mirabras", "fp:palo:romeras", "fp:pagina:terminologia"]]
      ],
      estructura: [
        ["Estrofa típica: una vuelta sobre la V y otra sobre la I, que solo cambia en el 10.", ["apc"]],
        ["Fórmula típica: el tirititrán, que funciona igual que los ayeos; los juegos de palabras con ella se llaman glosolalias.", ["apc", "ap2011"]],
        ["Letra: cuarteta octosilábica, rematada por una estrofa de seguidilla (7-5-7-5) a modo de estribillo, el juguetillo.", ["apc", "ap2011"]],
        ["Palo de fiesta con dos temas: la lucha contra los franceses en la invasión napoleónica (Cádiz fue muy bombardeada, como Zaragoza, y por eso las letras hablan a veces de Zaragoza o Aragón) y el elogio de Cádiz: su gracia, su salero, sus barrios, su playa.", ["apc", "ap2011"]],
        ["Secciones de tus apuntes: tirititrán → espera del cante → tónica y dominante alargada (normalmente en el tiempo 10) → glosolalia.", ["ap2011"]],
        ["Se termina con una letra en tesitura alta y un juguetillo muy rítmico.", ["fp:palo:alegrias"]]
      ],
      compas: [
        ["Compás de soleá marcando el 7 y el 8, pero más ágil.", ["apc"]],
        ["Acentos en 3, 6, 8, 10 y 12.", ["ap2011"]],
        ["A medio camino entre la soleá y la bulería, igual que las bulerías por soleá.", ["fp:palo:alegrias"]]
      ],
      ritmo: "alegrias",
      modo: [["Modo mayor.", ["apc", "ap2011"]], ["Común a todas las cantiñas, con giros al modal o al menor en caracoles o en las de Córdoba.", ["fp:palo:alegrias"]]],
      ejemplos: [
        { id: "vH8QtRsSUu4", t: "Chano Lobato en Flamenco pa tós (Gomaespuma, 2007)", who: "Chano Lobato", ap: true },
        { id: "FH9UErDU8P8", t: "David Palomar – Calle de la Palma de las alegrías", who: "David Palomar", ap: true },
        { id: "4Gb1JG9XvxM", t: "Paco de Lucía – Barrio La Viña", who: "Paco de Lucía", ap: true, nota: "Alegrías de guitarra (El duende flamenco, 1972)." },
        { id: "atY09t0FsqA", t: "De la jota a las alegrías de Cádiz", who: "Faustino Núñez", nota: "Cómo la jota en compás de soleá da las alegrías." },
        { id: "FVl4mQVbEys", t: "¿Dónde entra el tirititrán?", who: "Flamencópolis" },
        { id: "2AwLS8Cmte0", t: "Reloj flamenco: alegrías", who: "Faustino Núñez" },
        { id: "knHoDqO4Qcs", t: "Análisis de tablao: Alegrías (Manolete)", who: "Baile" }
      ],
      sub: [
        { nombre: "Caracoles", txt: [["Cantiña de la familia según los apuntes.", ["apc"]], ["Popurrí de cantables ordenado por Chacón; el nombre viene del pregón de una caracolera gaditana. Mayor con una breve modulación al modal.", ["fp:palo:caracoles"]]],
          ej: [{ id: "4aOFG7p9_Us", t: "Caracoles", who: "Flamenco Plus" }] },
        { nombre: "Romeras", txt: [["Cantiña de la familia según los apuntes.", ["apc"]], ["Cantiña rápida con ayeo de salida y glosolalia alargada; Mi mayor o La mayor.", ["fp:palo:romeras"]]],
          ej: [{ id: "VBCPWi6Eo0E", t: "Romeras – José de la Tomasa (2000)", who: "José de la Tomasa" }] },
        { nombre: "Mirabrás", txt: [["Cantiña de la familia según los apuntes.", ["apc"]], ["Popurrí de cantables reunido por Chacón, también llamado «alegrías largas»; en una tonadilla de 1794 aparece el estribillo «milabrás».", ["fp:palo:mirabras"]]],
          ej: [{ id: "Db0XPbNeh7k", t: "Antonio Gades – Mirabrás (1974)", who: "Antonio Gades" }] }
      ],
      fuentes: ["apc", "ap2011", "fp:palo:alegrias", "fp:palo:cantinas", "fp:palo:caracoles", "fp:palo:romeras", "fp:palo:mirabras", "fp:palo:juguetillos", "fp:ant:jotas"]
    },

    /* ======================= FANDANGOS ======================= */
    {
      practica: true,
      id: "fandangos", nombre: "Fandangos", familia: "Fandangos", examen: true,
      claves: { palo: ["fandango", "malaguena", "rondena"], familia: ["fandango"], compas: ["3/4", "ternario", "libre", "abandolao"], modo: ["bimodal", "mayor"], pos: ["arriba", "medio"] },
      corto: { modo: "Bimodal (instrumental en modo flamenco, copla en mayor)", compas: "3/4 (abandolao) o libre en la copla", pos: "Por arriba (copla en Do) o por medio (copla en Fa)", familia: "Fandangos" },
      resumen: [["Etimología: fanda, fiesta de esclavos en África, con la terminación -ngo; fandango es fiesta, baile. Originario de América, con posible ascendencia africana, y anterior al flamenco.", ["apc", "ap2911"]]],
      origen: [
        ["Dos grandes tipos: el fandango antiguo y el cantable.", ["apc", "ap2911"]],
        ["Fandango antiguo: instrumental, en 3/4 (por ejemplo en Re menor). Ejemplos: Scarlatti, el Padre Soler, José de Nebra, Mozart (Las bodas de Fígaro), Boccherini, Doña Francisquita, Granados (El fandango de candil) y Primitivo Lázaro (Rapsodia onubense).", ["apc"]],
        ["Fandango cantable, con dos vertientes: la folclórica (desde finales del XVIII), más rítmica y con el ritmo abandolao; y la flamenca (desde finales del XIX o principios del XX), con la parte instrumental rítmica y la vocal rítmica o libre.", ["apc"]],
        ["En tus apuntes, el antiguo en 3/4 y tonalidad menor (V-I).", ["ap2911"]],
        ["En Huelva fue baile folclórico hasta que José Rebollo, Antonio Rengel o Paco Toronjo lo convirtieron en cante para escuchar a comienzos del XX.", ["fp:ant:fandango-antiguo", "fp:palo:fandangos-de-huelva"]]
      ],
      familiaTxt: [
        ["Fandangos con nombre propio: malagueña (de Málaga), rondeña (de Ronda), granadina (de Granada), minera y cartagenera (de Levante).", ["apc"]],
        ["Huelva es la provincia con más fandangos (Alosno, Almonaster, el Andévalo, la Sierra). Suelen ser rítmicos, con ritmo abandolao y ciclo de dos compases de 3/4. Paco Toronjo está considerado uno de los mejores cantaores de fandango.", ["apc", "ap2911"]],
        ["Fandangos locales y personales o naturales, creados por cada cantaor sobre aires onubenses y malagueños.", ["fp:palo:fandangos-locales", "fp:palo:fandangos-personales"]]
      ],
      posiciones: [
        ["Por arriba, con la copla en Do mayor, o por medio, con la copla en Fa mayor.", ["fp:palo:fandangos-de-huelva"]],
        ["La rondeña de guitarra usa scordatura: la 6.ª cuerda en Re en vez de Mi.", ["apc", "ap2911", "fp:palo:rondenas"]]
      ],
      estructura: [
        ["Copla de seis frases musicales: I – IV – I – V – I – IV, donde el IV funciona como dominante del modo flamenco. Lleva un ritornello instrumental.", ["apc", "ap2911"]],
        ["Letra: normalmente cuarteta octosilábica, repitiendo frases hasta llegar a seis; a veces quintilla, en la que solo se repite una. No puede acabar en pareado ni tener tres rimas seguidas.", ["apc"]],
        ["Alternan letras cantadas y variaciones de guitarra.", ["fp:palo:fandangos-locales", "fp:palo:fandangos-personales"]]
      ],
      compas: [
        ["Huelva: ritmo abandolao y ciclo de dos compases de 3/4. La copla flamenca puede ser libre.", ["apc", "ap2911"]],
        ["El fandango clásico es rítmica y armónicamente distinto del flamenco.", ["apc"]],
        ["En Huelva se marca a tres, se estructura a seis y se acompaña con el palilleo de los nudillos; malagueñas y fandangos personales son hoy libres.", ["fp:palo:fandangos-de-huelva", "fp:palo:malaguenas"]]
      ],
      ritmo: "fandango",
      modo: [
        ["Bimodal: la parte instrumental en modo flamenco (o cercano, con cadencia andaluza) y la cantada en modo mayor.", ["apc"]],
        ["La copla en mayor sobre el VI grado (Do respecto a Mi).", ["ap2911"]],
        ["La copla cadencia en Mi para dar paso a las variaciones sobre la cadencia andaluza.", ["fp:palo:fandangos-de-huelva", "lf21"]]
      ],
      ejemplos: [
        { id: "YRCIn0GHxig", t: "Fandangos – Paco Toronjo (1989)", who: "Paco Toronjo", ap: true, nota: "Fandango de Huelva." },
        { id: "uA9ItHwiNPk", t: "Compás con nudillos: fandangos de Huelva", who: "Aprendiz Flamenco" },
        { id: "P1o-owTyJkk", t: "Rocío Márquez – Recuerdos del Canario (malagueña)", who: "Rocío Márquez", ap: true, nota: "Malagueña del Canario." },
        { id: "JEICh-oYTo0", t: "Enrique Morente por malagueñas", who: "Enrique Morente" },
        { id: "m-LjcSVsUg4", t: "Enrique Morente por rondeñas", who: "Enrique Morente" },
        { id: "34Ymvdh6Sy4", t: "Manolo Sanlúcar – Rondeña «Oración» (1990)", who: "Manolo Sanlúcar", nota: "Rondeña de guitarra." },
        { id: "dS6ZNQ2k8ng", t: "Granados: Goyescas, «El fandango de candil»", who: "Alicia de Larrocha", ap: true, clasica: true, nota: "Fandango antiguo." },
        { id: "43KTuuz40ZE", t: "Albéniz: «Rumores de la Caleta» (malagueña)", who: "Alfred Cortot (1930)", ap: true, clasica: true, nota: "Fandango flamenco con ritornello y sección cantable en mayor." },
        { id: "F2ksNyyuViQ", t: "Lecuona: Malagueña (suite Andalucía)", who: "Ernesto Lecuona (1954)", ap: true, clasica: true, nota: "Malagueña instrumental clásica." },
        { id: "CpjGYQE1C2U", t: "Rito y geografía del cante: fandangos naturales", who: "RTVE (documental)" }
      ],
      sub: [
        { nombre: "Malagueña", txt: [["Tres variantes: folclórica (verdiales), con bandas que pueden llevar violines, vientos o chinchines, rítmica y con melodías de violín casi balcánicas; instrumental clásica (Malagueña de Lecuona); y flamenca, con la copla de ritmo totalmente libre y la guitarra siguiendo los acordes del fandango (malagueña del Canario). «Rumores de la Caleta» de Albéniz es un fandango flamenco con ritornello y sección cantable en mayor.", ["apc", "ap2911"]], ["La versión flamenca surge hacia 1870 con Juan Breva.", ["fp:palo:malaguenas"]]],
          ej: [{ id: "P1o-owTyJkk", t: "Rocío Márquez – Recuerdos del Canario", who: "Rocío Márquez", ap: true }, { id: "F2ksNyyuViQ", t: "Lecuona: Malagueña", who: "Ernesto Lecuona (1954)", ap: true, clasica: true }] },
        { nombre: "Rondeña", txt: [["Tres variantes, no solo en Ronda sino también en muchas zonas de Castilla: folclórica (ritmo abandolao, rondallas, ritornello instrumental), flamenca (rítmica y más lenta) e instrumental de guitarra (libre y con scordatura: 6.ª cuerda en Re).", ["apc", "ap2911"]], ["La de concierto es de Ramón Montoya, en Do♯, con la 6.ª en Re y la 3.ª en Fa♯.", ["fp:palo:rondenas"]]],
          ej: [{ id: "34Ymvdh6Sy4", t: "Manolo Sanlúcar – Rondeña", who: "Manolo Sanlúcar" }] },
        { nombre: "Fandango de Huelva", txt: [["Rítmico, con ritmo abandolao y ciclo de dos compases de 3/4; uno por pueblo (Alosno, Almonaster, el Andévalo, la Sierra).", ["apc", "ap2911"]], ["Se acompaña sin guitarra con el palilleo de los nudillos.", ["fp:palo:fandangos-de-huelva"]]],
          ej: [{ id: "YRCIn0GHxig", t: "Fandangos – Paco Toronjo (1989)", who: "Paco Toronjo", ap: true }] },
        { nombre: "Fandangos personales (naturales)", txt: [["Compuestos por los propios cantaores a partir de aires onubenses y malagueños; casi todos libres de compás.", ["fp:palo:fandangos-personales"]]],
          ej: [{ id: "123nLK5VMwI", t: "Manolo Caracol – Fandangos", who: "Manolo Caracol" }] }
      ],
      fuentes: ["apc", "ap2911", "fp:palo:fandangos-de-huelva", "fp:palo:fandangos-locales", "fp:palo:fandangos-personales", "fp:palo:malaguenas", "fp:palo:rondenas", "fp:ant:fandango-antiguo", "lf21"]
    }
  ],

  /* ---------- CONTROL ---------- */
  control: {
    texto: [
      ["Evaluación: la asistencia es lo que más cuenta, en torno al 80 % de la nota. El examen es el penúltimo día.", ["apc"]],
      ["Parte teórica, en una cara de folio: dos o tres preguntas sobre el origen del flamenco, vocabulario técnico (falseta, palo, tercio, por arriba, por medio, por abajo, 2 por arriba, 3 por medio…) y un palo en concreto.", ["apc", "apctl"]],
      ["Para el palo concreto: origen, compás, armonía y ejemplos. En tus apuntes, tango, alegrías, soleá o bulerías («casi lo mismo»).", ["apctl"]],
      ["Parte práctica: 8 o 9 audiciones para reconocer tango, seguiriya, fandango, soleá, alegrías y rumba (tango rápido con tumbao y aires afrocubanos).", ["apc"]]
    ],
    bloques: [
      { t: "Origen e historia del flamenco", ir: "teoria" },
      { t: "Vocabulario técnico: falseta, tercio, palo y posiciones de la guitarra", ir: "conceptos" },
      { t: "Un palo concreto: origen, compás, armonía y ejemplos", ir: "palos" },
      { t: "Audiciones: las que se pusieron en clase", ir: "audiciones" },
      { t: "Práctica: reconocer palos de oído", ir: "practicar" }
    ]
  },
  noLocalizadas: [
    "Martinete de Manuel Valencia (Perico el Tito), «Por qué le pegas tú a mi pare».",
    "Saeta de Manuel Mairena «Contemplemos el Gran Poder» (hay otras saetas suyas en la ficha).",
    "Malagueña de «el Canario» en una grabación antigua (se usa la versión de Rocío Márquez)."
  ]
});
