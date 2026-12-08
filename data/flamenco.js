/*
  Asignatura: El flamenco y su presencia en la música clásico-académica española
  Máster en Interpretación e Investigación Performativa de Música Española (RCSMM), curso 2026-2027

  Cada dato lleva su fuente: [texto, [claves de fuente]]. Las claves están en `fuentes`.
  - "apDDMM": apuntes de clase de esa fecha.
  - "fp:tipo:id": página de Flamencópolis (Faustino Núñez, ExpoFlamenco).
  Los textos están redactados a partir de las fuentes, no copiados.
  Los vídeos son los que enlaza Flamencópolis en cada palo o los citados en clase,
  comprobados como disponibles en YouTube el 8/12/2026.
*/
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "flamenco",
  corto: "Flamenco",
  titulo: "El flamenco y su presencia en la música clásico-académica española",
  curso: "Máster RCSMM · 2026-2027",
  color: "#7a1f2b",

  fuentes: {
    ap1809: { tipo: "apuntes", txt: "Apuntes de clase, 18/09/2026 (introducción, ¿cuándo nace el flamenco?)." },
    ap2309: { tipo: "apuntes", txt: "Apuntes de clase, 23/09/2026 (modo flamenco, relación con la música clásica, terminología, palos principales, tonás)." },
    ap0210: { tipo: "apuntes", txt: "Apuntes de clase, 02/10/2026 (soleá)." },
    ap1610: { tipo: "apuntes", txt: "Apuntes de clase, 16/10/2026 (soleá flamenca, caña y polo, bulerías)." },
    ap1311: { tipo: "apuntes", txt: "Apuntes de clase, 13/11/2026 (tangos)." },
    ap1411: { tipo: "apuntes", txt: "Apuntes de clase, 14/11/2026 (seguiriya)." },
    ap2011: { tipo: "apuntes", txt: "Apuntes de clase, 20/11/2026 (alegrías)." },
    ap2911: { tipo: "apuntes", txt: "Apuntes de clase, 29/11/2026 (fandango)." },
    apc: { tipo: "apuntes", corto: "Apuntes compañero", txt: "Apuntes de clase de un compañero, «Flamenco en la música clásica — Apuntes» (sesiones del 18/09 al 20/11/2026), documento compartido el 8/12/2026." },
    apctl:  { tipo: "apuntes", txt: "Apuntes de clase: indicaciones del profesor para el control." },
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

  /* ---------- INTRODUCCIÓN E HISTORIA ---------- */
  introTitulo: "Qué es el flamenco",
  intro: [
    ["En clase se definió el flamenco como un arte complejo y reconocible que se manifiesta sobre todo en la música, aunque también está presente en la literatura, la danza y la moda. Hoy está considerado Patrimonio de la Humanidad.", ["ap1809"]],
    ["Tiene tres componentes: el cante, que es el centro de todo y lo más difícil de entender al principio; el toque, muy evolucionado hoy; y el baile, el que más se ha difundido internacionalmente.", ["ap1809"]],
    ["Su sonoridad se apoya en una secuencia de acordes, la cadencia andaluza, y cada cantaor tiene sus letras. Cuando hablamos de un estilo del flamenco lo llamamos palo: la seguiriya, por ejemplo, es un palo, y no debe confundirse con la seguidilla.", ["ap1809"]],
    ["Influyó en compositores españoles del siglo XX como Falla, Albéniz o Granados. En clase se planteó como una expresión nacida de la mezcla de diferentes músicas, con la idea de que la música no se crea ni se destruye, sino que se transforma; la misma idea abre la sección de historia de Flamencópolis.", ["ap1809", "fp:pagina:viva-lo-flamenco"]]
  ],
  reflexion: [
    ["¿La música flamenca es folclore? Sus melodías son de estilo oriental, con melismas y bastante regularidad; muchas veces la letra no tiene un sentido narrativo, porque no son canciones sino cantes (tercios). Hay improvisación en la parte instrumental, aunque con frases hechas que parten de una preparación o de patrones concretos para cerrar frases o secciones.", ["ap1809"]]
  ],
  historia: [
    { fecha: "Siglo XVIII", titulo: "Majos, boleros y tonadillas", items: [
      ["La España de mediados del XVIII imita a los majos frente a la moda francoitaliana de la corte; en el repertorio de tonadillas lo gitano tiene mucha presencia, con quejidos y guitarra punteada como preludio.", ["fp:pagina:majos-y-boleros"]]
    ]},
    { fecha: "1800-1850", titulo: "Época de gestación (preflamenco)", items: [
      ["Se produce una apropiación de «lo nuestro» frente a la invasión francesa. El proceso se desarrolla sobre todo en Sevilla, Cádiz y Jerez de la Frontera, ciudades y puertos con mucha influencia árabe, americana y africana.", ["ap1809"]],
      ["Flamencópolis sitúa en 1847 (diario madrileño El Espectador, 6 de junio) el primer uso localizado de «flamenco» para nombrar un género musical, aplicado a Lázaro Quintana y a Dolores la Gitanilla. En las décadas anteriores destacan El Planeta, «rey de los polos», y su entorno gaditano.", ["fp:pagina:viva-lo-flamenco"]]
    ]},
    { fecha: "1860-1910", titulo: "Cafés cantantes", items: [
      ["El flamenco se gesta en bares llamados cafés cantantes, en fiestas privadas o celebraciones. Uno de los primeros artistas conocidos fue Silverio Franconetti.", ["ap1809"]],
      ["Nace el cante «para escuchar»: el público guarda silencio y los cantaores se profesionalizan. Los cafés sevillanos marcan el camino (el de Silverio y el del Burrero funcionaron como auténticas escuelas), y los hubo también en Cádiz, Jerez, Málaga, Madrid o Barcelona.", ["fp:pagina:cafes-cantante"]]
    ]},
    { fecha: "1900-1936", titulo: "Edad de oro", items: [
      ["Una orden gubernativa cierra los cafés cantantes en 1908. Entre 1900 y 1936 brillan Antonio Chacón, Pastora Pavón (Niña de los Peines), el Niño de Marchena, Ramón Montoya en la guitarra o Antonia Mercé en el baile.", ["fp:pagina:edad-de-oro"]],
      ["En el Concurso de Cante Jondo de Granada de 1922 se admitieron seguiriyas, martinetes, carceleras, cañas, polos, saetas, soleares y serranas; las tonás entraron como sección del concurso.", ["fp:palo:tonas"]]
    ]},
    { fecha: "1950-1970", titulo: "Flamencología y renacimiento", items: [
      ["En 1954 se publica la Antología del cante flamenco de Hispavox, dirigida por Perico el del Lunar, que recupera cantes casi perdidos ordenados por familias. En 1952 se había estrenado la película Duende y misterio del flamenco, de Edgar Neville.", ["fp:pagina:flamencologia"]],
      ["Antonio Mairena recibe la Llave de Oro del Cante en 1962; con Ricardo Molina publica en 1963 Mundo y formas del cante flamenco.", ["fp:pagina:clasicismo-y-vanguardia"]],
      ["En los años setenta Camarón y Paco de Lucía renuevan la bulería y, con ella, la rítmica del flamenco en general.", ["fp:palo:bulerias"]]
    ]}
  ],
  clasica: [
    ["Los materiales de la música flamenca pasan a la música clásica e inspiran a compositores españoles como Albéniz, Falla o Turina, que los tratan con herramientas académicas (impresionismo).", ["ap2309"]],
    ["Los estilos que más aparecen en ese repertorio son la malagueña y el fandango, este último en su variante popular o folclórica y en su variante flamenca.", ["ap2309"]],
    ["Albéniz tiene en Iberia un número titulado «El Polo» que no es flamenco como tal, sino preflamenco. Para profundizar: la tesis doctoral de Lola Fernández sobre lo preflamenco en Iberia.", ["ap1610", "lf15"]]
  ],
  clasicaEjemplos: [
    { id: "Wi8TNFuw6sg", t: "Albéniz: Iberia, «El Polo»", who: "Alicia de Larrocha", ap: true, clasica: true, nota: "Polo preflamenco en el piano (cuaderno III)." },
    { id: "dS6ZNQ2k8ng", t: "Granados: Goyescas, «El fandango de candil»", who: "Alicia de Larrocha", ap: true, nota: "Audición propuesta en clase para el fandango." },
    { id: "43KTuuz40ZE", t: "Albéniz: «Rumores de la Caleta» (malagueña)", who: "Alfred Cortot (1930)", ap: true },
    { id: "F2ksNyyuViQ", t: "Lecuona: Malagueña (suite Andalucía)", who: "Ernesto Lecuona (1954)", ap: true },
    { id: "qGy1JEXi0Ss", t: "Sarasate: Playera, op. 23 n.º 1", who: "Josef Hassid y Gerald Moore (1940)", ap: true, nota: "Citada en clase al hablar del origen de la seguiriya (playeras)." },
    { id: "DRxNbAc0Cyk", t: "Falla: «Polo» (Siete canciones populares españolas)", who: "Teresa Berganza", nota: "Enlazado por Flamencópolis en la página del polo como antecedente." },
    { id: "co--I0CFqsw", t: "Scarlatti y la caña flamenca", who: "Flamencópolis", nota: "Explicación de Faustino Núñez." },
    { id: "bKqES5zhaSA", t: "Hemiolia en Mozart (KV 332)", who: "Flamencópolis", nota: "Para distinguir hemiolia de amalgama." }
  ],

  /* ---------- CONCEPTOS ---------- */
  terminologia: {
    texto: [
      ["El flamenco es un género único, con características formales y estéticas que lo diferencian de otros. Dentro del género se distinguen estilos (palos o cantes), variantes y versiones.", ["ap2309"]],
      ["Las variantes pueden ser personales (de una persona concreta, que deja su variante propia) o locales (generadas en un sitio concreto).", ["ap2309", "ap1610"]]
    ],
    esquema: { genero: "Flamenco", estilo: "Soleá (palo / estilo)", variantes: [
      { v: "Mellizo 1", versiones: ["Pastora, 1913", "Tomás, 1947"] },
      { v: "Serneta 3", versiones: ["Chacón, 1913", "Torres, 1923"] }
    ], fuente: ["ap2309"] }
  },
  glosario: [
    { t: "Palo", d: [["Estilo del flamenco: la soleá, la seguiriya o el tango son palos. Flamencópolis usa «palo» y «estilo» como sinónimos y define cada estilo por su melodía, armonía, métrica, ritmo y forma.", ["ap1809", "fp:pagina:terminologia"]]] },
    { t: "Tercio", d: [["Cada verso cantado. En el esquema básico hay un tercio de preparación, otro valiente y un tercero de cierre; en los fandangos se llama tercio a cada verso melódico.", ["ap2309", "fp:pagina:terminologia"]]] },
    { t: "Falseta", d: [["Intervención instrumental de la guitarra con dos funciones: el cantaor descansa y el guitarrista se luce. A cada guitarrista se le conoce por sus falsetas. Tiene sentido musical propio, a diferencia de la variación, que solo enlaza los cantes.", ["ap1610", "fp:pagina:terminologia", "fp:pagina:formas"]]] },
    { t: "Ayeo", d: [["Serie de «ayes» con la que sale el cante; también la repetición de ayes en otro momento. La caña y el polo se reconocen precisamente por sus ayeos.", ["ap1610", "fp:pagina:terminologia"]]] },
    { t: "Temple", d: [["Preparación del cantaor antes del cante para coger el tono y el tiempo de la guitarra, con quejíos o glosolalias.", ["fp:pagina:formas"]]] },
    { t: "Tercio macho / macho", d: [["Tercio en el que el cantaor sube a un registro más agudo («se viene arriba») para rematar. En la caña, la copla corta de cambio con que se remata recibe el nombre de macho.", ["ap1610", "fp:palo:cana"]]] },
    { t: "Cambio", d: [["Letra que sirve de remate al cante, con un cambio melódico o armónico. Es muy propia de la seguiriya (cambio de María Borrico, de Manuel Molina…).", ["fp:pagina:terminologia"]]] },
    { t: "Remate", d: [["Cadencia de cierre: en el cante, la letra con que acaba una tanda; en la guitarra, los acentos del último compás.", ["fp:pagina:terminologia"]]] },
    { t: "Glosolalia", d: [["Sílabas sin significado que el cantaor pronuncia antes de la letra a modo de temple o salida. La esencial es el «ay»; otra muy conocida es el tirititrán de las alegrías.", ["ap2011", "fp:pagina:terminologia"]]] },
    { t: "Tirititrán", d: [["Glosolalia de salida de las alegrías. Según la tradición, la improvisó el cantaor gaditano Ignacio Ezpeleta al olvidar la letra.", ["ap2011", "fp:pagina:terminologia"]]] },
    { t: "Juguetillo", d: [["Estribillo breve que se añade a la copla en las cantiñas (alegrías, romeras…). En clase: remate con estrofa de seguidilla (7-5-7-5).", ["ap2011", "fp:palo:juguetillos"]]] },
    { t: "A palo seco", d: [["Cante sin acompañamiento de guitarra. La expresión viene de la jerga marinera (navegar sin velas). Así se cantan las tonás.", ["ap2309", "fp:pagina:terminologia"]]] },
    { t: "Cuarteta octosilábica", d: [["Estrofa de cuatro versos de ocho sílabas, la más habitual en el flamenco (soleá grande, caña, polo, tangos…).", ["ap2309", "fp:palo:soleares"]]] },
    { t: "Compás acéfalo", d: [["El ciclo de la soleá no arranca en el primer tiempo fuerte sino en el 12 (o se cuenta desde el 2), por eso se dice que empieza de modo acéfalo.", ["ap1610"]]] },
    { t: "Amalgama (no hemiolia)", d: [["Alternancia regular de un 6/8 y un 3/4 (o al revés en la seguiriya) durante todo el palo. Flamencópolis reserva «hemiolia» para el recurso ocasional de medir un ternario como binario, que sí ocurre en las bulerías.", ["fp:pagina:compas"]]] },
    { t: "Abandolao", d: [["Patrón rítmico en 3/4 heredado del bolero español; acompaña los fandangos de las provincias orientales de Andalucía (verdiales, rondeñas, fandangos de Granada, Almería…).", ["ap2911", "fp:pagina:terminologia"]]] },
    { t: "Cadencia andaluza", d: [["Progresión La menor – Sol – Fa – Mi (por arriba) que define el modo flamenco.", ["ap1809", "fp:pagina:terminologia"]]] },
    { t: "Modo flamenco", d: [["Se trabaja de manera modal con función tonal, sobre dos modos: el jónico (con licencias) y el frigio, armonizando la tercera para que quede «mayorizado». Se acabó usando el término modo flamenco, en el que la dominante sería el II grado.", ["ap2309"]], ["Lola Fernández distingue el modo flamenco (frigio armonizado para el acompañamiento, con la tónica mayorizada) del frigio mayorizado, que es un modo melódico donde la tercera se eleva en ciertos giros.", ["lf21"]]] },
    { t: "Bimodalidad", d: [["Alternancia sucesiva de dos modos en un mismo palo: en los fandangos, la guitarra va en modo flamenco y la copla en modo mayor.", ["ap2911", "lf21", "fp:palo:fandangos-de-huelva"]]] },
    { t: "Cante jondo", d: [["Denominación de los cantes de mayor dramatismo (soleares, seguiriyas, tonás) frente a otros estilos en apariencia más ligeros.", ["fp:pagina:terminologia"]]] },
    { t: "Antología de Hispavox", d: [["Antología del cante flamenco (1954) dirigida por Perico el del Lunar. En clase se citó como «antología magna del flamenco».", ["ap2309", "fp:pagina:flamencologia"]]] }
  ],
  posiciones: {
    texto: [
      ["Los guitarristas tocan los palos en modo flamenco sobre dos posiciones básicas: por arriba, con el acorde de Mi, y por medio, con el de La. El nombre alude al lugar del diapasón donde se forma el acorde.", ["fp:pagina:terminologia"]],
      ["Con la cejilla se adapta el tono a la voz: «al tres por arriba» es la posición de Mi con la cejilla en el tercer traste (suena Sol); «al tres por medio» es la de La en el tercer traste (suena Do).", ["fp:pagina:terminologia"]],
      ["Montoya y Borrull añadieron tonos nuevos para usar todo el mástil sin cejilla.", ["fp:pagina:armonia"]]
    ],
    tabla: [
      { pos: "Por arriba", nota: "Mi", uso: "Soleá (hoy), serrana y liviana, malagueñas, rondeña cantable, fandangos (copla en Do mayor)", f: ["fp:pagina:armonia", "fp:palo:soleares", "fp:palo:serrana"] },
      { pos: "Por medio", nota: "La", uso: "Seguiriya, bulerías, tientos, tangos; fandangos (copla en Fa mayor)", f: ["fp:pagina:armonia", "fp:palo:tangos", "fp:palo:fandangos-de-huelva"] },
      { pos: "Por abajo", nota: "Re", uso: "Tocar en Re mayor, según se dio en clase. Flamencópolis recoge un «tono de Re natural» de creación reciente", f: ["apctl", "apc", "fp:pagina:armonia"] },
      { pos: "Dos por arriba (tono de taranta)", nota: "Fa♯", uso: "Tarantas, tarantos, mineras, cartageneras", f: ["fp:pagina:armonia"] },
      { pos: "Dos por medio (tono de granaína)", nota: "Si", uso: "Granaína", f: ["fp:pagina:armonia"] },
      { pos: "Cuatro por arriba (tono de minera)", nota: "Sol♯", uso: "Guitarra de concierto (minera)", f: ["fp:pagina:armonia"] },
      { pos: "Cuatro por medio (tono de rondeña)", nota: "Do♯", uso: "Rondeña de concierto, con scordatura (6.ª en Re, 3.ª en Fa♯)", f: ["fp:pagina:armonia", "fp:palo:rondenas", "ap2911"] }
    ],
    apuntes: [
      ["Conceptos que pide el control: por arriba (Mi); por medio (La); 3 por medio (cejilla al 3 sobre la posición de La: suena Do); 2 por arriba (Fa♯, tono de taranta); 3 por arriba (cejilla al 3 sobre Mi: suena Sol).", ["apctl", "fp:pagina:terminologia", "fp:pagina:armonia"]],
      ["Por abajo: tocar en Re mayor. Así se dio en clase y lo recogen tus apuntes y los de un compañero.", ["apctl", "apc"]],
      ["Matiz de Flamencópolis: su glosario titula una entrada «Por medio (abajo)», como si fueran sinónimos, y en la página de Armonía menciona un tono de Re natural creado más recientemente.", ["fp:pagina:terminologia", "fp:pagina:armonia"]]
    ]
  },
  forma: {
    texto: [
      ["Esquema general de un cante: introducción de la guitarra, temple de la voz y salida (ayes u otras glosolalias), variación, primer tercio de preparación, falseta, segundo tercio valiente, variación, tercio de remate (cambio o macho) y cierre de guitarra. No es fijo, pero casi todos los palos giran en torno a él.", ["fp:pagina:formas"]],
      ["Las tandas suelen ir de los tonos más graves a los más agudos, formando un arco. En el baile aparecen otros elementos formales: salida, marcaje, llamada, desplante, silencio, escobilla.", ["fp:pagina:formas"]]
    ],
    pasos: ["Introducción (guitarra)", "Temple / salida (ayeo)", "Tercio de preparación", "Falseta", "Tercio valiente", "Variación", "Remate / cambio / macho", "Cierre (guitarra)"]
  },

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
    fandango: [
      { tit: "Palilleo del fandango de Huelva", f: ["fp:pagina:compas", "fp:palo:fandangos-de-huelva"], nota: "Un patrón de bolero y medio (el segundo cortado); se marca con los nudillos.",
        bars: [{ ts: "3/4", s: "[8 16 16] [8 16 16] [8 8]" }, { ts: "3/4", s: "[8 16 16] 4 r4" }] },
      { tit: "Patrón de bolero o compás abandolao", f: ["fp:pagina:compas", "ap2911"], nota: "Base de verdiales, rondeñas y fandangos de las provincias orientales.",
        bars: [{ ts: "3/4", s: "[8 16 16] [8 16 16] [8 8]" }, { ts: "3/4", s: "[8 16 16] [8 16 16] [8 8]" }] }
    ]
  },

  /* ---------- FAMILIAS Y PALOS ---------- */
  familiasTexto: [
    ["Palos principales y familias vistos en clase: fandangos, soleá, seguiriya, tango, bulerías, alegrías (cantiñas), cantes de ida y vuelta, cantes de Levante (mineros), cantes aflamencados y tonás, el más antiguo, que se canta a palo seco.", ["ap2309"]]
  ],
  palos: [
    /* ======================= TONÁS ======================= */
    {
      id: "tonas", nombre: "Tonás", familia: "Tonás (cantes a palo seco)", examen: false,
      claves: { palo: ["tona", "tonas"], familia: ["tona"], compas: ["libre", "palo seco", "sin compas"], modo: ["mayor", "menor", "frigio"], pos: ["sin guitarra", "ninguna", "palo seco", "no tiene", "no lleva"] },
      corto: { modo: "Mayor, menor o frigio (entre ambos)", compas: "Libre (a palo seco)", pos: "Sin guitarra", familia: "Tonás" },
      resumen: [["El palo más antiguo; se canta a palo seco, sin guitarra.", ["ap2309"]]],
      origen: [
        ["No hay un modelo único de toná sino una larga serie de tonadas, muchas perdidas. La leyenda gitana hablaba de 33; Demófilo contó 26 en 1881; Silverio y Chacón, 19. Hoy se cantan sobre todo tres: la grande, la chica y la del Cristo, del repertorio de Chacón.", ["fp:palo:tonas"]],
        ["Hacia 1830 empezarían a disolverse en patrones melódicos que darán lugar a las escuelas seguiriyeras de Sevilla, Jerez, Cádiz y los Puertos.", ["fp:palo:tonas"]],
        ["No hubo grabaciones hasta la Antología de Hispavox de 1954 (salvo la toná del Cristo, usada como remate de saetas). Antonio Mairena y Rafael Romero «El Gallina» fueron claves en su recuperación.", ["fp:palo:tonas"]]
      ],
      familiaTxt: [
        ["Pertenecen a la familia de las tonás, además de la toná chica y la grande: el pregón, la debla, la carcelera, el martinete, la saeta y la nana.", ["ap2309"]],
        ["Antecedentes: romances y tonadas bajoandaluzas cantadas a palo seco. Muchas cuartetas son fragmentos de romances (principio del «fragmentismo», de Luis Suárez Ávila).", ["fp:palo:tonas", "fp:pagina:terminologia"]]
      ],
      posiciones: [["No tiene: se canta sin guitarra.", ["ap2309"]]],
      estructura: [
        ["Toná chica: cuarteta octosilábica (rima a-b-c-b). Toná grande: mismos ocho sílabas, pero alarga más los versos. Suele usar terceto para terminar.", ["ap2309"]],
        ["La estrofa suele ser una cuarteta asonantada o un fragmento de romance. Una tanda puede ir de una primera toná de preparación a otra valiente y una tercera de cambio.", ["fp:palo:tonas"]]
      ],
      compas: [["Libre, sin compás fijo ni palmas. Hoy muchos la cantan sobre el compás de seguiriya por influencia del baile del martinete de Antonio Ruiz.", ["fp:palo:tonas"]]],
      ritmo: null,
      modo: [
        ["Suele usar el modo jónico y el frigio.", ["ap2309"]],
        ["Se cantan en mayor, en menor o en frigio, siempre a medio camino entre el frigio y el mayor/menor: el martinete tiende al mayor y la debla al frigio.", ["fp:palo:tonas"]]
      ],
      ejemplos: [
        { id: "Kj5RjxfdbCk", t: "Rafael Romero – Tonás (toná chica)", who: "Rafael Romero «El Gallina»", ap: true, nota: "Audición de clase: toná chica, «No te rebeles serrana»." },
        { id: "9l_juUIaHSc", t: "Enrique Morente – No te rebeles serrana", who: "Enrique Morente", ap: true, nota: "Audición de clase: toná grande. Flamencópolis llama a esta letra «toná de la serrana rebelde» o toná chica." },
        { id: "zSdzHYoeifY", t: "José Menese – Tonás", who: "José Menese" },
        { id: "X7vpU5zLl-A", t: "Rito y geografía del cante: Las tonás", who: "RTVE (documental)" },
        { id: "Ut2BGve_T08", t: "Antonio Reyes por tonás", who: "Antonio Reyes" }
      ],
      sub: [
        { nombre: "Pregón", txt: [["Modo frigio o frigio mayorizado; cuarteta octosilábica.", ["ap2309"]], ["Cante silábico, sin métrica, inspirado en los vendedores callejeros; el más famoso, el de los caramelos de Macandé, va en tono mayor. Hay pregones dentro de cantiñas como los caracoles o el mirabrás.", ["fp:palo:pregones"]]],
          ej: [{ id: "lXi60bQ2BKc", t: "Miguel Poveda – El uvero", who: "Miguel Poveda", ap: true }, { id: "URWbsWiofS4", t: "Chano Lobato – Pregón de Macandé (a palo seco)", who: "Chano Lobato" }] },
        { nombre: "Debla", txt: [["Modo frigio. Así se dio en clase y así lo dice también Flamencópolis en la página de las tonás.", ["apc", "fp:palo:tonas"]], ["Sin compás, como casi todas las tonás. Matiz: la página de la debla de Flamencópolis la describe en modo menor con cadencia final al frigio andaluz.", ["fp:palo:debla"]], ["Ámbito hasta la novena; cante de gran potencia, «macho», «valiente».", ["ap2309"]], ["El nombre vendría de la toná de Blas Barea («de Bla»). Se creía perdida hasta que la grabó Tomás Pavón en 1950; todos siguen su modelo.", ["fp:palo:debla"]]],
          ej: [{ id: "OdgQfg9HNF4", t: "Gabriel Moreno – «Murió Tomás» (debla de Tomás Pavón)", who: "Gabriel Moreno", ap: true, nota: "Magna Antología del Cante Flamenco; la debla va del 0:24 al 1:40." }, { id: "gZM31VP4Xvs", t: "Juan Valderrama por martinete y debla", who: "Juan Valderrama" }] },
        { nombre: "Carcelera", txt: [["Modalidad de martinete con temática y cadencia propias; se canta libre y en modo mayor, sobre estrofas octosilábicas de cuatro o cinco versos.", ["fp:palo:carcelera"]], ["Ámbito alto (8.ª y 9.ª, hasta 10.ª); temas de cárcel, calabozo, pena y muerte.", ["ap2309"]]],
          ej: [{ id: "N3E4DISfsyQ", t: "Carcelera – Antonio Ranchal (1991)", who: "Antonio Ranchal", ap: true, nota: "En clase: «En el primer calabozo»." }] },
        { nombre: "Martinete", txt: [["Se acompaña con un martillo (sobre el yunque); modo frigio o jónico; ritmo parecido al de la seguiriya.", ["ap2309"]], ["Toná de las fraguas de Cádiz, Jerez y Triana; suele empezar con un «tran-tran» que imita el martillo. Se cantaba en los descansos, no mientras se trabajaba. Libre; en tono mayor con guiños al frigio.", ["fp:palo:martinetes"]]],
          ej: [{ id: "a03NxSIpdR8", t: "El Borrico – «A mí me llaman el loco» (martinete de Jerez)", who: "El Borrico de Jerez", ap: true, nota: "Audición de clase (martinete de Jerez). La otra, de Manuel Valencia («Por qué le pegas tú a mi pare»), no se ha localizado en YouTube." }, { id: "ZabPPGMtcMo", t: "Fosforito – Martinete (1969)", who: "Fosforito" }, { id: "vxClJJxlbVs", t: "Agujetas – Martinete (Flamenco, de Carlos Saura)", who: "Manuel Agujetas" }] },
        { nombre: "Saeta", txt: [["«Flecha». Se canta desde un balcón hacia una imagen (Virgen, santo) con acompañamiento de tambores; modo frigio; carácter valiente.", ["ap2309"]], ["Documentada en Sevilla desde 1862 como saeta antigua; la flamenca se canta por martinete, por carcelera o por seguiriya, y su creación se atribuye a Enrique el Mellizo o a Manuel Centeno.", ["fp:palo:saeta"]]],
          ej: [{ id: "2v5zZXwBrrw", t: "Manuel Mairena – Saeta (Exaltación de la Saeta, 1996)", who: "Manuel Mairena", ap: true, nota: "En clase se escuchó «Contemplemos el Gran Poder» de Manuel Mairena; esa grabación no se ha localizado, estas son otras saetas suyas." }, { id: "cH-DX93Bv_U", t: "Saeta – Manuel Mairena (1993)", who: "Manuel Mairena", ap: true, nota: "En clase se citó una saeta de Manuel Mairena." }, { id: "LIAh5cyvw6c", t: "Camarón – La saeta", who: "Camarón de la Isla" }] },
        { nombre: "Nana", txt: [["Se incorpora poco a poco al flamenco, elaborando el cante a palo seco.", ["ap2309"]], ["Entró en el repertorio con la Antología de Hispavox (1954), con Bernardo el de los Lobitos y Perico el del Lunar.", ["fp:palo:nanas"]]],
          ej: [{ id: "qtygzAfkMK4", t: "Nana – José Menese (1996)", who: "José Menese" }] }
      ],
      fuentes: ["ap2309", "fp:palo:tonas", "fp:palo:debla", "fp:palo:carcelera", "fp:palo:martinetes", "fp:palo:saeta", "fp:palo:nanas", "fp:palo:pregones"]
    },

    /* ======================= SOLEÁ ======================= */
    {
      practica: true,
      id: "solea", nombre: "Soleá", familia: "Soleares", examen: true,
      claves: { palo: ["solea", "soleares"], familia: ["solea", "soleares"], compas: ["12", "amalgama", "6/8"], modo: ["flamenco", "frigio"], pos: ["arriba", "mi"] },
      corto: { modo: "Modo flamenco (frigio mayorizado)", compas: "12 tiempos (3+3+2+2+2)", pos: "Por arriba (Mi)", familia: "Soleares" },
      resumen: [["Soledad, en plural soleares. Uno de los palos más importantes y, con la seguiriya, de los más identificativos.", ["ap0210"]]],
      origen: [
        ["Procede de «agitanar» los cantos que se hacían en Cádiz, lo que también se conoce como jalear. Aparece ligada a los jaleos y a las danzas boleras; existen referencias a «boleros jaleados». En los apuntes se fecha desde 1800.", ["ap0210"]],
        ["Flamencópolis la explica como fruto de jalear la jota, el fandango y la seguidilla en la Baja Andalucía durante el XIX. Hay noticia de soleá en 1851 y habría cristalizado en los años cincuenta de ese siglo; la tradición señala a La Andonda como la soleaera más antigua.", ["fp:palo:soleares"]],
        ["Para José Manuel Gamboa nace en Cádiz, pasa por Jerez y florece en Triana.", ["fp:palo:soleares"]]
      ],
      familiaTxt: [
        ["Antecedentes: jotas, seguidillas, fandangos y seguiriyas; y, ya previos al flamenco, la caña y el polo, que forman parte de su familia.", ["ap0210", "ap1610"]],
        ["Su ritmo se usa también en bulerías, alegrías y soleá por bulerías.", ["ap1610"]],
        ["Variantes locales (Alcalá, Cádiz, Jerez, Triana, Utrera…) y personales; una tanda puede empezar por Alcalá, seguir con Cádiz y rematar con Triana.", ["fp:palo:soleares", "fp:pagina:formas"]]
      ],
      posiciones: [["Hoy se toca por arriba (Mi); según Manuel Cano, la tonalidad primitiva era por medio (La).", ["fp:palo:soleares"]]],
      estructura: [
        ["Introducción de guitarra → ayeo → 1.er tercio (cuarteta octosilábica, «soleá grande», a-b-c-b) → falseta → 2.º tercio (terceta a-b-a, «soleá corta») → falseta → 3.er tercio, el «tercio macho», en el que el cantaor sube de registro («se viene arriba») → 4.º tercio.", ["ap1610"]],
        ["Modelo de Flamencópolis: introducción, ayeo de salida, cante de preparación, cante valiente y remate, con falsetas entre letras. Hay soleá grande (cuatro versos) y corta (tres, a-b-a); la solearilla acorta el primer verso a tres o cinco sílabas.", ["fp:palo:soleares"]],
        ["Ámbito: suele ser bastante amplio, hasta la séptima o más.", ["ap1610"]]
      ],
      compas: [
        ["Ciclo de 12 (3+3+2+2+2). Empieza en el 12, de modo acéfalo; a veces se acentúa el 7 (contratiempo).", ["ap1610"]],
        ["Amalgama de 6/8 y 3/4, modelo para muchos otros palos.", ["fp:palo:soleares", "fp:pagina:compas"]]
      ],
      ritmo: "solea",
      modo: [
        ["Tonalidad de Mi, modo frigio mayorizado.", ["ap1610"]],
        ["Predomina el modo flamenco, con incursiones al mayor e incluso al menor.", ["fp:palo:soleares"]]
      ],
      ejemplos: [
        { id: "lWcsYNdfHf0", t: "Gabriel Moreno – «No encuentro otro remedio» (soleares de Tomás Pavón)", who: "Gabriel Moreno", ap: true, nota: "Audición de clase (Magna Antología del Cante Flamenco)." },
        { id: "OlsjySXhapE", t: "Reloj flamenco: soleá", who: "Faustino Núñez", nota: "Para practicar el compás." },
        { id: "SkHG1JFCZzg", t: "El Pele – Soleá pa mis nietos", who: "El Pele", nota: "Flamencópolis la usa para el esquema formal." },
        { id: "wqmmesZcWWY", t: "Manolo Caracol y Melchor de Marchena – Soleá", who: "Caracol / Melchor de Marchena" },
        { id: "6CjLkLWH-EU", t: "Juanito Valderrama – Soleá (1967)", who: "Juanito Valderrama" },
        { id: "MNXo3XcieZg", t: "Análisis de tablao: Soleá (Güito)", who: "Baile" }
      ],
      sub: [
        { nombre: "Caña", txt: [["Se caracteriza por los ayeos: seis, a modo de estribillo.", ["ap1610"]], ["De los primeros cantes inequívocamente flamencos que recogen las crónicas (caña con «ayes» ya en 1812). Chacón le dio su forma actual. Va sobre el compás de soleá y en modo flamenco, apoyándose tanto en el IV grado (La menor) que parece menor, aunque reposa en Mi mayor.", ["fp:palo:cana"]]],
          ej: [{ id: "tXUz671-wLQ", t: "Caña – «A mí me pueden mandar», Enrique Morente (1994)", who: "Enrique Morente", ap: true }, { id: "PxYBZiywKTE", t: "Baile por caña – Manuela Vargas", who: "Manuela Vargas" }] },
        { nombre: "Polo", txt: [["Se caracteriza por los ayeos: cinco, a modo de estribillo.", ["ap1610"]], ["Género antiguo de tonadilla (XVIII) que fijó Manuel García («Yo que soy contrabandista»). El polo flamenco se documenta en Cádiz en 1824 (polo de Tobalo). Compás de soleá y letras de soleá grande.", ["fp:palo:polos", "fp:ant:polos"]]],
          ej: [{ id: "_X1cU1npj9Q", t: "José Menese – Polo", who: "José Menese" }, { id: "u4QJPEYcef0", t: "Caña y polo – Enrique Morente (1990)", who: "Enrique Morente" }, { id: "Wi8TNFuw6sg", t: "Albéniz: Iberia, «El Polo»", who: "Alicia de Larrocha", ap: true, nota: "Preflamenco, según la clase." }] },
        { nombre: "Soleá por bulerías (bulerías por soleá)", txt: [["Más que una soleá rápida es una bulería «para escuchar», a un tiempo cercano al de la soleá. Jerez es su centro; a menudo se añade medio compás para cuadrar el cante. Modo flamenco con un paso fugaz al mayor.", ["fp:palo:bulerias-por-solea"]], ["En clase: su ritmo es el mismo que el de la soleá.", ["ap1610"]]],
          ej: [{ id: "xboGsA4d2Eg", t: "El medio compás en las bulerías por soleá", who: "Flamencópolis" }, { id: "WoyFEvaJk7g", t: "El Agujetas – Soleá por bulerías", who: "Agujetas" }] }
      ],
      fuentes: ["ap0210", "ap1610", "fp:palo:soleares", "fp:palo:cana", "fp:palo:polos", "fp:palo:bulerias-por-solea", "fp:pagina:compas"]
    },

    /* ======================= BULERÍAS ======================= */
    {
      id: "bulerias", nombre: "Bulerías", familia: "Soleares (derivado festero)", examen: true,
      claves: { palo: ["buleria"], familia: ["solea", "soleares"], compas: ["12", "amalgama", "6/8", "3/4"], modo: ["flamenco", "frigio"], pos: ["medio", "la"] },
      corto: { modo: "Modo flamenco (también mayor)", compas: "12 tiempos, ritmo de soleá rápido", pos: "Por medio (La)", familia: "Soleares" },
      resumen: [["Ritmo de la soleá, tiempo rápido y modo flamenco. Origen: Jerez.", ["ap1610"]]],
      origen: [
        ["Hay datos de bulerías desde 1910; dentro del flamenco tardó en surgir. Su nombre se relaciona con «bulla», «burla» o «bolero», como posibles orígenes.", ["ap1610"]],
        ["Se estructura como una soleá que poco a poco acelera hasta convertirse en bulería, sobre todo cuando hay baile.", ["ap1610"]],
        ["Flamencópolis apunta a Jerez, como remate acelerado de la soleá (hacia 1870 se cita al Loco Mateo, sin pruebas), o a Cádiz, a partir de los remates de las alegrías. Su antecedente serían las chuflas; la primera vez que un disco las rotula como bulerías es con Pastora Pavón, en 1910.", ["fp:palo:bulerias"]]
      ],
      familiaTxt: [
        ["Antecedentes musicales anteriores: los jaleos, las chuflas y las tiranas.", ["ap1610"]],
        ["Familia de la soleá por el compás. Variantes y derivados: bulerías por soleá, cuplés por bulerías, fandangos por bulerías; escuelas de Jerez, Cádiz, Utrera, Lebrija, Triana, Morón…", ["fp:palo:bulerias", "fp:palo:bulerias-por-solea"]]
      ],
      posiciones: [["Se acompaña habitualmente por medio (La), como la seguiriya y los tientos.", ["fp:pagina:armonia"]]],
      estructura: [
        ["La bulería admite «casi todo» en cuanto a estrofas y temas.", ["ap1610"]],
        ["Es un «cajón de sastre»: asimila cantiñas, tangos, cuplés o fandangos. La letra más habitual es la tercerilla octosilábica.", ["fp:palo:bulerias", "fp:palo:bulerias-por-solea"]]
      ],
      compas: [
        ["Compás de 6/8 + 3/4 con los acentos de la soleá; la acentuación en el 7-8 la instauró Paco de Lucía.", ["ap1610"]],
        ["Al principio se tocaba en 3/4 (o 3/8), cerca del abandolao. Hoy se basa en el sistema de la soleá casi al doble de velocidad, y se suele marcar a dos o a tres. Las palmas de Jerez tienen un repique característico.", ["fp:palo:bulerias", "fp:pagina:compas"]]
      ],
      ritmo: "bulerias",
      modo: [
        ["Está en modo flamenco, aunque hay versiones en modo mayor.", ["ap1610"]],
        ["Lo más característico es el modo flamenco; en Cádiz abundan las de modo mayor, y si se mete por bulerías una canción en menor, se queda en menor.", ["fp:palo:bulerias"]]
      ],
      ejemplos: [
        { id: "x8-fweuMRws", t: "Paco de Lucía – Soniquete (bulerías), en directo 1990", who: "Paco de Lucía", ap: true, nota: "Audición de clase: con esta bulería se generaliza acentuar el 7 y el 8." },
        { id: "K0gw3sLpnt4", t: "Camarón – Turronero (Paco Cepero y Paco de Lucía)", who: "Camarón de la Isla", ap: true, nota: "Ejemplo citado en clase." },
        { id: "16i4OXJTPW8", t: "Paco de Lucía – Bulería", who: "Paco de Lucía" },
        { id: "mXxv8Gd6vjM", t: "Perla de Cádiz – Bulerías", who: "La Perla de Cádiz" },
        { id: "5ahBSuWLxgk", t: "Baile por bulerías – Farruco", who: "Farruco" },
        { id: "EaOuEtmiTAQ", t: "¡Viva Jerez y su compás!", who: "Jerez" }
      ],
      sub: [],
      fuentes: ["ap1610", "fp:palo:bulerias", "fp:pagina:compas", "fp:pagina:armonia"]
    },

    /* ======================= TANGOS ======================= */
    {
      practica: true,
      id: "tangos", nombre: "Tangos", familia: "Tangos", examen: true,
      claves: { palo: ["tango"], familia: ["tango"], compas: ["binario", "2/4", "4/4"], modo: ["flamenco", "frigio"], pos: ["medio", "la"] },
      corto: { modo: "Modo flamenco (algunos mayor/menor)", compas: "Binario 2/4 – 4/4", pos: "Por medio (La)", familia: "Tangos" },
      resumen: [["Posiblemente llegado de África y el Caribe a través de la esclavitud; se convirtió en un ritmo muy popular y hoy es de los más importantes.", ["ap1311"]]],
      origen: [
        ["Lo que llegó a España fue el tango de Cádiz, más conocido como tanguillo.", ["ap1311"]],
        ["Flamencópolis sitúa su origen en el patrón de habanera o tango, de origen afrocubano, que llega a Cádiz a principios del XIX como «tango americano» y se usa en las zarzuelas. La canción romántica se llamó habanera y la pícara, tango.", ["fp:palo:tangos", "fp:ant:tango-americano"]],
        ["Los tangos flamencos surgen al «binarizar» el melos flamenco y meterlo por medio, en modo flamenco. Entre los pioneros: Enrique el Mellizo, Diego el Marrurro, Manuel Torre, Chacón y, sobre todo, Pastora Pavón.", ["fp:palo:tangos"]]
      ],
      familiaTxt: [
        ["Forma familia con los tientos, que son más lentos, y con la rumba. También: tanguillos (tango de Cádiz), farruca (más lenta, en modo menor) y zambra (parecida al tango, más lenta, con aire morisco; viene de Granada).", ["ap1311"]],
        ["Del tango derivan también el garrotín (mayor), la milonga, la vidalita o la mariana. Variantes locales: tangos de Cádiz, Triana, Málaga, Granada, Extremadura…", ["fp:palo:tangos"]]
      ],
      posiciones: [["Por medio (La), en modo flamenco.", ["fp:palo:tangos", "fp:pagina:armonia"]]],
      estructura: [
        ["Introducción de guitarra, coplas y remate. Las estrofas son soleares cortas o grandes. El remate con la clave del son cubano ayuda a reconocerlos.", ["fp:palo:tangos"]],
        ["En los apuntes se marca el cierre del compás de 4/4 y la clave 3+3+2.", ["ap1311"]]
      ],
      compas: [
        ["4/4 con el primer tiempo en silencio; agrupación 3+3+2 en el cierre. El tango de Cádiz (tanguillo) va en 6/8.", ["ap1311"]],
        ["Binario de dos o cuatro partes; nace del 6/8 de los tanguillos y tientos, que al acelerarse se convierte en 2/4. Las palmas callan el primer tiempo y marcan los tres siguientes.", ["fp:palo:tangos", "fp:pagina:compas"]]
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
        { nombre: "Tientos", txt: [["Tango gaditano ralentizado y metido en el modo flamenco, por medio, probablemente por Enrique el Mellizo hacia los años ochenta del XIX. El nombre viene de la letra «Me tiraste muchos tientos».", ["fp:palo:tientos"]]],
          ej: [{ id: "Ez3UeB45U9c", t: "La Perla de Cádiz – Tientos", who: "La Perla de Cádiz" }, { id: "QAQKzW5UI3g", t: "Carmen Linares por tientos", who: "Carmen Linares" }] },
        { nombre: "Tanguillos (tango de Cádiz)", txt: [["Lo que llegó a España: el tango de Cádiz, en 6/8.", ["ap1311"]], ["Tango de los coros de carnaval (Las Viejas Ricas, finales del XIX); se empezó a llamar tanguillo hacia 1944. Su ritmo superpone 6/8, 3/4 y 2/4. Modo mayor, menor o flamenco.", ["fp:palo:tanguillos"]]],
          ej: [{ id: "kTymgdfYGws", t: "Los duros antiguos (tanguillos de Cádiz)", who: "Rafael Ortega", ap: true }, { id: "irWxjq8Yqww", t: "«Los duros antiguos» por Beni de Cádiz", who: "Beni de Cádiz", ap: true }, { id: "LMdW3TgpOlM", t: "Pepa Montes y Chano Lobato – Tanguillos", who: "Chano Lobato" }, { id: "MHrlle86DFs", t: "Reloj flamenco: tanguillo", who: "Faustino Núñez" }] },
        { nombre: "Farruca", txt: [["Más lenta y en modo menor.", ["ap1311"]], ["Tangos lentos con aire de tiento-zambra; el nombre alude a gallegos y asturianos, aunque su origen gallego es improbable. Copla de cuatro octosílabos.", ["fp:palo:farruca"]]],
          ej: [{ id: "fBefsNiLrhg", t: "Antonio Gades – Farruca (1969)", who: "Antonio Gades" }] },
        { nombre: "Zambra", txt: [["Parecida al tango, lenta, con aire morisco; procede de Granada.", ["ap1311"]], ["Variedad de tango del Sacromonte y, después, estilo teatral que popularizaron Manolo Caracol y Lola Flores desde 1944. Compás de tangos-tientos, pausado.", ["fp:palo:zambra"]]],
          ej: [{ id: "IcCaPOADijE", t: "Manolo Caracol y Lola Flores (zambra)", who: "Caracol / Lola Flores" }] },
        { nombre: "Rumba", txt: [["Forma parte de la familia del tango.", ["ap1311"]], ["De origen afrocubano; cante de ida y vuelta. Binario, con la célula de habanera en los graves y palmas en 2 y 4. Admite modo flamenco, mayor y menor.", ["fp:palo:rumbas"]]],
          ej: [{ id: "2oyhlad64-s", t: "Paco de Lucía – Entre dos aguas (1976)", who: "Paco de Lucía" }, { id: "tlEZmMgfviU", t: "Camarón – Volando voy", who: "Camarón de la Isla" }] }
      ],
      fuentes: ["ap1311", "fp:palo:tangos", "fp:palo:tientos", "fp:palo:tanguillos", "fp:palo:farruca", "fp:palo:zambra", "fp:palo:rumbas", "fp:ant:tango-americano"]
    },

    /* ======================= RUMBA ======================= */
    {
      id: "rumba", nombre: "Rumba", familia: "Tangos", examen: true, practica: true,
      claves: { palo: ["rumba"], familia: ["tango"], compas: ["binario", "2/4", "4/4"], modo: ["flamenco", "mayor", "menor", "frigio"] },
      corto: { modo: "Admite modo flamenco, mayor y menor", compas: "Binario, más rápido que el tango", pos: "No la especifican las fuentes", familia: "Tangos" },
      resumen: [["El mismo palo que el tango, pero más rápido, con tumbao y elementos afrocubanos.", ["apc"]]],
      origen: [
        ["Forma parte de la familia del tango.", ["ap1311"]],
        ["Género de origen afrocubano, incluido entre los cantes de ida y vuelta. Habría surgido a principios del siglo XX de la disolución de la guaracha junto con elementos del complejo de los tangos, en piezas llamadas rumbitas, rumbas o chuflas, muchas del repertorio de revista. Como fandango o tango, la palabra designó primero una reunión festiva.", ["fp:palo:rumbas"]]
      ],
      familiaTxt: [
        ["Familia del tango: tientos (más lentos), rumba (más rápida) y tango de Cádiz o tanguillo como precursor.", ["apc", "ap1311"]],
        ["Antecedentes: la guaracha y la rumba cubana; de ahí la rumba flamenca y, más tarde, la rumba catalana.", ["fp:palo:rumbas"]]
      ],
      posiciones: [["Las fuentes consultadas no fijan una posición propia; admite los tres modos.", ["fp:palo:rumbas"]]],
      estructura: [["Como por bulerías, por rumba entra todo tipo de letras: es un palo de canción y de fiesta.", ["fp:palo:rumbas"]]],
      compas: [
        ["Binario, cercano al tumbao de la rumba cubana pero con acompañamiento de guaracha. La célula de habanera reparte los acentos: 1 y 3 en el grave, y las palmas marcan el 2 y el 4.", ["fp:palo:rumbas"]],
        ["Más rápida que el tango.", ["apc"]]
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
      fuentes: ["ap1311", "apc", "fp:palo:rumbas"]
    },

    /* ======================= SEGUIRIYA ======================= */
    {
      practica: true,
      id: "seguiriya", nombre: "Seguiriya", familia: "Seguiriyas", examen: false,
      claves: { palo: ["seguiriya", "siguiriya", "seguirilla"], familia: ["seguiriya", "siguiriya"], compas: ["12", "3/4", "amalgama"], modo: ["flamenco", "frigio"], pos: ["medio", "la"] },
      corto: { modo: "Modo flamenco (cabales en mayor)", compas: "12 tiempos (2+2+3+3+2)", pos: "Por medio (La)", familia: "Seguiriyas" },
      resumen: [["En el siglo XIX recibía el nombre de playeras o seguidillas gitanas. Antecedente: la endecha.", ["ap1411"]]],
      origen: [
        ["Las playeras vendrían de «plañideras», las que cantaban en los velorios, por su parecido con la endecha (García Matos); la RAE, en cambio, relacionaba «playera» con la playa. García Matos la hace derivar de la seguidilla castellana.", ["fp:palo:seguiriyas", "fp:ant:playeras"]],
        ["Falla la consideraba el arquetipo del cante flamenco. Una de las más antiguas es la del Planeta («A la luna le pío»); Demófilo recogió 177 coplas por seguiriya, 77 atribuidas a Silverio.", ["fp:palo:seguiriyas"]]
      ],
      familiaTxt: [
        ["Familia de palos, que llevan el mismo compás: liviana (1827), serrana, cabales y la propia seguiriya.", ["ap1411"]],
        ["Antecedentes: tonás, romances, playeras y seguidillas gitanas.", ["fp:palo:seguiriyas", "fp:ant:seguidillas-gitanas"]]
      ],
      posiciones: [["La seguiriya se acompaña por medio (La); la liviana y la serrana, por arriba (Mi).", ["fp:palo:livianas", "fp:palo:serrana"]]],
      estructura: [
        ["Métrica: versos de 7 y 5 sílabas (7a-5b-7c-5b), con rima asonante en los pares; también hexasílabos o heptasílabos. Así se dio en clase y lo recogen los dos apuntes.", ["ap1411", "apc"]],
        ["Matiz de Flamencópolis: cita a Rodríguez Marín, para quien la copla de seguiriya tiene cuatro versos de 6-6-11-6 sílabas, con rima asonante en los pares; el tercero, el «verso largo», se parte en 5+6. A veces solo tiene tres versos; el esquema 7-5-7-5 lo asigna a la liviana y la serrana (copla de seguidilla con remate 5-7-5). La tanda suele rematar con un cambio o con una cabal en modo mayor.", ["fp:palo:seguiriyas", "fp:pagina:formas", "fp:pagina:terminologia"]]
      ],
      compas: [
        ["Ciclo rítmico de 12 tiempos: 2+2+3+3+2.", ["ap1411"]],
        ["Invierte la amalgama de la soleá: 3/4 seguido de 6/8.", ["fp:palo:seguiriyas", "fp:pagina:compas"]]
      ],
      ritmo: "seguiriya",
      modo: [["Modo flamenco; las cabales se cantan y acompañan en modo mayor.", ["fp:palo:seguiriyas", "fp:palo:cabales"]]],
      ejemplos: [
        { id: "7MSHyF4D-yk", t: "Camarón – Si acaso muero (seguiriyas de Cádiz, 1969)", who: "Camarón de la Isla", ap: true, nota: "Audición de clase." },
        { id: "OEuI68IPcaI", t: "Reloj flamenco: seguiriya", who: "Faustino Núñez" },
        { id: "T2Kfn4g1ipw", t: "Antonio Mairena – Seguiriyas", who: "Antonio Mairena" },
        { id: "i3ES_XBs9ZI", t: "Mayte Martín – Liviana, serrana, bambera, abandolao (Nîmes 2015)", who: "Mayte Martín", ap: true, nota: "Audición de clase: liviana y serrana." },
        { id: "RPNOj5YyZnY", t: "Análisis de tablao: Seguiriya (Lucero Tena)", who: "Baile" }
      ],
      sub: [
        { nombre: "Liviana", txt: [["Cante «aliviado» que servía de preámbulo a la serrana; referencias desde 1827 (Lázaro Quintana, en Cádiz). Compás de seguiriya, modo flamenco, por arriba. Copla de seguidilla con terceto.", ["fp:palo:livianas"]]],
          ej: [{ id: "4vpLB_rj_6w", t: "Pepe de la Matrona – Liviana (Antología de Hispavox, 1954)", who: "Pepe de la Matrona", ap: true, nota: "Audición de clase: «De quién son estos machos»." }, { id: "9hMlw7rcfos", t: "Antonio Mairena – Liviana y toná liviana", who: "Antonio Mairena" }] },
        { nombre: "Serrana", txt: [["Muy cercana a la caña y al polo, pero en compás de seguiriya. Silverio unió liviana, serrana y macho en un solo cante. Temas serranos: contrabandistas, pastores, bandoleros. Por arriba.", ["fp:palo:serrana"]]],
          ej: [{ id: "uku6Pg1MgBg", t: "Fosforito por serranas", who: "Fosforito" }] },
        { nombre: "Cabales", txt: [["Seguiriyas de cambio que pasan del modo flamenco al mayor; muy agudas, suelen cerrar la tanda. Atribuidas a El Planeta, El Fillo y Silverio.", ["fp:palo:cabales"]]],
          ej: [{ id: "9P9gSUsOn7Y", t: "Terremoto de Jerez – Moritos a caballo (cabales)", who: "Terremoto de Jerez" }] }
      ],
      fuentes: ["ap1411", "fp:palo:seguiriyas", "fp:palo:livianas", "fp:palo:serrana", "fp:palo:cabales", "fp:ant:playeras"]
    },

    /* ======================= ALEGRÍAS ======================= */
    {
      practica: true,
      id: "alegrias", nombre: "Alegrías", familia: "Cantiñas", examen: true,
      claves: { palo: ["alegria", "cantina"], familia: ["cantina"], compas: ["12", "amalgama", "solea"], modo: ["mayor"], pos: ["mi mayor", "la mayor", "arriba", "medio"] },
      corto: { modo: "Mayor", compas: "12 tiempos, como la soleá (algo más rápido)", pos: "Mi mayor o La mayor (p. ej. al 3 por medio = Do)", familia: "Cantiñas" },
      resumen: [["Cantes de la provincia de Cádiz, de la familia de las cantiñas. Se puede decir que son una jota dentro de una soleá.", ["ap2011"]]],
      origen: [
        ["Influencia de la soleá y de los jaleos, con elementos de la seguiriya, el fandango y la jota, sobre todo de esta última. La jota es un baile «rapidito», aunque en otras zonas se toca con más calma, y puede tener hemiolia (ir a tres en dos).", ["ap2011"]],
        ["1866: Paco el Gandul hace la primera versión documentada; la primera grabación es de 1909, de El Pena (padre).", ["ap2011"]],
        ["Flamencópolis precisa que la noticia de 1866 procede de Córdoba (Francisco Hidalgo, Paco el Gandul, cantó «canto alegre»), que El Quiqui cantó «por alegre» en Cádiz en 1869 con José Patiño, y que la grabación de 1909 de El Pena, con La Macarrona, se anunció como jaleos. Enrique el Mellizo marcó su forma flamenca.", ["fp:palo:alegrias", "fp:palo:cantinas"]]
      ],
      familiaTxt: [
        ["Familia de las cantiñas: alegrías, caracoles, romeras, panaderos, la rosa y cantiñas personales.", ["ap2011"]],
        ["Antecedentes: jota, jaleos, panaderos, pregones bajoandaluces, seguidillas y el antiguo fandango de Cádiz.", ["fp:palo:alegrias", "fp:ant:jotas", "fp:ant:jaleos-siglo-xix"]],
        ["Artistas que han hecho alegrías: Enrique el Mellizo, Fosforito, La Perla, Camarón, Paco de Lucía.", ["ap2011"]]
      ],
      posiciones: [
        ["En los apuntes: la espera del cante (inicio de la guitarra y después entra el cantaor) se hace sobre I-V.", ["ap2011"]],
        ["Las cantiñas se acompañan en modo mayor, indistintamente por arriba (Mi mayor) o por medio (La mayor); «alegrías al 3 por medio» suenan en Do mayor.", ["fp:palo:mirabras", "fp:palo:romeras", "fp:pagina:terminologia"]]
      ],
      estructura: [
        ["Secciones: tirititrán (estilo de ayeo, que vendría de un cantaor que olvidó la letra) → espera del cante (en las estrofas) → tónica y dominante alargada (normalmente en el tiempo 10) → glosolalia.", ["ap2011"]],
        ["Letras, de dos tipos: estrofa octosilábica de cuarteta (asonante) y remate con estrofa de seguidilla (7-5-7-5), llamada juguetillo.", ["ap2011"]],
        ["Temas: palo de fiesta; la lucha contra los franceses (a veces habla de Aragón); «Qué bonito es Cádiz», exaltar la ciudad.", ["ap2011"]],
        ["Se suceden copla y juguetillo y se termina con una letra en tesitura alta y un juguetillo muy rítmico.", ["fp:palo:alegrias"]]
      ],
      compas: [
        ["Mismo compás que la soleá, un poco más rápido; acentos en 3, 6, 8, 10 y 12.", ["ap2011"]],
        ["El compás de las cantiñas es igual al de las bulerías por soleá, a medio camino entre la soleá y la bulería.", ["fp:palo:alegrias"]]
      ],
      ritmo: "alegrias",
      modo: [["Mayor.", ["ap2011"]], ["Las alegrías gaditanas se cantan en mayor; es lo común a todas las cantiñas, con giros al modal o al menor en caracoles o en las de Córdoba.", ["fp:palo:alegrias"]]],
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
        { nombre: "Caracoles", txt: [["Popurrí de cantables ordenado por Chacón; el nombre viene del pregón de una caracolera gaditana. Noticias desde 1866; la tradición atribuye su creación a Tío José el Granaíno. Modo mayor con una breve modulación al modal.", ["fp:palo:caracoles"]]],
          ej: [{ id: "4aOFG7p9_Us", t: "Caracoles", who: "Flamenco Plus" }] },
        { nombre: "Romeras", txt: [["Cantiña rápida con ayeo de salida y glosolalia alargada; Mi mayor o La mayor.", ["fp:palo:romeras"]]],
          ej: [{ id: "VBCPWi6Eo0E", t: "Romeras – José de la Tomasa (2000)", who: "José de la Tomasa" }] },
        { nombre: "Mirabrás", txt: [["Otro popurrí de cantables reunido por Chacón, llamado también «alegrías largas»; en una tonadilla de 1794 aparece el estribillo «milabrás». Mayor, por arriba o por medio.", ["fp:palo:mirabras"]]],
          ej: [{ id: "Db0XPbNeh7k", t: "Antonio Gades – Mirabrás (1974)", who: "Antonio Gades" }] }
      ],
      fuentes: ["ap2011", "fp:palo:alegrias", "fp:palo:cantinas", "fp:palo:caracoles", "fp:palo:romeras", "fp:palo:mirabras", "fp:palo:juguetillos", "fp:ant:jotas"]
    },

    /* ======================= FANDANGOS ======================= */
    {
      practica: true,
      id: "fandangos", nombre: "Fandangos", familia: "Fandangos", examen: false,
      claves: { palo: ["fandango", "malaguena", "rondena"], familia: ["fandango"], compas: ["3/4", "ternario", "libre", "abandolao"], modo: ["bimodal", "mayor"], pos: ["arriba", "medio"] },
      corto: { modo: "Bimodal (guitarra en modo flamenco, copla en mayor)", compas: "3/4 (Huelva, abandolao) o libre", pos: "Por arriba (copla en Do) o por medio (copla en Fa)", familia: "Fandangos" },
      resumen: [["«Fandango antiguo, cantable». El sufijo «-ango» apunta a un origen africano a través del Caribe; significa fiesta, como rumba.", ["ap2911"]]],
      origen: [
        ["Fandango cantable con dos vertientes: folclórica (finales del XVII) y flamenca (siglo XIX). Antiguo: tempo en 3/4 y tonalidad menor (V-I).", ["ap2911"]],
        ["«Fandango» designó primero una reunión festiva y después un género. En Huelva fue baile folclórico hasta que José Rebollo, Antonio Rengel, Paco Isidro o Paco Toronjo lo convirtieron en cante para escuchar, a comienzos del XX.", ["fp:ant:fandango-antiguo", "fp:palo:fandangos-de-huelva"]]
      ],
      familiaTxt: [
        ["Huelva es la provincia con más tipos de fandango, uno por pueblo: Huelva, Alosno, Andévalo, Almonaster, Sierra…", ["ap2911"]],
        ["Otras variantes: malagueña (folclórica: verdiales; e instrumental clásica) y rondeña (folclórica, flamenca e instrumental de guitarra: libre y con scordatura).", ["ap2911"]],
        ["Flamencópolis distingue fandangos locales (Huelva, Málaga, Almería, Granada, Córdoba, Cádiz) y personales o naturales, creados por cada cantaor sobre todo a partir de aires onubenses y malagueños.", ["fp:palo:fandangos-locales", "fp:palo:fandangos-personales"]]
      ],
      posiciones: [
        ["Por arriba, con la copla en Do mayor, o por medio, con la copla en Fa mayor.", ["fp:palo:fandangos-de-huelva"]],
        ["Malagueñas y rondeñas cantables, por arriba; la rondeña de concierto, en Do♯ y con scordatura (6.ª en Re).", ["fp:palo:rondenas", "ap2911"]]
      ],
      estructura: [
        ["Alternan letras cantadas y variaciones de guitarra. Copla de cuatro o cinco octosílabos que, repitiendo versos, da seis tercios melódicos.", ["fp:palo:fandangos-locales", "fp:palo:fandangos-personales"]],
        ["Progresión de la copla en los apuntes: I – IV – I – V – I – IV, con el IV que pasa a II con función de V.", ["ap2911"]]
      ],
      compas: [
        ["3/4 en Huelva; compás abandolao, al estilo del bolero español.", ["ap2911"]],
        ["Huelva: se marca a tres, se estructura a seis y se acompaña con el palilleo de los nudillos. Malagueñas y fandangos personales: hoy libres, con un ritmo interno entre cantaor y guitarrista.", ["fp:palo:fandangos-de-huelva", "fp:palo:fandangos-personales", "fp:palo:malaguenas"]]
      ],
      ritmo: "fandango",
      modo: [
        ["Bimodal: la parte instrumental en modo flamenco y la copla cantada en modo mayor sobre el VI grado (Do respecto a Mi).", ["ap2911"]],
        ["Copla en mayor que cadencia en Mi para dar paso a las variaciones sobre la cadencia andaluza (La menor – Sol – Fa – Mi).", ["fp:palo:fandangos-de-huelva", "lf21"]]
      ],
      ejemplos: [
        { id: "YRCIn0GHxig", t: "Fandangos – Paco Toronjo (1989)", who: "Paco Toronjo", ap: true, nota: "Fandango de Huelva." },
        { id: "uA9ItHwiNPk", t: "Compás con nudillos: fandangos de Huelva", who: "Aprendiz Flamenco" },
        { id: "P1o-owTyJkk", t: "Rocío Márquez – Recuerdos del Canario (malagueña)", who: "Rocío Márquez", ap: true, nota: "En clase: malagueña del Canario." },
        { id: "JEICh-oYTo0", t: "Enrique Morente por malagueñas", who: "Enrique Morente" },
        { id: "m-LjcSVsUg4", t: "Enrique Morente por rondeñas", who: "Enrique Morente" },
        { id: "34Ymvdh6Sy4", t: "Manolo Sanlúcar – Rondeña «Oración» (1990)", who: "Manolo Sanlúcar", nota: "Rondeña de guitarra." },
        { id: "dS6ZNQ2k8ng", t: "Granados: Goyescas, «El fandango de candil»", who: "Alicia de Larrocha", ap: true, clasica: true },
        { id: "43KTuuz40ZE", t: "Albéniz: «Rumores de la Caleta» (malagueña)", who: "Alfred Cortot (1930)", ap: true, clasica: true, nota: "Fandango flamenco con ritornello y sección cantable en mayor, según los apuntes." },
        { id: "F2ksNyyuViQ", t: "Lecuona: Malagueña (suite Andalucía)", who: "Ernesto Lecuona (1954)", ap: true, clasica: true, nota: "Malagueña instrumental clásica." },
        { id: "CpjGYQE1C2U", t: "Rito y geografía del cante: fandangos naturales", who: "RTVE (documental)" }
      ],
      sub: [
        { nombre: "Malagueña", txt: [["Variante folclórica (verdiales) e instrumental clásica.", ["ap2911"]], ["Antecedentes: tiranas, fandangos boleros y rondeñas; la versión flamenca surge hacia 1870 con Juan Breva. Libre; guitarra en modo flamenco y copla sobre el ostinato del fandango en mayor.", ["fp:palo:malaguenas"]]],
          ej: [{ id: "P1o-owTyJkk", t: "Rocío Márquez – Recuerdos del Canario", who: "Rocío Márquez", ap: true }] },
        { nombre: "Rondeña", txt: [["Folclórica, flamenca e instrumental de guitarra (libre; scordatura: 6.ª cuerda en Re).", ["ap2911"]], ["La cantable va con aire abandolao y por arriba; la de concierto, de Ramón Montoya, en Do♯, bajando la 6.ª a Re y la 3.ª a Fa♯. Estrofa: quintilla.", ["fp:palo:rondenas"]]],
          ej: [{ id: "34Ymvdh6Sy4", t: "Manolo Sanlúcar – Rondeña", who: "Manolo Sanlúcar" }] },
        { nombre: "Fandangos personales (naturales)", txt: [["Compuestos por los propios cantaores a partir de aires onubenses y malagueños; casi todos libres de compás.", ["fp:palo:fandangos-personales"]]],
          ej: [{ id: "123nLK5VMwI", t: "Manolo Caracol – Fandangos", who: "Manolo Caracol" }] }
      ],
      fuentes: ["ap2911", "fp:palo:fandangos-de-huelva", "fp:palo:fandangos-locales", "fp:palo:fandangos-personales", "fp:palo:malaguenas", "fp:palo:rondenas", "fp:ant:fandango-antiguo", "lf21"]
    }
  ],

  /* ---------- CONTROL ---------- */
  control: {
    texto: [
      ["Parte teórica, de una cara de folio, con 2 o 3 preguntas.", ["apctl", "apc"]],
      ["Parte práctica: 8 o 9 audiciones para reconocer tango, seguiriya, fandango, soleá, alegrías y rumba (tango rápido con tumbao y aires afrocubanos).", ["apc"]],
      ["Evaluación: la asistencia cuenta en torno al 80 % de la nota; el examen es el penúltimo día.", ["apc"]]
    ],
    bloques: [
      { t: "Origen e historia del flamenco", ir: "historia" },
      { t: "Vocabulario técnico: falseta, tercio, palo, por arriba, por medio, 3 por medio, por abajo, 2 por arriba, 3 por arriba", ir: "conceptos" },
      { t: "Un palo concreto (tango, alegrías, soleá o bulerías): origen, compás, armonía y ejemplos", ir: "palos" },
      { t: "Práctica: reconocer tango, seguiriya, fandango, soleá, alegrías y rumba en 8-9 audiciones", ir: "practicar" }
    ]
  },
  noLocalizadas: [
    "Martinete de Manuel Valencia (Perico el Tito), «Por qué le pegas tú a mi pare».",
    "Saeta de Manuel Mairena «Contemplemos el Gran Poder» (hay otras saetas suyas en la ficha).",
    "Malagueña de «el Canario» en una grabación antigua (se usa la versión de Rocío Márquez)."
  ]
});
