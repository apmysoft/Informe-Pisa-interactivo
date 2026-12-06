import React, { useState } from 'react';
import { X, Download, FileSpreadsheet, FileCode, Check } from 'lucide-react';
import { GEOGRAPHIC_AREAS, PISA_YEARS, DISCIPLINE_CONFIGS, GENERAL_DATA_NOTES } from '../data/pisaData';
import { DisciplineId } from '../types/pisa';

interface DataTableModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAreaIds: string[];
  selectedDisciplines: DisciplineId[];
}

export const DataTableModal: React.FC<DataTableModalProps> = ({
  isOpen,
  onClose,
  selectedAreaIds,
  selectedDisciplines,
}) => {
  const [activeTabDiscipline, setActiveTabDiscipline] = useState<DisciplineId>('matematicas');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Number the areas that carry a caveat, in table order, for the footnotes
  const notedAreas = GEOGRAPHIC_AREAS.filter((area) => area.notes);
  const noteNumber = new Map(notedAreas.map((area, idx) => [area.id, idx + 1]));

  // Export as CSV
  const handleExportCSV = () => {
    const headers = ['Area_Geografica', 'Categoria', 'Disciplina', ...PISA_YEARS.map((y) => `PISA_${y}`), 'Notas'];
    const rows: string[] = [headers.join(',')];

    GEOGRAPHIC_AREAS.forEach((area) => {
      (['matematicas', 'lectura', 'ciencias'] as DisciplineId[]).forEach((disc) => {
        const scores = area.historicalScores[disc];
        const rowData = [
          `"${area.name}"`,
          area.category,
          disc,
          ...PISA_YEARS.map((y) => {
            const val = scores[y];
            return val !== null && val !== undefined ? val : '';
          }),
          `"${(area.notes ?? '').replace(/"/g, '""')}"`,
        ];
        rows.push(rowData.join(','));
      });
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(rows.join('\n'));
    const link = document.createElement('a');
    link.setAttribute('href', csvContent);
    link.setAttribute('download', `informe_pisa_historico_2000_2025.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Export as JSON
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(GEOGRAPHIC_AREAS, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `informe_pisa_historico_2000_2025.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-indigo-600" />
              <span>Tabla de Datos Históricos del Informe PISA (2000–2022)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Datos de los informes de la OCDE y del INEE. Una celda vacía indica que el área no participó por separado o que no hay dato oficial.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar CSV</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-white hover:bg-slate-900 transition-colors shadow-xs cursor-pointer"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors ml-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab switcher for discipline */}
        <div className="px-5 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {(['matematicas', 'lectura', 'ciencias'] as DisciplineId[]).map((discId) => {
              const cfg = DISCIPLINE_CONFIGS[discId];
              const isActive = activeTabDiscipline === discId;
              return (
                <button
                  key={discId}
                  onClick={() => setActiveTabDiscipline(discId)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: cfg.color }}
                  />
                  <span>{cfg.shortName}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs text-slate-500 hidden sm:inline">
            Total {GEOGRAPHIC_AREAS.length} territorios registrados
          </span>
        </div>

        {/* Data Table */}
        <div className="overflow-auto flex-1 p-5">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold bg-slate-50/80 sticky top-0">
                <th className="py-2.5 px-3">Área Geográfica</th>
                <th className="py-2.5 px-2">Categoría</th>
                {PISA_YEARS.map((year) => (
                  <th key={year} className="py-2.5 px-2 text-right">
                    {year}
                  </th>
                ))}
                <th className="py-2.5 px-3 text-right">Evolución (2000–2025)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {GEOGRAPHIC_AREAS.map((area) => {
                const isSelected = selectedAreaIds.includes(area.id);
                const scores = area.historicalScores[activeTabDiscipline];

                // Calculate delta between first available score and 2025 (or latest available)
                const validYears = PISA_YEARS.filter((y) => scores[y] !== null && scores[y] !== undefined);
                const firstVal = validYears.length > 0 ? scores[validYears[0]] : null;
                const lastVal = validYears.length > 0 ? scores[validYears[validYears.length - 1]] : null;
                const delta = firstVal !== null && lastVal !== null && validYears.length > 1 ? lastVal - firstVal : null;

                const categoryLabel =
                  area.category === 'referencia'
                    ? 'Referencia'
                    : area.category === 'pais'
                    ? 'País'
                    : 'CC.AA.';

                return (
                  <tr
                    key={area.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? 'bg-indigo-50/40 font-medium' : ''
                    }`}
                  >
                    <td className="py-2 px-3 flex items-center gap-2">
                      {isSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 inline-block" />
                      )}
                      <span className="text-slate-900 font-semibold">{area.name}</span>
                      {noteNumber.has(area.id) && (
                        <a
                          href={`#nota-${area.id}`}
                          className="text-amber-700 font-bold text-[10px] hover:underline"
                          aria-label={`Ver nota ${noteNumber.get(area.id)} sobre ${area.name}`}
                        >
                          <sup>{noteNumber.get(area.id)}</sup>
                        </a>
                      )}
                    </td>
                    <td className="py-2 px-2 text-slate-400 capitalize">
                      {categoryLabel}
                    </td>

                    {PISA_YEARS.map((year) => {
                      const val = scores[year];
                      return (
                        <td
                          key={year}
                          className={`py-2 px-2 text-right font-mono ${
                            val === null || val === undefined
                              ? 'text-slate-300'
                              : val >= 500
                              ? 'text-slate-900 font-bold'
                              : 'text-slate-700'
                          }`}
                        >
                          {val !== null && val !== undefined ? val : '—'}
                        </td>
                      );
                    })}

                    <td className="py-2 px-3 text-right font-mono">
                      {delta !== null ? (
                        <span
                          className={`font-semibold ${
                            delta > 0
                              ? 'text-emerald-700'
                              : delta < 0
                              ? 'text-red-600'
                              : 'text-slate-500'
                          }`}
                        >
                          {delta > 0 ? `+${delta}` : delta}
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <section aria-labelledby="notas-tabla-titulo" className="mt-5 text-[11px] text-slate-600">
            <h4 id="notas-tabla-titulo" className="font-bold text-slate-900 mb-2">
              Notas sobre los datos
            </h4>
            <ol className="space-y-1 leading-relaxed">
              {notedAreas.map((area) => (
                <li key={area.id} id={`nota-${area.id}`} className="scroll-mt-4">
                  <span className="font-mono text-amber-700 font-bold mr-1">{noteNumber.get(area.id)}.</span>
                  <strong className="text-slate-900">{area.name}:</strong> {area.notes}
                </li>
              ))}
            </ol>
            <ul className="mt-2 space-y-1 leading-relaxed">
              {GENERAL_DATA_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
          <span>Fuente: Informes PISA OCDE & Ministerio de Educación y Formación Profesional (INEE).</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
