import React from 'react';
import { DisciplineId } from '../types/pisa';
import { DISCIPLINE_CONFIGS } from '../data/pisaData';
import { BookOpen, Calculator, FlaskConical, Check } from 'lucide-react';

interface DisciplineSelectorProps {
  selectedDisciplines: DisciplineId[];
  onToggleDiscipline: (disciplineId: DisciplineId) => void;
  onSelectAll: () => void;
  onSelectOnly: (disciplineId: DisciplineId) => void;
}

export const DisciplineSelector: React.FC<DisciplineSelectorProps> = ({
  selectedDisciplines,
  onToggleDiscipline,
  onSelectAll,
  onSelectOnly,
}) => {
  const disciplineList: DisciplineId[] = ['matematicas', 'lectura', 'ciencias'];

  const getIcon = (id: DisciplineId) => {
    switch (id) {
      case 'matematicas':
        return <Calculator className="w-4 h-4" />;
      case 'lectura':
        return <BookOpen className="w-4 h-4" />;
      case 'ciencias':
        return <FlaskConical className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <span>Disciplinas Evaluadas</span>
            <span className="text-xs font-normal text-slate-500">
              ({selectedDisciplines.length}/3 activas)
            </span>
          </h2>
          <p className="text-xs text-slate-500">
            El color de la línea y de los puntos representa de forma coherente la disciplina en todo el gráfico.
          </p>
        </div>

        <button
          onClick={onSelectAll}
          disabled={selectedDisciplines.length === 3}
          className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors ${
            selectedDisciplines.length === 3
              ? 'text-slate-400 bg-slate-50 cursor-not-allowed'
              : 'text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer'
          }`}
        >
          Ver todas
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
        {disciplineList.map((id) => {
          const config = DISCIPLINE_CONFIGS[id];
          const isSelected = selectedDisciplines.includes(id);

          return (
            <div
              key={id}
              className={`relative rounded-lg border transition-all p-3 flex flex-col justify-between ${
                isSelected
                  ? 'border-slate-300 bg-slate-50/70 shadow-xs ring-1 ring-slate-200'
                  : 'border-slate-200 bg-white opacity-60 hover:opacity-90'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onToggleDiscipline(id)}
                  className="flex items-center gap-2.5 text-left flex-1 cursor-pointer"
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 shadow-xs"
                    style={{ backgroundColor: config.color }}
                  >
                    {getIcon(id)}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span>{config.shortName}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-white shadow-xs inline-block"
                        style={{ backgroundColor: config.color }}
                        title={`Color asignado: ${config.color}`}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500 leading-tight line-clamp-1">
                      {config.name}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleDiscipline(id)}
                  aria-label={`Activar o desactivar ${config.shortName}`}
                  className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'border-slate-300 bg-white hover:border-slate-400'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
                <button
                  type="button"
                  onClick={() => onSelectOnly(id)}
                  className="text-slate-500 hover:text-slate-900 hover:underline cursor-pointer"
                >
                  Solo {config.shortName}
                </button>
                <span className="text-slate-400 font-mono text-[10px]">
                  {config.color}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
