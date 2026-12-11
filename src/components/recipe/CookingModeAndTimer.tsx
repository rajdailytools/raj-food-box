import React, { useEffect, useState } from 'react';
import {
  Bell,
  BellOff,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  Timer,
  Trash2,
  X,
} from 'lucide-react';
import type { RecipeDefinition } from '../../data/recipesData';
import { formatScaledQuantity, scaleIngredientQuantity } from '../../utils/recipeMath';

interface ManagedTimer {
  id: string;
  label: string;
  totalSeconds: number;
  remainingSeconds: number;
  running: boolean;
  /** Wall-clock target timestamp in ms so background tab throttling never drifts accuracy */
  endTimestamp: number | null;
  completed: boolean;
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.ceil(sec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const rem = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // Ignore audio context restrictions
  }
}

function sendBrowserNotification(title: string, body: string) {
  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body });
    } catch {
      // Ignore notification errors in restricted iframes
    }
  }
}

/* ============================================================================
   MULTI-TIMER WIDGET (Runs accurately even when tab is unfocused)
   ============================================================================ */
export function CookingTimerWidget({ recipe }: { recipe: RecipeDefinition }) {
  const [timers, setTimers] = useState<ManagedTimer[]>(() =>
    recipe.steps
      .filter((s) => typeof s.durationMinutes === 'number' && s.durationMinutes > 0)
      .slice(0, 3)
      .map((s) => ({
        id: `step-${s.stepNumber}`,
        label: `Step ${s.stepNumber}: ${s.title}`,
        totalSeconds: (s.durationMinutes || 5) * 60,
        remainingSeconds: (s.durationMinutes || 5) * 60,
        running: false,
        endTimestamp: null,
        completed: false,
      }))
  );

  const [customLabel, setCustomLabel] = useState('');
  const [customMin, setCustomMin] = useState('5');
  const [customSec, setCustomSec] = useState('0');
  const [notifState, setNotifState] = useState<NotificationPermission | 'unsupported'>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return Notification.permission;
  });

  // Timestamp-driven tick so unfocused tabs stay accurate
  useEffect(() => {
    const hasRunning = timers.some((t) => t.running);
    if (!hasRunning) return;

    const interval = window.setInterval(() => {
      const now = Date.now();
      setTimers((prev) =>
        prev.map((t) => {
          if (!t.running || t.endTimestamp === null) return t;
          const remaining = Math.max(0, Math.ceil((t.endTimestamp - now) / 1000));
          if (remaining <= 0) {
            playGentleChime();
            sendBrowserNotification('Timer Complete — RajFoodBox', `${t.label} is finished!`);
            return {
              ...t,
              remainingSeconds: 0,
              running: false,
              endTimestamp: null,
              completed: true,
            };
          }
          return { ...t, remainingSeconds: remaining };
        })
      );
    }, 250);

    return () => window.clearInterval(interval);
  }, [timers]);

  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifState('unsupported');
      return;
    }
    try {
      const result = await Notification.requestPermission();
      setNotifState(result);
    } catch {
      setNotifState('denied');
    }
  };

  const toggleRun = (id: string) => {
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (t.running) {
          const remaining =
            t.endTimestamp !== null ? Math.max(0, Math.ceil((t.endTimestamp - Date.now()) / 1000)) : t.remainingSeconds;
          return { ...t, running: false, endTimestamp: null, remainingSeconds: remaining };
        }
        const startFrom = t.remainingSeconds <= 0 ? t.totalSeconds : t.remainingSeconds;
        return {
          ...t,
          running: true,
          completed: false,
          remainingSeconds: startFrom,
          endTimestamp: Date.now() + startFrom * 1000,
        };
      })
    );
  };

  const resetTimer = (id: string) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, running: false, completed: false, endTimestamp: null, remainingSeconds: t.totalSeconds }
          : t
      )
    );
  };

  const deleteTimer = (id: string) => {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTimer = (e: React.FormEvent) => {
    e.preventDefault();
    const mins = Math.max(0, Math.min(360, Math.floor(Number(customMin) || 0)));
    const secs = Math.max(0, Math.min(59, Math.floor(Number(customSec) || 0)));
    const total = mins * 60 + secs;
    if (total <= 0) return;

    setTimers((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        label: customLabel.trim() || `Custom Timer (${mins}m ${secs}s)`,
        totalSeconds: total,
        remainingSeconds: total,
        running: false,
        endTimestamp: null,
        completed: false,
      },
    ]);
    setCustomLabel('');
  };

  return (
    <section
      id="cooking-timer"
      aria-labelledby="cooking-timer-heading"
      className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2
            id="cooking-timer-heading"
            className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
          >
            <Timer className="w-6 h-6 text-[#EA580C] shrink-0" />
            Multi-Step Cooking Timer
          </h2>
          <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
            Run independent timers for marinating, simmering gravy, and frying batches. Uses wall-clock timestamps so
            timers stay accurate even if you switch browser tabs.
          </p>
        </div>

        {/* Honest Browser Notification Status */}
        <div className="shrink-0">
          {notifState === 'granted' ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
              <Bell className="w-4 h-4" /> Browser Alerts Enabled
            </span>
          ) : notifState === 'default' ? (
            <button
              type="button"
              onClick={requestNotificationPermission}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2 text-xs font-bold text-[#422006] dark:text-amber-100 hover:border-[#EA580C] transition cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5 text-[#EA580C]" /> Enable Completion Alerts
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
              <BellOff className="w-4 h-4 text-stone-400" />
              {notifState === 'denied'
                ? 'Browser notifications blocked (visual + chime alerts active)'
                : 'Browser notifications unavailable (visual + chime alerts active)'}
            </span>
          )}
        </div>
      </div>

      {/* Add Custom Timer */}
      <form
        onSubmit={handleAddTimer}
        className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 rounded-2xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/75 dark:border-amber-900/45 p-3.5"
      >
        <input
          type="text"
          value={customLabel}
          onChange={(e) => setCustomLabel(e.target.value)}
          placeholder="Timer label (e.g. Rest Chalupa Dough)"
          aria-label="Custom timer label"
          className="sm:col-span-5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-3 py-2 text-sm text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
        />
        <div className="sm:col-span-2 flex items-center gap-1.5">
          <input
            type="number"
            min={0}
            max={360}
            value={customMin}
            onChange={(e) => setCustomMin(e.target.value)}
            aria-label="Timer minutes"
            className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-2.5 py-2 font-mono text-sm font-bold text-[#422006] dark:text-amber-50"
          />
          <span className="text-xs font-bold text-[#6B4423] dark:text-amber-200/75">min</span>
        </div>
        <div className="sm:col-span-2 flex items-center gap-1.5">
          <input
            type="number"
            min={0}
            max={59}
            value={customSec}
            onChange={(e) => setCustomSec(e.target.value)}
            aria-label="Timer seconds"
            className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-2.5 py-2 font-mono text-sm font-bold text-[#422006] dark:text-amber-50"
          />
          <span className="text-xs font-bold text-[#6B4423] dark:text-amber-200/75">sec</span>
        </div>
        <button
          type="submit"
          className="sm:col-span-3 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-3.5 py-2 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Timer
        </button>
      </form>

      {/* Active Timers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {timers.map((timer) => {
          const pct = timer.totalSeconds > 0 ? ((timer.totalSeconds - timer.remainingSeconds) / timer.totalSeconds) * 100 : 0;
          return (
            <div
              key={timer.id}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
                timer.completed
                  ? 'border-[#16A34A] bg-emerald-50/70 dark:bg-emerald-950/35'
                  : 'border-amber-200/80 dark:border-amber-900/50 bg-[#FFFBEB]/65 dark:bg-[#21150D]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-[#422006] dark:text-amber-50 leading-snug">
                  {timer.label}
                </p>
                <button
                  type="button"
                  onClick={() => deleteTimer(timer.id)}
                  aria-label={`Remove ${timer.label}`}
                  className="p-1 text-stone-400 hover:text-rose-600 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <p
                  className={`font-mono text-3xl font-extrabold tabular-nums ${
                    timer.completed ? 'text-[#16A34A]' : 'text-[#EA580C]'
                  }`}
                >
                  {formatClock(timer.remainingSeconds)}
                </p>
                {timer.completed && (
                  <p className="text-xs font-bold text-[#16A34A] mt-0.5">Timer Completed</p>
                )}
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-amber-200/60 dark:bg-amber-950 overflow-hidden">
                  <div
                    className={`h-full transition-all ${timer.completed ? 'bg-[#16A34A]' : 'bg-[#EA580C]'}`}
                    style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => toggleRun(timer.id)}
                  className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold px-3 py-2 transition cursor-pointer"
                >
                  {timer.running ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      {timer.remainingSeconds < timer.totalSeconds && timer.remainingSeconds > 0
                        ? 'Resume'
                        : 'Start'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => resetTimer(timer.id)}
                  aria-label={`Reset ${timer.label}`}
                  className="min-h-[40px] px-3 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] text-[#422006] dark:text-amber-100 hover:border-[#EA580C] transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================================
   INTERACTIVE STEP-BY-STEP COOKING MODE OVERLAY
   ============================================================================ */
interface CookingModeOverlayProps {
  recipe: RecipeDefinition;
  servings: number;
  initialStepIndex?: number;
  onClose: () => void;
}

export function CookingModeOverlay({
  recipe,
  servings,
  initialStepIndex = 0,
  onClose,
}: CookingModeOverlayProps) {
  const [stepIdx, setStepIdx] = useState(
    Math.min(recipe.steps.length - 1, Math.max(0, initialStepIndex))
  );
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const step = recipe.steps[stepIdx];
  const stepDefaultSeconds = (step.durationMinutes || 5) * 60;

  // Step timer driven by wall-clock timestamp so background tabs stay accurate
  const [timerSec, setTimerSec] = useState(stepDefaultSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerEndTs, setTimerEndTs] = useState<number | null>(null);
  const [timerDone, setTimerDone] = useState(false);

  // Sync step timer whenever step changes
  useEffect(() => {
    const secs = (recipe.steps[stepIdx].durationMinutes || 5) * 60;
    setTimerSec(secs);
    setTimerRunning(false);
    setTimerEndTs(null);
    setTimerDone(false);
  }, [stepIdx, recipe.steps]);

  useEffect(() => {
    if (!timerRunning || timerEndTs === null) return;
    const id = window.setInterval(() => {
      const rem = Math.max(0, Math.ceil((timerEndTs - Date.now()) / 1000));
      if (rem <= 0) {
        setTimerSec(0);
        setTimerRunning(false);
        setTimerEndTs(null);
        setTimerDone(true);
        playGentleChime();
        sendBrowserNotification('Cooking Step Complete', `Step ${step.stepNumber}: ${step.title}`);
      } else {
        setTimerSec(rem);
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [timerRunning, timerEndTs, step.stepNumber, step.title]);

  // Escape key closes Cooking Mode cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggleStepComplete = (num: number) => {
    setCompletedSteps((prev) => (prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]));
  };

  const stepIngredients = (step.ingredientIds || [])
    .map((id) => recipe.ingredients.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const progressPct = Math.round(((stepIdx + 1) / recipe.steps.length) * 100);
  const isCompleted = completedSteps.includes(step.stepNumber);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Cooking Mode: ${recipe.title}`}
      className="fixed inset-0 z-50 bg-[#FFFBEB] dark:bg-[#190F09] text-[#422006] dark:text-amber-50 flex flex-col overflow-hidden"
    >
      {/* Top Bar */}
      <div className="border-b border-amber-200 dark:border-amber-900/55 bg-white dark:bg-[#21150D] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C] truncate">
            Cooking Mode · {servings} {servings === 1 ? 'Serving' : 'Servings'}
          </p>
          <p className="text-sm sm:text-base font-extrabold truncate">{recipe.title}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[42px] inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#2C1C12] px-3.5 py-2 text-xs sm:text-sm font-bold hover:border-[#EA580C] transition cursor-pointer shrink-0"
        >
          <X className="w-4 h-4 text-[#EA580C]" />
          Exit Cooking Mode
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="px-4 sm:px-6 pt-3 pb-2 bg-white/70 dark:bg-[#21150D]/70 border-b border-amber-100 dark:border-amber-900/40 shrink-0">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span>
              Step {step.stepNumber} of {recipe.steps.length} · {step.phase}
            </span>
            <span className="font-mono text-[#EA580C]">
              {completedSteps.length}/{recipe.steps.length} completed ({progressPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-amber-200/70 dark:bg-amber-950 overflow-hidden">
            <div
              className="h-full bg-[#EA580C] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-1">
            {recipe.steps.map((s, idx) => {
              const done = completedSteps.includes(s.stepNumber);
              const active = idx === stepIdx;
              return (
                <button
                  key={s.stepNumber}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-[#EA580C] text-white'
                      : done
                      ? 'bg-[#16A34A]/15 text-[#16A34A] border border-[#16A34A]/30'
                      : 'bg-white dark:bg-[#2C1C12] border border-amber-200 dark:border-amber-900/50 text-[#6B4423] dark:text-amber-200'
                  }`}
                >
                  {done ? '✓ ' : ''}Step {s.stepNumber}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable Step Body */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Step Instructions */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                  Step {step.stepNumber} · {step.phase}
                </span>
                {step.durationMinutes && (
                  <span className="text-xs font-mono font-bold text-[#6B4423] dark:text-amber-200/80">
                    Approx. {step.durationMinutes} min
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">{step.title}</h2>

              <p className="text-base sm:text-lg leading-relaxed text-[#422006] dark:text-amber-100/90">
                {step.instruction}
              </p>

              {step.temperature && (
                <div className="rounded-xl bg-amber-50 dark:bg-[#21150D] border border-amber-200/80 dark:border-amber-900/50 px-4 py-3 flex items-center gap-2.5 text-sm font-semibold">
                  <Flame className="w-5 h-5 text-[#EA580C] shrink-0" />
                  <span>Temperature: {step.temperature}</span>
                </div>
              )}

              {step.safetyNote && (
                <div className="rounded-xl bg-orange-50 dark:bg-orange-950/35 border border-orange-200 dark:border-orange-900/60 px-4 py-3 flex items-start gap-2.5 text-sm">
                  <ShieldAlert className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-bold">Kitchen Safety:</strong> {step.safetyNote}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => toggleStepComplete(step.stepNumber)}
                className={`min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
                  isCompleted
                    ? 'bg-[#16A34A] text-white'
                    : 'border border-amber-300 dark:border-amber-800 bg-[#FFFBEB] dark:bg-[#21150D] text-[#422006] dark:text-amber-100 hover:border-[#16A34A]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Step Marked Complete' : 'Mark Step Complete'}
              </button>
            </div>

            {step.image && (
              <div className="rounded-3xl overflow-hidden border border-amber-200/80 dark:border-amber-900/50 bg-amber-50 dark:bg-[#21150D]">
                <img
                  src={step.image}
                  alt={step.imageAlt || step.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[340px] object-cover"
                />
              </div>
            )}
          </div>

          {/* Right Panel: Step Timer + Scaled Step Ingredients */}
          <div className="lg:col-span-5 space-y-5">
            {/* Built-in Step Timer */}
            <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#EA580C] flex items-center gap-1.5">
                  <Timer className="w-4 h-4" /> Step {step.stepNumber} Timer
                </h3>
                {timerDone && <span className="text-xs font-bold text-[#16A34A]">Time’s Up!</span>}
              </div>

              <p className="font-mono text-4xl font-extrabold tabular-nums text-center py-2 text-[#422006] dark:text-amber-50">
                {formatClock(timerSec)}
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (timerRunning) {
                      const rem =
                        timerEndTs !== null ? Math.max(0, Math.ceil((timerEndTs - Date.now()) / 1000)) : timerSec;
                      setTimerSec(rem);
                      setTimerRunning(false);
                      setTimerEndTs(null);
                    } else {
                      const startFrom = timerSec <= 0 ? stepDefaultSeconds : timerSec;
                      setTimerDone(false);
                      setTimerSec(startFrom);
                      setTimerEndTs(Date.now() + startFrom * 1000);
                      setTimerRunning(true);
                    }
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold px-4 py-2.5 transition cursor-pointer"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause Timer
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" /> Start Timer
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerEndTs(null);
                    setTimerDone(false);
                    setTimerSec(stepDefaultSeconds);
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] text-sm font-bold px-4 py-2.5 hover:border-[#EA580C] transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-[#EA580C]" /> Reset Timer
                </button>
              </div>
            </div>

            {/* Scaled Ingredients for This Step */}
            {stepIngredients.length > 0 && (
              <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#EA580C]">
                  Ingredients for Step {step.stepNumber} ({servings} {servings === 1 ? 'serving' : 'servings'})
                </h3>
                <ul className="divide-y divide-amber-100 dark:divide-amber-900/35 text-sm">
                  {stepIngredients.map((ing) => {
                    const scaled = scaleIngredientQuantity(ing, recipe.defaultServings, servings);
                    const { displayValue, displayUnit } = formatScaledQuantity(scaled, ing.unit);
                    return (
                      <li key={ing.id} className="py-2 flex items-baseline justify-between gap-2">
                        <span className="font-medium">{ing.name}</span>
                        <span className="font-mono font-bold text-[#EA580C] dark:text-orange-400 whitespace-nowrap">
                          {displayValue} {displayUnit}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Sticky Navigation Controls */}
      <div className="border-t border-amber-200 dark:border-amber-900/55 bg-white dark:bg-[#21150D] px-4 sm:px-6 py-3.5 shrink-0">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#2C1C12] px-4 sm:px-5 py-2.5 text-sm font-bold disabled:opacity-40 hover:border-[#EA580C] transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Step
          </button>

          {stepIdx < recipe.steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(recipe.steps.length - 1, i + 1))}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white px-5 sm:px-6 py-2.5 text-sm font-bold transition cursor-pointer"
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!completedSteps.includes(step.stepNumber)) {
                  toggleStepComplete(step.stepNumber);
                }
                onClose();
              }}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white px-5 sm:px-6 py-2.5 text-sm font-bold transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" /> Finish Cooking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
