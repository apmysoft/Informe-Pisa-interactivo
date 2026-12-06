# Hoja de ruta — Informe PISA interactivo

Visualizador web (React + Vite, publicado en GitHub Pages) del histórico de
PISA para España, sus comunidades autónomas, las medias OCDE y UE y una
selección de países, con líneas de tendencia por área. La primera versión la
generó Gemini 3.8 Flash en Google AI Studio, que se inventó los datos de 2025
y cometió otros errores. El 7 de diciembre de 2026 se contrastaron las cifras
con las fuentes oficiales, se corrigieron 213 y la corrección está publicada. Después se revisaron las cifras por comunidad de 2003 a 2012 y se corrigieron 42 más.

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
- [x] R-8 Contrastar las cifras por comunidad de 2003 a 2012
  Corregidas 42 cifras más con los informes del INEE. Las de 2006 y 2009 se han leído de las gráficas del informe de PISA 2015, con un punto de margen, y la web lo indica en sus notas.
- [ ] R-10 Confirmar con tablas oficiales las cifras por comunidad de 2006 y 2009
  Sustituir las lecturas de gráfica por las cifras exactas de los informes españoles de PISA 2006 y 2009, y añadir Ceuta y Melilla en 2009, que siguen vacías.

## Publicación

- [x] R-9 Desplegar los datos corregidos
  Publicado el 7-12-2026. La web y sus descargas en CSV y JSON muestran ya las cifras oficiales.
<!-- /nexus:indice -->

## Detalle de lo pendiente

Los datos están en `src/data/pisaData.ts`; su cabecera lista las fuentes.

### R-10 Confirmar con tablas oficiales las cifras por comunidad de 2006 y 2009

- Ahora: las cifras de 2006 y 2009 coinciden, con un punto de margen, con las
  gráficas de evolución del Informe español PISA 2015 (figuras 2.7, lectura y
  matemáticas, págs. 83, 90 y 96 del PDF de la librería del Ministerio, ebook
  178537). Calibradas con las tablas de 2012, las lecturas tienen un sesgo de
  -0,4 puntos y un error de ±0,3; en 18 de las cifras corregidas el decimal cae cerca de
  ,5 y podrían cambiar en un punto.
- Fuentes por conseguir: el Informe español PISA 2009 (copia en
  cefyca.catedu.es, que no responde a descargas automáticas) y el anexo B2 de
  PISA 2009 Results de la OCDE. El informe español de 2006 solo da en el
  texto Andalucía 474 en ciencias, La Rioja 492 y País Vasco 487 en lectura.
- Ceuta y Melilla tuvieron muestra propia en 2009, pero no aparecen en las
  gráficas de 2015. En el SEIE 2011 salen en un diagrama de dispersión sin
  cifras (lectura, unos 423 y 400).
- Hecho cuando: las cifras de 2006 y 2009 salgan de una tabla oficial, Ceuta y
  Melilla tengan su dato de 2009 y se quite la nota general sobre el margen de
  un punto.
