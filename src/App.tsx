import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Navbar, ActiveTab } from './components/Navbar.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { ActivityRunner } from './components/ActivityRunner.tsx';
import { ErrorRepairStudio } from './components/ErrorRepairStudio.tsx';
import { ItemBank } from './components/ItemBank.tsx';
import { InterleavedBlockModal } from './components/InterleavedBlockModal.tsx';
import { HelpShortcutsModal } from './components/HelpShortcutsModal.tsx';
import { StudySetup } from './components/StudySetup.tsx';
import { CreateTopicModal } from './components/CreateTopicModal.tsx';
import { MicroLessonRunner } from './components/MicroLessonRunner.tsx';

// Code-split heavy secondary/admin surfaces so initial daily-study load stays fast
const ContentStudio = lazy(() =>
  import('./components/ContentStudio.tsx').then((m) => ({ default: m.ContentStudio }))
);
const AiChatbot = lazy(() =>
  import('./components/AiChatbot.tsx').then((m) => ({ default: m.AiChatbot }))
);
const ExportSettingsMethodModal = lazy(() =>
  import('./components/ExportSettingsMethodModal.tsx').then((m) => ({
    default: m.ExportSettingsMethodModal,
  }))
);
const JevLabModal = lazy(() =>
  import('./components/JevLabModal.tsx').then((m) => ({ default: m.JevLabModal }))
);
const SupuestoPracticoRunner = lazy(() =>
  import('./components/SupuestoPracticoRunner.tsx').then((m) => ({
    default: m.SupuestoPracticoRunner,
  }))
);
import { PracticeSetup, labels, preferences } from './components/PracticeSetup.tsx';
import { PracticeRunner } from './components/PracticeRunner.tsx';
import { familyCase } from './data/familyCase.ts';
import { caseQuestions } from './data/caseQuestions.ts';
import { examItem } from './utils/practice.ts';
import { savePractice, startPractice, type PracticeSession } from './utils/practiceSession.ts';
import type { CaseVignette, PracticeRequest } from './types.ts';
import { api } from './api.ts';
import { selectSniperItems } from './utils/sniperFilter.ts';
import { selectPlazosDrillItems, selectDuelDrillItems } from './utils/drillSelectors.ts';
import { eligibleForPractice, buildPretestPool } from './utils/practicePools.ts';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import {
  Topic,
  Atom,
  Cluster,
  ConfusionPair,
  Item,
  ErrorLog,
  ActivityAttempt,
  QualityWarning,
  AppSettings,
  SavedSessionState,
  ReviewSchedule,
} from './types.ts';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [attemptPending, setAttemptPending] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTopicId, setSelectedTopicId] = useState<string | 'all'>('all');

  // Core domain data
  const [topics, setTopics] = useState<Topic[]>([]);
  const [atoms, setAtoms] = useState<Atom[]>([]);
  const [microLessonTopic, setMicroLessonTopic] = useState<Topic | null>(null);
  const [showSupuestoMode, setShowSupuestoMode] = useState(false);
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [confusionPairs, setConfusionPairs] = useState<ConfusionPair[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [openErrors, setOpenErrors] = useState<ErrorLog[]>([]);
  const [attempts, setAttempts] = useState<ActivityAttempt[]>([]);
  const [reviewSchedules, setReviewSchedules] = useState<ReviewSchedule[]>([]);
  const [warnings, setWarnings] = useState<QualityWarning[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    ai_provider: 'gemini',
    ai_model: 'gemini-3.8-flash',
    default_language: 'es',
    srs_algorithm: 'fsrs',
    graduating_interval: 4,
    max_new_items_per_day: 15,
    confidence_required_for_graduation: 2,
    require_two_formats_for_graduation: true,
    require_interleaved_success_for_graduation: true,
  });

  const highContrast = !!settings.high_contrast;

  // Apply / remove the high-contrast theme on the document root
  useEffect(() => {
    if (highContrast) document.documentElement.setAttribute('data-contrast', 'high');
    else document.documentElement.removeAttribute('data-contrast');
  }, [highContrast]);

  const handleToggleHighContrast = async () => {
    const next = !highContrast;
    if (next) document.documentElement.setAttribute('data-contrast', 'high');
    else document.documentElement.removeAttribute('data-contrast');
    try {
      await api.updateSettings({ high_contrast: next });
      await loadData();
    } catch (e) {
      console.warn('No se pudo guardar la preferencia de contraste:', e);
    }
  };

  const [dueStats, setDueStats] = useState({
    dueToday: 0,
    learning: 0,
    newItems: 0,
    graduated: 0,
    maintenance: 0,
    openErrors: 0,
    confidentWrong: 0,
  });
  // Same counters as `dueStats`, but narrowed to the selected topic. The
  // navbar badge and the Dashboard header show global numbers; the study
  // screen shows the scoped one so "12 pendientes en Tema 7" stays true.
  const [scopedDueStats, setScopedDueStats] = useState({
    dueToday: 0,
    learning: 0,
    newItems: 0,
    graduated: 0,
    maintenance: 0,
    openErrors: 0,
    confidentWrong: 0,
  });
  const [scopedStatsTopic, setScopedStatsTopic] = useState<string>('all');
  const [scopedStatsError, setScopedStatsError] = useState<string | null>(null);

  // Runner state
  const [runnerItems, setRunnerItems] = useState<Item[]>([]);
  const [runnerTitle, setRunnerTitle] = useState('Test');
  const [runnerMode, setRunnerMode] = useState<
    | 'srs'
    | 'interleaved'
    | 'activity_specific'
    | 'pretest'
    | 'repair'
    | 'sniper'
    | 'drill'
    | 'duel'
  >('srs');
  const [runnerBaremoPenalty, setRunnerBaremoPenalty] = useState<number>(0.25);
  const [runnerInitialIndex, setRunnerInitialIndex] = useState(0);
  const [runnerInitialResults, setRunnerInitialResults] = useState<{
    correct: number;
    total: number;
    confidences: number[];
  } | undefined>(undefined);
  const [runnerSessionId, setRunnerSessionId] = useState<string | undefined>(undefined);
  const [runnerInitialAttemptLogs, setRunnerInitialAttemptLogs] = useState<any[] | undefined>(undefined);

  // Resume a saved session from localStorage or uploaded JSON
  const handleResumeSession = (saved: SavedSessionState) => {
    if (!saved || !saved.items || saved.items.length === 0) return;
    setRunnerItems(saved.items);
    setRunnerTitle(saved.title || 'Sesión Reanudada');
    setRunnerMode(saved.mode || 'srs');
    if (saved.baremoPenalty !== undefined) {
      setRunnerBaremoPenalty(saved.baremoPenalty);
    } else {
      setRunnerBaremoPenalty(0.25);
    }
    setRunnerInitialIndex(saved.currentIndex || 0);
    setRunnerInitialResults(saved.sessionResults);
    setRunnerInitialAttemptLogs(saved.attemptLogs);
    setRunnerSessionId(saved.id);
    setActiveTab('runner');
  };

  // Modals
  const [isInterleavedModalOpen, setIsInterleavedModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isJevLabModalOpen, setIsJevLabModalOpen] = useState(false);
  const [isCreateTopicModalOpen, setIsCreateTopicModalOpen] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Non-blocking in-app toast (replaces native alert()).
  const [toast, setToast] = useState<{ message: string; kind: 'error' | 'info' } | null>(null);

  useEffect(() => {
    if (!attemptPending) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [attemptPending]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadData = async (topicId?: string | 'all', isRetry = false) => {
    try {
      // The bank is GLOBAL truth: it is fetched unfiltered so that per-topic
      // counters (Temario cards, Banco filters, Content Studio audit) show real
      // numbers instead of "0" for every topic but the selected one.
      // Scope is applied explicitly where a narrower session is requested.
      // See docs/UX-AUDIT-2026-11.md §3 (F1).
      const [
        top,
        atm,
        clu,
        con,
        itm,
        err,
        att,
        warn,
        stat,
        sett,
        schedList,
      ] = await Promise.all([
        api.getTopics(),
        api.getAtoms(),
        api.getClusters(),
        api.getConfusionPairs(),
        api.getItems(),
        api.getErrors(),
        api.getAttempts(),
        api.getValidationWarnings(),
        api.getScheduleStats(),
        api.getSettings(),
        api.getReviewSchedules().catch(() => []),
      ]);

      setTopics(top);
      setAtoms(atm);
      setClusters(clu);
      setConfusionPairs(con);
      setItems(itm);
      setOpenErrors(err);
      setAttempts(att);
      setWarnings(warn);
      setDueStats(stat);
      setSettings(sett);
      setReviewSchedules(schedList);
      setLoadError(null);
    } catch (e: any) {
      console.warn('Initial data load attempt failed:', e);
      if (!isRetry) {
        // Automatically attempt a retry after a short delay for startup timing
        setTimeout(() => {
          loadData(topicId, true);
        }, 1000);
        return;
      }
      setLoadError(e?.message || 'No se pudo conectar con el servidor local');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // The bank itself no longer depends on the selected topic, so a scope
  // change only needs the scoped counters — not a full re-fetch of items,
  // atoms, clusters and pairs.
  useEffect(() => {
    let cancelled = false;
    const scope = selectedTopicId !== 'all' ? selectedTopicId : undefined;
    setScopedStatsError(null);
    if (!scope) {
      setScopedDueStats(dueStats);
      setScopedStatsTopic('all');
      return;
    }
    api
      .getScheduleStats(scope)
      .then((stat) => {
        if (!cancelled) {
          setScopedDueStats(stat);
          setScopedStatsTopic(scope);
        }
      })
      .catch(() => {
        if (!cancelled) setScopedStatsError(scope);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedTopicId, dueStats]);

  // Keyboard shortcut listener for '?'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        setIsHelpModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const [practice, setPractice] = useState<PracticeSession>();
  const [preparing, setPreparing] = useState(false);
  const practiceBank = React.useMemo(() => new Map([...items, ...caseQuestions].filter(examItem).map(i => [i.id, i])), [items]);
  const t11case = React.useMemo(() => familyCase(practiceBank), [practiceBank]);
  const openPractice = (s: PracticeSession) => {
    const suspended = new Set(reviewSchedules.filter(r => r.state === 'suspended').map(r => r.item_id));
    if (s.queue.some(e => !practiceBank.has(e.id) || suspended.has(e.id))) {
      setToast({message:'Una pregunta ya no está disponible. Inicia una tanda nueva.', kind:'info'});
      return;
    }
    try {
      savePractice(s);
    } catch {
      setToast({message:'No se puede guardar la pausa en este navegador.',kind:'error'});
      return false;
    }
    setPractice(s);
    setShowSupuestoMode(false);
    setMicroLessonTopic(null);
    setRunnerItems([]);
    setActiveTab('runner');
    return true;
  };
  const launch = async (request: PracticeRequest, previous?: PracticeSession) => {
    if (preparing) return;
    setPreparing(true);
    try {
      const block = await api.practice(request);
      if (!block.queue.length) {
        setToast({message: request.kind === 'daily' ? 'Al día. Puedes practicar libremente desde el temario.' :
          'No hay preguntas disponibles en esta selección.', kind:'info'});
        return;
      }
      const topic = request.topicIds?.length === 1 && topics.find(t => t.id === request.topicIds![0]);
      const title = request.itemIds ? 'Repaso de fallos y dudas' : topic ? topic.name : labels[request.kind];
      if (!request.itemIds) localStorage.setItem('oposilab.preferences', JSON.stringify(request));
      if (topic) setSelectedTopicId(topic.id);
      const opened = openPractice(startPractice(request, block, title));
      if (opened && previous) savePractice(previous,true);
    } catch {
      setToast({message:'No se pudo preparar la tanda. Comprueba el servidor y el almacenamiento local.',kind:'error'});
    } finally { setPreparing(false); }
  };
  const startCase = (c: CaseVignette, deferred: boolean) => {
    const queue = c.questions.map(q => {
      const id = c.id === t11case?.id ? q.id : 'case-' + q.id;
      return {id, encounter:attempts.filter(a => a.item_id === id).length};
    });
    const block = {queue, mixed:false, available:queue.length, total:queue.length, due:0, unseen:0};
    openPractice({ ...startPractice({kind:'topic',limit:0,itemIds:queue.map(e => e.id)}, block,c.title),
      caseId:c.id, deferred, deadline:Date.now() + c.time_budget_minutes * 60000 });
  };
  const setup = <PracticeSetup topics={topics} launch={launch} resume={openPractice} busy={preparing}
    cases={() => {setShowSupuestoMode(true); setActiveTab('runner');}}/>;

  const startSpecialistReview = async () => {
    try {
      const queue = await api.getDueQueue(20, selectedTopicId === 'all' ? undefined : selectedTopicId);
      if (!queue.length) {
        setToast({message:'No hay actividades pendientes en este ámbito.',kind:'info'});
        return;
      }
      setRunnerItems(queue);
      setRunnerTitle('Repaso de todos los formatos');
      setRunnerMode('srs');
      setActiveTab('runner');
    } catch { setToast({message:'No se pudo cargar el repaso.',kind:'error'}); }
  };

  // Launch Interleaved Block
  const handleLaunchInterleavedBlock = (blockItems: Item[]) => {
    setRunnerItems(blockItems);
    setRunnerTitle(`Test mezclado (${blockItems.length} preguntas)`);
    setRunnerMode('interleaved');
    setRunnerBaremoPenalty(0.25);
    setActiveTab('runner');
  };

  // Launch blind level-check test
  const handleStartPretest = (explicitTopicId?: string) => {
    const topicScope = explicitTopicId || (selectedTopicId !== 'all' ? selectedTopicId : undefined);
    const pool = topicScope ? items.filter(i => i.topic_id === topicScope) : items;
    const shuffled = buildPretestPool(pool, 10);
    if (shuffled.length === 0) {
      setToast({ message: 'No hay preguntas disponibles para este test de nivel.', kind: 'info' });
      return;
    }
    setRunnerItems(shuffled);
    const matchedTopic = topicScope ? topics.find(t => t.id === topicScope) : null;
    setRunnerTitle(
      matchedTopic ? `Test de nivel: ${matchedTopic.name}` : 'Test de nivel'
    );
    setRunnerMode('pretest');
    setRunnerBaremoPenalty(0.25);
    setActiveTab('runner');
  };

  // Launch Retrieval-First Micro-Lesson (spec §9.2)
  const handleStartMicroLesson = (topicId: string) => {
    const topic = topics.find((t) => t.id === topicId);
    if (!topic) {
      setToast({ message: 'Tema no encontrado para la micro-lección.', kind: 'error' });
      return;
    }
    setRunnerItems([]);
    setMicroLessonTopic(topic);
    setActiveTab('runner');
  };

  // Launch Targeted Repair
  const handleLaunchRepairSession = (itemIds: string[]) => {
    if (itemIds.length && itemIds.every(id => practiceBank.has(id))) {
      void launch({kind:'topic', limit:0, itemIds});
      return;
    }
    const repairItems = eligibleForPractice([...items, ...caseQuestions]).filter((i) => itemIds.includes(i.id));
    if (repairItems.length === 0) return;
    setRunnerItems(repairItems);
    setRunnerTitle(`Repaso de fallos (${repairItems.length})`);
    setRunnerMode('repair');
    setRunnerBaremoPenalty(0.25);
    setRunnerInitialIndex(0);
    setRunnerInitialResults(undefined);
    // New session id → ActivityRunner remounts (its key), so a repair launched
    // from a finished summary never keeps the old index/results/sessionComplete.
    setRunnerSessionId(`repair-${Date.now()}`);
    setActiveTab('runner');
  };

  // Launch exam-like simulacro (hard questions, official penalty)
  const handleStartSniper = (options?: {
    subType?: 'numeric' | 'confident_wrong' | 'mixed';
    count?: number;
    baremoPenalty?: number;
  }) => {
    const subType = options?.subType || 'mixed';
    const count = options?.count || 10;
    const penalty = options?.baremoPenalty !== undefined ? options?.baremoPenalty : 0.25;
    // `items` is the global bank, so the scope must be passed explicitly —
    // otherwise the sniper would silently widen from the chosen topic to the
    // whole syllabus.
    const topicScope = selectedTopicId !== 'all' ? selectedTopicId : undefined;
    const selected = selectSniperItems(eligibleForPractice(items), openErrors, {
      subType,
      count,
      confusionPairs,
      topicScope,
    });

    if (selected.length === 0) {
      setToast({
        message: 'No hay suficientes preguntas en la base de datos para este simulacro.',
        kind: 'error',
      });
      return;
    }

    const titles: Record<string, string> = {
      numeric: `Simulacro: trampas numéricas (${selected.length} preguntas)`,
      confident_wrong: `Simulacro: tus fallos con confianza (${selected.length} preguntas)`,
      mixed: `Simulacro con penalización (${selected.length} preguntas)`,
    };

    setRunnerItems(selected);
    setRunnerTitle(titles[subType] || `Simulacro con penalización (${selected.length} preguntas)`);
    setRunnerMode('sniper');
    setRunnerBaremoPenalty(penalty);
    setRunnerInitialIndex(0);
    setRunnerInitialResults(undefined);
    setRunnerSessionId(`sniper-${Date.now()}`);
    setActiveTab('runner');
  };

  // Launch exam-like simulacro: hard questions with official -0.25 penalty
  const handleStartSimulacro = () => {
    handleStartSniper({ subType: 'mixed', count: 15, baremoPenalty: 0.25 });
  };

  // Launch formative drill: Plazos y Cuantías (numeric traps, no penalty)
  const handleStartPlazosDrill = () => {
    const topicScope = selectedTopicId !== 'all' ? selectedTopicId : undefined;
    const selected = selectPlazosDrillItems(items, openErrors, { count: 12, topicScope });

    if (selected.length === 0) {
      setToast({
        message:
          'No hay preguntas de plazos o cuantías en este ámbito. Prueba con "Todo el temario".',
        kind: 'error',
      });
      return;
    }

    setRunnerItems(selected);
    setRunnerTitle(`Drill: plazos y cuantías (${selected.length})`);
    setRunnerMode('drill');
    setRunnerBaremoPenalty(0);
    setRunnerInitialIndex(0);
    setRunnerInitialResults(undefined);
    setRunnerSessionId(`drill-plazos-${Date.now()}`);
    setActiveTab('runner');
  };

  // Launch formative drill: Duelo de Conceptos (confusion pairs, no penalty)
  const handleStartDuelDrill = () => {
    const topicScope = selectedTopicId !== 'all' ? selectedTopicId : undefined;
    const selected = selectDuelDrillItems(items, openErrors, confusionPairs, {
      count: 12,
      topicScope,
    });

    if (selected.length === 0) {
      setToast({
        message:
          'No hay pares de confusión con preguntas en este ámbito. Prueba con "Todo el temario".',
        kind: 'error',
      });
      return;
    }

    setRunnerItems(selected);
    setRunnerTitle(`Duelo de conceptos (${selected.length})`);
    setRunnerMode('duel');
    setRunnerBaremoPenalty(0);
    setRunnerInitialIndex(0);
    setRunnerInitialResults(undefined);
    setRunnerSessionId(`drill-duel-${Date.now()}`);
    setActiveTab('runner');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0c0f17] text-slate-100">
        <div className="h-16 border-b border-[#20293a] bg-[#121722]" />
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5"
          aria-busy="true"
          aria-live="polite"
        >
          <div className="h-8 w-64 max-w-full rounded-md bg-[#182030]/70 animate-pulse" />
          <div className="h-36 rounded-lg bg-[#121722] border border-[#20293a] animate-pulse" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-32 rounded-lg bg-[#121722] border border-[#20293a] animate-pulse"
              />
            ))}
          </div>
          <span className="sr-only">Iniciando OposiLab MCQ Trainer…</span>
        </div>
      </div>
    );
  }

  if (loadError && items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0c0f17] flex flex-col items-center justify-center text-slate-300 p-6 space-y-4">
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <div className="text-center max-w-md space-y-1">
          <h2 className="text-lg font-bold text-white">Error de conexión local</h2>
          <p className="text-xs text-slate-400">
            {loadError}
          </p>
        </div>
        <button
          onClick={() => {
            setLoadError(null);
            setIsLoading(true);
            loadData(selectedTopicId);
          }}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reintentar conexión</span>
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0f17] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-blue-200">
      {/* Skip link: first tab stop, visually hidden until focused */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-3 focus:py-2 focus:rounded-md focus:bg-indigo-600 focus:text-white focus:text-xs focus:font-semibold"
      >
        Saltar al contenido principal
      </a>
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (attemptPending) {
            setToast({ message: 'Confirma el guardado del intento antes de cambiar de pantalla.', kind: 'error' });
            return;
          }
          if (activeTab === 'runner' && tab !== 'runner') {
            setPractice(undefined);
            setMicroLessonTopic(null);
            void loadData();
          }
          if (activeTab === 'runner' && tab !== 'runner' && runnerItems.length > 0) {
            // ActivityRunner unmounts and saves progress cleanly to localStorage;
            // clearing runnerItems ensures returning to 'Estudiar' opens StudySetup
            // instead of remounting at Question 1 and overwriting the saved session.
            setRunnerItems([]);
            setRunnerInitialIndex(0);
            setRunnerInitialResults(undefined);
            setRunnerInitialAttemptLogs(undefined);
            setRunnerSessionId(undefined);
          }
          if (tab !== 'runner' && showSupuestoMode) {
            setShowSupuestoMode(false);
          }
          setActiveTab(tab);
        }}
        dueCount={dueStats.dueToday}
        openErrorsCount={dueStats.openErrors}
        onOpenHelp={() => setIsHelpModalOpen(true)}
        onOpenJevLab={() => setIsJevLabModalOpen(true)}
        jevEnabled={settings.jev_enabled !== false}
        highContrast={highContrast}
        onToggleHighContrast={handleToggleHighContrast}
        topics={topics}
        selectedTopicId={selectedTopicId}
      />

      {/* Main Content Area */}
      <main id="main" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <Dashboard setup={setup}
            dueStats={dueStats}
            clusters={clusters}
            confusionPairs={confusionPairs}
            openErrors={openErrors}
            items={items}
            attempts={attempts}
            schedules={reviewSchedules}
            topics={topics}
            onOpenCreateTopic={() => setIsCreateTopicModalOpen(true)}
            onStartTopicDue={(topicId) => launch({ ...preferences(), kind: 'topic', topicIds: [topicId] })}
            onResumeSession={handleResumeSession}
            onGoToErrors={() => setActiveTab('errors')}
            onGoToStudy={() => setActiveTab('runner')}
          />
        )}

        {activeTab === 'runner' && (
          practice ? (
            <PracticeRunner extraCase={t11case} key={practice.id} initial={practice} bank={practiceBank} onBusy={setAttemptPending}
              exit={() => { setPractice(undefined); setActiveTab('dashboard'); void loadData(); }} launch={launch}/>
          ) : showSupuestoMode ? (
            <Suspense fallback={<div className="py-12 text-center text-xs text-slate-400">Cargando Supuesto Práctico…</div>}>
              <SupuestoPracticoRunner extraCase={t11case} start={startCase}
                onExit={() => {
                  setShowSupuestoMode(false);
                }}
              />
            </Suspense>
          ) : !microLessonTopic && runnerItems.length === 0 ? (
            <StudySetup setup={setup}
              topics={topics}
              selectedTopicId={selectedTopicId}
              onSelectTopic={(topicId) => setSelectedTopicId(topicId)}
              dueCount={scopedStatsTopic === selectedTopicId ? scopedDueStats.dueToday : undefined}
              dueError={scopedStatsError === selectedTopicId}
              eligibleCount={eligibleForPractice(selectedTopicId === 'all' ? items : items.filter((item) => item.topic_id === selectedTopicId)).length}
              onGoToContent={() => setActiveTab('content')}
              openErrorsCount={dueStats.openErrors}
              onStartDue={startSpecialistReview}
              onGoToErrors={() => setActiveTab('errors')}
              onStartSimulacro={handleStartSimulacro}
              onOpenInterleaved={() => setIsInterleavedModalOpen(true)}
              onStartPretest={() => handleStartPretest()}
              onStartPlazosDrill={handleStartPlazosDrill}
              onStartDuel={handleStartDuelDrill}
              onStartGuided={(topicId) => handleStartMicroLesson(topicId)}
              onStartSupuesto={() => setShowSupuestoMode(true)}
            />
          ) : microLessonTopic ? (
            <MicroLessonRunner
              topic={microLessonTopic}
              atoms={atoms.filter((a) => a.topic_id === microLessonTopic.id)}
              onExit={() => {
                setMicroLessonTopic(null);
                setActiveTab('dashboard');
                loadData();
              }}
              onItemCreated={loadData}
            />
          ) : (
          <ActivityRunner
            key={runnerSessionId ?? 'runner'}
            items={runnerItems}
            title={runnerTitle}
            mode={runnerMode}
            initialBaremoPenalty={runnerBaremoPenalty}
            initialIndex={runnerInitialIndex}
            initialResults={runnerInitialResults}
            initialSessionId={runnerSessionId}
            initialAttemptLogs={runnerInitialAttemptLogs}
            previousAttempts={attempts}
            clusters={clusters}
            confusionPairs={confusionPairs}
            onLaunchRepair={handleLaunchRepairSession}
            onExit={() => {
              setRunnerItems([]);
              setRunnerTitle('Test');
              setRunnerMode('srs');
              setRunnerBaremoPenalty(0.25);
              setRunnerInitialIndex(0);
              setRunnerInitialResults(undefined);
              setRunnerInitialAttemptLogs(undefined);
              setRunnerSessionId(undefined);
              setActiveTab('dashboard');
              loadData();
            }}
            onFinished={() => {
              setRunnerItems([]);
              setRunnerTitle('Test');
              setRunnerMode('srs');
              setRunnerBaremoPenalty(0.25);
              setRunnerInitialIndex(0);
              setRunnerInitialResults(undefined);
              setRunnerInitialAttemptLogs(undefined);
              setRunnerSessionId(undefined);
              loadData();
            }}
            setToast={setToast}
            onAttemptPendingChange={setAttemptPending}
          />
          )
        )}

        {activeTab === 'errors' && (
          <ErrorRepairStudio
            errors={openErrors}
            items={[...items, ...caseQuestions]}
            topics={topics}
            onRefresh={loadData}
            onLaunchRepairSession={handleLaunchRepairSession}
          />
        )}

        {activeTab === 'content' && (
          <Suspense fallback={<div className="py-12 text-center text-xs text-slate-400">Cargando Contenidos…</div>}>
            <ContentStudio
              atoms={atoms}
              clusters={clusters}
              confusionPairs={confusionPairs}
              topics={topics}
              items={items}
              onRefresh={loadData}
              setToast={setToast}
            />
          </Suspense>
        )}

        {activeTab === 'items' && (
          <ItemBank
            items={items}
            topics={topics}
            clusters={clusters}
            confusionPairs={confusionPairs}
            warnings={warnings}
            onRefresh={loadData}
            onPreviewItem={(item) => {
              setRunnerItems([item]);
              setRunnerTitle('Previsualización de Ítem');
              setRunnerMode('activity_specific');
              setActiveTab('runner');
            }}
            setToast={setToast}
          />
        )}

        {activeTab === 'chat' && (
          <Suspense fallback={<div className="py-12 text-center text-xs text-slate-400">Cargando Consultor…</div>}>
            <AiChatbot
              topics={topics}
              clusters={clusters}
              confusionPairs={confusionPairs}
              onItemCreated={loadData}
              onAtomCreated={loadData}
              onPracticeItem={(item) => {
                setRunnerItems([item]);
                setRunnerTitle('Práctica Inmediata de Ítem Generado');
                setRunnerMode('activity_specific');
                setActiveTab('runner');
              }}
            />
          </Suspense>
        )}

        {activeTab === 'export' && (
          <Suspense fallback={<div className="py-12 text-center text-xs text-slate-400">Cargando Ajustes…</div>}>
            <ExportSettingsMethodModal settings={settings} onRefresh={loadData} />
          </Suspense>
        )}
      </main>

      {/* Modals */}
      <InterleavedBlockModal
        isOpen={isInterleavedModalOpen}
        onClose={() => setIsInterleavedModalOpen(false)}
        onLaunchBlock={handleLaunchInterleavedBlock}
        topics={topics}
        defaultTopicId={selectedTopicId !== 'all' ? selectedTopicId : undefined}
        setToast={setToast}
      />

      <CreateTopicModal
        isOpen={isCreateTopicModalOpen}
        onClose={() => setIsCreateTopicModalOpen(false)}
        onTopicCreated={(newTopic) => {
          setSelectedTopicId(newTopic.id);
          loadData(newTopic.id);
        }}
      />

      <HelpShortcutsModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />

      {isJevLabModalOpen && (
        <Suspense fallback={null}>
          <JevLabModal
            isOpen={isJevLabModalOpen}
            onClose={() => setIsJevLabModalOpen(false)}
            items={items}
            atoms={atoms}
            topics={topics}
            clusters={clusters}
            confusionPairs={confusionPairs}
          />
        </Suspense>
      )}

      {/* Non-blocking toast (replaces native alert()) */}
      {toast && (
        <div
          role="alert"
          aria-live="assertive"
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] flex items-start gap-3 max-w-[calc(100vw-2rem)] sm:max-w-md px-4 py-3 rounded-xl border shadow-2xl text-sm ${
            toast.kind === 'error'
              ? 'bg-rose-950/95 border-rose-500/60 text-rose-100'
              : 'bg-[#121722]/95 border-slate-600 text-slate-100'
          }`}
        >
          <AlertTriangle
            className={`w-4 h-4 shrink-0 mt-0.5 ${
              toast.kind === 'error' ? 'text-rose-400' : 'text-indigo-400'
            }`}
          />
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Cerrar aviso"
            className="shrink-0 -mr-1 -mt-1 p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition"
          >
            <span aria-hidden="true" className="text-base leading-none">×</span>
          </button>
        </div>
      )}
    </div>
  );
}
