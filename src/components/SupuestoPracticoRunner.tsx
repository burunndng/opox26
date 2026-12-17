import React, { useState } from 'react';
import { SUPUESTOS_PRACTICOS } from '../data/supuestosPracticos.ts';
import type { CaseVignette } from '../types.ts';

export function SupuestoPracticoRunner({
  onExit,
  start,
  extraCase,
}: {
  extraCase?: CaseVignette;
  onExit: () => void;
  start: (c: CaseVignette, deferred: boolean) => void;
}) {
  const [deferred, setDeferred] = useState(false);
  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-12">
      <button className="practice-link" onClick={onExit}>
        ← Volver a estudiar
      </button>
      <h1 className="font-legal-serif">Supuestos prácticos</h1>
      <p className="text-slate-300">
        Consulta el expediente durante la resolución. Las preguntas con fallos o dudas volverán en los
        repasos.
      </p>
      <div className="flex gap-2 flex-wrap">
        <button className="practice-secondary" aria-pressed={!deferred} onClick={() => setDeferred(false)}>
          Corregir tras cada respuesta
        </button>
        <button className="practice-secondary" aria-pressed={deferred} onClick={() => setDeferred(true)}>
          Corregir al final
        </button>
      </div>
      {[...SUPUESTOS_PRACTICOS, ...(extraCase ? [extraCase] : [])].map((c) => (
        <article key={c.id} className="practice-panel">
          <h2>{c.title}</h2>
          <p className="text-slate-300">
            {c.questions.length} preguntas · {c.time_budget_minutes} min orientativos · +1 / −0,25
          </p>
          <button className="practice-primary" onClick={() => start(c, deferred)}>
            Resolver supuesto
          </button>
        </article>
      ))}
    </div>
  );
}
