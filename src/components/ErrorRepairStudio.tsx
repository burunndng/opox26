import React, { useState, useRef } from 'react';
import {
  AlertOctagon,
  CheckCircle,
  Wrench,
  Flame,
  Search,
  BookOpen,
  Filter,
  Play,
  RotateCcw,
  Printer,
  FileText,
  Copy,
  Check,
  X,
  Scale,
} from 'lucide-react';
import { ErrorLog, Item, Topic } from '../types.ts';
import { routeForError } from '../utils/repairRouting.ts';
import { api } from '../api.ts';
import { trapLabelEs } from '../utils/trapLabels.ts';
import { useFocusTrap } from '../utils/useFocusTrap.ts';
import { TopicBlockSelect } from './TopicBlockSelect.tsx';
import { ConfirmDialog } from './ConfirmDialog.tsx';

interface ErrorRepairStudioProps {
  errors: ErrorLog[];
  items: Item[];
  topics: Topic[];
  onRefresh: () => void;
  onLaunchRepairSession: (itemIds: string[]) => void;
}

/** Plain-Spanish meaning of each error taxonomy code (see types.ts). */
const ERROR_CODE_HINTS: Array<{ code: string; label: string }> = [
  { code: 'E1', label: 'No sabía la regla' },
  { code: 'E2', label: 'La sabía pero la olvidé bajo presión' },
  { code: 'E3', label: 'Leí mal el enunciado' },
  { code: 'E4', label: 'Ignoré la excepción o el matiz' },
  { code: 'E5', label: 'Confundí dos conceptos' },
  { code: 'E6', label: 'Número, plazo o importe incorrecto' },
  { code: 'E7', label: 'Acerté por suerte (reconocimiento)' },
  { code: 'E8', label: 'Seguro y equivocado (misconcepción)' },
  { code: 'E9', label: 'Selección descuidada' },
  { code: 'E10', label: 'Presión de tiempo' },
  { code: 'E11', label: 'Caí en una redacción familiar' },
  { code: 'E12', label: 'Cambié la respuesta sin justificación' },
  { code: 'E13', label: 'Generé mal pero elegí la opción correcta' },
  { code: 'E14', label: 'Generé bien pero elegí la opción incorrecta' },
  { code: 'E15', label: 'Objeto jurídico equivocado' },
  { code: 'E16', label: 'Fecha de inicio equivocada' },
  { code: 'E17', label: 'Órgano competente equivocado' },
  { code: 'E18', label: 'Afirmación demasiado amplia' },
  { code: 'E19', label: 'Afirmación demasiado estrecha' },
  { code: 'E20', label: 'Verdadero pero irrelevante' },
];

