import { memoryStats } from '../utils/memory.ts';
import { examItem } from '../utils/practice.ts';
import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Play,
  RotateCcw,
  Plus,
  Bookmark,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import {
  Item,
  Cluster,
  ConfusionPair,
  ErrorLog,
  SavedSessionState,
  Topic,
  ActivityAttempt,
  ReviewSchedule,
} from '../types.ts';
import { AnalyticsStrip } from './AnalyticsStrip.tsx';
import { getTopicBadge } from '../utils/topicBadge.ts';
import { computeTopicStats } from '../utils/topicStats.ts';
import { ConfirmDialog } from './ConfirmDialog.tsx';

interface DashboardProps {
  setup: React.ReactNode;
  dueStats: {
    dueToday: number;
    learning: number;
    newItems: number;
    graduated: number;
    maintenance: number;
    openErrors: number;
    confidentWrong: number;
  };
  clusters: Cluster[];
  confusionPairs: ConfusionPair[];
  openErrors: ErrorLog[];
  items: Item[];
  attempts?: ActivityAttempt[];
  schedules?: ReviewSchedule[];
  topics?: Topic[];
  onOpenCreateTopic?: () => void;
  onStartTopicDue?: (topicId: string) => void;
  onResumeSession?: (saved: SavedSessionState) => void;
  onGoToErrors: () => void;
  onGoToStudy: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  setup,
  dueStats,
  confusionPairs,
  clusters = [],
  openErrors,
  items,
  attempts = [],
  schedules,
  topics = [],
  onOpenCreateTopic,
  onStartTopicDue,
  onResumeSession,
  onGoToErrors,
  onGoToStudy,
}) => {
  const [recentSessions, setRecentSessions] = useState<SavedSessionState[]>([]);
  const [dismissConfirmOpen, setDismissConfirmOpen] = useState(false);
  const [dismissConfirmId, setDismissConfirmId] = useState<string>('');

  // Load paused sessions from localStorage
  const refreshRecentSessions = () => {
    try {
      const raw = localStorage.getItem('oposilab_recent_sessions');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecentSessions(parsed);
          return;
        }
      }
      const singleRaw = localStorage.getItem('oposilab_saved_session');
      if (singleRaw) {
        const parsed = JSON.parse(singleRaw);
        if (parsed?.id && Array.isArray(parsed?.items)) {
          setRecentSessions([parsed]);
          return;
        }
      }
      setRecentSessions([]);
    } catch {
      setRecentSessions([]);
    }
  };

  useEffect(() => {
    refreshRecentSessions();
  }, []);

  const handleDismissSession = (sessionId: string) => {
    setDismissConfirmId(sessionId);
    setDismissConfirmOpen(true);
  };

  const handleDismissConfirmed = async () => {
    const updated = recentSessions.filter((s) => s.id !== dismissConfirmId);
    setRecentSessions(updated);
    try {
      localStorage.setItem('oposilab_recent_sessions', JSON.stringify(updated));
      const singleRaw = localStorage.getItem('oposilab_saved_session');
      if (singleRaw) {
        const parsed = JSON.parse(singleRaw);
        if (parsed?.id === dismissConfirmId) {
          localStorage.removeItem('oposilab_saved_session');
        }
      }
    } catch {
      // ignore
    }
    setDismissConfirmOpen(false);
    setDismissConfirmId('');
  };

  // Helper for per-topic statistics and progress.
  // `items` must be the FULL bank: a topic-filtered array would render
  // "0 preguntas" for every topic except the selected one (F1).
  const getTopicStats = (topicId: string) =>
    computeTopicStats(items, openErrors, attempts, topicId, schedules);

  const activePausedSession = recentSessions[0];
  const suspended = new Set(schedules?.filter(s => s.state === 'suspended').map(s => s.item_id));
  const available = items.filter(i => examItem(i) && !suspended.has(i.id));
  const overview = memoryStats(available, attempts, schedules ?? []);
  const retention = (m: typeof overview) => m.tested >= 5 ?
    Math.round(100*m.retained/m.tested) + '% (' + m.retained + '/' + m.tested + ')' : 'Datos insuficientes (' + m.tested + '/5)';


  return (
    <>
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* 1. Slim Paused Session Banner */}
      {activePausedSession && (
        <div className="bg-[#121722] border border-[#20293a] rounded-md px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-3 min-w-0">
            <Bookmark className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="text-xs truncate">
              <span className="text-slate-400">Sesión en pausa: </span>
              <strong className="text-slate-100 font-medium">
                {activePausedSession.title || 'Entrenamiento cognitivo'}
              </strong>{' '}
              <span className="text-slate-400 font-mono text-[11px] ml-1 tabular-nums">
                · Pregunta {activePausedSession.currentIndex + 1} de {activePausedSession.items.length}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => onResumeSession && onResumeSession(activePausedSession)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-xs transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reanudar sesión</span>
            </button>
            <button
              onClick={() => handleDismissSession(activePausedSession.id)}
              aria-label="Descartar sesión guardada"
              className="h-11 w-11 flex items-center justify-center rounded-md text-slate-500 hover:text-slate-300 hover:bg-[#182030] transition"
              title="Descartar sesión"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {setup}
      {/* 2. Top Header & Focus Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-b border-[#20293a] pb-5">
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-1">
            OposiLab · Test para oposiciones de Seguridad Social
          </div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight font-legal-serif">
            Temario
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Preguntas tipo test por temas, con la penalización del examen (−0,25 por fallo).
          </p>
        </div>

        <button className="practice-link" onClick={onGoToErrors}>{dueStats.openErrors} fallos pendientes →</button>
      </div>
      <dl className="grid gap-4 grid-cols-2 md:grid-cols-4 text-sm">
        {[
          ['Cobertura', overview.seen + ' / ' + overview.total],
          ['Retención a 7 días o más',retention(overview)],
          ['Fallos en varios días',overview.persistent],
          ['Dominio consolidado', overview.mastered + ' / ' + overview.total],
        ].map(([label,value]) => <div key={label}><dt className="text-slate-400">{label}</dt>
          <dd className="font-semibold tabular-nums mt-1">{value}</dd></div>)}
      </dl>
      <details><summary className="practice-link cursor-pointer">Ver rendimiento y calibración</summary>
      <p className="text-sm text-slate-300 py-3">{overview.net.toFixed(2)} netas sobre {overview.count} respuestas sin pista a −0,25 ·
        {overview.count ? ' ' + Math.round(overview.duration / overview.count / 1000) + ' s de media' : ' Sin tiempos'} ·
        Variantes nuevas acertadas {overview.transferred}/{overview.variants}</p>
      <p className="text-sm text-slate-400 pb-3">Últimos 14 días · {overview.recentCount ?
        overview.recentCorrect + ' aciertos de ' + overview.recentCount + ' intentos independientes · ' +
        overview.recentNew + ' nuevas · ' + overview.recentBlanks + ' en blanco · ' +
        Math.round(overview.recentMs / (1000 * overview.recentCount)) + ' s de media' : 'Sin intentos independientes'}</p>
      {/* 3. Embedded analytics (calibration + weak points) — intentionally a
          section of the Dashboard, never its own tab (see implementation plan) */}
      <AnalyticsStrip
        items={items}
        clusters={clusters}
        confusionPairs={confusionPairs}
        attempts={attempts.filter(a => a.context !== 'reinforcement')}
        errors={openErrors}
        onOpenRepair={onGoToErrors}
      />

      </details>
      {/* 4. Study Sets Grid (Temas) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center space-x-2 font-mono">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            <span>Temas ({topics.length})</span>
          </h2>
          {onOpenCreateTopic && (
            <button
              onClick={onOpenCreateTopic}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium inline-flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Añadir tema</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {topics.map((topic) => {
            const stats = getTopicStats(topic.id);
            const m = memoryStats(available.filter(i => i.topic_id === topic.id), attempts, schedules ?? []);

            return (
              <div
                key={topic.id}
                className="bg-[#121722] border border-[#20293a] hover:border-[#20293a] rounded-lg p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  {/* Metadata line: materia + explicit bloque marker */}
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] text-blue-400 font-medium uppercase tracking-wider">
                        {getTopicBadge(topic).label}
                      </span>
                      {getTopicBadge(topic).marker && (
                        <span
                          title="Bloque específico"
                          className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/30 rounded px-1.5 py-0.5"
                        >
                          {getTopicBadge(topic).marker}
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {m.total} tipo test · {stats.total} actividades
                    </span>
                  </div>

                  {/* Topic Title */}
                  <h3 className="text-base font-bold text-slate-100 font-legal-serif line-clamp-2">
                    {topic.name}
                  </h3>

                  {/* Description / Scope */}
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {topic.description || 'Materia legislativa estructurada en proposiciones atómicas y pares de confusión.'}
                  </p>

                  <div className="text-xs text-slate-400 mt-3 leading-relaxed">
                    Retención · {retention(m)}<br/>{m.persistent} fallos persistentes · {m.net.toFixed(2)} netas / {m.count}
                  </div>
                  {/* Progress & Metrics */}
                  <div className="mt-4 pt-3 border-t border-[#20293a] space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Dominio consolidado</span>
                      </span>
                      <span className="font-medium text-slate-200 font-mono tabular-nums">
                        {m.mastered} / {m.total}
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-[#0c0f17] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-300"
                        style={{ width: `${100 * m.mastered / (m.total || 1)}%` }}
                      />
                    </div>

                    {/* Plain progress metadata */}
                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 font-mono">
                      <span>{m.seen} vistas · {m.total - m.seen} nuevas</span>
                      <span aria-hidden="true">·</span>
                      <span className={stats.errorsCount > 0 ? 'text-rose-400 font-medium' : 'text-slate-400'}>
                        {stats.errorsCount} fallos
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions: one primary CTA; everything else lives in Estudiar */}
                <div className="mt-5 pt-3 border-t border-[#20293a] space-y-2">
                  <button
                    onClick={() => onStartTopicDue && onStartTopicDue(topic.id)}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-3 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xs transition min-h-[44px]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Practicar tema</span>
                  </button>

                  <div className="flex items-center justify-end text-xs pt-1">
                    <button
                      onClick={onGoToStudy}
                      className="text-slate-400 hover:text-slate-200 font-medium py-2"
                    >
                      Otras formas de practicar →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {onOpenCreateTopic && (
            <div
              onClick={onOpenCreateTopic}
              className="border border-dashed border-[#20293a] hover:border-slate-600 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-[#121722]/30 hover:bg-[#121722]/60 min-h-[260px]"
            >
              <div className="p-2.5 rounded-md bg-[#182030] text-slate-400 mb-2">
                <Plus className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-semibold text-slate-200">
                Añadir tema
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 max-w-xs">
                Añade un tema desde texto legal o PDF. La app genera las preguntas.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>

    {dismissConfirmOpen && (
      <ConfirmDialog
        isOpen={dismissConfirmOpen}
        onClose={() => {
          setDismissConfirmOpen(false);
          setDismissConfirmId('');
        }}
        onConfirm={handleDismissConfirmed}
        title="Descartar sesión guardada"
        message="¿Descartar esta sesión? Se perderá el progreso no guardado."
        confirmLabel="Descartar"
        variant="danger"
      />
    )}
    </>
  );
};
