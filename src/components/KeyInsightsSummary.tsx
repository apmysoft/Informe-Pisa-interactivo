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
            Singapur lidera mundialmente (&gt;560 pts), Japón y Corea del Sur encabezan la OCDE en ciencias, mientras que Estonia e Irlanda se sitúan como los mejores referentes de la Unión Europea en ciencias y comprensión lectora.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
          <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            <span>Impacto y Resiliencia 2022</span>
          </div>
          <p className="text-slate-600 leading-relaxed text-[11px]">
            La edición post-pandemia registró una caída generalizada en la OCDE (-15 pts en Matemáticas). España amortiguó el retroceso (-8 pts en matemáticas), aunque persistieron contrastes entre comunidades.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
          <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Dispersión Territorial en España</span>
          </div>
          <p className="text-slate-600 leading-relaxed text-[11px]">
            La diferencia entre la comunidad de mayor puntuación (Castilla y León con ~500-506 pts) y las de menor rendimiento supera los 40 puntos, distancia similar a dos cursos lectivos dentro del sistema educativo español.
          </p>
        </div>
      </div>
    </div>
  );
};