export const ErrorRepairStudio: React.FC<ErrorRepairStudioProps> = ({
  errors: history,
  items,
  topics,
  onRefresh,
  onLaunchRepairSession,
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'confident_wrong' | 'open' | 'repaired'>(
    'open'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [repairConfirmOpen, setRepairConfirmOpen] = useState(false);
  const dossierRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(isDossierOpen, () => setIsDossierOpen(false), dossierRef);
  const [copiedDossier, setCopiedDossier] = useState(false);

  // Keep the most serious unresolved entry per question; retain the full log for export.
  const grouped = new Map<string, ErrorLog>();
  for (const e of history) {
    const prev = grouped.get(e.item_id);
    const rank = (x: ErrorLog) => (['open','repairing'].includes(x.status) ? 2 : 0) + Number(x.confidence === 3);
    if (!prev || rank(e) > rank(prev) || (rank(e) === rank(prev) && e.created_at >= prev.created_at)) grouped.set(e.item_id, e);
  }
  const errors = [...grouped.values()];
  const itemMap = new Map(items.map((i) => [i.id, i]));

  /** Topic of an error: prefer the linked item's topic, fall back to the log's own. */
  const topicOfError = (e: ErrorLog): string | undefined =>
    itemMap.get(e.item_id)?.topic_id || e.topic_id || undefined;

  // Per-topic open counts for the dropdown (all statuses, so the opositor can
  // see where the failures concentrate before switching tab).
  const errorsByTopic = new Map<string, number>();
  for (const e of errors) {
    const tid = topicOfError(e);
    if (tid) errorsByTopic.set(tid, (errorsByTopic.get(tid) ?? 0) + 1);
  }

  const filteredErrors = errors.filter((e) => {
    if (filterTab === 'open' && !['open','repairing'].includes(e.status)) return false;
    if (filterTab === 'repaired' && e.status !== 'repaired') return false;
    if (filterTab === 'confident_wrong' && e.confidence !== 3) return false;
    if (selectedTopicId !== 'all' && topicOfError(e) !== selectedTopicId) return false;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const basis = (e.legal_basis || '').toLowerCase();
      const rule = (e.corrective_rule || '').toLowerCase();
      const item = itemMap.get(e.item_id);
      const stem = (item?.stem || '').toLowerCase();
      return basis.includes(term) || rule.includes(term) || stem.includes(term);
    }
    return true;
  });

  const handleAcknowledge = async (errorId: string) => {
    try {
      await api.updateError(errorId, { acknowledged_at: new Date().toISOString() });
      onRefresh();
    } catch (err) {
      console.error('Failed to acknowledge correction:', err);
    }
  };

  const handleRepairItem = (itemId: string) => {
    onLaunchRepairSession([itemId]);
  };

  // Generate Markdown for Dossier
  const generateDossierMarkdown = () => {
    const confidentErrors = errors.filter((e) => e.confidence === 3);
    const openErrors = errors.filter((e) => ['open','repairing'].includes(e.status));

    let md = `# CUADERNO DE FALLOS Y TRAMPAS — OPOSILAB (SEGURIDAD SOCIAL)\n`;
    md += `Generado: ${new Date().toLocaleDateString('es-ES')} | Total Errores Abiertos: ${openErrors.length} | Con confianza máxima (críticos): ${confidentErrors.length}\n\n`;
    md += `---\n\n`;

    md += `## 1. REGLAS CORRECTIVAS Y TRAMPAS FRECUENTES\n\n`;
    filteredErrors.forEach((err, idx) => {
      const item = itemMap.get(err.item_id);
      md += `### Fallo #${idx + 1}: ${item?.stem || 'Pregunta'}\n`;
      md += `- **Base Legal:** ${err.legal_basis || item?.legal_basis || 'TRLGSS'}\n`;
      md += `- **Taxonomía:** ${err.error_type_code || 'E5'} | Confianza al responder: ${err.confidence}/3 ${err.confidence === 3 ? '[CONFIDENT-WRONG]' : ''}\n`;
      if (err.trap_type) md += `- **Trampa Psicométrica:** ${trapLabelEs(err.trap_type)}\n`;
      md += `- **Regla Correctiva:** ${err.corrective_rule || item?.corrective_rule || item?.why_correct}\n`;
      md += `\n---\n\n`;
    });

    return md;
  };

  const handleCopyDossier = () => {
    const md = generateDossierMarkdown();
    navigator.clipboard.writeText(md);
    setCopiedDossier(true);
    setTimeout(() => setCopiedDossier(false), 2000);
  };

  const handlePrintDossier = () => {
    window.print();
  };

  return (
    <>
    <div className="max-w-7xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-[#121722] border border-[#20293a] p-6 rounded-lg shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Wrench className="w-5 h-5 text-amber-500" />
            <h1 className="text-xl font-bold text-white tracking-tight">
              Mis fallos
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Cada fallo es una oportunidad. Repasa tus errores por regla hasta que queden fijados.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsDossierOpen(true)}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md bg-[#182030] hover:bg-[#20293a] text-slate-200 text-xs font-semibold border border-[#20293a] transition"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Cuaderno de Fallos</span>
          </button>

          {filteredErrors.length > 0 && (
            <button
              onClick={() => {
                // Bulk guard: launching a repair session closes N error logs,
                // effectively irreversible from here — confirm only when the
                // user is bulk-closing a list they may still be studying.
                if (filteredErrors.length > 5) {
                  setRepairConfirmOpen(true);
                  return;
                }
                onLaunchRepairSession(filteredErrors.map((e) => e.item_id));
              }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition"
            >
              <Play className="w-4 h-4" />
              <span>Reparar Todos ({filteredErrors.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Error-code legend: makes the taxonomy on each card self-explanatory */}
      <details className="group rounded-lg border border-[#20293a] bg-[#121722]/60">
        <summary className="cursor-pointer list-none px-4 py-3 text-xs font-semibold text-slate-300 flex items-center justify-between">
          <span>¿Qué significa el código de cada fallo? (E1–E20)</span>
          <span className="text-slate-500 group-open:rotate-180 transition-transform" aria-hidden="true">
            ▾
          </span>
        </summary>
        <div className="px-4 pb-4 space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
            {ERROR_CODE_HINTS.map(({ code, label }) => (
              <span key={code}>
                <strong className="text-slate-200 font-mono">{code}</strong> · {label}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 pt-1 border-t border-[#20293a]">
            Reparar vuelve a intentar el ítem. Los fallos <strong className="text-rose-300">E8</strong>{' '}
            (seguro y equivocado) tienen prioridad en la cola de repaso.
          </p>
        </div>
      </details>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilterTab('open')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              filterTab === 'open'
                ? 'bg-amber-600 text-white'
                : 'bg-[#121722] text-slate-400 hover:text-white'
            }`}
          >
            Errores Abiertos ({errors.filter((e) => ['open','repairing'].includes(e.status)).length})
          </button>
          <button
            onClick={() => setFilterTab('confident_wrong')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              filterTab === 'confident_wrong'
                ? 'bg-rose-600 text-white'
                : 'bg-[#121722] text-slate-400 hover:text-white'
            }`}
          >
            Con confianza máxima ({errors.filter((e) => e.confidence === 3).length})
          </button>
          <button
            onClick={() => setFilterTab('repaired')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              filterTab === 'repaired'
                ? 'bg-emerald-600 text-white'
                : 'bg-[#121722] text-slate-400 hover:text-white'
            }`}
          >
            Reparados ({errors.filter((e) => e.status === 'repaired').length})
          </button>
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
              filterTab === 'all'
                ? 'bg-slate-700 text-white'
                : 'bg-[#121722] text-slate-400 hover:text-white'
            }`}
          >
            Todos ({errors.length})
          </button>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <TopicBlockSelect
            id="error-topic-filter"
            topics={topics}
            value={selectedTopicId}
            onChange={setSelectedTopicId}
            label="Filtrar fallos por tema"
            allLabel="Todos los temas"
            formatTopicLabel={(topic) => `${topic.name} (${errorsByTopic.get(topic.id) ?? 0})`}
          />

          <div className="relative flex-1 sm:flex-none sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por base legal o regla..." aria-label="Buscar por base legal o regla..."
              className="w-full bg-[#121722] border border-[#20293a] rounded-md pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Errors List */}
      <div className="space-y-3">
        {filteredErrors.length === 0 ? (
          <div className="p-12 text-center bg-[#121722] border border-[#20293a] rounded-lg text-slate-400">
            <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-sm font-medium text-white">No hay errores en esta categoría.</p>
            <p className="text-xs text-slate-500 mt-1">
              ¡Excelente! Tus respuestas están calibradas o ya has reparado los fallos anteriores.
            </p>
          </div>
        ) : (
          filteredErrors.map((err) => {
            const item = itemMap.get(err.item_id);
            const isConfident = err.confidence === 3;
            const topicName = topics.find((t) => t.id === topicOfError(err))?.name;

            return (
              <div
                key={err.id}
                className={`p-5 rounded-lg border transition flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isConfident
                    ? 'bg-rose-950/20 border-rose-900/50 hover:border-rose-800'
                    : 'bg-[#121722] border-[#20293a] hover:border-[#20293a]'
                }`}
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                        isConfident
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {err.error_type_code || 'E5'} · Confianza: {err.confidence}/3
                    </span>

                    {err.legal_basis && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#182030] text-slate-300 border border-[#20293a]">
                        {err.legal_basis}
                      </span>
                    )}

                    {err.trap_type && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">
                        Trampa: {trapLabelEs(err.trap_type)}
                      </span>
                    )}

                    {topicName && (
                      <span
                        className="text-[10px] px-2 py-0.5 rounded bg-[#182030] text-slate-400 border border-[#20293a]"
                        title={topicName}
                      >
                        {topicName}
                      </span>
                    )}

                    <span className="text-[10px] text-slate-500 font-mono">
                      {new Date(err.created_at).toLocaleDateString('es-ES')}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-slate-200 font-legal-serif">
                    {item?.stem || 'Pregunta no disponible'}
                  </p>

                  <div className="p-3 bg-[#0c0f17] rounded-md text-xs space-y-1 border border-[#20293a]">
                    <p className="text-slate-300">
                      <span className="font-semibold text-amber-500">Regla Correctiva: </span>
                      {err.corrective_rule || item?.corrective_rule || item?.why_correct}
                    </p>
                    <p className="text-slate-400">
                      {err.status === 'repairing' ? 'Un día superado. Falta confirmarlo otro día.' : ''}
                      Intentos fallidos · {history.filter(e => e.item_id === err.item_id).length}
                    </p>
                    <p className="text-slate-300">
                      {routeForError(err,item).r.replace(/ ?\(E\d+\)$/, '')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => handleRepairItem(err.item_id)}
                    className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition flex items-center space-x-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reparar Ahora</span>
                  </button>

                  {err.acknowledged_at ? <span className="text-xs text-slate-400">Revisada</span> : err.status === 'open' && (
                    <button
                      onClick={() => handleAcknowledge(err.id)}
                      className="px-3 py-2 rounded-md bg-[#182030] hover:bg-[#20293a] text-slate-300 text-xs font-medium border border-[#20293a] transition"
                      title="He leído la corrección. La reparación se verifica en días distintos." aria-label="Marcar regla como revisada"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Dossier Modal */}
      {isDossierOpen && (
        <div
          ref={dossierRef}
          tabIndex={-1}
          className="fixed inset-0 z-50 bg-[#0c0f17]/80 backdrop-blur-sm flex items-center justify-center p-4 outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
        >
          <div className="bg-[#121722] border border-[#20293a] rounded-lg w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#20293a] flex items-center justify-between bg-[#0c0f17]/50">
              <div className="flex items-center space-x-2.5">
                <BookOpen className="w-5 h-5 text-amber-500" />
                <div>
                  <h3 id="dossier-modal-title" className="text-sm font-bold text-white">
                    Cuaderno de Fallos &amp; Trampas — Formato Impresión / Estudio Offline
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Dossier estructurado con reglas correctivas, taxonomía de errores y bases legales
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopyDossier}
                  className="px-3 py-1.5 rounded-md bg-[#182030] hover:bg-[#20293a] text-slate-200 text-xs font-semibold border border-[#20293a] transition flex items-center space-x-1.5"
                >
                  {copiedDossier ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDossier ? '¡Copiado!' : 'Copiar Markdown'}</span>
                </button>

                <button
                  onClick={handlePrintDossier}
                  className="px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow transition flex items-center space-x-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir / PDF</span>
                </button>

                <button
                  onClick={() => setIsDossierOpen(false)}
                  aria-label="Cerrar cuaderno de fallos"
                  className="h-9 w-9 flex items-center justify-center p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-[#182030] transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body / Printable View */}
            <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-xs leading-relaxed bg-[#121722]">
              <div className="p-4 bg-[#0c0f17] rounded-md border border-[#20293a] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">Resumen Ejecutivo de Errores Activos</h4>
                  <p className="text-slate-400 mt-0.5">
                    Total mostrados: <strong className="text-white tabular-nums">{filteredErrors.length}</strong> · Con confianza máxima: <strong className="text-rose-400 tabular-nums">{filteredErrors.filter(e => e.confidence === 3).length}</strong>
                  </p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 bg-amber-500/10 text-amber-300 rounded border border-amber-500/30">
                  OposiLab SS Tema 7
                </span>
              </div>

              <div className="space-y-4">
                {filteredErrors.map((err, i) => {
                  const item = itemMap.get(err.item_id);
                  return (
                    <div
                      key={err.id}
                      className="p-4 rounded-md bg-[#0c0f17]/80 border border-[#20293a] space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#20293a]/80 pb-2">
                        <span className="font-bold text-slate-300 font-mono text-[11px]">
                          Fallo #{i + 1}
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-0.5 rounded bg-[#182030] text-slate-300 font-mono font-semibold text-[10px]">
                            {err.legal_basis || item?.legal_basis || 'TRLGSS'}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${err.confidence === 3 ? 'bg-rose-500/20 text-rose-300 font-bold' : 'bg-[#182030] text-slate-400'}`}>
                            Confianza: {err.confidence}/3
                          </span>
                          {err.trap_type && (
                            <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 text-[10px]">
                              {trapLabelEs(err.trap_type)}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="font-semibold text-white text-xs font-legal-serif">{item?.stem}</p>

                      <div className="p-2.5 rounded-md bg-[#121722] border border-[#20293a] text-slate-300">
                        <p className="font-semibold text-amber-400 mb-0.5">Regla Correctiva & Explicación:</p>
                        <p>{err.corrective_rule || item?.corrective_rule || item?.why_correct}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    {repairConfirmOpen && (
      <ConfirmDialog
        isOpen={repairConfirmOpen}
        onClose={() => setRepairConfirmOpen(false)}
        onConfirm={() => {
          onLaunchRepairSession(filteredErrors.map((e) => e.item_id));
          setRepairConfirmOpen(false);
        }}
        title="Lanzar bloque de reparación"
        message={`¿Lanzar el bloque de reparación con ${filteredErrors.length} fallos? Se necesitan dos aciertos sin ayuda en días distintos para reparar un fallo.`}
        confirmLabel="Lanzar reparación"
        variant="danger"
      />
    )}
    </>
  );
};
