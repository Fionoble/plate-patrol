import { useEffect, useMemo, useState } from 'preact/hooks';
import { useLocation } from 'preact-iso';
import { Icon } from '../components/Icon';
import type { MealLog, UserProfile } from '../types';
import { getRecentMealLogs } from '../db';

interface HistoryProps {
  profile: UserProfile | null;
}

type MealType = MealLog['meal'];

const MEAL_LABEL: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack: 'Snack',
};

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function History({ profile }: HistoryProps) {
  const { route } = useLocation();
  const [logs, setLogs] = useState<MealLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        const recent = await getRecentMealLogs(90);
        if (!mounted) return;
        setLogs(recent.sort((a, b) => b.timestamp - a.timestamp));
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  const groups = useMemo(() => {
    const byId = logs.map((l) => {
      const kcal = l.entries.reduce((s, e) => s + e.calories, 0);
      return { log: l, kcal };
    });
    return byId;
  }, [logs]);

  return (
    <div class="flex-1 overflow-y-auto no-scrollbar pb-24">
      <header class="sticky top-0 z-30 bg-bg-dark/95 backdrop-blur-md border-b border-white/5 pt-safe">
        <div class="px-4 py-4 flex items-center justify-between">
          <h1 class="text-lg font-bold tracking-tight">History</h1>
          <button
            onClick={() => route('/settings')}
            class="w-10 h-10 flex items-center justify-center rounded-full bg-surface-dark text-slate-300 hover:text-primary transition-colors"
            title="Settings"
          >
            <Icon name="settings" />
          </button>
        </div>
      </header>

      <div class="px-4 pt-4 space-y-3">
        {loading ? (
          <div class="flex items-center justify-center py-8">
            <div class="flex flex-col items-center gap-3">
              <div class="w-10 h-10 rounded-full border-3 border-primary/30 border-t-primary animate-spin" />
              <span class="text-sm text-slate-400">Loading history…</span>
            </div>
          </div>
        ) : groups.length === 0 ? (
          <div class="text-center py-10">
            <Icon name="history" class="text-4xl text-slate-600 mb-2" />
            <p class="text-slate-300 text-sm">No history yet</p>
            <p class="text-slate-500 text-xs mt-1">Log meals to see them here.</p>
          </div>
        ) : (
          groups.map(({ log, kcal }) => {
            const isOpen = !!expanded[log.id];
            const mealLabel = MEAL_LABEL[log.meal];
            const time = formatTime(log.timestamp);

            return (
              <div key={log.id} class="bg-surface-dark rounded-xl border border-white/5 overflow-hidden">
                <button
                  onClick={() => setExpanded((prev) => ({ ...prev, [log.id]: !prev[log.id] }))}
                  class="w-full text-left px-4 py-4 flex items-start justify-between gap-3"
                >
                  <div class="flex items-start gap-3">
                    <div class="w-10 h-10 rounded-lg bg-surface-darker flex items-center justify-center">
                      <Icon name={log.meal === 'breakfast' ? 'egg_alt' : log.meal === 'lunch' ? 'lunch_dining' : log.meal === 'dinner' ? 'dinner_dining' : 'cookie'} class="text-primary" />
                    </div>
                    <div>
                      <div class="flex items-center gap-2">
                        <h3 class="text-sm font-semibold text-white">{mealLabel}</h3>
                        <span class="text-xs text-slate-400">{time}</span>
                      </div>
                      <div class="text-xs text-slate-400 mt-1">
                        {log.entries.length === 0 ? '—' : log.entries.length === 1 ? log.entries[0].name : `${log.entries[0].name} + ${log.entries.length - 1} more`}
                      </div>
                    </div>
                  </div>
                  <div class="shrink-0 text-right">
                    <div class="text-sm font-semibold text-white">{kcal} cal</div>
                    <div class="text-xs text-slate-500 mt-1">
                      {isOpen ? 'Hide' : 'Details'}
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div class="px-4 pb-4 pt-0">
                    <div class="mt-1 space-y-2">
                      {log.entries.map((e) => (
                        <div key={e.id} class="flex items-center justify-between bg-surface-darker rounded-lg p-3">
                          <div class="min-w-0">
                            <div class="text-sm text-white truncate">{e.name}</div>
                            <div class="text-[10px] text-slate-400 mt-0.5">
                              P: {e.protein}g • C: {e.carbs}g • F: {e.fats}g
                            </div>
                          </div>
                          <div class="ml-3 text-sm text-slate-200 font-medium shrink-0">{e.calories} cal</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
