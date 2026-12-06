import { DisciplineId, DisciplineInfo, GeographicArea, AreaVisualConfig } from '../types/pisa';

export const PISA_YEARS = [2000, 2003, 2006, 2009, 2012, 2015, 2018, 2022, 2025];

export const DISCIPLINE_CONFIGS: Record<DisciplineId, DisciplineInfo> = {
  matematicas: {
    id: 'matematicas',
    name: 'Competencia Matemática',
    shortName: 'Matemáticas',
    color: '#2563eb', // Azul Cobalto
    lightColor: '#eff6ff',
    bgBadge: 'bg-blue-50 text-blue-700 border-blue-200',
    textColor: 'text-blue-600',
    description: 'Razonamiento matemático y resolución de problemas cotidianos con conceptos cuantitativos.',
  },
  lectura: {
    id: 'lectura',
    name: 'Comprensión Lectora',
    shortName: 'Lectura',
    color: '#d97706', // Ámbar Cálido (separado de verde y rojo)
    lightColor: '#fffbeb',
    bgBadge: 'bg-amber-50 text-amber-700 border-amber-200',
    textColor: 'text-amber-600',
    description: 'Capacidad de comprender, utilizar, reflexionar y comprometerse con textos escritos.',
  },
  ciencias: {
    id: 'ciencias',
    name: 'Competencia Científica',
    shortName: 'Ciencias',
    color: '#7c3aed', // Púrpura / Violeta (separado de verde y rojo)
    lightColor: '#f5f3ff',
    bgBadge: 'bg-purple-50 text-purple-700 border-purple-200',
    textColor: 'text-purple-600',
    description: 'Conocimientos de ciencias y su aplicación para identificar preguntas y obtener conclusiones.',
  },
};

export const AREA_VISUAL_SLOTS: AreaVisualConfig[] = [
  {
    slotIndex: 0,
    lineStyle: 'solid',
    strokeDasharray: 'none',
    strokeWidth: 2.8,
    markerShape: 'circle',
    markerSize: 5.5,
  },
  {
    slotIndex: 1,
    lineStyle: 'dashed',
    strokeDasharray: '8 5',
    strokeWidth: 2.6,
    markerShape: 'square',
    markerSize: 5.0,
  },
  {
    slotIndex: 2,
    lineStyle: 'dotted',
    strokeDasharray: '3 4',
    strokeWidth: 2.8,
    markerShape: 'diamond',
    markerSize: 5.5,
  },
];

/**
 * Puntuaciones medias de PISA. Revisadas el 7-12-2026 contra las fuentes oficiales:
 * - Países y medias OCDE: informes PISA de la OCDE (2025: PISA 2025 Results, Volume I, tabla I.1).
 * - España y CC. AA.: INEE (Informe español PISA 2025 y sus tablas; indicadores SEIE 2017, 2021 y 2024;
 *   boletines educainee 57 y 79).
 * - Total UE: serie UE-27 recalculada por el INEE; no hay dato oficial antes de 2012.
 * - CC. AA. 2003 a 2012: informes españoles PISA 2003 y 2006 y tablas 2.1, 2.8 y 2.11 del de 2012 (INEE).
 *   Las de 2006 y 2009 se han leído de las figuras 2.7 y siguientes del Informe español PISA 2015
 *   (precisión de ±1 punto): no se ha encontrado una tabla oficial accesible con esas cifras.
 * `null` significa que el área no participó por separado o que no hay dato oficial.
 */
/** Salvedades que afectan a toda la serie, no a un área concreta. */
export const GENERAL_DATA_NOTES: string[] = [
  'Las escalas de tendencia se fijaron en 2000 para lectura, en 2003 para matemáticas y en 2006 para ciencias. Los datos de matemáticas de 2000 y de ciencias de 2000 y 2003 no son del todo comparables con los posteriores.',
  'Si falta un año, el área no participó por separado en esa edición o no hay dato oficial.',
  'Las puntuaciones por comunidad de 2006 y 2009 se han tomado de las gráficas de evolución del Informe español PISA 2015 del INEE y pueden diferir en un punto de las publicadas.',
];

