import React from 'react';
import { DisciplineId } from '../types/pisa';
import { GEOGRAPHIC_AREAS, DISCIPLINE_CONFIGS, PISA_YEARS, AREA_VISUAL_SLOTS } from '../data/pisaData';
import { calculateLinearRegression, FOREST_GREEN, ALERT_RED } from '../utils/math';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

interface TrendAnalysisPanelProps {
  selectedAreaIds: string[];
  selectedDisciplines: DisciplineId[];
}

export const TrendAnalysisPanel: React.FC<TrendAnalysisPanelProps> = ({
  selectedAreaIds,
  selectedDisciplines,
}) => {
  const seriesAnalytics = selectedAreaIds.flatMap((areaId, slotIdx) => {
    const area = GEOGRAPHIC_AREAS.find((a) => a.id === areaId);
    if (!area) return [];
    const slotConfig = AREA_VISUAL_SLOTS[slotIdx] || AREA_VISUAL_SLOTS[0];

    return selectedDisciplines.map((disciplineId) => {
      const disc = DISCIPLINE_CONFIGS[disciplineId];
      const scores = area.historicalScores[disciplineId];

      const validPoints: { year: number; score: number }[] = [];
      PISA_YEARS.forEach((year) => {
        const val = scores[year];
        if (val !== null && val !== undefined) {
          validPoints.push({ year, score: val });
        }
      });

      const trend = calculateLinearRegression(validPoints);

      const firstPt = validPoints[0];
      const lastPt = validPoints[validPoints.length - 1];

      return {
        key: `${areaId}_${disciplineId}`,
        area,
        slotIdx,
        slotConfig,
        discipline: disc,
        validPoints,
        firstPt,
        lastPt,
        trend,
      };
    });
  });

  if (seriesAnalytics.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 lg:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-slate-700" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Análisis Estadístico de Tendencias (Regresión Lineal OLS)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Ritmo y dirección de evolución calculados por mínimos cuadrados para cada serie seleccionada.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs flex-wrap">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white font-semibold text-[11px]"
            style={{ backgroundColor: FOREST_GREEN }}
          >
            <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
            <span>Verde: Evolución Positiva</span>
          </div>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white font-semibold text-[11px]"
            style={{ backgroundColor: ALERT_RED }}
          >
            <ArrowDownRight className="w-3 h-3 stroke-[2.5]" />
            <span>Rojo: Evolución Negativa</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {seriesAnalytics.map((item) => {
          const { area, discipline, trend, firstPt, lastPt, slotConfig } = item;
          const isPos = trend ? trend.isPositive : false;
          const trendColor = isPos ? FOREST_GREEN : ALERT_RED;

          return (
            <div
              key={item.key}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 flex flex-col justify-between hover:bg-white hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="truncate">
                    <div className="flex items-center gap-1.5 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: discipline.color }}
                      />
                      <span className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                        {area.shortName}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 font-medium">
                      {discipline.shortName} ({slotConfig.lineStyle})
                    </div>
                  </div>

                  {trend && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-bold text-white shrink-0"
                      style={{ backgroundColor: trendColor }}
                    >
                      {isPos ? <ArrowUpRight className="w-3 h-3 stroke-[2.5]" /> : <ArrowDownRight className="w-3 h-3 stroke-[2.5]" />}
                      <span>{isPos ? 'Positiva' : 'Negativa'}</span>
                    </span>
                  )}
                </div>

                {trend ? (
                  <div className="bg-white rounded p-2 border border-slate-200/80 mb-2.5 text-xs">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] text-slate-500 font-medium">
                        Pendiente:
                      </span>
                      <span
                        className="text-xs font-bold font-mono"
                        style={{ color: trendColor }}
                      >
                        {trend.equation}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                      <span>Ajuste R²: {(trend.rSquared * 100).toFixed(1)}%</span>
                      <span className="capitalize">{slotConfig.lineStyle}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 italic py-2">
                    Datos insuficientes
                  </div>
                )}
              </div>

              {firstPt && lastPt && (
                <div className="pt-2 border-t border-slate-200 text-[11px] grid grid-cols-3 gap-1 text-center">
                  <div className="bg-white rounded p-1 border border-slate-100">
                    <span className="text-[9.5px] text-slate-400 block">{firstPt.year}</span>
                    <span className="font-bold text-slate-700">{firstPt.score}</span>
                  </div>
                  <div className="bg-white rounded p-1 border border-slate-100">
                    <span className="text-[9.5px] text-slate-400 block">{lastPt.year}</span>
                    <span className="font-bold text-slate-900">{lastPt.score}</span>
                  </div>
                  <div className="bg-white rounded p-1 border border-slate-100">
                    <span className="text-[9.5px] text-slate-400 block">Var.</span>
                    <span
                      className={`font-bold ${
                        lastPt.score - firstPt.score > 0
                          ? 'text-[#2a6f44]'
                          : lastPt.score - firstPt.score < 0
                          ? 'text-[#b83b38]'
                          : 'text-slate-600'
                      }`}
                    >
                      {lastPt.score - firstPt.score > 0 ? `+${lastPt.score - firstPt.score}` : lastPt.score - firstPt.score}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
