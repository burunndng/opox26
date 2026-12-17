import React, { useState, useEffect } from 'react';
import {
  Play,
  AlertOctagon,
  Crosshair,
  Shuffle,
  Target,
  BookOpen,
  ChevronRight,
  Brain,
  Clock,
  Percent,
  Swords,
  FileText,
} from 'lucide-react';
import type { Topic } from '../types.ts';
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
import { OnboardingModal } from './OnboardingModal.tsx';

interface StudySetupProps {
  setup?: React.ReactNode;
  topics: Topic[];
  selectedTopicId: string | 'all';
  onSelectTopic: (topicId: string | 'all') => void;
  dueCount?: number;
  dueError?: boolean;
  eligibleCount: number;
  onGoToContent: () => void;
  openErrorsCount: number;
  onStartDue: () => void;
  onGoToErrors: () => void;
  onStartSimulacro: () => void;
  onOpenInterleaved: () => void;
  onStartPretest: () => void;
  onStartPlazosDrill: () => void;
  onStartDuel: () => void;
  onStartGuided: (topicId: string) => void;
  onStartSupuesto?: () => void;
}

/**
 * Estudiar entry screen: one smart default ("Empezar test") plus the
 * secondary ways to practise, each with a plain name and one-line
 * explanation. Replaces choosing between opaque session modes.
 */
export const StudySetup: React.FC<StudySetupProps> = ({
  setup,
  topics,
  selectedTopicId,
  onSelectTopic,
  dueCount,
  dueError,
  eligibleCount,
  onGoToContent,
  openErrorsCount,
  onStartDue,
  onGoToErrors,
  onStartSimulacro,
  onOpenInterleaved,
  onStartPretest,
  onStartPlazosDrill,
  onStartDuel,
  onStartGuided,
  onStartSupuesto,
}) => {
  // Distill P1: dos alternativas visibles en el punto de decisión; el resto
  // (variantes y drills especializados) se revela bajo demanda.
  const [showMoreDrills, setShowMoreDrills] = useState(false);

  // Onboard P2: bienvenida opcional para primerizos (se muestra una sola vez).
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const completed = localStorage.getItem('oposilab_onboarding_completed') === 'true';
    if (!completed) {
      setShowOnboarding(true);
    }
  }, []);

  const scopeName =
    selectedTopicId === 'all'
      ? 'todo el temario'
      : topics.find((t) => t.id === selectedTopicId)?.name ?? 'el tema elegido';
  const guidedTopicId =
    selectedTopicId !== 'all' ? selectedTopicId : topics[0]?.id;

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-16">
      <div className="pt-2">
        <div className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-1">
          OposiLab · Estudiar
        </div>
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight font-legal-serif">
          ¿Qué practicamos hoy?
        </h1>
      </div>
      {setup}
      <details className="practice-panel">
        <summary className="cursor-pointer">Ejercicios especializados y repaso de todos los formatos</summary>
        <TopicBlockSelect id="study-scope" topics={topics} value={selectedTopicId}
          onChange={onSelectTopic} label="Ámbito de los ejercicios específicos" allLabel="Todo el temario"/>
        {!eligibleCount && <p>No hay preguntas disponibles para practicar en {scopeName}. <button className="practice-link" onClick={onGoToContent}>Ir a Contenidos</button></p>}
        <button className="practice-secondary" disabled={!eligibleCount} onClick={onStartDue}>Empezar test de todos los formatos</button>
      {/* Secondary ways to practise */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-3">
          Otras formas de practicar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={onStartSimulacro}
            className="text-left bg-[#121722] border border-[#20293a] hover:border-slate-600 rounded-lg p-4 transition min-h-[88px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                <Crosshair className="w-4 h-4 text-blue-400" />
                <span>Simulacro con penalización</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
              15 preguntas difíciles con −0,25 por fallo, como en el examen.
            </p>
          </button>

          {onStartSupuesto && (
            <button
              onClick={onStartSupuesto}
              className="text-left bg-[#121722] border border-indigo-500/40 hover:border-indigo-400 rounded-lg p-4 transition min-h-[88px]"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Supuesto práctico (Parte 2)</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Expediente compartido y estimación orientativa sobre 50 puntos.
              </p>
            </button>
          )}

          <button
            onClick={onStartPretest}
            className="text-left bg-[#121722] border border-[#20293a] hover:border-slate-600 rounded-lg p-4 transition min-h-[88px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                <Target className="w-4 h-4 text-slate-400" />
                <span>Test de nivel</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
              10 preguntas a ciegas para saber de dónde partes en un tema.
            </p>
          </button>

          {showMoreDrills && (
            <>
          <button
            onClick={onOpenInterleaved}
            className="text-left bg-[#121722] border border-[#20293a] hover:border-slate-600 rounded-lg p-4 transition min-h-[88px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                <Shuffle className="w-4 h-4 text-slate-400" />
                <span>Mezclar temas</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
              Preguntas de varios temas sin avisar: entrena no confundirlos.
            </p>
          </button>

          <button
                onClick={onStartPlazosDrill}
                className="text-left bg-[#121722] border border-[#20293a] hover:border-amber-700/60 rounded-lg p-4 transition min-h-[88px]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                    <Percent className="w-4 h-4 text-amber-400" />
                    <span>Plazos y cuantías</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                  Cifras, plazos y porcentajes: practica donde se pierden los puntos.
                  Sin penalización.
                </p>
              </button>

              <button
                onClick={onStartDuel}
                className="text-left bg-[#121722] border border-[#20293a] hover:border-violet-700/60 rounded-lg p-4 transition min-h-[88px]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                    <Swords className="w-4 h-4 text-violet-400" />
                    <span>Duelo de conceptos</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                  Parejas de conceptos que se confunden, enfrentadas una y otra vez
                  hasta distinguir la regla.
                </p>
              </button>

              <button
                onClick={() => guidedTopicId && onStartGuided(guidedTopicId)}
                disabled={!guidedTopicId}
                className="text-left bg-[#121722] border border-[#20293a] hover:border-slate-600 rounded-lg p-4 transition min-h-[88px] disabled:opacity-50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-2 text-sm font-semibold text-slate-100">
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    <span>Estudio guiado</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                  Lee la regla, intenta recordarla y comprueba: para asentar un tema desde cero.
                </p>
              </button>
            </>
          )}
        </div>

        {/* Distill P1: drills especializados bajo demanda para no saturar el punto de decisión */}
        <button
          onClick={() => setShowMoreDrills((prev) => !prev)}
          className="mt-2 w-full text-left text-xs font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4 transition"
        >
          {showMoreDrills ? 'Menos formas de practicar ↑' : 'Más formas de practicar →'}
        </button>
      </div>

    {/* Onboard P2: bienvenida opcional para primerizos (una sola vez). */}
    </details>
    <OnboardingModal
      isOpen={showOnboarding}
      onClose={() => setShowOnboarding(false)}
      onComplete={() => {
        setShowOnboarding(false);
        document.querySelector<HTMLElement>(".practice-primary")?.focus();
      }}
    />

    </div>

  );
};
