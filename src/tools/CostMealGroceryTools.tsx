import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Copy,
  Check,
  Plus,
  Trash2,
  RotateCcw,
  Download,
  AlertTriangle,
  ShoppingBasket,
  Timer as TimerIcon,
} from 'lucide-react';
import { COOKING_TIME_DATA, formatNum } from '../data/foodDatasets';

function useCopyFeedback() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

const inputCls =
  'w-full rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3.5 py-2.5 text-sm text-[#422006] dark:text-amber-50 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40 focus:border-[#EA580C] transition';
const labelCls = 'block text-xs font-semibold text-[#6B4423] dark:text-amber-200/80 mb-1.5';
const primaryBtnCls =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-semibold px-4 py-2.5 text-sm transition cursor-pointer whitespace-nowrap';
const secondaryBtnCls =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] hover:bg-amber-50 dark:hover:bg-[#382418] text-[#422006] dark:text-amber-100 font-semibold px-4 py-2.5 text-sm transition cursor-pointer whitespace-nowrap';

export const STORAGE_KEYS = {
  dailyPlan: 'rajfoodbox-daily-meal-plan-v1',
  weeklyPlan: 'rajfoodbox-weekly-meal-plan-v1',
  groceryList: 'rajfoodbox-grocery-list-v1',
} as const;

export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  unit: string;
  category: 'Produce' | 'Dairy & Eggs' | 'Proteins' | 'Grains & Bakery' | 'Spices & Oils' | 'Pantry & Other';
  purchased: boolean;
}

function appendIngredientsToGroceryStorage(rawIngredients: string[]) {
  try {
    const existingRaw = localStorage.getItem(STORAGE_KEYS.groceryList);
    const existing: GroceryItem[] = existingRaw ? JSON.parse(existingRaw) : [];
    const existingNames = new Set(existing.map((i) => i.name.toLowerCase().trim()));
    const added: GroceryItem[] = [];
    rawIngredients.forEach((raw) => {
      const clean = raw.trim();
      if (!clean) return;
      if (!existingNames.has(clean.toLowerCase())) {
        existingNames.add(clean.toLowerCase());
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: clean,
          quantity: '1',
          unit: 'pack',
          category: 'Pantry & Other',
          purchased: false,
        });
      }
    });
    localStorage.setItem(STORAGE_KEYS.groceryList, JSON.stringify([...existing, ...added]));
    return added.length;
  } catch {
    return 0;
  }
}

/* ============================================================
   TOOL 7: Cooking Time Calculator
   ============================================================ */
