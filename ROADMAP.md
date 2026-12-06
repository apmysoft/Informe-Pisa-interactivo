# Hoja de ruta — Informe PISA interactivo

Visualizador web (React + Vite, publicado en GitHub Pages) del histórico de
PISA para España, sus comunidades autónomas, las medias OCDE y UE y una
selección de países, con líneas de tendencia por área. La primera versión la
generó Gemini 3.8 Flash en Google AI Studio, que se inventó los datos de 2025
y cometió otros errores. El 7 de diciembre de 2026 se contrastaron las cifras
con las fuentes oficiales y se corrigieron 213. Falta desplegar la corrección.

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
- [ ] R-7 Señalar en la web los datos con salvedades metodológicas
  Las salvedades ya están en las notas de cada área, pero la web no las muestra: solo salen en la exportación JSON.
- [ ] R-8 Contrastar las cifras por comunidad de 2003 a 2012
  Son las únicas cifras que no se han comparado una a una con los informes oficiales. También falta añadir Ceuta y Melilla en 2009.

## Publicación

- [ ] R-9 Desplegar los datos corregidos
  La web pública sigue mostrando las cifras inventadas hasta que se publique la corrección.
<!-- /nexus:indice -->

## Detalle de lo pendiente

Los datos están en `src/data/pisaData.ts`; su cabecera lista las fuentes.

### R-7 Señalar en la web los datos con salvedades metodológicas

- **Objetivo**: que quien mire el gráfico o la tabla vea las salvedades sin
  descargar el JSON.
- **Alcance**: mostrar el campo `notes` de cada área, por ejemplo en la leyenda
  del gráfico o en la tabla. Salvedades que ya recogen las notas:
  - Lectura de España 2018: la OCDE la publicó en 2020 con advertencias
    (anexo A9 de PISA 2018).
  - Reino Unido 2000 y 2003 y Países Bajos 2000: la OCDE los excluyó de sus
    tablas por tasas de respuesta bajas.
  - Cataluña 2025 sin dato comparable (23,2 % de exclusiones) y Murcia 2025
    con cautela (12,7 %).
  - Países Bajos, Canadá, Estados Unidos y Noruega en 2025: la OCDE pide
    cautela porque no cumplieron algún estándar de muestreo.
- **Falta añadir como nota**: matemáticas en 2000 y ciencias en 2000 y 2003
  no están en la escala de tendencia actual (se fijó en 2003 y 2006).
- **Hecho cuando**: las notas se ven en la web sin abrir la exportación.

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

### R-9 Desplegar los datos corregidos

- Hacer commit y push de `src/data/pisaData.ts`, los textos de
  `KeyInsightsSummary.tsx` y `DataTableModal.tsx` y este fichero. El flujo de
  GitHub Actions publica en Pages.
- Riesgo: en local, `npm ci` falla porque `package-lock.json` no incluye las
  dependencias opcionales de `@tailwindcss/oxide` 4.3.3. El último despliegue
  (23-9-2026) funcionó; si el nuevo falla, regenerar el lockfile con
  `npm install`.
- La ficha del proyecto en APMYSoft (R-72 de su hoja de ruta) espera a este
  despliegue para publicarse.
