/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DisciplineId } from './types/pisa';
import { Header } from './components/Header';
import { DisciplineSelector } from './components/DisciplineSelector';
import { AreaSelector } from './components/AreaSelector';
import { PisaChart } from './components/PisaChart';
import { TrendAnalysisPanel } from './components/TrendAnalysisPanel';
import { KeyInsightsSummary } from './components/KeyInsightsSummary';
import { DataTableModal } from './components/DataTableModal';
import { ShareModal } from './components/ShareModal';
import {
  Share2,
  Download,
  Copy,
  Check,
  Send,
  ExternalLink
} from 'lucide-react';

export default function App() {
  // Selected disciplines
  const [selectedDisciplines, setSelectedDisciplines] = useState<DisciplineId[]>([
    'matematicas',
    'lectura',
    'ciencias',
  ]);

  // Max 3 geographic areas / countries
  const [selectedAreaIds, setSelectedAreaIds] = useState<string[]>([
    'espana',
    'ocde',
    'castilla_leon',
  ]);

  const [isDataModalOpen, setIsDataModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [footerCopied, setFooterCopied] = useState(false);

  // Toggle discipline (minimum 1)
  const handleToggleDiscipline = (disciplineId: DisciplineId) => {
    setSelectedDisciplines((prev) => {
      if (prev.includes(disciplineId)) {
        if (prev.length <= 1) return prev;
        return prev.filter((d) => d !== disciplineId);
      } else {
        return [...prev, disciplineId];
      }
    });
  };

  const handleSelectAllDisciplines = () => {
    setSelectedDisciplines(['matematicas', 'lectura', 'ciencias']);
  };

  const handleSelectOnlyDiscipline = (disciplineId: DisciplineId) => {
    setSelectedDisciplines([disciplineId]);
  };

  // Toggle area or country (hard limit of 3)
  const handleToggleArea = (areaId: string) => {
    setSelectedAreaIds((prev) => {
      if (prev.includes(areaId)) {
        return prev.filter((id) => id !== areaId);
      } else {
        if (prev.length >= 3) {
          return prev; // Respect hard limit of 3
        }
        return [...prev, areaId];
      }
    });
  };

  const handleRemoveArea = (areaId: string) => {
    setSelectedAreaIds((prev) => prev.filter((id) => id !== areaId));
  };

  const handleResetToDefault = () => {
    setSelectedDisciplines(['matematicas', 'lectura', 'ciencias']);
    setSelectedAreaIds(['espana', 'ocde', 'castilla_leon']);
  };

  const handleFooterCopy = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : 'https://apmysoft.github.io/Informe-Pisa-interactivo/';
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setFooterCopied(true);
        setTimeout(() => setFooterCopied(false), 2200);
      }
    } catch {
      setFooterCopied(true);
      setTimeout(() => setFooterCopied(false), 2200);
    }
  };

  const pageUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
  const shareTitle = encodeURIComponent('Informe PISA España & Países OCDE (2000–2025) · Plataforma Histórica Interactiva');

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Header with Share Button */}
      <Header
        onResetToDefault={handleResetToDefault}
        onOpenDataModal={() => setIsDataModalOpen(true)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        selectedAreaCount={selectedAreaIds.length}
      />

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Top Control Grid: Disciplines + Geographic Areas & Countries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-4">
            <DisciplineSelector
              selectedDisciplines={selectedDisciplines}
              onToggleDiscipline={handleToggleDiscipline}
              onSelectAll={handleSelectAllDisciplines}
              onSelectOnly={handleSelectOnlyDiscipline}
            />
          </div>

          <div className="lg:col-span-8">
            <AreaSelector
              selectedAreaIds={selectedAreaIds}
              onToggleArea={handleToggleArea}
              onRemoveArea={handleRemoveArea}
            />
          </div>
        </div>

        {/* Primary Interactive Chart with Dynamic Y-Scale & Fine Muted Continuous Trendlines */}
        <PisaChart
          selectedAreaIds={selectedAreaIds}
          selectedDisciplines={selectedDisciplines}
        />

        {/* Statistical Trend Analysis Panel */}
        <TrendAnalysisPanel
          selectedAreaIds={selectedAreaIds}
          selectedDisciplines={selectedDisciplines}
        />

        {/* Key Insights & Educational Context */}
        <KeyInsightsSummary />
      </main>

      {/* Coherent, Professional Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8 pt-8 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 border-b border-slate-100">
            {/* Column 1: Platform identity & purpose (5 cols) */}
            <div className="md:col-span-5 space-y-2.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  P
                </div>
                <span className="font-bold text-slate-900 text-sm tracking-tight">
                  Informe PISA (2000–2025)
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-md">
                Plataforma interactiva de análisis comparativo del rendimiento educativo en Matemáticas, Comprensión Lectora y Ciencias. Datos armonizados de las Comunidades Autónomas de España y de los principales países de la OCDE.
              </p>
              <div className="text-[11px] text-slate-400">
                Fuentes: INEE (Ministerio de Educación, Formación Profesional y Deportes) y Organización para la Cooperación y el Desarrollo Económicos (OCDE).
              </div>
            </div>

            {/* Column 2: Developer attribution & LinkedIn (4 cols) */}
            <div className="md:col-span-4 space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Desarrollo del Proyecto
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  Antonio Madrazo Yáñez
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ingeniería de software, analítica de datos y desarrollo web.
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/antoniomadrazo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0077b5] text-white hover:bg-[#005f93] transition-colors text-xs font-semibold shadow-2xs group"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>Conectar en LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-80 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Column 3: Functional Share & Data Actions (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Compartir Plataforma
              </div>

              {/* Direct Social Share Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                {/* WhatsApp */}
                <a
                  href={`https://api.whatsapp.com/send?text=${shareTitle}%20${pageUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-transform hover:scale-105 shadow-2xs"
                  title="Compartir por WhatsApp"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.825z" />
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.434 5.176L2 22l4.954-1.398C8.423 21.492 10.155 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.636 0-3.15-.494-4.423-1.341l-.317-.212-2.937.829.805-2.846-.226-.334C3.96 14.99 3.8 13.526 3.8 12c0-4.521 3.679-8.2 8.2-8.2s8.2 3.679 8.2 8.2-3.679 8.2-8.2 8.2z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-[#0077b5] hover:bg-[#005f93] text-white flex items-center justify-center transition-transform hover:scale-105 shadow-2xs"
                  title="Compartir en LinkedIn"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* X (Twitter) */}
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${pageUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-black hover:bg-slate-800 text-white flex items-center justify-center transition-transform hover:scale-105 shadow-2xs"
                  title="Compartir en X (Twitter)"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Telegram */}
                <a
                  href={`https://t.me/share/url?url=${pageUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-[#229ED9] hover:bg-[#1c8ec4] text-white flex items-center justify-center transition-transform hover:scale-105 shadow-2xs"
                  title="Compartir en Telegram"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                </a>

                {/* Copy Link Button */}
                <button
                  onClick={handleFooterCopy}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all shadow-2xs cursor-pointer ${
                    footerCopied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  title="Copiar enlace directo"
                >
                  {footerCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-1.5 pt-1">
                <button
                  onClick={() => setIsShareModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors text-xs font-medium cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Más opciones de compartir</span>
                </button>

                <button
                  onClick={() => setIsDataModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors text-xs font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar datos CSV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Sub-footer */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div>
              <span>Informe PISA España & Países OCDE (2000–2025) · Acceso Abierto.</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <span>Desarrollado con dedicación por</span>
              <a
                href="https://www.linkedin.com/in/antoniomadrazo/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-600 hover:text-indigo-600 underline"
              >
                Antonio Madrazo Yáñez
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <DataTableModal
        isOpen={isDataModalOpen}
        onClose={() => setIsDataModalOpen(false)}
        selectedAreaIds={selectedAreaIds}
        selectedDisciplines={selectedDisciplines}
      />

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