export function CookingTimeCalculator() {
  const [foodId, setFoodId] = useState(COOKING_TIME_DATA[0].id);
  const selectedFood = COOKING_TIME_DATA.find((f) => f.id === foodId) ?? COOKING_TIME_DATA[0];
  const [methodIdx, setMethodIdx] = useState(0);
  const currentMethod = selectedFood.methods[methodIdx] ?? selectedFood.methods[0];
  const [quantity, setQuantity] = useState(String(currentMethod.defaultQty));

  const handleFoodChange = (id: string) => {
    setFoodId(id);
    setMethodIdx(0);
    const next = COOKING_TIME_DATA.find((f) => f.id === id) ?? COOKING_TIME_DATA[0];
    setQuantity(String(next.methods[0].defaultQty));
  };

  const handleMethodChange = (idx: number) => {
    setMethodIdx(idx);
    setQuantity(String(selectedFood.methods[idx].defaultQty));
  };

  const qty = parseFloat(quantity);
  const valid = Number.isFinite(qty) && qty > 0;
  const estMinutes = valid ? Math.max(2, Math.round(currentMethod.baseMinutes + currentMethod.perUnitMinutes * qty)) : 0;
  const minRange = Math.max(1, Math.round(estMinutes * 0.9));
  const maxRange = Math.round(estMinutes * 1.12);

  const formatDuration = (mins: number) => {
    if (mins < 60) return `${mins} min`;
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs} hr ${rem} min` : `${hrs} hr`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-300 dark:border-amber-800/60 bg-amber-50 dark:bg-[#23160E] p-3.5 flex items-start gap-2.5 text-xs text-[#6B4423] dark:text-amber-200/85">
        <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
        <p>
          <strong>Approximate Estimate Notice:</strong> All cooking durations below are approximate planning guidelines.
          Actual cooking time varies significantly based on food thickness, starting temperature, oven calibration,
          cookware material, and altitude. Always verify meat/poultry doneness with a food thermometer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Food Type</label>
          <select value={foodId} onChange={(e) => handleFoodChange(e.target.value)} className={inputCls}>
            {COOKING_TIME_DATA.map((f) => (
              <option key={f.id} value={f.id}>
                {f.food} ({f.category})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Cooking Method</label>
          <select
            value={methodIdx}
            onChange={(e) => handleMethodChange(Number(e.target.value))}
            className={inputCls}
          >
            {selectedFood.methods.map((m, idx) => (
              <option key={m.method} value={idx}>
                {m.method}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Quantity ({currentMethod.unitLabel})</label>
          <input
            type="number"
            min="0.25"
            step="0.25"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
      </div>

      <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">Approximate Time Range</div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-[#EA580C] mt-1">
              {valid ? `${formatDuration(minRange)} – ${formatDuration(maxRange)}` : 'Enter valid quantity'}
            </div>
            {valid && (
              <div className="text-xs text-[#6B4423] dark:text-amber-200/70 mt-1">
                Midpoint estimate: ~{formatDuration(estMinutes)}
              </div>
            )}
          </div>
          <div>
            <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">Suggested Heat Setting</div>
            <div className="text-lg font-bold font-mono text-[#422006] dark:text-amber-50 mt-1">
              {currentMethod.tempGuide}
            </div>
          </div>
          <div className="flex sm:justify-end gap-2">
            <Link to="/cooking-timer" className={primaryBtnCls}>
              <TimerIcon className="w-4 h-4" /> Open Cooking Timer
            </Link>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-amber-200/70 dark:border-amber-900/40 text-xs text-[#6B4423] dark:text-amber-200/80">
          <strong>Doneness &amp; Safety Tip:</strong> {currentMethod.safeNote}
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleFoodChange(COOKING_TIME_DATA[0].id)}
        className={secondaryBtnCls}
      >
        <RotateCcw className="w-4 h-4" /> Reset
      </button>
    </div>
  );
}

/* ============================================================
   TOOL 8: Food Cost Calculator
   ============================================================ */
interface FoodCostRow {
  id: string;
  item: string;
  pkgPrice: string;
  pkgSize: string;
  usedQty: string;
  wastePct: string;
  unit: string;
}

const DEFAULT_FOOD_COST_ROWS: FoodCostRow[] = [
  { id: '1', item: 'Basmati Rice', pkgPrice: '6.50', pkgSize: '2000', usedQty: '300', wastePct: '0', unit: 'g' },
  { id: '2', item: 'Fresh Carrots', pkgPrice: '2.40', pkgSize: '1000', usedQty: '400', wastePct: '12', unit: 'g' },
  { id: '3', item: 'Extra Virgin Olive Oil', pkgPrice: '11.00', pkgSize: '750', usedQty: '45', wastePct: '0', unit: 'mL' },
];

export function FoodCostCalculator() {
  const [currency, setCurrency] = useState('$');
  const [rows, setRows] = useState<FoodCostRow[]>(DEFAULT_FOOD_COST_ROWS);
  const { copied, copy } = useCopyFeedback();

  const updateRow = (id: string, key: keyof FoodCostRow, val: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: val } : r)));
  };

  const computed = rows.map((r) => {
    const price = parseFloat(r.pkgPrice);
    const size = parseFloat(r.pkgSize);
    const used = parseFloat(r.usedQty);
    const waste = Math.min(90, Math.max(0, parseFloat(r.wastePct) || 0));
    const valid = Number.isFinite(price) && price >= 0 && Number.isFinite(size) && size > 0 && Number.isFinite(used) && used >= 0;
    const unitPrice = valid ? price / size : 0;
    const grossQty = valid ? used / (1 - waste / 100) : 0;
    const cost = valid ? grossQty * unitPrice : 0;
    return { ...r, valid, unitPrice, grossQty, cost };
  });

  const totalCost = computed.reduce((sum, r) => sum + r.cost, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="w-40">
          <label className={labelCls}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputCls}>
            <option value="$">USD ($)</option>
            <option value="₹">INR (₹)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
          </select>
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 px-5 py-3">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Total Calculated Food Expense</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#EA580C]">
            {currency}
            {formatNum(totalCost, 2)}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {computed.map((row) => (
          <div
            key={row.id}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end rounded-2xl border border-amber-200/70 dark:border-amber-900/40 bg-amber-50/40 dark:bg-[#23160E] p-3.5"
          >
            <div className="sm:col-span-3">
              <label className={labelCls}>Ingredient</label>
              <input
                type="text"
                value={row.item}
                onChange={(e) => updateRow(row.id, 'item', e.target.value)}
                placeholder="Ingredient"
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Pkg Price ({currency})</label>
              <input
                type="number"
                min="0"
                step="any"
                value={row.pkgPrice}
                onChange={(e) => updateRow(row.id, 'pkgPrice', e.target.value)}
                className={`${inputCls} font-mono tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Pkg Size ({row.unit})</label>
              <input
                type="number"
                min="0.01"
                step="any"
                value={row.pkgSize}
                onChange={(e) => updateRow(row.id, 'pkgSize', e.target.value)}
                className={`${inputCls} font-mono tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Used ({row.unit})</label>
              <input
                type="number"
                min="0"
                step="any"
                value={row.usedQty}
                onChange={(e) => updateRow(row.id, 'usedQty', e.target.value)}
                className={`${inputCls} font-mono tabular-nums`}
              />
            </div>
            <div className="sm:col-span-1">
              <label className={labelCls}>Waste %</label>
              <input
                type="number"
                min="0"
                max="90"
                step="1"
                value={row.wastePct}
                onChange={(e) => updateRow(row.id, 'wastePct', e.target.value)}
                className={`${inputCls} font-mono tabular-nums`}
              />
            </div>
            <div className="sm:col-span-2 flex items-center justify-between gap-2 pb-1">
              <div>
                <div className="text-[11px] text-[#6B4423] dark:text-amber-300/70">Used Cost</div>
                <div className="font-mono tabular-nums font-bold text-[#16A34A] dark:text-emerald-400">
                  {row.valid ? `${currency}${formatNum(row.cost, 2)}` : '—'}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRows((p) => (p.length > 1 ? p.filter((x) => x.id !== row.id) : p))}
                aria-label="Remove item"
                className="p-2 rounded-lg text-stone-400 hover:text-red-600 transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() =>
            setRows((p) => [
              ...p,
              { id: String(Date.now()), item: '', pkgPrice: '5.00', pkgSize: '1000', usedQty: '200', wastePct: '0', unit: 'g' },
            ])
          }
          className={secondaryBtnCls}
        >
          <Plus className="w-4 h-4" /> Add Item
        </button>
        <button
          type="button"
          onClick={() => {
            const summary = [
              'Food Cost Summary:',
              ...computed.map((r) => `- ${r.item || 'Item'}: ${currency}${formatNum(r.cost, 2)} (used ${r.usedQty} ${r.unit})`),
              `Total: ${currency}${formatNum(totalCost, 2)}`,
            ].join('\n');
            copy(summary);
          }}
          className={primaryBtnCls}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Cost Breakdown'}
        </button>
        <button type="button" onClick={() => setRows(DEFAULT_FOOD_COST_ROWS)} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 9: Recipe Cost Calculator
   ============================================================ */
interface RecipeCostRow {
  id: string;
  name: string;
  pkgPrice: string;
  pkgQty: string;
  usedQty: string;
  unit: string;
}

const DEFAULT_RECIPE_COST: RecipeCostRow[] = [
  { id: '1', name: 'Paneer / Tofu', pkgPrice: '4.50', pkgQty: '400', usedQty: '300', unit: 'g' },
  { id: '2', name: 'Tomatoes', pkgPrice: '2.20', pkgQty: '1000', usedQty: '350', unit: 'g' },
  { id: '3', name: 'Onions', pkgPrice: '1.80', pkgQty: '1000', usedQty: '200', unit: 'g' },
  { id: '4', name: 'Heavy Cream / Yogurt', pkgPrice: '3.20', pkgQty: '500', usedQty: '100', unit: 'mL' },
  { id: '5', name: 'Spices, Garlic & Oil', pkgPrice: '1.20', pkgQty: '1', usedQty: '1', unit: 'batch' },
];

export function RecipeCostCalculator() {
  const [recipeName, setRecipeName] = useState('Homemade Spiced Curry');
  const [servings, setServings] = useState('4');
  const [currency, setCurrency] = useState('$');
  const [targetFoodCostPct, setTargetFoodCostPct] = useState('30');
  const [rows, setRows] = useState<RecipeCostRow[]>(DEFAULT_RECIPE_COST);
  const { copied, copy } = useCopyFeedback();

  const srv = parseFloat(servings);
  const pct = parseFloat(targetFoodCostPct);
  const validServings = Number.isFinite(srv) && srv > 0;

  const computed = rows.map((r) => {
    const p = parseFloat(r.pkgPrice);
    const pq = parseFloat(r.pkgQty);
    const uq = parseFloat(r.usedQty);
    const valid = Number.isFinite(p) && p >= 0 && Number.isFinite(pq) && pq > 0 && Number.isFinite(uq) && uq >= 0;
    const cost = valid ? (p / pq) * uq : 0;
    return { ...r, valid, cost };
  });

  const totalCost = computed.reduce((s, r) => s + r.cost, 0);
  const perServing = validServings ? totalCost / srv : 0;
  const suggestedMenuPrice = validServings && Number.isFinite(pct) && pct > 0 ? perServing / (pct / 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="sm:col-span-1">
          <label className={labelCls}>Recipe Name</label>
          <input type="text" value={recipeName} onChange={(e) => setRecipeName(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Yield (Servings)</label>
          <input
            type="number"
            min="1"
            step="1"
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div>
          <label className={labelCls}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputCls}>
            <option value="$">USD ($)</option>
            <option value="₹">INR (₹)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Target Food Cost % (Menu)</label>
          <input
            type="number"
            min="5"
            max="90"
            value={targetFoodCostPct}
            onChange={(e) => setTargetFoodCostPct(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-4">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Total Recipe Cost</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#EA580C] mt-1">
            {currency}
            {formatNum(totalCost, 2)}
          </div>
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-4">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Cost Per Serving</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#16A34A] dark:text-emerald-400 mt-1">
            {validServings ? `${currency}${formatNum(perServing, 2)}` : '—'}
          </div>
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-4">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">
            Menu Price (@ {targetFoodCostPct || 30}% food cost)
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#422006] dark:text-amber-50 mt-1">
            {suggestedMenuPrice > 0 ? `${currency}${formatNum(suggestedMenuPrice, 2)}` : '—'}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {computed.map((row) => {
          const share = totalCost > 0 ? (row.cost / totalCost) * 100 : 0;
          return (
            <div
              key={row.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end rounded-2xl border border-amber-200/70 dark:border-amber-900/40 bg-white dark:bg-[#23160E] p-3"
            >
              <div className="sm:col-span-3">
                <label className={labelCls}>Ingredient</label>
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) => setRows((p) => p.map((x) => (x.id === row.id ? { ...x, name: e.target.value } : x)))}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Pack Price</label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={row.pkgPrice}
                  onChange={(e) => setRows((p) => p.map((x) => (x.id === row.id ? { ...x, pkgPrice: e.target.value } : x)))}
                  className={`${inputCls} font-mono tabular-nums`}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Pack Size</label>
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={row.pkgQty}
                  onChange={(e) => setRows((p) => p.map((x) => (x.id === row.id ? { ...x, pkgQty: e.target.value } : x)))}
                  className={`${inputCls} font-mono tabular-nums`}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Used ({row.unit})</label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={row.usedQty}
                  onChange={(e) => setRows((p) => p.map((x) => (x.id === row.id ? { ...x, usedQty: e.target.value } : x)))}
                  className={`${inputCls} font-mono tabular-nums`}
                />
              </div>
              <div className="sm:col-span-3 flex items-center justify-between gap-2 pb-1">
                <div>
                  <div className="font-mono tabular-nums font-bold text-[#EA580C]">
                    {currency}
                    {formatNum(row.cost, 2)}
                  </div>
                  <div className="text-[11px] font-mono text-stone-500 dark:text-amber-200/60">
                    {formatNum(share, 1)}% of total
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRows((p) => (p.length > 1 ? p.filter((x) => x.id !== row.id) : p))}
                  aria-label="Remove ingredient"
                  className="p-2 rounded-lg text-stone-400 hover:text-red-600 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() =>
            setRows((p) => [
              ...p,
              { id: String(Date.now()), name: '', pkgPrice: '3.00', pkgQty: '500', usedQty: '100', unit: 'g' },
            ])
          }
          className={secondaryBtnCls}
        >
          <Plus className="w-4 h-4" /> Add Ingredient
        </button>
        <button
          type="button"
          onClick={() => {
            const report = [
              `Recipe Cost Report: ${recipeName}`,
              `Servings: ${servings} | Total: ${currency}${formatNum(totalCost, 2)} | Per Serving: ${currency}${formatNum(perServing, 2)}`,
              ...computed.map((r) => `- ${r.name || 'Ingredient'}: ${currency}${formatNum(r.cost, 2)}`),
            ].join('\n');
            copy(report);
          }}
          className={primaryBtnCls}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Report' : 'Copy Cost Report'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRecipeName('Homemade Spiced Curry');
            setServings('4');
            setRows(DEFAULT_RECIPE_COST);
          }}
          className={secondaryBtnCls}
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 10: Daily Meal Planner
   ============================================================ */
interface DailyMealSlot {
  id: string;
  slot: string;
  mealName: string;
  ingredients: string;
  prepNote: string;
}

const DEFAULT_DAILY_MEALS: DailyMealSlot[] = [
  { id: 'b', slot: 'Breakfast', mealName: 'Warm Oatmeal with Banana & Almonds', ingredients: 'Rolled oats, banana, whole milk, almonds, cinnamon', prepNote: '10 min stovetop' },
  { id: 'l', slot: 'Lunch', mealName: 'Chickpea & Roasted Veggie Quinoa Bowl', ingredients: 'Quinoa, cooked chickpeas, broccoli, sweet potato, olive oil, lemon', prepNote: 'Use pre-cooked grains' },
  { id: 'd', slot: 'Dinner', mealName: 'Red Lentil Dal with Steamed Basmati Rice', ingredients: 'Red lentils, basmati rice, tomatoes, yellow onion, turmeric, cumin', prepNote: '25 min simmer' },
  { id: 's', slot: 'Snacks', mealName: 'Apple Slices & Peanut Butter', ingredients: 'Apples, smooth peanut butter', prepNote: 'Afternoon snack' },
];

export function MealPlannerTool() {
  const [planTitle, setPlanTitle] = useState('Today’s Balanced Meal Plan');
  const [meals, setMeals] = useState<DailyMealSlot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.dailyPlan);
      return saved ? JSON.parse(saved) : DEFAULT_DAILY_MEALS;
    } catch {
      return DEFAULT_DAILY_MEALS;
    }
  });
  const [sentMsg, setSentMsg] = useState('');
  const { copied, copy } = useCopyFeedback();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.dailyPlan, JSON.stringify(meals));
    } catch {
      // ignore storage quota issues
    }
  }, [meals]);

  const updateMeal = (id: string, key: keyof DailyMealSlot, val: string) => {
    setMeals((prev) => prev.map((m) => (m.id === id ? { ...m, [key]: val } : m)));
  };

  const exportToGrocery = () => {
    const list = meals.flatMap((m) => m.ingredients.split(','));
    const count = appendIngredientsToGroceryStorage(list);
    setSentMsg(count > 0 ? `Added ${count} new ingredient(s) to your Grocery List.` : 'All ingredients are already in your Grocery List.');
    setTimeout(() => setSentMsg(''), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex-1 max-w-md">
          <label className={labelCls}>Plan Title / Day</label>
          <input type="text" value={planTitle} onChange={(e) => setPlanTitle(e.target.value)} className={inputCls} />
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={exportToGrocery} className={primaryBtnCls}>
            <ShoppingBasket className="w-4 h-4" /> Send to Grocery List
          </button>
          <Link to="/grocery-list-generator" className={secondaryBtnCls}>
            View Grocery List
          </Link>
        </div>
      </div>

      {sentMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-900/50 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">
          {sentMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {meals.map((meal) => (
          <div
            key={meal.id}
            className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/40 dark:bg-[#23160E] p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={meal.slot}
                onChange={(e) => updateMeal(meal.id, 'slot', e.target.value)}
                className="font-bold text-sm uppercase tracking-wider text-[#EA580C] bg-transparent border-b border-transparent focus:border-[#EA580C] focus:outline-none w-40"
              />
              {meals.length > 1 && (
                <button
                  type="button"
                  onClick={() => setMeals((p) => p.filter((x) => x.id !== meal.id))}
                  aria-label="Remove meal slot"
                  className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <div>
              <label className={labelCls}>Dish / Meal Name</label>
              <input
                type="text"
                value={meal.mealName}
                onChange={(e) => updateMeal(meal.id, 'mealName', e.target.value)}
                placeholder="e.g. Grilled vegetable wrap"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Ingredients (comma-separated)</label>
              <textarea
                rows={2}
                value={meal.ingredients}
                onChange={(e) => updateMeal(meal.id, 'ingredients', e.target.value)}
                placeholder="e.g. Spinach, whole wheat wrap, hummus"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Prep Note</label>
              <input
                type="text"
                value={meal.prepNote}
                onChange={(e) => updateMeal(meal.id, 'prepNote', e.target.value)}
                placeholder="Timing or prep reminder"
                className={inputCls}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() =>
            setMeals((p) => [
              ...p,
              { id: String(Date.now()), slot: 'Extra Meal', mealName: '', ingredients: '', prepNote: '' },
            ])
          }
          className={secondaryBtnCls}
        >
          <Plus className="w-4 h-4" /> Add Meal Slot
        </button>
        <button
          type="button"
          onClick={() => {
            const text = [
              planTitle,
              ...meals.map((m) => `${m.slot}: ${m.mealName || '—'}\n  Ingredients: ${m.ingredients || '—'}`),
            ].join('\n\n');
            copy(text);
          }}
          className={primaryBtnCls}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Plan' : 'Copy Daily Plan'}
        </button>
        <button type="button" onClick={() => setMeals(DEFAULT_DAILY_MEALS)} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Reset Sample
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 11: Weekly Meal Planner (7-Day)
   ============================================================ */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
type DayName = (typeof DAYS)[number];

interface DayPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string;
}

type WeeklyPlanState = Record<DayName, DayPlan>;

const SAMPLE_WEEKLY_PLAN: WeeklyPlanState = {
  Monday: { breakfast: 'Oatmeal with berries & almonds', lunch: 'Quinoa roasted veggie bowl', dinner: 'Red lentil dal & brown rice', snacks: 'Apple & peanut butter' },
  Tuesday: { breakfast: 'Whole wheat toast & scrambled eggs', lunch: 'Leftover dal with cucumber salad', dinner: 'Tomato basil pasta & broccoli', snacks: 'Greek yogurt & honey' },
  Wednesday: { breakfast: 'Banana spinach smoothie', lunch: 'Chickpea avocado wrap', dinner: 'Stir-fried tofu, carrots & rice', snacks: 'Roasted mixed nuts' },
  Thursday: { breakfast: 'Vegetable omelette & toast', lunch: 'Tofu rice bowl leftovers', dinner: 'Sheet-pan roasted potatoes & salmon', snacks: 'Fresh orange & pumpkin seeds' },
  Friday: { breakfast: 'Overnight oats with chia', lunch: 'Mediterranean lentil salad', dinner: 'Homemade veggie flatbread pizza', snacks: 'Hummus & carrot sticks' },
  Saturday: { breakfast: 'Fluffy weekend pancakes', lunch: 'Grilled paneer/veggie sandwich', dinner: 'Spiced chickpea curry & naan', snacks: 'Fresh fruit bowl' },
  Sunday: { breakfast: 'Avocado toast & poached eggs', lunch: 'Warm minestrone vegetable soup', dinner: 'Herb roasted chicken & sweet potatoes', snacks: 'Dark chocolate & walnuts' },
};

const EMPTY_WEEKLY_PLAN: WeeklyPlanState = Object.fromEntries(
  DAYS.map((d) => [d, { breakfast: '', lunch: '', dinner: '', snacks: '' }])
) as WeeklyPlanState;

export function WeeklyMealPlannerTool() {
  const [plan, setPlan] = useState<WeeklyPlanState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.weeklyPlan);
      return saved ? JSON.parse(saved) : SAMPLE_WEEKLY_PLAN;
    } catch {
      return SAMPLE_WEEKLY_PLAN;
    }
  });
  const [activeDay, setActiveDay] = useState<DayName | 'ALL'>('ALL');
  const [statusMsg, setStatusMsg] = useState('');
  const { copied, copy } = useCopyFeedback();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.weeklyPlan, JSON.stringify(plan));
    } catch {
      // ignore
    }
  }, [plan]);

  const updateCell = (day: DayName, slot: keyof DayPlan, val: string) => {
    setPlan((prev) => ({
      ...prev,
      [day]: { ...prev[day], [slot]: val },
    }));
  };

  const visibleDays = activeDay === 'ALL' ? DAYS : [activeDay];

  const handleCopyWeek = () => {
    const text = DAYS.map(
      (d) =>
        `${d}:\n  Breakfast: ${plan[d].breakfast || '—'}\n  Lunch: ${plan[d].lunch || '—'}\n  Dinner: ${plan[d].dinner || '—'}\n  Snacks: ${plan[d].snacks || '—'}`
    ).join('\n\n');
    copy(text);
  };

  const handleExportGrocery = () => {
    const rawItems: string[] = [];
    DAYS.forEach((d) => {
      Object.values(plan[d]).forEach((entry) => {
        if (entry.trim()) rawItems.push(entry.trim());
      });
    });
    const added = appendIngredientsToGroceryStorage(rawItems.slice(0, 20));
    setStatusMsg(added > 0 ? `Sent ${added} meal items to your Grocery List.` : 'Items already exist in your Grocery List.');
    setTimeout(() => setStatusMsg(''), 3500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveDay('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeDay === 'ALL' ? 'bg-[#EA580C] text-white' : 'bg-amber-100/70 dark:bg-[#1B110B] text-[#422006] dark:text-amber-200'
            }`}
          >
            All 7 Days
          </button>
          {DAYS.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeDay === day ? 'bg-[#EA580C] text-white' : 'bg-amber-100/70 dark:bg-[#1B110B] text-[#422006] dark:text-amber-200'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-900/50 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">
          {statusMsg}
        </div>
      )}

      <div className="space-y-3">
        {visibleDays.map((day) => (
          <div
            key={day}
            className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/40 dark:bg-[#23160E] p-4"
          >
            <h3 className="text-sm font-bold text-[#EA580C] mb-3">{day}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(['breakfast', 'lunch', 'dinner', 'snacks'] as const).map((slot) => (
                <div key={slot}>
                  <label className={`${labelCls} capitalize`}>{slot}</label>
                  <input
                    type="text"
                    value={plan[day][slot]}
                    onChange={(e) => updateCell(day, slot, e.target.value)}
                    placeholder={`Add ${slot}...`}
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={handleCopyWeek} className={primaryBtnCls}>
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied 7-Day Plan' : 'Copy Weekly Plan'}
        </button>
        <button type="button" onClick={handleExportGrocery} className={secondaryBtnCls}>
          <ShoppingBasket className="w-4 h-4" /> Export to Grocery List
        </button>
        <button type="button" onClick={() => setPlan(SAMPLE_WEEKLY_PLAN)} className={secondaryBtnCls}>
          Load Sample Week
        </button>
        <button type="button" onClick={() => setPlan(EMPTY_WEEKLY_PLAN)} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Clear All
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 12: Grocery List Generator
   ============================================================ */
const GROCERY_CATEGORIES: GroceryItem['category'][] = [
  'Produce',
  'Dairy & Eggs',
  'Proteins',
  'Grains & Bakery',
  'Spices & Oils',
  'Pantry & Other',
];

const DEFAULT_GROCERIES: GroceryItem[] = [
  { id: 'g1', name: 'Fresh Spinach', quantity: '200', unit: 'g', category: 'Produce', purchased: false },
  { id: 'g2', name: 'Heirloom Tomatoes', quantity: '4', unit: 'pcs', category: 'Produce', purchased: false },
  { id: 'g3', name: 'Whole Milk', quantity: '1', unit: 'L', category: 'Dairy & Eggs', purchased: false },
  { id: 'g4', name: 'Rolled Oats', quantity: '500', unit: 'g', category: 'Grains & Bakery', purchased: true },
  { id: 'g5', name: 'Extra Virgin Olive Oil', quantity: '1', unit: 'bottle', category: 'Spices & Oils', purchased: false },
];

export function GroceryListGeneratorTool() {
  const [items, setItems] = useState<GroceryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.groceryList);
      return saved ? JSON.parse(saved) : DEFAULT_GROCERIES;
    } catch {
      return DEFAULT_GROCERIES;
    }
  });
  const [name, setName] = useState('');
  const [qty, setQty] = useState('1');
  const [unit, setUnit] = useState('pcs');
  const [category, setCategory] = useState<GroceryItem['category']>('Produce');
  const [filterCat, setFilterCat] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'remaining' | 'purchased'>('all');
  const [notice, setNotice] = useState('');
  const { copied, copy } = useCopyFeedback();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.groceryList, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setItems((prev) => [
      {
        id: String(Date.now()),
        name: name.trim(),
        quantity: qty.trim() || '1',
        unit,
        category,
        purchased: false,
      },
      ...prev,
    ]);
    setName('');
    setQty('1');
  };

  const importFromPlans = () => {
    const collected: string[] = [];
    try {
      const dailyRaw = localStorage.getItem(STORAGE_KEYS.dailyPlan);
      if (dailyRaw) {
        const daily: DailyMealSlot[] = JSON.parse(dailyRaw);
        daily.forEach((m) => m.ingredients.split(',').forEach((s) => s.trim() && collected.push(s.trim())));
      }
    } catch {
      // ignore
    }
    if (collected.length === 0) {
      setNotice('No saved meal plan ingredients found yet. Open Daily Meal Planner first.');
      setTimeout(() => setNotice(''), 3500);
      return;
    }
    const existingNames = new Set(items.map((i) => i.name.toLowerCase()));
    const fresh = collected
      .filter((c) => !existingNames.has(c.toLowerCase()))
      .map((c, idx) => ({
        id: `${Date.now()}-${idx}`,
        name: c,
        quantity: '1',
        unit: 'pack',
        category: 'Pantry & Other' as const,
        purchased: false,
      }));
    if (fresh.length > 0) {
      setItems((prev) => [...prev, ...fresh]);
      setNotice(`Imported ${fresh.length} ingredient(s) from your Meal Planner.`);
    } else {
      setNotice('All ingredients from your Meal Planner are already on this list.');
    }
    setTimeout(() => setNotice(''), 3500);
  };

  const filtered = items.filter((item) => {
    if (filterCat !== 'ALL' && item.category !== filterCat) return false;
    if (statusFilter === 'remaining' && item.purchased) return false;
    if (statusFilter === 'purchased' && !item.purchased) return false;
    return true;
  });

  const remainingCount = items.filter((i) => !i.purchased).length;

  const exportCsv = () => {
    const header = 'Category,Ingredient,Quantity,Unit,Purchased\n';
    const body = items
      .map((i) => `"${i.category}","${i.name.replace(/"/g, '""')}","${i.quantity}","${i.unit}",${i.purchased ? 'Yes' : 'No'}`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rajfoodbox-grocery-list.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyChecklist = () => {
    const grouped = GROCERY_CATEGORIES.map((cat) => {
      const catItems = items.filter((i) => i.category === cat);
      if (!catItems.length) return '';
      return `${cat}:\n` + catItems.map((i) => `  [${i.purchased ? 'x' : ' '}] ${i.name} — ${i.quantity} ${i.unit}`).join('\n');
    })
      .filter(Boolean)
      .join('\n\n');
    copy(grouped);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={addItem} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/50 dark:bg-[#23160E] p-4">
        <div className="sm:col-span-4">
          <label className={labelCls}>Ingredient Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Fresh Carrots"
            className={inputCls}
            required
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Quantity</label>
          <input type="text" value={qty} onChange={(e) => setQty(e.target.value)} className={`${inputCls} font-mono`} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Unit</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className={inputCls}>
            <option value="pcs">pcs</option>
            <option value="g">g</option>
            <option value="kg">kg</option>
            <option value="ml">mL</option>
            <option value="L">L</option>
            <option value="cups">cups</option>
            <option value="pack">pack</option>
            <option value="bottle">bottle</option>
            <option value="bunch">bunch</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Aisle Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as GroceryItem['category'])}
            className={inputCls}
          >
            {GROCERY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={`${primaryBtnCls} w-full`}>
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </form>

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-900/50 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-200">
          {notice}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B4423] dark:text-amber-200/80">
          <span className="font-mono font-bold text-[#EA580C]">{remainingCount}</span> remaining
          <span aria-hidden="true">·</span>
          <span className="font-mono font-bold text-[#16A34A]">{items.length - remainingCount}</span> purchased
          <span aria-hidden="true">·</span>
          <span>{items.length} total</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3 py-1.5 text-xs text-[#422006] dark:text-amber-50"
          >
            <option value="ALL">All Aisles</option>
            {GROCERY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'remaining' | 'purchased')}
            className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3 py-1.5 text-xs text-[#422006] dark:text-amber-50"
          >
            <option value="all">All Status</option>
            <option value="remaining">Remaining</option>
            <option value="purchased">Purchased</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-amber-300 dark:border-amber-900/60 p-8 text-center text-sm text-[#6B4423] dark:text-amber-200/70">
          No grocery items match the selected filter. Add an ingredient above or import from your meal plan.
        </div>
      ) : (
        <div className="divide-y divide-amber-100 dark:divide-amber-900/40 rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-white dark:bg-[#23160E] overflow-hidden">
          {filtered.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={item.purchased}
                  onChange={() =>
                    setItems((prev) =>
                      prev.map((x) => (x.id === item.id ? { ...x, purchased: !x.purchased } : x))
                    )
                  }
                  className="w-4 h-4 accent-[#16A34A] rounded cursor-pointer"
                />
                <div className="min-w-0">
                  <div
                    className={`font-semibold text-sm truncate ${
                      item.purchased
                        ? 'line-through text-stone-400 dark:text-amber-200/40'
                        : 'text-[#422006] dark:text-amber-50'
                    }`}
                  >
                    {item.name}
                  </div>
                  <div className="text-xs text-[#6B4423] dark:text-amber-200/65">
                    {item.category} · <span className="font-mono">{item.quantity} {item.unit}</span>
                  </div>
                </div>
              </label>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label="Delete grocery item"
                className="p-2 rounded-lg text-stone-400 hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={copyChecklist} className={primaryBtnCls}>
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Checklist' : 'Copy List'}
        </button>
        <button type="button" onClick={exportCsv} className={secondaryBtnCls}>
          <Download className="w-4 h-4" /> Export CSV
        </button>
        <button type="button" onClick={importFromPlans} className={secondaryBtnCls}>
          <ShoppingBasket className="w-4 h-4" /> Import from Meal Plan
        </button>
        <button
          type="button"
          onClick={() => setItems((prev) => prev.filter((i) => !i.purchased))}
          className={secondaryBtnCls}
        >
          Clear Purchased
        </button>
        <button type="button" onClick={() => setItems(DEFAULT_GROCERIES)} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}
