import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Scale,
  XCircle,
} from 'lucide-react';
import type { CaseVignette, ConfidenceLevel } from '../types.ts';
import { SUPUESTOS_PRACTICOS } from '../data/supuestosPracticos.ts';

interface SupuestoPracticoRunnerProps {
  onExit: () => void;
}

interface CaseAnswerRecord {
  questionId: string;
  selectedOptionId: string | null; // null = blanco (0 pts)
  correct: boolean;
  blank: boolean;
  confidence: ConfidenceLevel;
}

const PENALTY = 0.25; // Oficial Seguridad Social C1 (+1 / -0,25 / 0)

export const SupuestoPracticoRunner: React.FC<SupuestoPracticoRunnerProps> = ({ onExit }) => {
  const [selectedCase, setSelectedCase] = useState<CaseVignette | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [stage, setStage] = useState<'answering' | 'confidence' | 'feedback'>('answering');
  const [pickedOptionId, setPickedOptionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<CaseAnswerRecord[]>([]);
  const [dossierOpenMobile, setDossierOpenMobile] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [finished, setFinished] = useState(false);

  const startCase = (vignette: CaseVignette) => {
    setSelectedCase(vignette);
    setQIndex(0);
    setStage('answering');
    setPickedOptionId(null);
    setAnswers([]);
    setSecondsLeft(vignette.time_budget_minutes * 60);
    setFinished(false);
    setDossierOpenMobile(true);
  };

  useEffect(() => {
    if (!selectedCase || finished) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [selectedCase, finished]);

  const stats = useMemo(() => {
    const correct = answers.filter((a) => a.correct).length;
    const blanks = answers.filter((a) => a.blank).length;
    const errors = answers.length - correct - blanks;
    const net = Math.max(0, correct - errors * PENALTY);
    const maxPts = selectedCase?.questions.length ?? 10;
    const scaled50 = maxPts > 0 ? (net / maxPts) * 50 : 0;
    return { correct, blanks, errors, net, maxPts, scaled50, passed: scaled50 >= 25 };
  }, [answers, selectedCase]);

  const formatTimer = (s: number) => {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  };

  if (!selectedCase) {
    return (
      <div className="max-w-4xl mx-auto pb-16 space-y-6">
        <div className="flex items-center justify-between border-b border-[#20293a] pb-4">
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-1">
              OposiLab · Parte 2 del Ejercicio Único
            </div>
            <h1 className="text-2xl font-bold text-slate-100 font-legal-serif">
              Supuestos Prácticos (Seguridad Social)
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Entrena la segunda parte eliminatoria del examen C1 (50 % de la nota, mínimo 25/50):
              un expediente fáctico compartido visible en todo momento con preguntas encadenadas y
              baremo oficial (+1 / −0,25 / 0 en blanco).
            </p>
          </div>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-md bg-[#121722] border border-[#20293a] hover:border-slate-500 text-xs text-slate-300 transition min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {SUPUESTOS_PRACTICOS.map((c) => (
            <div
              key={c.id}
              className="bg-[#121722] border border-[#20293a] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-indigo-300">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{c.questions.length} preguntas encadenadas</span>
                  <span aria-hidden="true">·</span>
                  <span>{c.time_budget_minutes} min</span>
                  <span aria-hidden="true">·</span>
                  <span>Baremo −0,25</span>
                </div>
                <h2 className="text-base font-bold text-slate-100 font-legal-serif">{c.title}</h2>
                <p className="text-xs text-slate-400">{c.subtitle}</p>
                <p className="text-[11px] text-slate-400 font-mono">{c.legal_scope}</p>
              </div>
              <button
                type="button"
                onClick={() => startCase(c)}
                className="shrink-0 inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition min-h-[44px]"
              >
                <span>Resolver supuesto</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-3xl mx-auto pb-16 space-y-6">
        <div className="bg-[#121722] border border-[#20293a] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#20293a] pb-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Resultado · Parte 2 (Supuesto Práctico)
              </div>
              <h2 className="text-xl font-bold text-slate-100 font-legal-serif mt-1">
                {selectedCase.title}
              </h2>
            </div>
            <span
              className={`px-3 py-1.5 rounded-md font-mono text-xs font-bold border ${
                stats.passed
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                  : 'bg-rose-500/15 text-rose-300 border-rose-500/40'
              }`}
            >
              {stats.passed ? 'APTO (≥ 25/50)' : 'NO APTO (< 25/50)'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-[#0c0f17] border border-[#20293a] rounded-lg p-3">
              <div className="text-[11px] text-slate-400 font-mono">Nota Parte 2</div>
              <div className="text-2xl font-bold font-mono text-indigo-300 mt-1">
                {stats.scaled50.toFixed(1)}<span className="text-xs text-slate-400">/50</span>
              </div>
            </div>
            <div className="bg-[#0c0f17] border border-[#20293a] rounded-lg p-3">
              <div className="text-[11px] text-slate-400 font-mono">Aciertos</div>
              <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">{stats.correct}</div>
            </div>
            <div className="bg-[#0c0f17] border border-[#20293a] rounded-lg p-3">
              <div className="text-[11px] text-slate-400 font-mono">Fallos (−0,25)</div>
              <div className="text-2xl font-bold font-mono text-rose-400 mt-1">{stats.errors}</div>
            </div>
            <div className="bg-[#0c0f17] border border-[#20293a] rounded-lg p-3">
              <div className="text-[11px] text-slate-400 font-mono">En blanco (0)</div>
              <div className="text-2xl font-bold font-mono text-slate-300 mt-1">{stats.blanks}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Desglose por pregunta
            </h3>
            {selectedCase.questions.map((q, idx) => {
              const rec = answers[idx];
              return (
                <div
                  key={q.id}
                  className="p-3 rounded-lg bg-[#0c0f17] border border-[#20293a] flex items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-slate-200">
                      P{q.number}. {q.stem}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      <span className="font-mono text-indigo-300">{q.legal_basis}</span> · {q.corrective_rule}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[11px] px-2 py-0.5 rounded ${
                      rec?.blank
                        ? 'bg-slate-800 text-slate-300'
                        : rec?.correct
                        ? 'bg-emerald-950/60 text-emerald-300'
                        : 'bg-rose-950/60 text-rose-300'
                    }`}
                  >
                    {rec?.blank ? 'Blanco (0)' : rec?.correct ? '+1,00' : '−0,25'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => startCase(selectedCase)}
              className="px-4 py-2.5 rounded-md bg-[#182030] hover:bg-[#20293a] text-slate-200 text-xs font-semibold transition min-h-[44px]"
            >
              Repetir supuesto
            </button>
            <button
              type="button"
              onClick={() => setSelectedCase(null)}
              className="px-4 py-2.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition min-h-[44px]"
            >
              Elegir otro supuesto
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2.5 rounded-md border border-[#20293a] hover:border-slate-500 text-slate-300 text-xs font-semibold transition min-h-[44px]"
            >
              Volver a Estudiar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = selectedCase.questions[qIndex];
  const currentRecord = answers[qIndex];
  const correctOpt = currentQ.options.find((o) => o.is_correct);

  const handleSelectOption = (optionId: string) => {
    if (stage !== 'answering') return;
    setPickedOptionId(optionId);
    setStage('confidence');
  };

  const handleSubmitBlank = () => {
    if (stage !== 'answering') return;
    setPickedOptionId(null);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQ.id,
        selectedOptionId: null,
        correct: false,
        blank: true,
        confidence: 0,
      },
    ]);
    setStage('feedback');
  };

  const handleCommitConfidence = (conf: ConfidenceLevel) => {
    if (stage !== 'confidence' || !pickedOptionId) return;
    const isCorrect = pickedOptionId === correctOpt?.id;
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQ.id,
        selectedOptionId: pickedOptionId,
        correct: isCorrect,
        blank: false,
        confidence: conf,
      },
    ]);
    setStage('feedback');
  };

  const handleNext = () => {
    if (qIndex + 1 >= selectedCase.questions.length) {
      setFinished(true);
      return;
    }
    setQIndex((i) => i + 1);
    setPickedOptionId(null);
    setStage('answering');
  };

  return (
    <div className="max-w-7xl mx-auto pb-16 space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#20293a] pb-3">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setSelectedCase(null)}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-md bg-[#121722] border border-[#20293a] hover:border-slate-500 text-xs text-slate-300 transition min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Supuestos</span>
          </button>
          <div>
            <div className="text-[11px] font-mono text-indigo-300 uppercase tracking-wider">
              Pregunta {currentQ.number} de {selectedCase.questions.length} · Baremo −0,25
            </div>
            <h1 className="text-sm sm:text-base font-bold text-slate-100 font-legal-serif">
              {selectedCase.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-[#121722] border border-[#20293a] text-slate-200 tabular-nums">
            Neto: {stats.net.toFixed(2)}/{selectedCase.questions.length}
          </span>
          <span
            className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded border tabular-nums ${
              secondsLeft <= 120
                ? 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                : 'bg-[#121722] border-[#20293a] text-slate-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTimer(secondsLeft)}</span>
          </span>
        </div>
      </div>

      {/* Split Pane: Persistent Dossier (Left) + Active Question (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="lg:col-span-5 lg:sticky lg:top-20 bg-[#121722] border border-[#20293a] rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setDossierOpenMobile((o) => !o)}
            className="w-full px-4 py-3 flex items-center justify-between bg-[#182030]/60 border-b border-[#20293a] text-left"
          >
            <span className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-indigo-300 font-mono">
              <BookOpen className="w-4 h-4" />
              <span>{selectedCase.dossier_title}</span>
            </span>
            <span className="lg:hidden text-slate-400">
              {dossierOpenMobile ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          <div className={`${dossierOpenMobile ? 'block' : 'hidden lg:block'} p-4 space-y-3`}>
            <div className="grid grid-cols-1 gap-2">
              {selectedCase.key_facts.map((fact) => (
                <div
                  key={fact.label}
                  className="px-2.5 py-1.5 rounded bg-[#0c0f17] border border-[#20293a] text-[11px]"
                >
                  <strong className="text-indigo-300 font-mono">{fact.label}:</strong>{' '}
                  <span className="text-slate-300">{fact.value}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed border-t border-[#20293a] pt-3">
              {selectedCase.dossier_paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-7 bg-[#121722] border border-[#20293a] rounded-xl p-5 space-y-5">
          <h2 className="text-base sm:text-lg font-bold text-slate-100 font-legal-serif leading-snug">
            {currentQ.number}. {currentQ.stem}
          </h2>

          <div className="space-y-2.5">
            {currentQ.options.map((opt) => {
              const isSelected = pickedOptionId === opt.id;
              let style =
                'bg-[#0c0f17] border-[#20293a] hover:border-indigo-500/60 text-slate-200';
              if (stage === 'confidence' && isSelected) {
                style = 'bg-indigo-950/40 border-indigo-400 text-white';
              } else if (stage === 'feedback') {
                if (opt.is_correct) {
                  style = 'bg-emerald-950/40 border-emerald-500 text-emerald-100';
                } else if (isSelected) {
                  style = 'bg-rose-950/40 border-rose-500 text-rose-100';
                } else {
                  style = 'bg-[#0c0f17]/60 border-[#20293a] text-slate-400';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={stage !== 'answering'}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-3.5 rounded-lg border transition flex items-start space-x-3 ${style}`}
                >
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#182030] text-slate-300 shrink-0">
                    {opt.id}
                  </span>
                  <span className="text-sm leading-relaxed">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {stage === 'answering' && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleSubmitBlank}
                className="px-4 py-2 rounded-md border border-[#20293a] hover:border-slate-500 text-xs text-slate-300 transition min-h-[40px]"
              >
                Dejar en blanco (0 pts)
              </button>
            </div>
          )}

          {stage === 'confidence' && (
            <div className="p-4 rounded-lg bg-[#0c0f17] border border-indigo-500/40 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-200">
                  ¿Qué nivel de seguridad tienes en tu respuesta ({pickedOptionId})?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPickedOptionId(null);
                    setStage('answering');
                  }}
                  className="text-[11px] text-indigo-300 hover:underline"
                >
                  ← Cambiar respuesta
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {([
                  [0, '0 · Azar'],
                  [1, '1 · Duda'],
                  [2, '2 · Probable'],
                  [3, '3 · Seguro'],
                ] as Array<[ConfidenceLevel, string]>).map(([lvl, label]) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleCommitConfidence(lvl)}
                    className="py-2.5 px-3 rounded-md bg-[#182030] hover:bg-indigo-600 text-slate-100 text-xs font-semibold transition min-h-[44px]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {stage === 'feedback' && currentRecord && (
            <div className="space-y-4 border-t border-[#20293a] pt-4" aria-live="polite">
              <div
                className={`p-3.5 rounded-lg border flex items-center space-x-2.5 text-sm font-semibold ${
                  currentRecord.blank
                    ? 'bg-slate-900/70 border-slate-600 text-slate-200'
                    : currentRecord.correct
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                    : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                }`}
              >
                {currentRecord.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
                <span>
                  {currentRecord.blank
                    ? `Dejada en blanco (0,00 pts). Correcta: ${correctOpt?.id}.`
                    : currentRecord.correct
                    ? 'Correcto (+1,00 pt).'
                    : `Incorrecto (−0,25 pts). La respuesta correcta es ${correctOpt?.id}.`}
                </span>
              </div>

              <div className="p-4 rounded-lg bg-[#0c0f17] border border-[#20293a] space-y-2 text-xs">
                <div className="flex items-center space-x-1.5 text-indigo-300 font-mono font-semibold">
                  <Scale className="w-3.5 h-3.5" />
                  <span>{currentQ.legal_basis}</span>
                </div>
                <p className="text-slate-200 leading-relaxed">{currentQ.why_correct}</p>
                <p className="text-indigo-200 font-mono text-[11px] bg-indigo-950/30 border border-indigo-800/40 rounded px-2.5 py-1.5">
                  Regla clave: {currentQ.corrective_rule}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Por qué fallan las demás opciones
                </div>
                {currentQ.options
                  .filter((o) => !o.is_correct)
                  .map((o) => (
                    <div
                      key={o.id}
                      className="text-xs text-slate-300 bg-[#0c0f17]/70 border border-[#20293a] rounded px-3 py-2"
                    >
                      <strong className="font-mono text-rose-300">{o.id}:</strong> {o.explanation}
                    </div>
                  ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-full py-3 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition flex items-center justify-center space-x-2 min-h-[44px]"
              >
                <span>
                  {qIndex + 1 >= selectedCase.questions.length
                    ? 'Ver resultado Parte 2 (sobre 50 pts)'
                    : 'Siguiente pregunta del supuesto'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