export const GEOGRAPHIC_AREAS: GeographicArea[] = [
  // --- Referencias Internacionales y Nacionales ---
  {
    id: 'espana',
    name: 'España (Promedio Nacional)',
    shortName: 'España',
    category: 'referencia',
    historicalScores: {
      matematicas: { 2000: 476, 2003: 485, 2006: 480, 2009: 483, 2012: 484, 2015: 486, 2018: 481, 2022: 473, 2025: 457 },
      lectura:      { 2000: 493, 2003: 481, 2006: 461, 2009: 481, 2012: 488, 2015: 496, 2018: 477, 2022: 474, 2025: 451 },
      ciencias:     { 2000: 491, 2003: 487, 2006: 488, 2009: 488, 2012: 496, 2015: 493, 2018: 483, 2022: 485, 2025: 477 },
    },
    notes: 'Fuentes: OCDE e INEE. Lectura 2018: la OCDE la retuvo al principio y la publicó en 2020 con salvedades (anexo A9 de PISA 2018). PISA 2025: mínimos de la serie en las tres competencias.',
  },
  {
    id: 'ocde',
    name: 'Promedio OCDE',
    shortName: 'OCDE',
    category: 'referencia',
    historicalScores: {
      matematicas: { 2000: 500, 2003: 500, 2006: 498, 2009: 496, 2012: 494, 2015: 490, 2018: 489, 2022: 472, 2025: 463 },
      lectura:      { 2000: 500, 2003: 494, 2006: 492, 2009: 493, 2012: 496, 2015: 493, 2018: 487, 2022: 476, 2025: 461 },
      ciencias:     { 2000: 500, 2003: 500, 2006: 500, 2009: 501, 2012: 501, 2015: 493, 2018: 489, 2022: 485, 2025: 482 },
    },
    notes: 'Media sin ponderar de los países miembros en cada edición. El conjunto de países cambia entre ediciones; para comparar tendencias la OCDE usa promedios con un conjunto fijo (por ejemplo, OCDE-35).',
  },
  {
    id: 'ue',
    name: 'Promedio Unión Europea',
    shortName: 'Unión Europea',
    category: 'referencia',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: null, 2012: 492, 2015: 493, 2018: 493, 2022: 474, 2025: 463 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: null, 2012: 495, 2015: 494, 2018: 487, 2022: 475, 2025: 459 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: null, 2012: 499, 2015: 493, 2018: 488, 2022: 484, 2025: 481 },
    },
    notes: 'Total UE-27 recalculado por el INEE para comparar tendencias (media ponderada por el alumnado de 15 años). El Informe español no publica Total UE antes de 2012.',
  },

  // --- Comunidades Autónomas ---
  {
    id: 'castilla_leon',
    name: 'Castilla y León',
    shortName: 'Castilla y León',
    category: 'comunidad',
    regionCode: 'CL',
    historicalScores: {
      matematicas: { 2000: null, 2003: 503, 2006: 516, 2009: 514, 2012: 509, 2015: 506, 2018: 502, 2022: 499, 2025: 472 },
      lectura:      { 2000: null, 2003: 499, 2006: 478, 2009: 503, 2012: 505, 2015: 522, 2018: 497, 2022: 498, 2025: 466 },
      ciencias:     { 2000: null, 2003: 502, 2006: 520, 2009: 516, 2012: 519, 2015: 519, 2018: 501, 2022: 506, 2025: 493 },
    },
    notes: 'Líder habitual en rendimiento PISA en España en las tres competencias.',
  },
  {
    id: 'madrid',
    name: 'Comunidad de Madrid',
    shortName: 'Madrid',
    category: 'comunidad',
    regionCode: 'MD',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: 496, 2012: 504, 2015: 503, 2018: 486, 2022: 494, 2025: 477 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: 503, 2012: 511, 2015: 520, 2018: 474, 2022: 496, 2025: 469 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: 508, 2012: 517, 2015: 516, 2018: 487, 2022: 502, 2025: 495 },
    },
    notes: 'Muestra ampliada desde 2009. En PISA 2025 obtiene la puntuación más alta de las comunidades en matemáticas y ciencias.',
  },
  {
    id: 'cantabria',
    name: 'Cantabria',
    shortName: 'Cantabria',
    category: 'comunidad',
    regionCode: 'CB',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 502, 2009: 495, 2012: 491, 2015: 495, 2018: 499, 2022: 495, 2025: 470 },
      lectura:      { 2000: null, 2003: null, 2006: 475, 2009: 488, 2012: 485, 2015: 501, 2018: 483, 2022: 494, 2025: 461 },
      ciencias:     { 2000: null, 2003: null, 2006: 509, 2009: 500, 2012: 501, 2015: 496, 2018: 495, 2022: 504, 2025: 490 },
    },
  },
  {
    id: 'galicia',
    name: 'Galicia',
    shortName: 'Galicia',
    category: 'comunidad',
    regionCode: 'GA',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 494, 2009: 489, 2012: 489, 2015: 494, 2018: 498, 2022: 486, 2025: 466 },
      lectura:      { 2000: null, 2003: null, 2006: 479, 2009: 485, 2012: 499, 2015: 509, 2018: 494, 2022: 485, 2025: 454 },
      ciencias:     { 2000: null, 2003: null, 2006: 504, 2009: 506, 2012: 512, 2015: 512, 2018: 510, 2022: 506, 2025: 486 },
    },
  },
  {
    id: 'navarra',
    name: 'Comunidad Foral de Navarra',
    shortName: 'Navarra',
    category: 'comunidad',
    regionCode: 'NC',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 515, 2009: 511, 2012: 517, 2015: 518, 2018: 503, 2022: 492, 2025: 462 },
      lectura:      { 2000: null, 2003: null, 2006: 480, 2009: 497, 2012: 509, 2015: 514, 2018: 472, 2022: 478, 2025: 441 },
      ciencias:     { 2000: null, 2003: null, 2006: 511, 2009: 509, 2012: 514, 2015: 512, 2018: 492, 2022: 489, 2025: 472 },
    },
  },
  {
    id: 'aragon',
    name: 'Aragón',
    shortName: 'Aragón',
    category: 'comunidad',
    regionCode: 'AR',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 513, 2009: 506, 2012: 496, 2015: 500, 2018: 497, 2022: 487, 2025: 462 },
      lectura:      { 2000: null, 2003: null, 2006: 483, 2009: 495, 2012: 493, 2015: 506, 2018: 490, 2022: 488, 2025: 461 },
      ciencias:     { 2000: null, 2003: null, 2006: 513, 2009: 505, 2012: 504, 2015: 508, 2018: 493, 2022: 499, 2025: 482 },
    },
  },
  {
    id: 'asturias',
    name: 'Principado de Asturias',
    shortName: 'Asturias',
    category: 'comunidad',
    regionCode: 'AS',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 498, 2009: 493, 2012: 500, 2015: 492, 2018: 491, 2022: 495, 2025: 469 },
      lectura:      { 2000: null, 2003: null, 2006: 477, 2009: 490, 2012: 504, 2015: 498, 2018: 495, 2022: 497, 2025: 471 },
      ciencias:     { 2000: null, 2003: null, 2006: 508, 2009: 502, 2012: 517, 2015: 501, 2018: 496, 2022: 503, 2025: 492 },
    },
  },
  {
    id: 'rioja',
    name: 'La Rioja',
    shortName: 'La Rioja',
    category: 'comunidad',
    regionCode: 'RI',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 526, 2009: 504, 2012: 503, 2015: 505, 2018: 497, 2022: 493, 2025: 462 },
      lectura:      { 2000: null, 2003: null, 2006: 492, 2009: 498, 2012: 490, 2015: 491, 2018: 467, 2022: 487, 2025: 461 },
      ciencias:     { 2000: null, 2003: null, 2006: 519, 2009: 509, 2012: 510, 2015: 498, 2018: 487, 2022: 500, 2025: 484 },
    },
  },
  {
    id: 'pais_vasco',
    name: 'País Vasco (Euskadi)',
    shortName: 'País Vasco',
    category: 'comunidad',
    regionCode: 'PV',
    historicalScores: {
      matematicas: { 2000: null, 2003: 502, 2006: 501, 2009: 510, 2012: 505, 2015: 492, 2018: 499, 2022: 482, 2025: 460 },
      lectura:      { 2000: null, 2003: 497, 2006: 487, 2009: 494, 2012: 498, 2015: 491, 2018: 475, 2022: 466, 2025: 419 },
      ciencias:     { 2000: null, 2003: 484, 2006: 495, 2009: 495, 2012: 506, 2015: 483, 2018: 487, 2022: 480, 2025: 459 },
    },
  },
  {
    id: 'cataluna',
    name: 'Cataluña (Catalunya)',
    shortName: 'Cataluña',
    category: 'comunidad',
    regionCode: 'CT',
    historicalScores: {
      matematicas: { 2000: null, 2003: 494, 2006: 488, 2009: 496, 2012: 493, 2015: 500, 2018: 490, 2022: 469, 2025: null },
      lectura:      { 2000: null, 2003: 483, 2006: 477, 2009: 498, 2012: 501, 2015: 500, 2018: 484, 2022: 462, 2025: null },
      ciencias:     { 2000: null, 2003: 502, 2006: 491, 2009: 497, 2012: 492, 2015: 504, 2018: 489, 2022: 477, 2025: null },
    },
    notes: 'PISA 2025 sin dato comparable: el 23,2 % del alumnado quedó excluido y ni la OCDE ni el INEE permiten compararlo con otros territorios ni con ediciones anteriores.',
  },
  {
    id: 'valencia',
    name: 'Comunitat Valenciana',
    shortName: 'C. Valenciana',
    category: 'comunidad',
    regionCode: 'VC',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: 485, 2018: 473, 2022: 473, 2025: 435 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: 499, 2018: 473, 2022: 482, 2025: 424 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: 494, 2018: 478, 2022: 483, 2025: 450 },
    },
    notes: 'Muestra ampliada desde 2015.',
  },
  {
    id: 'baleares',
    name: 'Illes Balears',
    shortName: 'Baleares',
    category: 'comunidad',
    regionCode: 'IB',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: 464, 2012: 475, 2015: 476, 2018: 483, 2022: 471, 2025: 449 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: 457, 2012: 476, 2015: 485, 2018: 479, 2022: 472, 2025: 441 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: 461, 2012: 483, 2015: 485, 2018: 482, 2022: 480, 2025: 471 },
    },
  },
  {
    id: 'castilla_mancha',
    name: 'Castilla-La Mancha',
    shortName: 'Castilla-La Mancha',
    category: 'comunidad',
    regionCode: 'CM',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: 486, 2018: 479, 2022: 464, 2025: 462 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: 499, 2018: 478, 2022: 468, 2025: 461 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: 497, 2018: 484, 2022: 475, 2025: 485 },
    },
    notes: 'Muestra ampliada desde 2015.',
  },
  {
    id: 'murcia',
    name: 'Región de Murcia',
    shortName: 'Murcia',
    category: 'comunidad',
    regionCode: 'MC',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: 478, 2012: 462, 2015: 470, 2018: 474, 2022: 463, 2025: 447 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: 480, 2012: 462, 2015: 486, 2018: 481, 2022: 468, 2025: 448 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: 484, 2012: 479, 2015: 484, 2018: 479, 2022: 482, 2025: 470 },
    },
    notes: 'PISA 2025: el 12,7 % del alumnado quedó excluido; se puede comparar, pero con cautela por un posible sesgo al alza.',
  },
  {
    id: 'extremadura',
    name: 'Extremadura',
    shortName: 'Extremadura',
    category: 'comunidad',
    regionCode: 'EX',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: null, 2012: 461, 2015: 473, 2018: 470, 2022: 469, 2025: 454 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: null, 2012: 457, 2015: 475, 2018: 464, 2022: 468, 2025: 451 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: null, 2012: 483, 2015: 474, 2018: 473, 2022: 479, 2025: 473 },
    },
  },
  {
    id: 'andalucia',
    name: 'Andalucía',
    shortName: 'Andalucía',
    category: 'comunidad',
    regionCode: 'AN',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 462, 2009: 462, 2012: 472, 2015: 466, 2018: 467, 2022: 457, 2025: 442 },
      lectura:      { 2000: null, 2003: null, 2006: 445, 2009: 461, 2012: 477, 2015: 479, 2018: 466, 2022: 461, 2025: 441 },
      ciencias:     { 2000: null, 2003: null, 2006: 474, 2009: 469, 2012: 486, 2015: 473, 2018: 471, 2022: 473, 2025: 462 },
    },
  },
  {
    id: 'canarias',
    name: 'Canarias',
    shortName: 'Canarias',
    category: 'comunidad',
    regionCode: 'CN',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: 435, 2012: null, 2015: 452, 2018: 460, 2022: 447, 2025: 442 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: 448, 2012: null, 2015: 483, 2018: 472, 2022: 463, 2025: 445 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: 452, 2012: null, 2015: 475, 2018: 470, 2022: 473, 2025: 469 },
    },
    notes: 'Participó por separado en 2009 y desde 2015; no en 2012.',
  },
  {
    id: 'ceuta',
    name: 'Ceuta',
    shortName: 'Ceuta',
    category: 'ciudad_autonoma',
    regionCode: 'CE',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: null, 2018: 411, 2022: 395, 2025: 405 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: null, 2018: 404, 2022: 404, 2025: 397 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: null, 2018: 415, 2022: 410, 2025: 420 },
    },
    notes: 'No participó por separado en 2015.',
  },
  {
    id: 'melilla',
    name: 'Melilla',
    shortName: 'Melilla',
    category: 'ciudad_autonoma',
    regionCode: 'ML',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: null, 2018: 432, 2022: 404, 2025: 395 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: null, 2018: 438, 2022: 405, 2025: 379 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: null, 2012: null, 2015: null, 2018: 439, 2022: 414, 2025: 405 },
    },
    notes: 'No participó por separado en 2015.',
  },

  // ---------------------------------------------------------------------------
  // Países Internacionales Evaluados en PISA (OCDE y Países Asociados)
  // ---------------------------------------------------------------------------
  {
    id: 'singapur',
    name: 'Singapur',
    shortName: 'Singapur',
    category: 'pais',
    regionCode: 'SG',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: null, 2009: 562, 2012: 573, 2015: 564, 2018: 569, 2022: 575, 2025: 563 },
      lectura:      { 2000: null, 2003: null, 2006: null, 2009: 526, 2012: 542, 2015: 535, 2018: 549, 2022: 543, 2025: 535 },
      ciencias:     { 2000: null, 2003: null, 2006: null, 2009: 542, 2012: 551, 2015: 556, 2018: 551, 2022: 561, 2025: 560 },
    },
    notes: 'Líder mundial consolidado de las evaluaciones PISA.',
  },
  {
    id: 'japon',
    name: 'Japón',
    shortName: 'Japón',
    category: 'pais',
    regionCode: 'JP',
    historicalScores: {
      matematicas: { 2000: 557, 2003: 534, 2006: 523, 2009: 529, 2012: 536, 2015: 532, 2018: 527, 2022: 536, 2025: 525 },
      lectura:      { 2000: 522, 2003: 498, 2006: 498, 2009: 520, 2012: 538, 2015: 516, 2018: 504, 2022: 516, 2025: 503 },
      ciencias:     { 2000: 550, 2003: 548, 2006: 531, 2009: 539, 2012: 547, 2015: 538, 2018: 529, 2022: 547, 2025: 538 },
    },
    notes: 'Entre los países de la OCDE con mejores resultados en todas las ediciones.',
  },
  {
    id: 'corea_sur',
    name: 'Corea del Sur',
    shortName: 'Corea del Sur',
    category: 'pais',
    regionCode: 'KR',
    historicalScores: {
      matematicas: { 2000: 547, 2003: 542, 2006: 547, 2009: 546, 2012: 554, 2015: 524, 2018: 526, 2022: 527, 2025: 522 },
      lectura:      { 2000: 525, 2003: 534, 2006: 556, 2009: 539, 2012: 536, 2015: 517, 2018: 514, 2022: 515, 2025: 501 },
      ciencias:     { 2000: 552, 2003: 538, 2006: 522, 2009: 538, 2012: 538, 2015: 516, 2018: 519, 2022: 528, 2025: 526 },
    },
  },
  {
    id: 'estonia',
    name: 'Estonia',
    shortName: 'Estonia',
    category: 'pais',
    regionCode: 'EE',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 515, 2009: 512, 2012: 521, 2015: 520, 2018: 523, 2022: 510, 2025: 508 },
      lectura:      { 2000: null, 2003: null, 2006: 501, 2009: 501, 2012: 516, 2015: 519, 2018: 523, 2022: 511, 2025: 499 },
      ciencias:     { 2000: null, 2003: null, 2006: 531, 2009: 528, 2012: 541, 2015: 534, 2018: 530, 2022: 526, 2025: 527 },
    },
    notes: 'Primer país europeo en el ranking global de la OCDE.',
  },
  {
    id: 'finlandia',
    name: 'Finlandia',
    shortName: 'Finlandia',
    category: 'pais',
    regionCode: 'FI',
    historicalScores: {
      matematicas: { 2000: 536, 2003: 544, 2006: 548, 2009: 541, 2012: 519, 2015: 511, 2018: 507, 2022: 484, 2025: 469 },
      lectura:      { 2000: 546, 2003: 543, 2006: 547, 2009: 536, 2012: 524, 2015: 526, 2018: 520, 2022: 490, 2025: 474 },
      ciencias:     { 2000: 538, 2003: 548, 2006: 563, 2009: 554, 2012: 545, 2015: 531, 2018: 522, 2022: 511, 2025: 504 },
    },
    notes: 'Referencia histórica mundial en las primeras ediciones, con tendencia a la convergencia.',
  },
  {
    id: 'canada',
    name: 'Canadá',
    shortName: 'Canadá',
    category: 'pais',
    regionCode: 'CA',
    historicalScores: {
      matematicas: { 2000: 533, 2003: 532, 2006: 527, 2009: 527, 2012: 518, 2015: 516, 2018: 512, 2022: 497, 2025: 485 },
      lectura:      { 2000: 534, 2003: 528, 2006: 527, 2009: 524, 2012: 523, 2015: 527, 2018: 520, 2022: 507, 2025: 490 },
      ciencias:     { 2000: 529, 2003: 519, 2006: 534, 2009: 529, 2012: 525, 2015: 528, 2018: 518, 2022: 515, 2025: 510 },
    },
    notes: 'PISA 2025: interpretar con cautela (no cumplió algún estándar de muestreo).',
  },
  {
    id: 'irlanda',
    name: 'Irlanda',
    shortName: 'Irlanda',
    category: 'pais',
    regionCode: 'IE',
    historicalScores: {
      matematicas: { 2000: 503, 2003: 503, 2006: 501, 2009: 487, 2012: 501, 2015: 504, 2018: 500, 2022: 492, 2025: 480 },
      lectura:      { 2000: 527, 2003: 515, 2006: 517, 2009: 496, 2012: 523, 2015: 521, 2018: 518, 2022: 516, 2025: 500 },
      ciencias:     { 2000: 513, 2003: 505, 2006: 508, 2009: 508, 2012: 522, 2015: 503, 2018: 496, 2022: 504, 2025: 500 },
    },
    notes: 'Sobresale en comprensión lectora en el contexto de la Unión Europea.',
  },
  {
    id: 'suiza',
    name: 'Suiza',
    shortName: 'Suiza',
    category: 'pais',
    regionCode: 'CH',
    historicalScores: {
      matematicas: { 2000: 529, 2003: 527, 2006: 530, 2009: 534, 2012: 531, 2015: 521, 2018: 515, 2022: 508, 2025: 499 },
      lectura:      { 2000: 494, 2003: 499, 2006: 499, 2009: 501, 2012: 509, 2015: 492, 2018: 484, 2022: 483, 2025: 470 },
      ciencias:     { 2000: 496, 2003: 513, 2006: 512, 2009: 517, 2012: 515, 2015: 506, 2018: 495, 2022: 503, 2025: 501 },
    },
  },
  {
    id: 'alemania',
    name: 'Alemania',
    shortName: 'Alemania',
    category: 'pais',
    regionCode: 'DE',
    historicalScores: {
      matematicas: { 2000: 490, 2003: 503, 2006: 504, 2009: 513, 2012: 514, 2015: 506, 2018: 500, 2022: 475, 2025: 464 },
      lectura:      { 2000: 484, 2003: 491, 2006: 495, 2009: 497, 2012: 508, 2015: 509, 2018: 498, 2022: 480, 2025: 465 },
      ciencias:     { 2000: 487, 2003: 502, 2006: 516, 2009: 520, 2012: 524, 2015: 509, 2018: 503, 2022: 492, 2025: 486 },
    },
    notes: 'El célebre "PISA-Schock" del 2000 impulsó profundas reformas educativas estructurales.',
  },
  {
    id: 'francia',
    name: 'Francia',
    shortName: 'Francia',
    category: 'pais',
    regionCode: 'FR',
    historicalScores: {
      matematicas: { 2000: 517, 2003: 511, 2006: 496, 2009: 497, 2012: 495, 2015: 493, 2018: 495, 2022: 474, 2025: 458 },
      lectura:      { 2000: 505, 2003: 496, 2006: 488, 2009: 496, 2012: 505, 2015: 499, 2018: 493, 2022: 474, 2025: 456 },
      ciencias:     { 2000: 500, 2003: 511, 2006: 495, 2009: 498, 2012: 499, 2015: 495, 2018: 493, 2022: 487, 2025: 483 },
    },
  },
  {
    id: 'reino_unido',
    name: 'Reino Unido',
    shortName: 'Reino Unido',
    category: 'pais',
    regionCode: 'GB',
    historicalScores: {
      matematicas: { 2000: 529, 2003: 508, 2006: 495, 2009: 492, 2012: 494, 2015: 492, 2018: 502, 2022: 489, 2025: 488 },
      lectura:      { 2000: 523, 2003: 507, 2006: 495, 2009: 494, 2012: 499, 2015: 498, 2018: 504, 2022: 494, 2025: 494 },
      ciencias:     { 2000: 532, 2003: 518, 2006: 515, 2009: 514, 2012: 514, 2015: 509, 2018: 505, 2022: 500, 2025: 511 },
    },
    notes: 'La OCDE excluyó de sus tablas los datos de 2000 y 2003 por tasas de respuesta bajas.',
  },
  {
    id: 'estados_unidos',
    name: 'Estados Unidos',
    shortName: 'Estados Unidos',
    category: 'pais',
    regionCode: 'US',
    historicalScores: {
      matematicas: { 2000: 493, 2003: 483, 2006: 474, 2009: 487, 2012: 481, 2015: 470, 2018: 478, 2022: 465, 2025: 463 },
      lectura:      { 2000: 504, 2003: 495, 2006: null, 2009: 500, 2012: 498, 2015: 497, 2018: 505, 2022: 504, 2025: 490 },
      ciencias:     { 2000: 499, 2003: 491, 2006: 489, 2009: 502, 2012: 497, 2015: 496, 2018: 502, 2022: 499, 2025: 502 },
    },
    notes: 'Puntuación resiliente en comprensión lectora; área de mejora tradicional en matemáticas. Lectura 2006 no publicada por un error en el cuadernillo. PISA 2025: interpretar con cautela (no cumplió algún estándar de muestreo).',
  },
  {
    id: 'italia',
    name: 'Italia',
    shortName: 'Italia',
    category: 'pais',
    regionCode: 'IT',
    historicalScores: {
      matematicas: { 2000: 457, 2003: 466, 2006: 462, 2009: 483, 2012: 485, 2015: 490, 2018: 487, 2022: 471, 2025: 468 },
      lectura:      { 2000: 487, 2003: 476, 2006: 469, 2009: 486, 2012: 490, 2015: 485, 2018: 476, 2022: 482, 2025: 474 },
      ciencias:     { 2000: 478, 2003: 486, 2006: 475, 2009: 489, 2012: 494, 2015: 481, 2018: 468, 2022: 477, 2025: 483 },
    },
  },
  {
    id: 'portugal',
    name: 'Portugal',
    shortName: 'Portugal',
    category: 'pais',
    regionCode: 'PT',
    historicalScores: {
      matematicas: { 2000: 454, 2003: 466, 2006: 466, 2009: 487, 2012: 487, 2015: 492, 2018: 492, 2022: 472, 2025: 460 },
      lectura:      { 2000: 470, 2003: 478, 2006: 472, 2009: 489, 2012: 488, 2015: 498, 2018: 492, 2022: 477, 2025: 462 },
      ciencias:     { 2000: 459, 2003: 468, 2006: 474, 2009: 493, 2012: 489, 2015: 501, 2018: 492, 2022: 484, 2025: 482 },
    },
    notes: 'Mejoró de forma sostenida entre 2000 y 2015; desde 2018 retrocede.',
  },
  {
    id: 'paises_bajos',
    name: 'Países Bajos',
    shortName: 'Países Bajos',
    category: 'pais',
    regionCode: 'NL',
    historicalScores: {
      matematicas: { 2000: 564, 2003: 538, 2006: 531, 2009: 526, 2012: 523, 2015: 512, 2018: 519, 2022: 493, 2025: 483 },
      lectura:      { 2000: 532, 2003: 513, 2006: 507, 2009: 508, 2012: 511, 2015: 503, 2018: 485, 2022: 459, 2025: 441 },
      ciencias:     { 2000: 529, 2003: 524, 2006: 525, 2009: 522, 2012: 522, 2015: 509, 2018: 503, 2022: 488, 2025: 485 },
    },
    notes: 'La OCDE excluyó de sus tablas el dato de 2000 por tasas de respuesta bajas. PISA 2025: interpretar con cautela (no cumplió algún estándar de muestreo).',
  },
  {
    id: 'suecia',
    name: 'Suecia',
    shortName: 'Suecia',
    category: 'pais',
    regionCode: 'SE',
    historicalScores: {
      matematicas: { 2000: 510, 2003: 509, 2006: 502, 2009: 494, 2012: 478, 2015: 494, 2018: 502, 2022: 482, 2025: 464 },
      lectura:      { 2000: 516, 2003: 514, 2006: 507, 2009: 497, 2012: 483, 2015: 500, 2018: 506, 2022: 487, 2025: 466 },
      ciencias:     { 2000: 512, 2003: 506, 2006: 503, 2009: 495, 2012: 485, 2015: 493, 2018: 499, 2022: 494, 2025: 485 },
    },
  },
  {
    id: 'polonia',
    name: 'Polonia',
    shortName: 'Polonia',
    category: 'pais',
    regionCode: 'PL',
    historicalScores: {
      matematicas: { 2000: 470, 2003: 490, 2006: 495, 2009: 495, 2012: 518, 2015: 504, 2018: 516, 2022: 489, 2025: 484 },
      lectura:      { 2000: 479, 2003: 497, 2006: 508, 2009: 500, 2012: 518, 2015: 506, 2018: 512, 2022: 489, 2025: 482 },
      ciencias:     { 2000: 483, 2003: 498, 2006: 498, 2009: 508, 2012: 526, 2015: 501, 2018: 511, 2022: 499, 2025: 495 },
    },
  },
  {
    id: 'dinamarca',
    name: 'Dinamarca',
    shortName: 'Dinamarca',
    category: 'pais',
    regionCode: 'DK',
    historicalScores: {
      matematicas: { 2000: 514, 2003: 514, 2006: 513, 2009: 503, 2012: 500, 2015: 511, 2018: 509, 2022: 489, 2025: 471 },
      lectura:      { 2000: 497, 2003: 492, 2006: 494, 2009: 495, 2012: 496, 2015: 500, 2018: 501, 2022: 489, 2025: 460 },
      ciencias:     { 2000: 481, 2003: 475, 2006: 496, 2009: 499, 2012: 498, 2015: 502, 2018: 493, 2022: 494, 2025: 478 },
    },
  },
  {
    id: 'noruega',
    name: 'Noruega',
    shortName: 'Noruega',
    category: 'pais',
    regionCode: 'NO',
    historicalScores: {
      matematicas: { 2000: 499, 2003: 495, 2006: 490, 2009: 498, 2012: 489, 2015: 502, 2018: 501, 2022: 468, 2025: 452 },
      lectura:      { 2000: 505, 2003: 500, 2006: 484, 2009: 503, 2012: 504, 2015: 513, 2018: 499, 2022: 477, 2025: 453 },
      ciencias:     { 2000: 500, 2003: 484, 2006: 487, 2009: 500, 2012: 495, 2015: 498, 2018: 490, 2022: 478, 2025: 470 },
    },
    notes: 'PISA 2025: interpretar con cautela (no cumplió algún estándar de muestreo).',
  },
  {
    id: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    category: 'pais',
    regionCode: 'AU',
    historicalScores: {
      matematicas: { 2000: 533, 2003: 524, 2006: 520, 2009: 514, 2012: 504, 2015: 494, 2018: 491, 2022: 487, 2025: 478 },
      lectura:      { 2000: 528, 2003: 525, 2006: 513, 2009: 515, 2012: 512, 2015: 503, 2018: 503, 2022: 498, 2025: 491 },
      ciencias:     { 2000: 528, 2003: 525, 2006: 527, 2009: 527, 2012: 521, 2015: 510, 2018: 503, 2022: 507, 2025: 509 },
    },
  },
  {
    id: 'chile',
    name: 'Chile',
    shortName: 'Chile',
    category: 'pais',
    regionCode: 'CL_NAT',
    historicalScores: {
      matematicas: { 2000: 384, 2003: null, 2006: 411, 2009: 421, 2012: 423, 2015: 423, 2018: 417, 2022: 412, 2025: 403 },
      lectura:      { 2000: 410, 2003: null, 2006: 442, 2009: 449, 2012: 441, 2015: 459, 2018: 452, 2022: 448, 2025: 436 },
      ciencias:     { 2000: 415, 2003: null, 2006: 438, 2009: 447, 2012: 445, 2015: 447, 2018: 444, 2022: 444, 2025: 442 },
    },
    notes: 'Líder habitual de rendimiento PISA en el ámbito latinoamericano de la OCDE.',
  },
  {
    id: 'mexico',
    name: 'México',
    shortName: 'México',
    category: 'pais',
    regionCode: 'MX',
    historicalScores: {
      matematicas: { 2000: 387, 2003: 385, 2006: 406, 2009: 419, 2012: 413, 2015: 408, 2018: 409, 2022: 395, 2025: 388 },
      lectura:      { 2000: 422, 2003: 400, 2006: 410, 2009: 425, 2012: 424, 2015: 423, 2018: 420, 2022: 415, 2025: 408 },
      ciencias:     { 2000: 422, 2003: 405, 2006: 410, 2009: 416, 2012: 415, 2015: 416, 2018: 419, 2022: 410, 2025: 414 },
    },
  },
  {
    id: 'colombia',
    name: 'Colombia',
    shortName: 'Colombia',
    category: 'pais',
    regionCode: 'CO',
    historicalScores: {
      matematicas: { 2000: null, 2003: null, 2006: 370, 2009: 381, 2012: 376, 2015: 390, 2018: 391, 2022: 383, 2025: 381 },
      lectura:      { 2000: null, 2003: null, 2006: 385, 2009: 413, 2012: 403, 2015: 425, 2018: 412, 2022: 409, 2025: 399 },
      ciencias:     { 2000: null, 2003: null, 2006: 388, 2009: 402, 2012: 399, 2015: 416, 2018: 413, 2022: 411, 2025: 414 },
    },
  },
];
