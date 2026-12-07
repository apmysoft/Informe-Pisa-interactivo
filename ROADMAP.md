# Hoja de ruta — Informe PISA interactivo

Visualizador web (React + Vite, publicado en GitHub Pages) del histórico de
PISA para España, sus comunidades autónomas, las medias OCDE y UE y una
selección de países, con líneas de tendencia por área. La primera versión la
generó Gemini 3.8 Flash en Google AI Studio, que se inventó los datos de 2025
y cometió otros errores. El 7 de diciembre de 2026 se contrastaron las cifras
con las fuentes oficiales, se corrigieron 213 y la corrección está publicada. Después se revisaron las cifras por comunidad de 2003 a 2012 con tablas oficiales: se corrigieron 44 más y se añadieron Ceuta y Melilla en 2009.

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
  Corregidas 42 cifras más con los informes del INEE. Las de 2006 y 2009 se leyeron primero de las gráficas del informe de PISA 2015, con un punto de margen.
- [x] R-10 Confirmar con tablas oficiales las cifras por comunidad de 2006 y 2009
  Las cifras de 2009 salen ya de las tablas del informe español del INEE y las de 2006, de los datos de la OCDE. Ajustadas 8 cifras en un punto y añadidas Ceuta y Melilla en 2009. La web ya no necesita la nota sobre el margen.

## Publicación

- [x] R-9 Desplegar los datos corregidos
  Publicado el 7-12-2026. La web y sus descargas en CSV y JSON muestran ya las cifras oficiales.
- [x] R-11 Icono propio en la pestaña y en la pantalla de inicio
  La web tiene favicon en SVG y un icono para iOS, vectorizados a partir del diseño que el propietario generó con Gemini. El mismo icono la representa en APMYSoft.
- [x] R-12 Medición de visitas y alta en Search Console
  La web cuenta las visitas con Cloudflare Web Analytics, sin cookies, en el sitio apmysoft.github.io que comparte con Obra en datos. Está verificada en Google Search Console y tiene sitemap.
- [ ] R-13 Vista previa al compartir y dirección canónica
  Añadir imagen, dirección y título para que al compartir la web en LinkedIn, WhatsApp o X aparezca una tarjeta completa, y declarar la dirección canónica para Google.
<!-- /nexus:indice -->

## Detalle de lo pendiente

Los datos están en `src/data/pisaData.ts`; su cabecera lista las fuentes.

### R-13 Vista previa al compartir y dirección canónica

- **Situación** (7/12/2026): `index.html` tiene `og:title`, `og:description`,
  `og:type` y `twitter:card=summary_large_image`, pero le faltan `og:image`,
  `og:url`, `og:site_name`, `og:locale` y `<link rel="canonical">`. Search
  Console confirma que la página no declara canónica.
- **Imagen**: 1200×630 en `public/og-image.png`, con el estilo de la web y el
  gráfico de la evolución de España, por ejemplo. Sin cifras que puedan
  quedar desfasadas. Añadir `og:image:width`, `og:image:height` y
  `og:image:alt`.
- **Direcciones absolutas**: `https://apmysoft.github.io/Informe-Pisa-interactivo/`
  para la canónica, `og:url` y `og:image`. La `base` de Vite solo cambia las
  rutas relativas.
- **Hecho cuando**: la web publicada sirve las etiquetas y la imagen, y la
  tarjeta se ve bien en el Post Inspector de LinkedIn.
- **Referencia**: Obra en datos, tarea R-6, generó su imagen con Chrome sin
  ventana a partir de una página HTML con el estilo de la web.
