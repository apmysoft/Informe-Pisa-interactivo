import React, { useState } from 'react';
import { AreaVisualConfig } from '../types/pisa';
import { GEOGRAPHIC_AREAS, AREA_VISUAL_SLOTS } from '../data/pisaData';
import { Search, X, AlertCircle, Globe, MapPin, Flag } from 'lucide-react';

interface AreaSelectorProps {
  selectedAreaIds: string[];
  onToggleArea: (areaId: string) => void;
  onRemoveArea: (areaId: string) => void;
}

export const AreaSelector: React.FC<AreaSelectorProps> = ({
  selectedAreaIds,
  onToggleArea,
  onRemoveArea,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'referencia' | 'comunidad' | 'pais'>('all');

  const MAX_AREAS = 3;
  const isMaxReached = selectedAreaIds.length >= MAX_AREAS;

  const countReferencia = GEOGRAPHIC_AREAS.filter((a) => a.category === 'referencia').length;
  const countComunidad = GEOGRAPHIC_AREAS.filter((a) => a.category === 'comunidad' || a.category === 'ciudad_autonoma').length;
  const countPais = GEOGRAPHIC_AREAS.filter((a) => a.category === 'pais').length;

  const filteredAreas = GEOGRAPHIC_AREAS.filter((area) => {
    const matchesSearch =
      area.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      area.shortName.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;

    if (activeTab === 'referencia') {
      return area.category === 'referencia';
    }
    if (activeTab === 'comunidad') {
      return area.category === 'comunidad' || area.category === 'ciudad_autonoma';
    }
    if (activeTab === 'pais') {
      return area.category === 'pais';
    }
    return true;
  });

  const getAreaSlotConfig = (areaId: string): (AreaVisualConfig & { slotLabel: string }) | null => {
    const index = selectedAreaIds.indexOf(areaId);
    if (index === -1) return null;
    const config = AREA_VISUAL_SLOTS[index] || AREA_VISUAL_SLOTS[0];
    const labels = [
      'Slot 1: Línea Continua (—)',
      'Slot 2: Línea Discontinua (--)',
      'Slot 3: Línea Punteada (···)',
    ];
    return {
      ...config,
      slotLabel: labels[index] || `Slot ${index + 1}`,
    };
  };

  const renderLineSample = (lineStyle: 'solid' | 'dashed' | 'dotted', markerShape: 'circle' | 'square' | 'diamond') => {
    return (
      <svg className="w-14 h-4 shrink-0 inline-block overflow-visible" viewBox="0 0 56 16">
        <line
          x1="0"
          y1="8"
          x2="56"
          y2="8"
          stroke="#475569"
          strokeWidth="2.5"
          strokeDasharray={
            lineStyle === 'dashed' ? '6 4' : lineStyle === 'dotted' ? '2 3' : 'none'
          }
        />
        {markerShape === 'circle' && (
          <circle cx="28" cy="8" r="4" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" />
        )}
        {markerShape === 'square' && (
          <rect x="24" y="4" width="8" height="8" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" />
        )}
        {markerShape === 'diamond' && (
          <polygon points="28,3 33,8 28,13 23,8" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" />
        )}
      </svg>
    );
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
      {/* Header and Slot Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-sm font-bold text-slate-900">
              Áreas Geográficas y Países a Comparar
            </h2>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                isMaxReached
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {selectedAreaIds.length} de {MAX_AREAS} seleccionadas
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Límite de máximo 3 áreas o países simultáneos para garantizar legibilidad. Cada uno adopta un trazo y marcador exclusivo.
          </p>
        </div>

        {isMaxReached && (
          <div className="flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 shrink-0">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
            <span>Límite de 3 alcanzado</span>
          </div>
        )}
      </div>

      {/* Currently Selected Slots Panel */}
      <div className="mb-4 bg-slate-50 border border-slate-200 rounded-lg p-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2 flex items-center justify-between">
          <span>Configuración visual por área geográfica:</span>
          <span className="text-slate-400 font-normal lowercase">(tipo de trazo y marcador)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[0, 1, 2].map((slotIdx) => {
            const areaId = selectedAreaIds[slotIdx];
            const area = areaId ? GEOGRAPHIC_AREAS.find((a) => a.id === areaId) : null;
            const config = AREA_VISUAL_SLOTS[slotIdx];

            return (
              <div
                key={slotIdx}
                className={`rounded-md p-2.5 border transition-colors flex flex-col justify-between ${
                  area
                    ? 'bg-white border-slate-300 shadow-2xs'
                    : 'bg-slate-100/60 border-dashed border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5">
                    {renderLineSample(config.lineStyle, config.markerShape)}
                    <span className="text-[11px] font-mono text-slate-600 font-medium">
                      Slot {slotIdx + 1}
                    </span>
                  </div>

                  {area && (
                    <button
                      onClick={() => onRemoveArea(area.id)}
                      className="text-slate-400 hover:text-red-600 p-0.5 rounded transition-colors cursor-pointer"
                      title={`Quitar ${area.shortName}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="mt-1.5">
                  {area ? (
                    <div>
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {area.name}
                      </div>
                      <div className="text-[10px] text-slate-500 capitalize">
                        Trazo {config.lineStyle === 'solid' ? 'continuo' : config.lineStyle === 'dashed' ? 'discontinuo' : 'punteado'} · {config.markerShape === 'circle' ? 'Círculo ●' : config.markerShape === 'square' ? 'Cuadrado ■' : 'Rombo ◆'}
                      </div>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400 italic">
                      + Espacio disponible
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Todas ({GEOGRAPHIC_AREAS.length})
          </button>
          <button
            onClick={() => setActiveTab('referencia')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 ${
              activeTab === 'referencia'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Flag className="w-3 h-3 text-slate-500" />
            <span>Referencia ({countReferencia})</span>
          </button>
          <button
            onClick={() => setActiveTab('comunidad')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 ${
              activeTab === 'comunidad'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3 h-3 text-slate-500" />
            <span>CC.AA. España ({countComunidad})</span>
          </button>
          <button
            onClick={() => setActiveTab('pais')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 ${
              activeTab === 'pais'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-3 h-3 text-indigo-500" />
            <span>Países PISA ({countPais})</span>
          </button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre (ej. Finlandia, Madrid)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:bg-white transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Grid of Areas */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1.5 max-h-60 overflow-y-auto pr-1">
        {filteredAreas.map((area) => {
          const isSelected = selectedAreaIds.includes(area.id);
          const slotConfig = getAreaSlotConfig(area.id);
          const isDisabled = !isSelected && isMaxReached;

          const categoryBadge =
            area.category === 'referencia'
              ? 'Referencia'
              : area.category === 'pais'
              ? 'País'
              : 'CC.AA.';

          return (
            <button
              key={area.id}
              onClick={() => onToggleArea(area.id)}
              disabled={isDisabled}
              className={`p-2 rounded-lg text-left border text-xs transition-all relative flex flex-col justify-between min-h-[58px] ${
                isSelected
                  ? 'border-slate-800 bg-slate-900 text-white shadow-xs cursor-pointer'
                  : isDisabled
                  ? 'border-slate-200 bg-slate-50 text-slate-300 opacity-50 cursor-not-allowed'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 cursor-pointer'
              }`}
              title={
                isDisabled
                  ? 'Límite de 3 áreas alcanzado. Deselecciona otra para añadir esta.'
                  : `${area.name} (${categoryBadge})`
              }
            >
              <div className="flex items-start justify-between gap-1 w-full">
                <span className="font-semibold leading-tight line-clamp-1">
                  {area.shortName}
                </span>
                {isSelected && (
                  <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-slate-800 text-slate-200 shrink-0">
                    S{slotConfig?.slotIndex !== undefined ? slotConfig.slotIndex + 1 : ''}
                  </span>
                )}
              </div>

              <div className="mt-1 flex items-center justify-between w-full text-[10px]">
                <span className={isSelected ? 'text-slate-300' : 'text-slate-400'}>
                  {categoryBadge}
                </span>

                {isSelected && slotConfig && (
                  <span className="text-slate-300 font-mono text-[9px]">
                    {slotConfig.lineStyle === 'solid' ? '——' : slotConfig.lineStyle === 'dashed' ? '- -' : '···'}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
