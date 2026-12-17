import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, RotateCcw, Sun, Moon } from 'lucide-react';
import type { PracticeKind, PracticeRequest, Topic } from '../types.ts';
import { pausedPractice, savePractice, type PracticeSession } from '../utils/practiceSession.ts';
import { classifyTopicBlock } from '../utils/topicBlocks.ts';
import { api } from '../api.ts';
import type { PracticeBlock } from '../utils/practice.ts';

export const labels: Record<PracticeKind, string> = {
  topic: 'Practicar tema',
  daily: 'Repaso de hoy',
  weak: 'Fallos y dudas',
  mixed: 'Test mixto',
};
export function preferences(): PracticeRequest {
  try {
    const saved = JSON.parse(localStorage.getItem('oposilab.preferences') || 'null');
    if (saved && Object.hasOwn(labels, saved.kind)) return saved;
  } catch {
    /* use initial preferences */
  }
  return { kind: 'topic', limit: 20 };
}
export function PracticeSetup({
  topics,
  launch,
  resume,
  cases,
  busy,
}: {
  topics: Topic[];
  launch: (r: PracticeRequest) => void;
  resume: (s: PracticeSession) => void;
  cases: () => void;
  busy: boolean;
}) {
  const [request, setRequest] = useState(preferences);
  const [mode, setMode] = useState(() => {
    if (!request.topicIds) return 'all';
    if (request.topicIds.length === 1) return request.topicIds[0];
    const block = classifyTopicBlock(request.topicIds[0]);
    const ids = topics.filter((t) => classifyTopicBlock(t.id) === block).map((t) => t.id);
    return ids.length === request.topicIds.length && ids.every((id) => request.topicIds!.includes(id))
      ? block
      : 'custom';
  });
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    const refreshPreview = () => setRefresh((n) => n + 1);
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const timer = window.setTimeout(refreshPreview, midnight.getTime() - Date.now() + 100);
    window.addEventListener('focus', refreshPreview);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('focus', refreshPreview);
    };
  }, [refresh]);
  const [preview, setPreview] = useState<PracticeBlock>();
  const [error, setError] = useState(false);
  const [paused, setPaused] = useState(pausedPractice);
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light');
  useEffect(() => {
    let stop = false;
    setPreview(undefined);
    setError(false);
    if (!request.topicIds || request.topicIds.length) {
      api
        .practice(request)
        .then((result) => {
          if (!stop) setPreview(result);
        })
        .catch(() => {
          if (!stop) setError(true);
        });
    }
    return () => {
      stop = true;
    };
  }, [request, refresh]);
  const change = (patch: Partial<PracticeRequest>) => setRequest((old) => ({ ...old, ...patch }));
  const blocks = ['general', 'especifico'];
  const first = paused[0];
  const empty = request.topicIds?.length === 0;
  const count = preview?.queue.length ?? 0;
  const info = empty
    ? 'Elige al menos un tema.'
    : error
      ? 'No se pudo calcular la tanda.'
      : !preview
        ? 'Calculando…'
        : request.kind === 'daily'
          ? count
            ? preview.due + ' pendientes · ' + (preview.available - preview.due) + ' nuevas disponibles'
            : 'Al día. Puedes seguir practicando libremente.'
          : request.kind === 'weak'
            ? count
              ? preview.available + ' preguntas con fallos, pistas o dudas'
              : 'Sin fallos o dudas pendientes en este ámbito.'
            : request.kind === 'mixed'
              ? count
                ? 'Se alternan temas y conceptos cuando hay variedad.'
                : 'No hay temas estudiados en este ámbito.'
              : !preview.total
                ? 'Sin preguntas de cuatro opciones disponibles.'
                : preview.unseen
                  ? preview.unseen + ' por descubrir de ' + preview.total
                  : 'Primera vuelta completa. Sigue con tus puntos débiles.';
  return (
    <section className="practice-panel">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-legal-serif text-2xl">Práctica tipo test</h2>
        <button
          className="practice-link"
          onClick={() => {
            document.documentElement.dataset.theme = light ? 'dark' : 'light';
            localStorage.setItem('oposilab.theme', light ? 'dark' : 'light');
            setLight(!light);
          }}
        >
          {light ? <Moon size={16} /> : <Sun size={16} />} {light ? 'Modo oscuro' : 'Modo claro'}
        </button>
      </div>
      {first && (
        <div className="border-b border-[#20293a] pb-3 space-y-2">
          {paused.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 justify-between text-sm flex-wrap">
              <button className="practice-link text-left" onClick={() => resume(s)}>
                <RotateCcw size={15} /> {s.index >= s.queue.length ? 'Ver resultado' : 'Reanudar'} · {s.title}{' '}
                · {s.log.length}/{s.queue.length}
              </button>
              <button
                className="practice-link"
                onClick={() => {
                  if (window.confirm('¿Descartar esta pausa? Las respuestas ya guardadas se conservan.')) {
                    savePractice(s, true);
                    setPaused(pausedPractice());
                  }
                }}
              >
                Descartar pausa {paused.length > 1 ? i + 1 : ''}
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Tipo de práctica">
        {(Object.keys(labels) as PracticeKind[]).map((k) => (
          <button
            key={k}
            className="practice-secondary"
            aria-pressed={request.kind === k}
            onClick={() => change({ kind: k })}
          >
            {labels[k]}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-[minmax(0,1fr)_auto] gap-3">
        <label className="text-sm text-slate-300 min-w-0">
          Temario
          <select
            aria-label="Temario"
            className="practice-select"
            value={mode}
            onChange={(e) => {
              const value = e.target.value;
              setMode(value);
              change({
                topicIds:
                  value === 'all'
                    ? undefined
                    : value === 'custom'
                      ? []
                      : blocks.includes(value)
                        ? topics.filter((t) => classifyTopicBlock(t.id) === value).map((t) => t.id)
                        : [value],
              });
            }}
          >
            <option value="all">Todo el temario</option>
            <option value="general">Bloque general</option>
            <option value="especifico">Bloque específico</option>
            <option value="custom">Seleccionar varios temas</option>
            {blocks.map((block) => (
              <optgroup key={block} label={block === 'general' ? 'General' : 'Específico'}>
                {topics
                  .filter((t) => classifyTopicBlock(t.id) === block)
                  .map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="text-sm text-slate-300">
          Preguntas
          <select
            aria-label="Preguntas"
            className="practice-select"
            value={request.limit}
            onChange={(e) => change({ limit: Number(e.target.value) })}
          >
            {[10, 20, 40, 60, 0].map((n) => (
              <option key={n} value={n}>
                {n || 'Todas las restantes'}
              </option>
            ))}
          </select>
        </label>
      </div>
      {mode === 'custom' && (
        <div className="grid sm:grid-cols-2 gap-2">
          {topics.map((t) => (
            <label key={t.id} className="flex items-center gap-2 text-sm min-h-11">
              <input
                type="checkbox"
                checked={request.topicIds?.includes(t.id) || false}
                onChange={(e) =>
                  change({
                    topicIds: e.target.checked
                      ? [...request.topicIds!, t.id]
                      : request.topicIds!.filter((id) => id !== t.id),
                  })
                }
              />
              {t.name}
            </label>
          ))}
        </div>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={!!request.covered}
          onChange={(e) => change({ covered: e.target.checked })}
        />
        Intentar recordar antes de ver las opciones
      </label>
      {request.kind === 'mixed' && (
        <label className="flex gap-2 text-sm">
          <input
            type="checkbox"
            checked={!!request.includeUntouched}
            onChange={(e) => change({ includeUntouched: e.target.checked })}
          />
          Incluir temas aún sin estudiar
        </label>
      )}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm text-slate-300" role="status">
          {info}
        </p>
        <div className="flex gap-3 flex-wrap w-full sm:w-auto justify-between">
          <button className="practice-link" onClick={cases}>
            <BookOpen size={16} /> Supuestos prácticos
          </button>
          {count || !preview || request.kind === 'topic' ? (
            <button className="practice-primary" disabled={busy || !count} onClick={() => launch(request)}>
              Empezar{count ? ' · ' + count : ''} <ArrowRight size={16} />
            </button>
          ) : (
            <button className="practice-secondary" onClick={() => change({ kind: 'topic' })}>
              Practicar tema
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
