import React, { useState, useMemo, useRef } from 'react';
import { DisciplineId, AreaVisualConfig, TrendlineResult } from '../types/pisa';
import { GEOGRAPHIC_AREAS, DISCIPLINE_CONFIGS, AREA_VISUAL_SLOTS, PISA_YEARS, GENERAL_DATA_NOTES } from '../data/pisaData';
import { calculateLinearRegression } from '../utils/math';
import { TrendingUp, Info } from 'lucide-react';

interface PisaChartProps {
  selectedAreaIds: string[];
  selectedDisciplines: DisciplineId[];
}

interface ChartPoint {
  year: number;
  score: number;
}

interface SeriesItem {
  key: string;
  areaId: string;
  areaName: string;
  disciplineId: DisciplineId;
  disciplineName: string;
  color: string;
  slotConfig: AreaVisualConfig;
  points: ChartPoint[];
  trendline: TrendlineResult | null;
}

export const PisaChart: React.FC<PisaChartProps> = ({
  selectedAreaIds,
  selectedDisciplines,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
  const [hoveredSeriesKey, setHoveredSeriesKey] = useState<string | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{
    seriesKey: string;
    year: number;
    score: number;
    x: number;
    y: number;
  } | null>(null);

  const [showTrendlines, setShowTrendlines] = useState(true);

  // SVG coordinate system
  const svgWidth = 1040;
  const svgHeight = 520;
  const margin = { top: 36, right: 90, bottom: 60, left: 60 };
  const innerWidth = svgWidth - margin.left - margin.right;
  const innerHeight = svgHeight - margin.top - margin.bottom;

  const minYear = 2000;
  const maxYear = 2025; // Now includes 2025

  // Build active series
  const seriesList = useMemo<SeriesItem[]>(() => {
    const list: SeriesItem[] = [];

    selectedAreaIds.forEach((areaId, slotIdx) => {
      const area = GEOGRAPHIC_AREAS.find((a) => a.id === areaId);
      if (!area) return;

      const slotConfig = AREA_VISUAL_SLOTS[slotIdx] || AREA_VISUAL_SLOTS[0];

      selectedDisciplines.forEach((disciplineId) => {
        const disciplineConfig = DISCIPLINE_CONFIGS[disciplineId];
        const scores = area.historicalScores[disciplineId];

        const points: ChartPoint[] = [];
        PISA_YEARS.forEach((year) => {
          const val = scores[year];
          if (val !== null && val !== undefined) {
            points.push({ year, score: val });
          }
        });

        const trendline = calculateLinearRegression(points);

        list.push({
          key: `${areaId}_${disciplineId}`,
          areaId: area.id,
          areaName: area.shortName,
          disciplineId,
          disciplineName: disciplineConfig.shortName,
          color: disciplineConfig.color, // Color of discipline (Azul, Ámbar, Púrpura)
          slotConfig,
          points,
          trendline,
        });
      });
    });

    return list;
  }, [selectedAreaIds, selectedDisciplines]);

  // "las lineas de tendencia solo se muestran con máximo 3 parametros seleccionados
  // (tres areas geograficas con una disciplina, tres disciplinas de un unico area geografica)"
  const canShowTrendlines = seriesList.length <= 3;
  const trendlinesActive = showTrendlines && canShowTrendlines;

  // --------------------------------------------------------------------------
  // Dynamic Y-Axis Scale calculation
  // (adapts dynamically to min & max of shown data and active trendlines)
  // --------------------------------------------------------------------------
  const { minScore, maxScore, yTicks } = useMemo(() => {
    const allScores: number[] = [];

    seriesList.forEach((s) => {
      s.points.forEach((p) => allScores.push(p.score));
      if (trendlinesActive && s.trendline) {
        allScores.push(s.trendline.startPoint.score);
        allScores.push(s.trendline.endPoint.score);
      }
    });

    if (allScores.length === 0) {
      return {
        minScore: 440,
        maxScore: 520,
        yTicks: [440, 460, 480, 500, 520],
      };
    }

    const rawMin = Math.min(...allScores);
    const rawMax = Math.max(...allScores);

    // Dynamic padding: 6 to 10 points
    const padding = Math.max(6, (rawMax - rawMin) * 0.08);
    const targetMin = rawMin - padding;
    const targetMax = rawMax + padding;

    // Pick nice step: 5, 10, or 20
    const rawRange = targetMax - targetMin;
    let step = 10;
    if (rawRange <= 35) {
      step = 5;
    } else if (rawRange <= 85) {
      step = 10;
    } else if (rawRange <= 180) {
      step = 20;
    } else {
      step = 25;
    }

    const computedMin = Math.floor(targetMin / step) * step;
    const computedMax = Math.ceil(targetMax / step) * step;

    const ticks: number[] = [];
    for (let t = computedMin; t <= computedMax; t += step) {
      ticks.push(t);
    }

    return {
      minScore: computedMin,
      maxScore: computedMax,
      yTicks: ticks,
    };
  }, [seriesList, trendlinesActive]);

  // Scale functions
  const getX = (year: number) => {
    return margin.left + ((year - minYear) / (maxYear - minYear)) * innerWidth;
  };

  const getY = (score: number) => {
    const clamped = Math.max(minScore, Math.min(maxScore, score));
    return margin.top + innerHeight - ((clamped - minScore) / (maxScore - minScore)) * innerHeight;
  };

  // Anti-collision algorithm for trendline labels so they never overlap or hide data
  const trendBadges = useMemo(() => {
    if (!trendlinesActive) return [];

    const items = seriesList
      .filter((s) => s.trendline !== null)
      .map((s) => {
        const tl = s.trendline!;
        const rawY = getY(tl.endPoint.score);
        return {
          series: s,
          trendline: tl,
          rawY,
          adjustedY: rawY,
        };
      });

    // Sort by rawY ascending
    items.sort((a, b) => a.rawY - b.rawY);

    // Stagger badges if closer than 18px
    const minGap = 20;
    for (let i = 1; i < items.length; i++) {
      if (items[i].adjustedY - items[i - 1].adjustedY < minGap) {
        items[i].adjustedY = items[i - 1].adjustedY + minGap;
      }
    }

    // Keep within graph boundaries
    items.forEach((it) => {
      it.adjustedY = Math.max(margin.top + 10, Math.min(margin.top + innerHeight - 10, it.adjustedY));
    });

    return items;
  }, [seriesList, trendlinesActive, minScore, maxScore]);

  // Render SVG Marker shape per geographic slot
  const renderMarker = (
    shape: 'circle' | 'square' | 'diamond',
    cx: number,
    cy: number,
    color: string,
    size: number,
    isHovered: boolean
  ) => {
    const scale = isHovered ? 1.35 : 1;
    const r = size * scale;

    if (shape === 'circle') {
      return (
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={color}
          stroke="#ffffff"
          strokeWidth={isHovered ? 3 : 2}
        />
      );
    }
    if (shape === 'square') {
      const side = r * 1.6;
      return (
        <rect
          x={cx - side / 2}
          y={cy - side / 2}
          width={side}
          height={side}
          fill={color}
          stroke="#ffffff"
          strokeWidth={isHovered ? 3 : 2}
        />
      );
    }
    if (shape === 'diamond') {
      const d = r * 1.65;
      const points = `${cx},${cy - d} ${cx + d},${cy} ${cx},${cy + d} ${cx - d},${cy}`;
      return (
        <polygon
          points={points}
          fill={color}
          stroke="#ffffff"
          strokeWidth={isHovered ? 3 : 2}
        />
      );
    }
    return null;
  };

  // Nearest year detection on pointer/touch
  const handlePointerMove = (e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>) => {
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const relativeX = clientX - rect.left;
    const svgRelativeX = (relativeX / rect.width) * svgWidth;

    if (svgRelativeX < margin.left - 25 || svgRelativeX > margin.left + innerWidth + 25) {
      setHoveredYear(null);
      return;
    }

    let closestYear = PISA_YEARS[0];
    let minDiff = Infinity;
    PISA_YEARS.forEach((year) => {
      const x = getX(year);
      const diff = Math.abs(x - svgRelativeX);
      if (diff < minDiff) {
        minDiff = diff;
        closestYear = year;
      }
    });

    setHoveredYear(closestYear);
  };

  const handlePointerLeave = () => {
    setHoveredYear(null);
    setHoveredPoint(null);
  };

  // Hovered scores
  const hoveredYearScores = useMemo(() => {
    if (!hoveredYear) return [];
    return seriesList.map((series) => {
      const pt = series.points.find((p) => p.year === hoveredYear);
      const prevPt = series.points
        .filter((p) => p.year < hoveredYear)
        .slice(-1)[0];
      const delta = pt && prevPt ? pt.score - prevPt.score : null;

      return {
        series,
        score: pt ? pt.score : null,
        delta,
      };
    });
  }, [hoveredYear, seriesList]);

  const show500Ref = minScore <= 500 && maxScore >= 500;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3 sm:p-5 lg:p-6 shadow-xs flex flex-col">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Evolución Histórica PISA (2000–2025)
            </h2>
            <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              Escala Dinámica: {minScore} – {maxScore} pts
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Series con color según disciplina y trazo por área.
            {canShowTrendlines ? (
              <span className="text-slate-700">
                {' '}Líneas de tendencia continuas en el color de su respectiva disciplina (activas para ≤ 3 series).
              </span>
            ) : (
              <span className="text-amber-700 font-medium">
                {' '}Líneas de tendencia en gráfica ocultas ({seriesList.length} series activas &gt; máx. 3). Ver análisis detallado abajo.
              </span>
            )}
          </p>
        </div>

        {/* Trendline controls */}
        <div className="flex items-center gap-2 text-xs self-start sm:self-auto shrink-0">
          {canShowTrendlines ? (
            <button
              onClick={() => setShowTrendlines(!showTrendlines)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                showTrendlines
                  ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Tendencia en gráfica ({showTrendlines ? 'Activa' : 'Oculta'})</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>Tendencia activa solo con ≤ 3 series</span>
            </div>
          )}
        </div>
      </div>

      {/* Responsive SVG Chart Container */}
      <div ref={containerRef} className="relative w-full mt-3 overflow-hidden select-none">
        {seriesList.length === 0 ? (
          <div className="h-72 sm:h-80 flex flex-col items-center justify-center text-center p-6 text-slate-500">
            <p className="font-semibold text-slate-700 mb-1">
              No hay series activas para graficar
            </p>
            <p className="text-xs max-w-sm">
              Selecciona al menos una disciplina y un área geográfica en los selectores superiores.
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto pb-1">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-auto min-w-[650px] sm:min-w-[720px] font-sans"
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
              onTouchMove={handlePointerMove}
              onTouchEnd={handlePointerLeave}
            >
              {/* Background grid container */}
              <rect
                x={margin.left}
                y={margin.top}
                width={innerWidth}
                height={innerHeight}
                fill="#fafbfc"
                stroke="#e2e8f0"
                strokeWidth="1"
                rx="4"
              />

              {/* Dynamic Horizontal Grid Lines & Y-Labels */}
              {yTicks.map((score) => {
                const y = getY(score);
                const isBaseline = score === 500;
                return (
                  <g key={score}>
                    <line
                      x1={margin.left}
                      y1={y}
                      x2={margin.left + innerWidth}
                      y2={y}
                      stroke={isBaseline ? '#94a3b8' : '#eef2f6'}
                      strokeWidth={isBaseline ? 1.5 : 1}
                      strokeDasharray={isBaseline ? '4 4' : 'none'}
                    />
                    <text
                      x={margin.left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10.5"
                      fill={isBaseline ? '#0f172a' : '#64748b'}
                      fontWeight={isBaseline ? '700' : '500'}
                    >
                      {score}
                    </text>
                  </g>
                );
              })}

              {/* Benchmark 500 reference label (if inside dynamic bounds) */}
              {show500Ref && (
                <g>
                  <rect
                    x={margin.left + innerWidth - 145}
                    y={getY(500) - 17}
                    width="140"
                    height="15"
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    rx="3"
                  />
                  <text
                    x={margin.left + innerWidth - 75}
                    y={getY(500) - 6}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#475569"
                  >
                    Referencia OCDE (500)
                  </text>
                </g>
              )}

              {/* Vertical Year Grid Lines & X-Labels */}
              {PISA_YEARS.map((year) => {
                const x = getX(year);
                const isHovered = hoveredYear === year;
                return (
                  <g key={year}>
                    <line
                      x1={x}
                      y1={margin.top}
                      x2={x}
                      y2={margin.top + innerHeight}
                      stroke={isHovered ? '#6366f1' : '#eef2f6'}
                      strokeWidth={isHovered ? 2 : 1}
                      strokeDasharray={isHovered ? 'none' : '3 3'}
                    />
                    <text
                      x={x}
                      y={margin.top + innerHeight + 20}
                      textAnchor="middle"
                      fontSize={isHovered ? '11.5' : '11'}
                      fontWeight={isHovered ? '700' : '600'}
                      fill={isHovered ? '#4338ca' : '#475569'}
                    >
                      {year}
                    </text>
                  </g>
                );
              })}

              {/* Active Hover Column Guide */}
              {hoveredYear !== null && (
                <rect
                  x={getX(hoveredYear) - 22}
                  y={margin.top}
                  width="44"
                  height={innerHeight}
                  fill="#6366f1"
                  fillOpacity="0.05"
                  pointerEvents="none"
                />
              )}

              {/* ------------------------------------------------------------- */}
              {/* 1. TREND LINES: Rendered UNDER the data points so data is     */}
              {/*    always crystal clear and never obscured!                   */}
              {/*    Color: matches the selected discipline!                    */}
              {/*    Max 3 parameters condition enforced.                       */}
              {/* ------------------------------------------------------------- */}
              {trendlinesActive &&
                seriesList.map((series) => {
                  if (!series.trendline) return null;
                  const { startPoint, endPoint } = series.trendline;

                  const x1 = getX(startPoint.year);
                  const y1 = getY(startPoint.score);
                  const x2 = getX(endPoint.year);
                  const y2 = getY(endPoint.score);

                  const isSeriesHovered = hoveredSeriesKey === series.key;
                  const isAnyHovered = hoveredSeriesKey !== null;
                  const opacity = isAnyHovered
                    ? isSeriesHovered
                      ? 1
                      : 0.15
                    : 0.55;

                  return (
                    <g key={`trend_${series.key}`} className="transition-opacity duration-150">
                      {/* Línea de tendencia continua fina asimilando el color de su disciplina */}
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={series.color}
                        strokeWidth={isSeriesHovered ? 2.2 : 1.4}
                        strokeDasharray="none"
                        strokeLinecap="round"
                        opacity={opacity}
                      />
                    </g>
                  );
                })}

              {/* ------------------------------------------------------------- */}
              {/* 2. DATA SERIES PATHS (Discipline Color + Area Line Style)     */}
              {/* ------------------------------------------------------------- */}
              {seriesList.map((series) => {
                if (series.points.length === 0) return null;

                const isSeriesHovered = hoveredSeriesKey === series.key;
                const isAnySeriesHovered = hoveredSeriesKey !== null;
                const opacity = isAnySeriesHovered
                  ? isSeriesHovered
                    ? 1
                    : 0.2
                  : 1;

                const pathData = series.points
                  .map((p, idx) => {
                    const x = getX(p.year);
                    const y = getY(p.score);
                    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                  })
                  .join(' ');

                return (
                  <g
                    key={series.key}
                    opacity={opacity}
                    className="transition-opacity duration-150"
                    onMouseEnter={() => setHoveredSeriesKey(series.key)}
                    onMouseLeave={() => setHoveredSeriesKey(null)}
                  >
                    {/* Shadow line underneath for contrast */}
                    <path
                      d={pathData}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={series.slotConfig.strokeWidth + 2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Main series path: Color = Discipline, StrokeDasharray = Geographic Area */}
                    <path
                      d={pathData}
                      fill="none"
                      stroke={series.color}
                      strokeWidth={isSeriesHovered ? series.slotConfig.strokeWidth + 1.2 : series.slotConfig.strokeWidth}
                      strokeDasharray={series.slotConfig.strokeDasharray}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Markers for each data point */}
                    {series.points.map((pt) => {
                      const cx = getX(pt.year);
                      const cy = getY(pt.score);
                      const isPointHovered =
                        hoveredYear === pt.year ||
                        (hoveredPoint?.seriesKey === series.key && hoveredPoint?.year === pt.year);

                      return (
                        <g
                          key={`${series.key}_${pt.year}`}
                          className="cursor-pointer"
                          onMouseEnter={() => {
                            setHoveredPoint({
                              seriesKey: series.key,
                              year: pt.year,
                              score: pt.score,
                              x: cx,
                              y: cy,
                            });
                          }}
                          onMouseLeave={() => setHoveredPoint(null)}
                        >
                          <circle cx={cx} cy={cy} r="14" fill="transparent" />

                          {isPointHovered && (
                            <circle
                              cx={cx}
                              cy={cy}
                              r={series.slotConfig.markerSize + 5}
                              fill={series.color}
                              fillOpacity="0.22"
                            />
                          )}

                          {renderMarker(
                            series.slotConfig.markerShape,
                            cx,
                            cy,
                            series.color,
                            series.slotConfig.markerSize,
                            isPointHovered
                          )}

                          {/* Data label on hover */}
                          {hoveredYear === pt.year && (
                            <g pointerEvents="none">
                              <rect
                                x={cx - 18}
                                y={cy - 22}
                                width="36"
                                height="15"
                                rx="3"
                                fill="#0f172a"
                              />
                              <text
                                x={cx}
                                y={cy - 11}
                                textAnchor="middle"
                                fontSize="9"
                                fontWeight="700"
                                fill="#ffffff"
                              >
                                {pt.score}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* ------------------------------------------------------------- */}
              {/* 3. TRENDLINE END LABELS: Positioned cleanly in right margin   */}
              {/*    with anti-collision staggered offsets                      */}
              {/* ------------------------------------------------------------- */}
              {trendlinesActive &&
                trendBadges.map(({ series, trendline, rawY, adjustedY }) => {
                  const x2 = getX(trendline.endPoint.year);
                  const isPos = trendline.isPositive;

                  return (
                    <g key={`badge_${series.key}`}>
                      {/* Connector line if displaced due to anti-collision */}
                      {Math.abs(adjustedY - rawY) > 2 && (
                        <line
                          x1={x2}
                          y1={rawY}
                          x2={x2 + 8}
                          y2={adjustedY}
                          stroke={series.color}
                          strokeWidth="1"
                          strokeDasharray="2 2"
                          opacity="0.5"
                        />
                      )}

                      {/* Clean trend label in right margin */}
                      <g transform={`translate(${x2 + 8}, ${adjustedY})`}>
                        <rect
                          x="0"
                          y="-8"
                          width="68"
                          height="16"
                          rx="3"
                          fill="#ffffff"
                          stroke={series.color}
                          strokeWidth="1.2"
                        />
                        <text
                          x="34"
                          y="3"
                          fill={series.color}
                          fontSize="8.5"
                          fontWeight="700"
                          textAnchor="middle"
                        >
                          {isPos ? '▲ +' : '▼ '}
                          {(trendline.slope * 3).toFixed(1)} pts
                        </text>
                      </g>
                    </g>
                  );
                })}

              {/* Axis titles */}
              <text
                x={margin.left + innerWidth / 2}
                y={svgHeight - 14}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="#64748b"
              >
                Edición del Informe PISA (Año)
              </text>
              <text
                x={18}
                y={margin.top + innerHeight / 2}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="#64748b"
                transform={`rotate(-90, 18, ${margin.top + innerHeight / 2})`}
              >
                Puntuación Escalar PISA
              </text>
            </svg>
          </div>
        )}
      </div>

      {/* Interactive Tooltip Bar for Hovered Year */}
      {hoveredYear !== null && hoveredYearScores.length > 0 && (
        <div className="mt-3 p-3 bg-slate-900 text-white rounded-lg shadow-sm border border-slate-800">
          <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-1 border-b border-slate-800 pb-2 mb-2">
            <span className="text-xs font-bold text-indigo-400">
              Puntuaciones en PISA {hoveredYear}
            </span>
            <span className="text-[11px] text-slate-400">
              Escala PISA: 500 = media histórica OCDE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {hoveredYearScores.map(({ series, score, delta }) => (
              <div
                key={series.key}
                className="bg-slate-800/90 rounded p-2 flex items-center justify-between gap-2 border border-slate-700/60"
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: series.color }}
                  />
                  <div className="truncate">
                    <div className="text-xs font-semibold text-slate-100 truncate">
                      {series.areaName}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {series.disciplineName} ({series.slotConfig.lineStyle})
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-white font-mono">
                    {score !== null ? score : 'N/D'}
                  </div>
                  {delta !== null && (
                    <div
                      className={`text-[10px] font-semibold ${
                        delta > 0
                          ? 'text-emerald-400'
                          : delta < 0
                          ? 'text-red-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {delta > 0 ? `+${delta}` : delta}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dual Legend: Coherent Colors (Disciplines) + Line Styles (Geographic Areas) */}
      <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {/* Color Legend: Disciplines */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="font-bold text-slate-900 mb-2 flex items-center justify-between">
            <span>Color = Disciplina Evaluada</span>
            <span className="text-[10px] text-slate-500 font-normal">
              (Asimilado por línea de tendencia)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {selectedDisciplines.map((dId) => {
              const config = DISCIPLINE_CONFIGS[dId];
              return (
                <div key={dId} className="flex items-center gap-1.5 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: config.color }}
                  />
                  <span className="font-semibold text-slate-800 text-[11px] truncate">
                    {config.shortName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Line Style Legend: Geographic Areas */}
        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="font-bold text-slate-900 mb-2 flex items-center justify-between">
            <span>Tipo de Trazo = Área Geográfica</span>
            <span className="text-[10px] text-slate-500 font-normal">
              (Máx. 3 áreas simultáneas)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {selectedAreaIds.map((areaId, idx) => {
              const area = GEOGRAPHIC_AREAS.find((a) => a.id === areaId);
              const config = AREA_VISUAL_SLOTS[idx] || AREA_VISUAL_SLOTS[0];
              if (!area) return null;

              return (
                <div key={areaId} className="flex items-center gap-1.5 truncate">
                  <svg className="w-6 h-2.5 shrink-0" viewBox="0 0 24 10">
                    <line
                      x1="0"
                      y1="5"
                      x2="24"
                      y2="5"
                      stroke="#334155"
                      strokeWidth="2.2"
                      strokeDasharray={
                        config.lineStyle === 'dashed'
                          ? '4 2'
                          : config.lineStyle === 'dotted'
                          ? '1.5 2'
                          : 'none'
                      }
                    />
                    {config.markerShape === 'circle' && (
                      <circle cx="12" cy="5" r="2.5" fill="#0f172a" />
                    )}
                    {config.markerShape === 'square' && (
                      <rect x="9.5" y="2.5" width="5" height="5" fill="#0f172a" />
                    )}
                    {config.markerShape === 'diamond' && (
                      <polygon points="12,1 16,5 12,9 8,5" fill="#0f172a" />
                    )}
                  </svg>
                  <span className="font-semibold text-slate-800 text-[11px] truncate" title={area.name}>
                    {area.shortName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Data caveats for the selected areas */}
      <section
        aria-labelledby="notas-datos-titulo"
        className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-[11px] text-slate-700"
      >
        <h4 id="notas-datos-titulo" className="font-bold text-slate-900 mb-1.5 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
          Notas sobre los datos
        </h4>
        <ul className="space-y-1 leading-relaxed">
          {selectedAreaIds.map((areaId) => {
            const area = GEOGRAPHIC_AREAS.find((a) => a.id === areaId);
            if (!area?.notes) return null;
            return (
              <li key={areaId}>
                <strong className="text-slate-900">{area.shortName}:</strong> {area.notes}
              </li>
            );
          })}
          {GENERAL_DATA_NOTES.map((note) => (
            <li key={note} className="text-slate-600">
              {note}
            </li>
          ))}
        </ul>
      </section>

      {/* Footer Notes */}
      <div className="mt-3 flex items-center justify-between flex-wrap gap-2 text-[11px] text-slate-500 px-1">
        <div className="flex items-center gap-3 flex-wrap">
          <span>
            <strong>Líneas de tendencia en gráfica:</strong> Continuas finas en el color de la disciplina correspondiente.
          </span>
          <span>
            <strong>Condición:</strong> Máximo 3 series activas (para evitar superposición ilegible).
          </span>
        </div>
        <span className="text-slate-400 text-[10px]">Eje Y con ajuste dinámico</span>
      </div>
    </div>
  );
};
