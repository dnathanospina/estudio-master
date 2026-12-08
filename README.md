# Estudio Máster RCSMM

App web para estudiar las asignaturas del Máster en Interpretación e Investigación Performativa de Música Española (Real Conservatorio Superior de Música de Madrid), curso 2026-2027.

Ahora mismo contiene **El flamenco y su presencia en la música clásico-académica española**, preparada para el control:

- **Palos**: tonás, soleá (con caña, polo y soleá por bulerías), bulerías, tangos (con tientos, tanguillos, farruca, zambra y rumba), seguiriya (con liviana, serrana y cabales), alegrías (con caracoles, romeras y mirabrás) y fandangos (con malagueña, rondeña y fandangos personales). Cada ficha tiene: cómo surge, familia y antecedentes, posiciones de la guitarra, estructura, compás y palmas, modo y audiciones de YouTube.
- **Historia**, **conceptos** (glosario, posiciones por arriba / por medio, forma de un cante), **compás** (reloj flamenco con palmas que suenan), **práctica** (test, tarjetas y «adivina el palo» por audición), **control** y **fuentes**.

Cada dato lleva una etiqueta con su fuente: los apuntes de clase (con la fecha) o la página de [Flamencópolis](https://expoflamenco.com/flamencopolis/) (Faustino Núñez) de la que sale. Los textos resumen esas fuentes con palabras propias.

La asignatura **Músicas españolas de tradición oral y urbana** (`data/tradicion-oral.js`) tiene teoría, géneros (romance, seguidilla, jota, fandango), glosario y examen a partir de los apuntes de clase; pendiente de completar con los PowerPoint del profesor.

## Cómo abrirla

- En el móvil u ordenador: `https://dnathanospina.github.io/estudio-master/` (una vez activado GitHub Pages).
- En el móvil se puede añadir a la pantalla de inicio desde el menú del navegador («Añadir a pantalla de inicio»).
- En local: abre `index.html` o sirve la carpeta con `python3 -m http.server`.

**Sin conexión:** basta con abrirla una vez con internet; después funciona sin red (todo menos los vídeos de YouTube, la audición y el examen de prueba). Si cambias archivos, sube `VERSION` en `sw.js` y el `?v=` de `index.html`.

Lo que marcas como estudiado y tus preferencias se guardan solo en el navegador de cada dispositivo.

## Activar GitHub Pages (una vez)

Settings → Pages → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main**, carpeta **/ (root)** → Save. En uno o dos minutos la web queda publicada.

## Estructura

```
index.html            página única
css/estilos.css       estilos
js/app.js             lógica (rutas, fichas, compás, práctica, búsqueda)
data/flamenco.js      contenido de Flamenco
data/tradicion-oral.js  plantilla de Tradición oral
img/                  iconos
```

## Añadir contenido

Cada asignatura es un archivo en `data/` que añade un objeto a `window.ASIGNATURAS`. El formato está explicado al principio de `data/tradicion-oral.js`. Cada frase va como `["texto", ["clave de fuente", ...]]`, y las claves se definen en `fuentes`. Para una nueva asignatura, crea su archivo y añade una línea `<script src="data/…js"></script>` en `index.html`.

Norma del proyecto: ningún dato sin fuente.
