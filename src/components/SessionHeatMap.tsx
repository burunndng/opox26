import React, { useMemo } from 'react';
import { Flame } from 'lucide-react';
import { Cluster, ConfusionPair, Item } from '../types.ts';
import { SessionAttemptLog } from './ActivityRunner.tsx';

/**
 * Session heat map (spec §9.11 / §11): where THIS block went wrong, shown
 * immediately after practicing so the next action is obvious.
 */
interface SessionHeatMapProps {
  items: Item[];
  attemptLogs: SessionAttemptLog[];
  clusters?: Cluster[];
  confusionPairs?: ConfusionPair[];
  className?: string;
}

interface Row {
  key: string;
  label: string;
  attempted: number;
  correct: number;
  accuracy: number;
}

export function SessionHeatMap({
  items,
  attemptLogs,
  clusters = [],
  confusionPairs = [],
  className = '',
}: SessionHeatMapProps) {
  const { clusterRows, pairRows, calibrationDelta, total } = useMemo(() => {
    const byId = new Map(items.map((i) => [i.id, i]));
    const clusterNames = new Map(clusters.map((c) => [c.id, c.name]));
    const pairNames = new Map(confusionPairs.map((p) => [p.id, `${p.concept_a} vs ${p.concept_b}`]));
    const clusterMap = new Map<string, Row>();
    const pairMap = new Map<string, Row>();
    let confSum = 0;
    let graded = 0;
    let correct = 0;

    for (const log of attemptLogs) {
      const item = byId.get(log.itemId);
      if (!item) continue;
      correct += log.correct ? 1 : 0;
      confSum += log.confidence;
      graded += 1;
      if (item.cluster_id) {
        const key = item.cluster_id;
        const row = clusterMap.get(key) ?? {
          key,
          label: clusterNames.get(key) ?? key.replace(/^cluster_/, '').replace(/_/g, ' '),
          attempted: 0,
          correct: 0,
          accuracy: 0,
        };
        row.attempted += 1;
        if (log.correct) row.correct += 1;
        row.accuracy = Math.round((row.correct / row.attempted) * 100);
        clusterMap.set(key, row);
      }
      if (item.confusion_pair_id) {
        const key = item.confusion_pair_id;
        const row = pairMap.get(key) ?? {
          key,
          label: pairNames.get(key) ?? key.replace(/^pair_/, '').replace(/_/g, ' '),
          attempted: 0,
          correct: 0,
          accuracy: 0,
        };
        row.attempted += 1;
        if (log.correct) row.correct += 1;
        row.accuracy = Math.round((row.correct / row.attempted) * 100);
        pairMap.set(key, row);
      }
    }

    const sortRows = (m: Map<string, Row>) =>
      Array.from(m.values()).sort((a, b) => a.accuracy - b.accuracy).slice(0, 4);

    return {
      clusterRows: sortRows(clusterMap),
      pairRows: sortRows(pairMap),
      calibrationDelta:
        graded > 0 ? Number((confSum / (graded * 3) - correct / graded).toFixed(2)) : 0,
      total: attemptLogs.length,
    };
  }, [items, attemptLogs, clusters, confusionPairs]);

  if (total === 0 || (clusterRows.length === 0 && pairRows.length === 0)) return null;

  const barColor = (acc: number) =>
    acc >= 80 ? 'bg-emerald-500' : acc >= 50 ? 'bg-amber-500' : 'bg-rose-500';

  return (
    <div className={`mt-6 p-4 rounded-xl bg-[#0c0f17] border border-[#20293a] text-left space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Flame className="w-4 h-4 text-rose-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Mapa de calor de la sesión
          </h3>
        </div>
        <span
          className={`text-[11px] font-mono px-2 py-0.5 rounded ${
            calibrationDelta > 0.25 ? 'text-rose-300 bg-rose-950/40' : calibrationDelta < -0.25 ? 'text-sky-300 bg-sky-950/40' : 'text-slate-400 bg-[#121722]'
          }`}
          title="Confianza media normalizada (0–1) menos acierto real (0–1). Positivo = sobreconfianza en este bloque."
        >
          Δ conf {calibrationDelta > 0 ? '+' : ''}{calibrationDelta}
        </span>
      </div>

      {clusterRows.length > 0 && (
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">Bloques temáticos tocados</p>
          <div className="space-y-1.5">
            {clusterRows.map((r) => (
              <div key={r.key} className="space-y-0.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-300 truncate max-w-[70%]" title={r.label}>{r.label}</span>
                  <span className="font-mono text-slate-400">{r.correct}/{r.attempted}</span>
                </div>
                <div className="h-1.5 bg-[#182030] rounded-full overflow-hidden">
                  <div className={`h-full ${barColor(r.accuracy)} transition-all`} style={{ width: `${r.accuracy}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {pairRows.length > 0 && (
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5">Pares discriminados</p>
          <div className="flex flex-wrap gap-1.5">
            {pairRows.map((r) => (
              <span
                key={r.key}
                className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                  r.accuracy >= 80 ? 'bg-emerald-950/50 text-emerald-300' : r.accuracy >= 50 ? 'bg-amber-950/50 text-amber-300' : 'bg-rose-950/50 text-rose-300'
                }`}
                title={r.label}
              >
                {r.label} · {r.accuracy}%
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
