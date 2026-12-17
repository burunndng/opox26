import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Pause } from 'lucide-react';
import { api } from '../api.ts';
import { caseByQuestion } from '../data/caseQuestions.ts';
import type { ActivityAttempt, Item, PracticeRequest, CaseVignette } from '../types.ts';
import { examOptions } from '../utils/practice.ts';
import {
  afterAnswer,
  answerFor,
  savePractice,
  score,
  type PracticeSession,
} from '../utils/practiceSession.ts';
import { trapLabelEs } from '../utils/trapLabels.ts';

function Correction({ item, answer }: { item: Item; answer: Partial<ActivityAttempt> }) {
  const key = item.options!.find((o) => o.is_correct)!;
  const picked = item.options!.find((o) => o.id === answer.selected_option);
  const condition =
    picked?.condition_if_correct || (picked && item.condition_if_distractor_correct?.[picked.id]);
  const rule = item.rule_statement || item.why_correct || item.corrective_rule;
  const explain = (id: string) =>
    (item.options!.find((o) => o.id === id)?.explanation || item.distractor_analysis?.[id] || '').replace(
      /^Incorrecta? \([a-z_]+\):\s*/,
      '',
    );
  return (
    <section className="space-y-4 text-sm leading-relaxed">
      <p className={answer.correct ? 'text-emerald-400 font-semibold' : 'text-amber-300 font-semibold'}>
        {answer.correct
          ? answer.used_hint
            ? 'Acierto con pista'
            : answer.confidence! < 2
              ? 'Acierto con dudas'
              : 'Correcta'
          : picked
            ? answer.confidence === 3
              ? 'Fallo con confianza alta'
              : 'Incorrecta'
            : 'En blanco'}
      </p>
      {answer.generated_answer_before_options && (
        <p className="text-slate-300">Antes de ver las opciones · {answer.generated_answer_before_options}</p>
      )}
      {picked && !answer.correct && <p className="text-slate-300">Tu respuesta · {picked.text}</p>}
      <div>
        <strong className="text-emerald-400">Respuesta correcta</strong>
        <p className="text-base font-medium mt-1">{key.text}</p>
      </div>
      <div className="border-l-2 border-indigo-400 pl-4">
        <strong>Regla que debes recordar</strong>
        <p>{rule}</p>
        <p className="text-slate-400 mt-1">{item.legal_basis}</p>
        {item.figure_status === 'ESTIMATED_LPGE' && (
          <p className="text-amber-300">Cuantía estimada pendiente de actualización.</p>
        )}
      </div>
      {picked && !answer.correct && (
        <div>
          <strong>Por qué has fallado</strong>
          <p>{explain(picked.id) || trapLabelEs(picked.trap_type) || item.corrective_rule}</p>
          {condition && !condition.startsWith('Para valorar esta alternativa') && condition !== rule && (
            <p className="mt-2">
              <strong>Qué cambiaría la respuesta</strong> · {condition}
            </p>
          )}
        </div>
      )}
      <details className="text-slate-300">
        <summary className="cursor-pointer py-2 text-indigo-300">Ver todas las alternativas</summary>
        {item.options!.map((o) => (
          <div key={o.id} className="py-2 border-t border-[#20293a]">
            <p className={o.is_correct ? 'text-emerald-400' : 'font-medium'}>{o.text}</p>
            <p className="text-slate-400">{explain(o.id)}</p>
          </div>
        ))}
        {item.why_correct !== rule && <p>{item.why_correct}</p>}
      </details>
    </section>
  );
}

type Props = {
  initial: PracticeSession;
  extraCase?: CaseVignette;
  bank: Map<string, Item>;
  exit: () => void;
  launch: (req: PracticeRequest, previous?: PracticeSession) => Promise<void>;
  onBusy: (busy: boolean) => void;
};

