# Hoja de ruta — Informe PISA interactivo

Visualizador web (React + Vite, publicado en GitHub Pages) del histórico de
PISA para España, sus comunidades autónomas, las medias OCDE y UE y una
selección de países, con líneas de tendencia por área. La primera versión la
generó Gemini 3.8 Flash en Google AI Studio, que se inventó los datos de 2025
y cometió otros errores. El 7 de diciembre de 2026 se contrastaron las cifras
con las fuentes oficiales, se corrigieron 213 y la corrección está publicada.

<!-- nexus:indice -->
## Base

- [x] R-1 Visualizador interactivo del histórico PISA
  Gráfico comparativo con selector de áreas y competencias, líneas de tendencia, tabla de datos exportable a CSV y JSON y opciones para compartir.
- [x] R-2 Despliegue en GitHub Pages
  Ruta base configurada y despliegue automático desde la rama principal.

## Calidad de los datos

- [x] R-3 Sustituir los datos de 2025 por los resultados oficiales
  Los valores de 2025 que inventó Gemini se han sustituido por los de la OCDE (países y media OCDE) y los del Informe español del INEE (España, comunidades y Total UE).
- [x] R-4 Corregir las puntuaciones de comunidades autónomas que no coinciden
  Corregidas las cifras de 2015, 2018 y 2022 que no coincidían con el Ministerio. Los años en que una comunidad no participó por separado quedan vacíos.
- [x] R-5 Corregir la serie de la media de la Unión Europea
  La media UE usa la serie UE-27 recalculada por el INEE desde 2012. Los años anteriores quedan vacíos porque no hay dato oficial.
- [x] R-6 Revisar las notas y los textos con afirmaciones erróneas
  Corregidas las notas de las áreas, las claves de la portada y la descripción de la tabla de datos.
- [x] R-7 Señalar en la web los datos con salvedades metodológicas
  Bajo el gráfico aparecen las notas de las áreas seleccionadas y dos notas generales. La tabla marca con un número las áreas con nota y las lista al pie, y el CSV incluye una columna de notas.
- [ ] R-8 Contrastar las cifras por comunidad de 2003 a 2012
  Son las únicas cifras que no se han comparado una a una con los informes oficiales. También falta añadir Ceuta y Melilla en 2009.

## Publicación

- [x] R-9 Desplegar los datos corregidos
  Publicado el 7-12-2026. La web y sus descargas en CSV y JSON muestran ya las cifras oficiales.
<!-- /nexus:indice -->

## Detalle de lo pendiente

Los datos están en `src/data/pisaData.ts`; su cabecera lista las fuentes.

### R-8 Contrastar las cifras por comunidad de 2003 a 2012

- Comunidades con muestra propia: en 2003, Castilla y León, Cataluña y País
  Vasco. En 2006, esas tres más Andalucía, Aragón, Asturias, Cantabria,
  Galicia, La Rioja y Navarra. En 2009 se añaden Madrid, Baleares, Canarias,
  Murcia, Ceuta y Melilla. En 2012 participan 14 comunidades, sin Canarias,
  C. Valenciana, Castilla-La Mancha, Ceuta ni Melilla.
- Ya comprobadas: Madrid 2012 (504 / 511 / 517) y Navarra 2012 en
  matemáticas (517).
- Fuentes posibles: los informes españoles de PISA 2006, 2009 y 2012 del
  INEE y el anexo B2 de los informes de la OCDE. El SEIE 2014 no da las
  medias de 2012 por comunidad, solo los niveles de rendimiento.
- Añadir los datos de Ceuta y Melilla de 2009, que ahora están vacíos.
