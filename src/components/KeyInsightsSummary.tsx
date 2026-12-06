import React from 'react';
import { GraduationCap, Globe } from 'lucide-react';

export const KeyInsightsSummary: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <GraduationCap className="w-5 h-5 text-slate-800" />
        <h3 className="text-sm font-bold text-slate-900">
          Claves Metodológicas e Históricas del Informe PISA (2000–2025)
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
          <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>Escala PISA (Media 500)</span>
          </div>
          <p className="text-slate-600 leading-relaxed text-[11px]">
            Fijada con media 500 y desviación típica 100 en la OCDE. En la práctica estadística, una brecha de <strong className="text-slate-800">20 a 30 puntos</strong> equivale aproximadamente a un curso escolar completo de aprendizaje formal.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
          <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-600" />
            <span>Referentes Globales OCDE</span>
          </div>
          <p className="text-slate-600 leading-relaxed text-[11px]">
            Singapur está entre los primeros del mundo en todas las competencias (563 en matemáticas en 2025). Japón, Corea y Estonia encabezan la OCDE, y Estonia e Irlanda son los mejores referentes de la Unión Europea.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
          <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            <span>Pandemia y PISA 2025</span>
          </div>
          <p className="text-slate-600 leading-relaxed text-[11px]">
            En 2022 la OCDE cayó 15 puntos en matemáticas y España, 8. En 2025 España marca mínimos de la serie: 457 en matemáticas, 451 en lectura y 477 en ciencias, por debajo de la media OCDE en las tres.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
          <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Dispersión Territorial en España</span>
          </div>
          <p className="text-slate-600 leading-relaxed text-[11px]">
            En 2025, entre Madrid (477 en matemáticas) y la Comunitat Valenciana (435) hay más de 40 puntos, sin contar Ceuta y Melilla. Cataluña no tiene dato comparable en 2025 por su alta tasa de alumnado excluido.
          </p>
        </div>
      </div>
    </div>
  );
};