export function PracticeRunner({ initial, bank, exit, launch, onBusy, extraCase }: Props) {
  const [s, set] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [warning, setWarning] = useState(false);
  const [now, setNow] = useState(Date.now);
  const busy = useRef(false);
  const started = useRef(Date.now());
  const focus = useRef<HTMLHeadingElement>(null);
  const confidenceRow = useRef<HTMLDivElement>(null);
  const entry = s.queue[s.index];
  const item = bank.get(entry?.id);
  const family = extraCase && s.caseId === extraCase.id ? extraCase : undefined;
  const dossier = family ?? caseByQuestion.get(entry?.id);
  const options = item ? examOptions(item, entry.encounter) : [];
  const first = s.log.filter((a) => a.context !== 'reinforcement');
  const repeats = s.log.filter((a) => a.context === 'reinforcement');
  const result = score(first);
  const done = s.index >= s.queue.length;
  const selected = options.find((o) => o.id === s.selected);
  const hidden = !s.feedback && s.covered && s.generated === undefined;
  const timer = Math.max(0, Math.ceil(((s.deadline ?? now) - now) / 1000));

  function update(next: PracticeSession) {
    try {
      savePractice(next);
    } catch {
      setWarning(true);
    }
    set(next);
  }
  useEffect(() => {
    if (!initial.deadline || done) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [initial.deadline, done]);
  useLayoutEffect(() => {
    focus.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [s.index, s.feedback, done]);
  useLayoutEffect(() => {
    if (s.selected && !s.pending) confidenceRow.current?.scrollIntoView({ block: 'nearest' });
  }, [s.selected, s.pending]);
  useEffect(() => {
    started.current = Date.now();
  }, [s.index]);

  async function submit(level: ActivityAttempt['confidence'], blank = false) {
    if (!item || busy.current || s.feedback || (!blank && !selected && !s.pending)) return;
    busy.current = true;
    setSaving(true);
    onBusy(true);
    const attempt =
      s.pending ??
      answerFor(blank ? { ...s, selected: undefined } : s, item, level, Date.now() - started.current);
    update({ ...s, pending: attempt });
    try {
      await api.recordAttempt(attempt);
      update(afterAnswer(s, attempt));
    } catch {
      /* The same stable attempt ID remains available for retry, including after reload. */
    } finally {
      busy.current = false;
      setSaving(false);
      onBusy(false);
    }
  }
  const advance = () => update({ ...s, index: s.index + 1, feedback: false });
  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if (
        busy.current ||
        s.pending ||
        done ||
        e.repeat ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        document.querySelector('[aria-modal="true"]') ||
        (e.target as HTMLElement)?.matches('input,textarea,select')
      )
        return;
      if (!s.feedback && !selected && !s.caseId && e.key.toLowerCase() === 'h') update({ ...s, hint: true });
      if (hidden && e.key === ' ') {
        e.preventDefault();
        update({ ...s, generated: '' });
        return;
      }
      if (e.key === 'Escape') {
        if (selected) update({ ...s, selected: undefined });
        else exit();
        return;
      }
      if (s.feedback) {
        if ((e.key === ' ' || e.key === 'Enter') && !(e.target as HTMLElement)?.matches('button,summary')) {
          e.preventDefault();
          advance();
        }
      } else if (selected && /^[0-3]$/.test(e.key)) {
        e.preventDefault();
        void submit(Number(e.key) as ActivityAttempt['confidence']);
      } else if (!selected && !hidden && /^[1-4]$/.test(e.key)) {
        e.preventDefault();
        update({ ...s, selected: options[Number(e.key) - 1].id });
      } else if (!selected && ['b', 'B', '0'].includes(e.key)) void submit(0, true);
    }
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  });

  if (done) {
    const weak = first.filter((a) => !a.correct || a.used_hint || a.confidence! < 2);
    const retry = weak.map((a) => a.item_id!);
    return (
      <div className="practice-panel max-w-3xl mx-auto">
        <h1 tabIndex={-1} ref={focus}>
          Resultado de la tanda
        </h1>
        <p className="text-slate-400">{s.title}</p>
        {s.caseId && (
          <details>
            <summary className="practice-link cursor-pointer">Consultar expediente</summary>
            {(family ?? caseByQuestion.get(s.queue[0].id))?.dossier_paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </details>
        )}
        <p className="text-3xl font-semibold tabular-nums">
          {result.net.toFixed(2).replace('.', ',')} / {first.length} netas
        </p>
        <p>
          {result.correct} aciertos · {result.wrong} fallos · {result.blanks} en blanco
        </p>
        {s.caseId && (
          <p>
            Estimación lineal de práctica · {((Math.max(0, result.net) * 50) / first.length).toFixed(1)} / 50.
            La nota oficial depende del baremo del tribunal.
          </p>
        )}
        {repeats.length > 0 && (
          <p>
            Refuerzo · {score(repeats).correct} de {repeats.length} correctas. Se conserva la nota inicial.
          </p>
        )}
        {weak.length > 0 && (
          <p className="text-amber-300">{weak.length} preguntas para repasar por fallo, duda o pista.</p>
        )}
        <div className="flex flex-wrap gap-3">
          {s.waiting.length > 0 && (
            <button
              className="practice-primary"
              onClick={() =>
                update({
                  ...s,
                  queue: [...s.queue, ...s.waiting],
                  waiting: [],
                })
              }
            >
              Completar refuerzo ({s.waiting.length})
            </button>
          )}
          {retry.length > 0 && (
            <button
              className="practice-secondary"
              onClick={() => launch({ kind: 'topic', itemIds: retry, limit: 0 }, s)}
            >
              Repetir fallos y dudas
            </button>
          )}
          {!s.caseId && (
            <button className="practice-primary" onClick={() => launch(s.request, s)}>
              Otra tanda
            </button>
          )}
          <button
            className="practice-secondary"
            onClick={() => {
              savePractice(s, true);
              exit();
            }}
          >
            Terminar
          </button>
        </div>
        {first.map((a, n) => {
          const q = bank.get(a.item_id!)!;
          return (
            <details key={n} className="border-t border-[#20293a] pt-3" open={s.deferred && !a.correct}>
              <summary className="cursor-pointer mb-3">
                {n + 1}. {a.correct ? '✓' : '×'} {family?.questions[n]?.stem ?? q.stem}
              </summary>
              <Correction item={q} answer={a} />
            </details>
          );
        })}
      </div>
    );
  }
  if (!item) return <button onClick={exit}>Pregunta no disponible. Volver al temario</button>;
  return (
    <div className="max-w-3xl mx-auto space-y-4 pb-20">
      <header className="flex gap-3 justify-between items-center flex-wrap text-sm">
        <button className="practice-secondary" disabled={saving} onClick={exit}>
          <Pause size={15} /> Pausar
        </button>
        <span>
          {entry.repeat
            ? 'Refuerzo'
            : 'Pregunta ' +
              (first.length + (s.feedback ? 0 : 1)) +
              ' de ' +
              s.queue.filter((e) => !e.repeat).length}
        </span>
        {s.deadline && (
          <span>
            {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}
          </span>
        )}
        {!s.deferred && (
          <span className="tabular-nums">{result.net.toFixed(2).replace('.', ',')} netas · +1 / −0,25</span>
        )}
      </header>
      {warning && (
        <p role="alert">
          No se pudo guardar la pausa en este navegador. Las respuestas se guardan por separado.
        </p>
      )}
      {dossier && (
        <details open className="practice-panel text-sm" key={dossier.id}>
          <summary className="cursor-pointer font-semibold">Expediente · {dossier.dossier_title}</summary>
          {dossier.dossier_paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </details>
      )}
      <article className="practice-panel">
        <h1 ref={focus} tabIndex={-1} className="text-xl sm:text-2xl leading-snug font-legal-serif">
          {family?.questions[s.index]?.stem ?? item.stem}
        </h1>
        {s.pending ? (
          <div role="status">
            {saving ? (
              'Guardando…'
            ) : (
              <>
                <p>No se pudo confirmar la respuesta. Puedes volver a enviarla sin duplicar el intento.</p>
                <button className="practice-primary mt-3" onClick={() => submit(0)}>
                  Reintentar guardado
                </button>
              </>
            )}
          </div>
        ) : s.feedback ? (
          <>
            <Correction key={s.index} item={item} answer={s.log.at(-1)!} />
            <button className="practice-primary w-full" onClick={advance}>
              {s.index + 1 < s.queue.length ? 'Siguiente' : 'Ver resultado'} <ArrowRight size={17} />
            </button>
          </>
        ) : (
          <>
            {hidden ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  update({ ...s, generated: String(new FormData(e.currentTarget).get('recall') || '') });
                }}
              >
                <label className="block">
                  Recuerda la regla antes de ver las opciones
                  <input
                    name="recall"
                    className="block w-full my-3 p-3 rounded bg-[#0c0f17]"
                    placeholder="Respuesta opcional"
                  />
                </label>
                <button className="practice-secondary">Mostrar opciones</button>
              </form>
            ) : (
              <div className="grid gap-3">
                {options.map((o, n) => (
                  <button
                    key={o.id}
                    className="practice-option"
                    aria-pressed={s.selected === o.id}
                    onClick={() => update({ ...s, selected: o.id })}
                  >
                    <span className="font-mono text-indigo-300">{'ABCD'[n]}</span>
                    <span>{o.text}</span>
                    {o.id === s.selected && <Check size={18} />}
                  </button>
                ))}
              </div>
            )}
            {s.hint && <p className="text-amber-300">Pista · {item.legal_basis}</p>}
            {selected ? (
              <div ref={confidenceRow} className="space-y-2" aria-live="polite">
                <p className="font-medium">Confirma tu respuesta con el nivel de confianza</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Azar', 'Duda', 'Probable', 'Seguro'].map((l, n) => (
                    <button
                      key={l}
                      className="practice-secondary"
                      onClick={() => submit(n as ActivityAttempt['confidence'])}
                    >
                      {n} · {l}
                    </button>
                  ))}
                </div>
                <button className="practice-link" onClick={() => update({ ...s, selected: undefined })}>
                  Cambiar respuesta
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button className="practice-secondary" onClick={() => submit(0, true)}>
                  Dejar en blanco · 0
                </button>
                {!s.caseId && (
                  <button className="practice-link" onClick={() => update({ ...s, hint: true })}>
                    Pedir pista
                  </button>
                )}
                {!s.caseId && (
                  <button
                    className="practice-link"
                    aria-pressed={!!s.covered}
                    onClick={() => update({ ...s, covered: !s.covered, generated: undefined })}
                  >
                    {s.covered ? 'Desactivar recuerdo previo' : 'Ocultar opciones para recordar'}
                  </button>
                )}
              </div>
            )}
            <p className="text-xs text-slate-400 hidden sm:block">
              1–4 elegir · 0–3 confirmar confianza · B en blanco · Esc pausar
            </p>
          </>
        )}
      </article>
    </div>
  );
}
