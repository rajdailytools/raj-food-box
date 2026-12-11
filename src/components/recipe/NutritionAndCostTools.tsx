import React, { useMemo, useState } from 'react';
import { Apple, ChevronDown, Info, Receipt, RotateCcw } from 'lucide-react';
import type { RecipeDefinition } from '../../data/recipesData';
import {
  calculateRecipeNutrition,
  formatScaledQuantity,
  scaleIngredientQuantity,
} from '../../utils/recipeMath';

interface NutritionAndCostToolsProps {
  recipe: RecipeDefinition;
  servings: number;
}

const CURRENCIES = [
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
] as const;

type CurrencyCode = (typeof CURRENCIES)[number]['code'];

export function NutritionAndCostTools({ recipe, servings }: NutritionAndCostToolsProps) {
  const [showIngredientBreakdown, setShowIngredientBreakdown] = useState(false);

  // Cost calculator state — strictly user-entered local prices (zero invented live prices!)
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [prices, setPrices] = useState<Record<string, string>>({});
  const [peopleCount, setPeopleCount] = useState<string>('');
  const [includeBuffer, setIncludeBuffer] = useState<boolean>(true);

  const nutrition = useMemo(
    () => calculateRecipeNutrition(recipe.ingredients, recipe.defaultServings, servings),
    [recipe.ingredients, recipe.defaultServings, servings]
  );

  const currSymbol = CURRENCIES.find((c) => c.code === currency)?.symbol || '₹';

  const enteredPricesCount = Object.values(prices).filter((v) => {
    const n = Number(v);
    return v.trim() !== '' && Number.isFinite(n) && n >= 0;
  }).length;

  const totalIngredientCost = useMemo(() => {
    return recipe.ingredients.reduce((sum, ing) => {
      const raw = prices[ing.id];
      if (!raw || raw.trim() === '') return sum;
      const n = Number(raw);
      if (!Number.isFinite(n) || n < 0) return sum;
      return sum + n;
    }, 0);
  }, [prices, recipe.ingredients]);

  const safePeople = (() => {
    const parsed = Number(peopleCount);
    if (peopleCount.trim() !== '' && Number.isFinite(parsed) && parsed >= 1 && parsed <= 100) {
      return Math.round(parsed);
    }
    return servings;
  })();

  const costPerServing = servings > 0 ? totalIngredientCost / servings : 0;
  const costPerPerson = safePeople > 0 ? totalIngredientCost / safePeople : 0;
  const estimatedBudget = includeBuffer ? totalIngredientCost * 1.1 : totalIngredientCost;

  const fmtMoney = (val: number) => {
    if (!Number.isFinite(val)) return `${currSymbol}0.00`;
    return `${currSymbol}${val.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const nutritionRows = [
    { label: 'Calories', unit: 'kcal', per: nutrition.perServing.calories, base: nutrition.baseRecipeTotal.calories, sel: nutrition.selectedTotal.calories },
    { label: 'Protein', unit: 'g', per: nutrition.perServing.protein, base: nutrition.baseRecipeTotal.protein, sel: nutrition.selectedTotal.protein },
    { label: 'Carbohydrates', unit: 'g', per: nutrition.perServing.carbs, base: nutrition.baseRecipeTotal.carbs, sel: nutrition.selectedTotal.carbs },
    { label: 'Total Fat', unit: 'g', per: nutrition.perServing.fat, base: nutrition.baseRecipeTotal.fat, sel: nutrition.selectedTotal.fat },
    { label: 'Saturated Fat', unit: 'g', per: nutrition.perServing.saturatedFat, base: nutrition.baseRecipeTotal.saturatedFat, sel: nutrition.selectedTotal.saturatedFat },
    { label: 'Dietary Fibre', unit: 'g', per: nutrition.perServing.fibre, base: nutrition.baseRecipeTotal.fibre, sel: nutrition.selectedTotal.fibre },
    { label: 'Total Sugar', unit: 'g', per: nutrition.perServing.sugar, base: nutrition.baseRecipeTotal.sugar, sel: nutrition.selectedTotal.sugar },
    { label: 'Sodium', unit: 'mg', per: nutrition.perServing.sodium, base: nutrition.baseRecipeTotal.sodium, sel: nutrition.selectedTotal.sodium },
  ];

  return (
    <div className="space-y-8">
      {/* 13. NUTRITION CALCULATOR */}
      <section
        id="nutrition"
        aria-labelledby="nutrition-heading"
        className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-5"
      >
        <div>
          <h2
            id="nutrition-heading"
            className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
          >
            <Apple className="w-6 h-6 text-[#16A34A] shrink-0" />
            Recipe Nutrition Calculator
          </h2>
          <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
            Calculated from USDA FoodData Central per-100g ingredient reference values ({nutrition.coveredIngredients}/
            {nutrition.totalIngredients} recipe ingredients covered). Updates automatically with your selected serving
            count.
          </p>
        </div>

        {/* Highlight Per-Serving Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Calories / Serving', value: `${nutrition.perServing.calories} kcal` },
            { label: 'Protein / Serving', value: `${nutrition.perServing.protein} g` },
            { label: 'Carbs / Serving', value: `${nutrition.perServing.carbs} g` },
            { label: 'Fat / Serving', value: `${nutrition.perServing.fat} g` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/75 dark:border-amber-900/45 p-4 text-center"
            >
              <p className="text-xs font-semibold text-[#6B4423] dark:text-amber-200/75">{stat.label}</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-extrabold tabular-nums text-[#422006] dark:text-amber-50">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* 3-Column Comparison Table: Per Serving | Default Total | Selected Batch */}
        <div className="overflow-x-auto rounded-2xl border border-amber-200/80 dark:border-amber-900/50">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#FFFBEB] dark:bg-[#21150D] text-[#422006] dark:text-amber-50">
                <th className="py-3 px-4 font-bold border-b border-amber-200/80 dark:border-amber-900/50">Nutrient</th>
                <th className="py-3 px-4 font-bold border-b border-amber-200/80 dark:border-amber-900/50 text-right">
                  Per Serving (1)
                </th>
                <th className="py-3 px-4 font-bold border-b border-amber-200/80 dark:border-amber-900/50 text-right">
                  Base Recipe ({recipe.defaultServings})
                </th>
                <th className="py-3 px-4 font-bold border-b border-amber-200/80 dark:border-amber-900/50 text-right text-[#EA580C]">
                  Selected ({servings})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 dark:divide-amber-900/35 text-[#422006] dark:text-amber-100">
              {nutritionRows.map((row) => (
                <tr key={row.label} className="hover:bg-amber-50/40 dark:hover:bg-[#21150D]/40">
                  <td className="py-2.5 px-4 font-semibold">{row.label}</td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums">
                    {row.per.toLocaleString()} {row.unit}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#6B4423] dark:text-amber-200/80">
                    {row.base.toLocaleString()} {row.unit}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono font-bold tabular-nums text-[#EA580C]">
                    {row.sel.toLocaleString()} {row.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Toggleable Ingredient Breakdown */}
        <div>
          <button
            type="button"
            onClick={() => setShowIngredientBreakdown((v) => !v)}
            aria-expanded={showIngredientBreakdown}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] hover:underline cursor-pointer"
          >
            {showIngredientBreakdown ? 'Hide' : 'View'} Ingredient-Level USDA Reference Breakdown
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showIngredientBreakdown ? 'rotate-180' : ''}`}
            />
          </button>

          {showIngredientBreakdown && (
            <div className="mt-3 overflow-x-auto rounded-2xl border border-amber-200/75 dark:border-amber-900/45">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FFFBEB] dark:bg-[#21150D] text-[#422006] dark:text-amber-100">
                    <th className="py-2.5 px-3 font-bold border-b border-amber-200/75 dark:border-amber-900/45">Ingredient</th>
                    <th className="py-2.5 px-3 font-bold border-b border-amber-200/75 dark:border-amber-900/45 text-right">
                      Est. Edible Weight ({servings} srv)
                    </th>
                    <th className="py-2.5 px-3 font-bold border-b border-amber-200/75 dark:border-amber-900/45 text-right">
                      Est. Calories
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100 dark:divide-amber-900/35">
                  {recipe.ingredients.map((ing) => {
                    const baseGrams =
                      typeof ing.edibleGramsForBaseRecipe === 'number'
                        ? ing.edibleGramsForBaseRecipe
                        : ing.baseQuantity * ing.gramsPerUnit;
                    const scaledGrams = baseGrams * (servings / recipe.defaultServings);
                    const kcal = ing.nutritionPer100g
                      ? Math.round((scaledGrams / 100) * ing.nutritionPer100g.calories)
                      : null;
                    return (
                      <tr key={ing.id}>
                        <td className="py-2 px-3 text-[#422006] dark:text-amber-100">{ing.name}</td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums text-[#6B4423] dark:text-amber-200/80">
                          {Math.round(scaledGrams)} g
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums font-semibold text-[#422006] dark:text-amber-50">
                          {kcal !== null ? `${kcal} kcal` : 'Unavailable'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Mandatory Nutrition Disclaimer */}
        <p className="text-xs text-[#6B4423] dark:text-amber-200/75 flex items-start gap-2 leading-relaxed">
          <Info className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
          <span>{recipe.nutritionDisclaimer}</span>
        </p>
      </section>

      {/* 14. OPTIONAL RECIPE COST CALCULATOR */}
      <section
        id="recipe-cost"
        aria-labelledby="recipe-cost-heading"
        className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2
              id="recipe-cost-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
            >
              <Receipt className="w-6 h-6 text-[#EA580C] shrink-0" />
              Recipe Cost Calculator (Local Prices)
            </h2>
            <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
              Enter your actual local grocery cost for each ingredient used in your {servings}-serving batch. We never
              show invented live market prices.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="cost-currency-select" className="sr-only">
              Select Currency
            </label>
            <select
              id="cost-currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3 py-2 text-xs sm:text-sm font-bold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>

            {enteredPricesCount > 0 && (
              <button
                type="button"
                onClick={() => setPrices({})}
                className="inline-flex items-center gap-1 rounded-xl border border-amber-200 dark:border-amber-900/60 px-3 py-2 text-xs font-bold text-[#6B4423] dark:text-amber-200 hover:border-[#EA580C] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear Prices
              </button>
            )}
          </div>
        </div>

        {/* Summary Output Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Total Ingredient Cost', value: fmtMoney(totalIngredientCost), accent: true },
            { label: `Cost / Serving (${servings})`, value: fmtMoney(costPerServing) },
            { label: `Cost / Person (${safePeople})`, value: fmtMoney(costPerPerson) },
            {
              label: includeBuffer ? 'Est. Budget (+10% buffer)' : 'Est. Shopping Budget',
              value: fmtMoney(estimatedBudget),
            },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/75 dark:border-amber-900/45 p-4"
            >
              <p className="text-xs font-semibold text-[#6B4423] dark:text-amber-200/75">{card.label}</p>
              <p
                className={`mt-1 font-mono text-lg sm:text-xl font-extrabold tabular-nums ${
                  card.accent ? 'text-[#EA580C]' : 'text-[#422006] dark:text-amber-50'
                }`}
              >
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Optional Split People + Buffer Controls */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <label htmlFor="cost-people-input" className="font-semibold text-[#6B4423] dark:text-amber-200/80">
              Split across people:
            </label>
            <input
              id="cost-people-input"
              type="number"
              min={1}
              max={100}
              placeholder={String(servings)}
              value={peopleCount}
              onChange={(e) => setPeopleCount(e.target.value)}
              className="w-20 rounded-lg border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-2.5 py-1.5 font-mono text-sm font-bold text-[#422006] dark:text-amber-50"
            />
          </div>
          <label className="inline-flex items-center gap-2 font-semibold text-[#6B4423] dark:text-amber-200/80 cursor-pointer">
            <input
              type="checkbox"
              checked={includeBuffer}
              onChange={(e) => setIncludeBuffer(e.target.checked)}
              className="w-4 h-4 accent-[#EA580C] rounded"
            />
            Add 10% shopping budget buffer
          </label>
        </div>

        {/* Per-Ingredient Price Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
          {recipe.ingredients.map((ing) => {
            const scaled = scaleIngredientQuantity(ing, recipe.defaultServings, servings);
            const { displayValue, displayUnit } = formatScaledQuantity(scaled, ing.unit);
            return (
              <div
                key={ing.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-amber-200/75 dark:border-amber-900/45 bg-[#FFFBEB]/60 dark:bg-[#21150D]/70 px-3.5 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-semibold text-[#422006] dark:text-amber-50 truncate">
                    {ing.name}
                  </p>
                  <p className="text-xs font-mono text-[#6B4423] dark:text-amber-300/75">
                    {displayValue} {displayUnit}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-xs font-mono font-bold text-[#6B4423] dark:text-amber-200/80">
                    {currSymbol}
                  </span>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    inputMode="decimal"
                    placeholder="0.00"
                    aria-label={`Local price for ${ing.name}`}
                    value={prices[ing.id] ?? ''}
                    onChange={(e) =>
                      setPrices((prev) => ({
                        ...prev,
                        [ing.id]: e.target.value,
                      }))
                    }
                    className="w-24 rounded-lg border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-2.5 py-1.5 font-mono text-sm text-right text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
