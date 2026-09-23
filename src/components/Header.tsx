import React from 'react';
import { Download, Share2, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onResetToDefault: () => void;
  onOpenDataModal: () => void;
  onOpenShareModal: () => void;
  selectedAreaCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onResetToDefault,
  onOpenDataModal,
  onOpenShareModal,
  selectedAreaCount,
}) => {
  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Title and Badge */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-base sm:text-lg shadow-sm shrink-0">
            <span>P</span>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 tracking-tight leading-tight">
                Informe PISA · Histórico 2000–2025
              </h1>
              <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                España, CC.AA. y Países OCDE
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 line-clamp-1 sm:line-clamp-none">
              Evolución comparativa: Matemáticas, Lectura y Ciencias en comunidades y contexto internacional ({selectedAreaCount} de 3 áreas seleccionadas)
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end flex-wrap">
          <button
            onClick={onOpenDataModal}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-medium rounded-lg text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 transition-colors cursor-pointer"
            title="Ver tabla histórica completa y exportar datos"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Datos & CSV</span>
          </button>

          {/* Functional Share Button replacing GitHub Pages button */}
          <button
            onClick={onOpenShareModal}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-semibold rounded-lg text-indigo-700 bg-indigo-50 hover:bg-indigo-100 active:bg-indigo-200 border border-indigo-200 transition-colors cursor-pointer"
            title="Compartir esta web en redes sociales (WhatsApp, LinkedIn, X, Telegram) o copiar enlace"
          >
            <Share2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Compartir</span>
          </button>

          <button
            onClick={onResetToDefault}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 sm:py-1.5 text-xs font-medium rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            title="Restablecer selección por defecto (España, OCDE, Castilla y León)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Restablecer</span>
          </button>
        </div>
      </div>
    </header>
  );
};
