import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Minus,
  Plus,
  RotateCcw,
  Users,
} from 'lucide-react';
import type { RecipeDefinition } from '../../data/recipesData';
import {
  clampServings,
  formatScaledQuantity,
  scaleIngredientQuantity,
} from '../../utils/recipeMath';

const PRESET_SERVINGS = [1, 2, 3, 4, 5, 6, 8, 10, 15, 20];

interface ServingAndIngredientsProps {
  recipe: RecipeDefinition;
  servings: number;
  onServingsChange: (next: number) => void;
  checkedIds: string[];
  onToggleChecked: (id: string) => void;
  onResetChecked: () => void;
}

export function ServingAndIngredients({
  recipe,
  servings,
  onServingsChange,
  checkedIds,
  onToggleChecked,
  onResetChecked,
}: ServingAndIngredientsProps) {
  const [customInput, setCustomInput] = useState(String(servings));
  const [autoUpgradeMetric, setAutoUpgradeMetric] = useState(false);
  const [copied, setCopied] = useState(false);

  const ratio = servings / recipe.defaultServings;
  const estimatedChalupas = Math.round(servings * 2);

  const setSafeServings = (val: number) => {
    const clamped = clampServings(val, recipe.defaultServings);
    onServingsChange(clamped);
    setCustomInput(String(clamped));
  };

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setCustomInput(raw);
    if (raw.trim() === '') return;
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 100) {
      onServingsChange(Math.round(parsed));
    }
  };

  const handleCustomBlur = () => {
    const parsed = Number(customInput);
    if (!Number.isFinite(parsed) || parsed < 1) {
      setSafeServings(1);
    } else if (parsed > 100) {
      setSafeServings(100);
    } else {
      setSafeServings(Math.round(parsed));
    }
  };

  // Group ingredients preserving original section order
  const groups = Array.from(new Set(recipe.ingredients.map((i) => i.group)));

  const handleCopyIngredients = async () => {
    const lines: string[] = [
      `${recipe.title} — Ingredients for ${servings} ${servings === 1 ? 'person' : 'people'}`,
      '',
    ];
    for (const grp of groups) {
      lines.push(`${grp}:`);
      recipe.ingredients
        .filter((i) => i.group === grp)
        .forEach((ing) => {
          const scaled = scaleIngredientQuantity(ing, recipe.defaultServings, servings);
          const { displayValue, displayUnit } = formatScaledQuantity(scaled, ing.unit, {
            autoUpgradeMetric,
          });
          const note = ing.prepNote ? ` (${ing.prepNote})` : '';
          lines.push(`- ${displayValue} ${displayUnit} ${ing.name}${note}`);
        });
      lines.push('');
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silent ignore if clipboard blocked
    }
  };

  return (
    <div className="space-y-8">
      {/* Smart Serving Size Calculator */}
      <section
        id="serving-calculator"
        aria-labelledby="serving-calc-heading"
        className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2
              id="serving-calc-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
            >
              <Users className="w-6 h-6 text-[#EA580C] shrink-0" />
              Smart Serving Size Calculator
            </h2>
            <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
              Original recipe serves <strong className="font-mono">{recipe.defaultServings}</strong>. Select any
              serving count (1–100) to recalculate every ingredient, nutrition total, and shopping list instantly.
            </p>
          </div>

          {servings !== recipe.defaultServings && (
            <button
              type="button"
              onClick={() => setSafeServings(recipe.defaultServings)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-[#21150D] px-3.5 py-2 text-xs font-bold text-[#422006] dark:text-amber-100 hover:border-[#EA580C] transition cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#EA580C]" />
              Reset to {recipe.defaultServings}
            </button>
          )}
        </div>

        {/* Preset Serving Buttons (1, 2, 3, 4, 5, 6, 8, 10, 15, 20) */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Preset serving sizes">
          {PRESET_SERVINGS.map((count) => {
            const active = servings === count;
            return (
              <button
                key={count}
                type="button"
                onClick={() => setSafeServings(count)}
                aria-pressed={active}
                className={`min-h-[44px] min-w-[48px] px-3.5 py-2 rounded-xl text-sm font-bold font-mono tabular-nums transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#EA580C] text-white shadow-xs'
                    : 'bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
                }`}
              >
                {count} {count === 1 ? 'person' : 'people'}
              </button>
            );
          })}
        </div>

        {/* Stepper (- / Custom 1-100 / +) + Live Summary */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-1">
          <div className="md:col-span-6 flex flex-wrap items-center gap-3">
            <label
              htmlFor="custom-servings-input"
              className="text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80"
            >
              Custom Servings (1–100):
            </label>
            <div className="inline-flex items-center rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] p-1">
              <button
                type="button"
                onClick={() => setSafeServings(servings - 1)}
                disabled={servings <= 1}
                aria-label="Decrease servings"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#422006] dark:text-amber-100 hover:bg-white dark:hover:bg-[#2C1C12] disabled:opacity-40 transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                id="custom-servings-input"
                type="number"
                min={1}
                max={100}
                step={1}
                inputMode="numeric"
                value={customInput}
                onChange={handleCustomInputChange}
                onBlur={handleCustomBlur}
                className="w-16 text-center bg-transparent font-mono font-extrabold text-base text-[#422006] dark:text-amber-50 tabular-nums focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSafeServings(servings + 1)}
                disabled={servings >= 100}
                aria-label="Increase servings"
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[#422006] dark:text-amber-100 hover:bg-white dark:hover:bg-[#2C1C12] disabled:opacity-40 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-x-5 gap-y-2 text-xs sm:text-sm text-[#6B4423] dark:text-amber-200/80">
            <span>
              Scale factor:{' '}
              <strong className="font-mono tabular-nums text-[#EA580C]">
                {Number(ratio.toFixed(2))}×
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Yields:{' '}
              <strong className="font-mono tabular-nums text-[#422006] dark:text-amber-50">
                ~{estimatedChalupas} chalupas
              </strong>
            </span>
          </div>
        </div>

        {/* Non-linear Cooking Time Warning */}
        <div className="rounded-2xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/80 dark:bg-[#21150D] p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#422006] dark:text-amber-100/90 leading-relaxed">
            <strong className="font-bold">Cooking Time Scaling Note:</strong> Cooking time does not scale linearly with
            serving size. Pan size, stove output, and frying chalupa shells or searing chicken in batches affect total
            cooking time{servings >= 6 ? '—for 6+ people, sear the chicken in 2+ batches so it browns instead of steaming.' : '.'}
          </div>
        </div>
      </section>

      {/* Scaled Ingredient List */}
      <section
        id="ingredients"
        aria-labelledby="ingredients-heading"
        className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-amber-100 dark:border-amber-900/40 pb-5">
          <div>
            <h2
              id="ingredients-heading"
              className="text-2xl font-extrabold text-[#422006] dark:text-amber-50"
            >
              Ingredients for {servings} {servings === 1 ? 'Person' : 'People'}
            </h2>
            <p className="text-xs sm:text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
              Check off ingredients as you prep ·{' '}
              <span className="font-mono font-semibold text-[#16A34A]">
                {checkedIds.length}/{recipe.ingredients.length} ready
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#6B4423] dark:text-amber-200/80 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoUpgradeMetric}
                onChange={(e) => setAutoUpgradeMetric(e.target.checked)}
                className="w-4 h-4 accent-[#EA580C] rounded"
              />
              Auto g→kg / ml→L
            </label>

            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={onResetChecked}
                className="rounded-xl border border-amber-200 dark:border-amber-900/55 px-3 py-2 text-xs font-bold text-[#6B4423] dark:text-amber-200 hover:border-[#EA580C] transition cursor-pointer"
              >
                Uncheck All
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyIngredients}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200 dark:border-amber-900/60 hover:border-[#EA580C] px-3.5 py-2 text-xs font-bold text-[#422006] dark:text-amber-100 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16A34A]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#EA580C]" /> Copy Ingredients
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {groups.map((grp) => {
            const items = recipe.ingredients.filter((i) => i.group === grp);
            return (
              <div key={grp} className="space-y-2.5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#EA580C]">
                  {grp}
                </h3>
                <ul className="divide-y divide-amber-100/90 dark:divide-amber-900/35">
                  {items.map((ing) => {
                    const isChecked = checkedIds.includes(ing.id);
                    const scaled = scaleIngredientQuantity(ing, recipe.defaultServings, servings);
                    const { displayValue, displayUnit } = formatScaledQuantity(scaled, ing.unit, {
                      autoUpgradeMetric,
                    });

                    return (
                      <li key={ing.id} className="py-3 first:pt-1">
                        <label className="flex items-start gap-3.5 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => onToggleChecked(ing.id)}
                            className="mt-1 w-5 h-5 rounded accent-[#16A34A] shrink-0 cursor-pointer"
                          />
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-sm sm:text-[15px] leading-snug transition ${
                                isChecked
                                  ? 'line-through text-stone-400 dark:text-amber-200/40'
                                  : 'text-[#422006] dark:text-amber-50'
                              }`}
                            >
                              <span className="font-mono font-bold tabular-nums text-[#EA580C] dark:text-orange-400 mr-1.5">
                                {displayValue} {displayUnit}
                              </span>
                              <span className="font-semibold">{ing.name}</span>
                              {ing.prepNote && (
                                <span className="text-[#6B4423] dark:text-amber-200/70 font-normal">
                                  {' '}
                                  — {ing.prepNote}
                                </span>
                              )}
                            </div>
                            {ing.scalable === false && ing.nonScalableNote && (
                              <p className="mt-1 text-xs text-[#D97706] dark:text-amber-400">
                                Note: {ing.nonScalableNote}
                              </p>
                            )}
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
