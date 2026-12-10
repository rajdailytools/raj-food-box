import React, { useState } from 'react';
import { Copy, Check, Plus, Trash2, RotateCcw, ArrowLeftRight, Info } from 'lucide-react';
import {
  INGREDIENT_DENSITIES,
  VOLUME_UNITS,
  OVEN_TEMPERATURE_GUIDE,
  formatFraction,
  formatNum,
} from '../data/foodDatasets';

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

/* ============================================================
   TOOL 1: Recipe Ingredient Calculator
   ============================================================ */
interface IngredientRow {
  id: string;
  name: string;
  amount: string;
  unit: string;
}

const DEFAULT_RECIPE_ROWS: IngredientRow[] = [
  { id: '1', name: 'All-Purpose Flour', amount: '2', unit: 'cups' },
  { id: '2', name: 'Whole Milk', amount: '1.5', unit: 'cups' },
  { id: '3', name: 'Unsalted Butter (melted)', amount: '3', unit: 'tbsp' },
  { id: '4', name: 'Granulated Sugar', amount: '2', unit: 'tbsp' },
  { id: '5', name: 'Baking Powder', amount: '2', unit: 'tsp' },
  { id: '6', name: 'Large Eggs', amount: '2', unit: 'pcs' },
];

export function RecipeIngredientCalculator() {
  const [originalServings, setOriginalServings] = useState('4');
  const [targetServings, setTargetServings] = useState('6');
  const [rows, setRows] = useState<IngredientRow[]>(DEFAULT_RECIPE_ROWS);
  const { copied, copy } = useCopyFeedback();

  const orig = parseFloat(originalServings);
  const targ = parseFloat(targetServings);
  const isValid = Number.isFinite(orig) && orig > 0 && Number.isFinite(targ) && targ > 0;
  const factor = isValid ? targ / orig : 0;

  const updateRow = (id: string, field: keyof IngredientRow, value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addRow = () => {
    setRows((prev) => [...prev, { id: String(Date.now()), name: '', amount: '1', unit: 'cups' }]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const reset = () => {
    setOriginalServings('4');
    setTargetServings('6');
    setRows(DEFAULT_RECIPE_ROWS);
  };

  const handleCopy = () => {
    if (!isValid) return;
    const lines = [
      `Scaled Recipe (${orig} → ${targ} servings, ${formatNum(factor, 2)}x):`,
      ...rows
        .filter((r) => r.name.trim())
        .map((r) => {
          const val = parseFloat(r.amount);
          const scaled = Number.isFinite(val) && val >= 0 ? val * factor : 0;
          return `- ${formatFraction(scaled)} ${r.unit} ${r.name} (${formatNum(scaled, 2)} ${r.unit})`;
        }),
    ];
    copy(lines.join('\n'));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Original Recipe Servings</label>
          <input
            type="number"
            min="0.5"
            step="0.5"
            value={originalServings}
            onChange={(e) => setOriginalServings(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div>
          <label className={labelCls}>Desired Servings</label>
          <input
            type="number"
            min="0.5"
            step="0.5"
            value={targetServings}
            onChange={(e) => setTargetServings(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="rounded-2xl bg-amber-50/90 dark:bg-[#1B110B] border border-amber-200/80 dark:border-amber-900/50 p-3.5 flex flex-col justify-center">
          <span className="text-xs font-medium text-[#6B4423] dark:text-amber-300/75">Scale Multiplier</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-[#EA580C]">
            {isValid ? `${formatNum(factor, 2)}×` : '—'}
          </span>
        </div>
      </div>

      {!isValid && (
        <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/30 dark:border-red-900/50 p-3 text-sm text-red-700 dark:text-red-300">
          Please enter positive serving numbers greater than 0 for both original and desired servings.
        </div>
      )}

      <div className="space-y-3">
        <div className="hidden sm:grid sm:grid-cols-12 gap-3 text-xs font-semibold text-[#6B4423] dark:text-amber-300/75 px-1">
          <div className="col-span-5">Ingredient</div>
          <div className="col-span-2">Orig. Qty</div>
          <div className="col-span-2">Unit</div>
          <div className="col-span-2">Scaled Qty</div>
          <div className="col-span-1 text-right">Action</div>
        </div>
        {rows.map((row) => {
          const baseVal = parseFloat(row.amount);
          const validQty = Number.isFinite(baseVal) && baseVal >= 0;
          const scaled = isValid && validQty ? baseVal * factor : null;
          return (
            <div
              key={row.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center rounded-2xl border border-amber-100 dark:border-amber-900/40 bg-amber-50/40 dark:bg-[#23160E] p-3 sm:p-2.5"
            >
              <div className="sm:col-span-5">
                <input
                  type="text"
                  placeholder="Ingredient name"
                  value={row.name}
                  onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-2 sm:contents gap-2">
                <div className="sm:col-span-2">
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={row.amount}
                    onChange={(e) => updateRow(row.id, 'amount', e.target.value)}
                    className={`${inputCls} font-mono tabular-nums`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <select
                    value={row.unit}
                    onChange={(e) => updateRow(row.id, 'unit', e.target.value)}
                    className={inputCls}
                  >
                    <option value="cups">cups</option>
                    <option value="tbsp">tbsp</option>
                    <option value="tsp">tsp</option>
                    <option value="g">g</option>
                    <option value="kg">kg</option>
                    <option value="ml">mL</option>
                    <option value="l">L</option>
                    <option value="oz">oz</option>
                    <option value="lb">lb</option>
                    <option value="pcs">pcs</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2 flex items-center justify-between sm:block px-1">
                <span className="text-xs text-[#6B4423] dark:text-amber-300/70 sm:hidden">Scaled:</span>
                <div className="font-mono tabular-nums font-bold text-[#16A34A] dark:text-emerald-400 text-sm">
                  {scaled !== null ? (
                    <>
                      <span>{formatFraction(scaled)}</span>{' '}
                      <span className="text-xs font-normal text-[#6B4423] dark:text-amber-200/70">{row.unit}</span>
                      <div className="text-[11px] font-normal text-stone-500 dark:text-amber-200/50">
                        ({formatNum(scaled, 2)} dec)
                      </div>
                    </>
                  ) : (
                    '—'
                  )}
                </div>
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  aria-label="Remove ingredient"
                  className="p-2 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button type="button" onClick={addRow} className={secondaryBtnCls}>
          <Plus className="w-4 h-4" /> Add Ingredient
        </button>
        <button type="button" onClick={handleCopy} className={primaryBtnCls} disabled={!isValid}>
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied List' : 'Copy Scaled Recipe'}
        </button>
        <button type="button" onClick={reset} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 2: Recipe Serving Size Converter
   ============================================================ */
const PRESET_DISHES = [
  {
    name: 'Classic Tomato Basil Pasta',
    servings: 4,
    items: [
      { name: 'Dry Spaghetti / Penne', qty: 400, unit: 'g' },
      { name: 'Crushed Tomatoes', qty: 2, unit: 'cups' },
      { name: 'Extra Virgin Olive Oil', qty: 3, unit: 'tbsp' },
      { name: 'Garlic Cloves (minced)', qty: 4, unit: 'pcs' },
      { name: 'Fresh Basil Leaves', qty: 0.5, unit: 'cups' },
      { name: 'Fine Salt', qty: 1, unit: 'tsp' },
    ],
  },
  {
    name: 'Spiced Red Lentil Dal',
    servings: 4,
    items: [
      { name: 'Red Lentils (rinsed)', qty: 1.5, unit: 'cups' },
      { name: 'Water or Broth', qty: 4.5, unit: 'cups' },
      { name: 'Yellow Onion (diced)', qty: 1, unit: 'pcs' },
      { name: 'Ghee or Oil', qty: 2, unit: 'tbsp' },
      { name: 'Ground Turmeric', qty: 0.75, unit: 'tsp' },
      { name: 'Cumin Seeds', qty: 1, unit: 'tsp' },
    ],
  },
  {
    name: 'Fluffy Weekend Pancakes',
    servings: 6,
    items: [
      { name: 'All-Purpose Flour', qty: 2, unit: 'cups' },
      { name: 'Buttermilk or Milk', qty: 1.75, unit: 'cups' },
      { name: 'Large Eggs', qty: 2, unit: 'pcs' },
      { name: 'Melted Butter', qty: 4, unit: 'tbsp' },
      { name: 'Sugar', qty: 3, unit: 'tbsp' },
      { name: 'Baking Powder', qty: 2.5, unit: 'tsp' },
    ],
  },
];

export function RecipeServingSizeConverter() {
  const [origServings, setOrigServings] = useState('4');
  const [newServings, setNewServings] = useState('10');
  const [singleQty, setSingleQty] = useState('1.5');
  const [singleUnit, setSingleUnit] = useState('cups');
  const [presetIdx, setPresetIdx] = useState(0);
  const { copied, copy } = useCopyFeedback();

  const o = parseFloat(origServings);
  const n = parseFloat(newServings);
  const q = parseFloat(singleQty);
  const valid = Number.isFinite(o) && o > 0 && Number.isFinite(n) && n > 0;
  const ratio = valid ? n / o : 0;
  const convertedSingle = valid && Number.isFinite(q) && q >= 0 ? q * ratio : null;
  const preset = PRESET_DISHES[presetIdx];

  const loadPreset = (idx: number) => {
    setPresetIdx(idx);
    setOrigServings(String(PRESET_DISHES[idx].servings));
  };

  const reset = () => {
    setPresetIdx(0);
    setOrigServings('4');
    setNewServings('10');
    setSingleQty('1.5');
    setSingleUnit('cups');
  };

  const copyPresetTable = () => {
    if (!valid) return;
    const text = [
      `${preset.name} — Converted from ${o} to ${n} servings (${formatNum(ratio, 2)}x):`,
      ...preset.items.map((item) => {
        const val = item.qty * ratio;
        return `- ${item.name}: ${formatFraction(val)} ${item.unit} (${formatNum(val, 2)} ${item.unit})`;
      }),
    ].join('\n');
    copy(text);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Original Recipe Yield (Servings)</label>
          <input
            type="number"
            min="1"
            step="1"
            value={origServings}
            onChange={(e) => setOrigServings(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div>
          <label className={labelCls}>New Desired Yield (Servings)</label>
          <input
            type="number"
            min="1"
            step="1"
            value={newServings}
            onChange={(e) => setNewServings(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-3.5 flex flex-col justify-center">
          <span className="text-xs text-[#6B4423] dark:text-amber-300/75">Conversion Factor</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-[#EA580C]">
            {valid ? `${formatNum(ratio, 3)}×` : 'Invalid'}
          </span>
        </div>
      </div>

      {/* Quick Single-Ingredient Converter */}
      <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/50 dark:bg-[#23160E] p-4 sm:p-5">
        <h3 className="text-sm font-bold text-[#422006] dark:text-amber-100 mb-3">Quick Single-Ingredient Converter</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className={labelCls}>Original Quantity</label>
            <input
              type="number"
              min="0"
              step="any"
              value={singleQty}
              onChange={(e) => setSingleQty(e.target.value)}
              className={`${inputCls} font-mono tabular-nums`}
            />
          </div>
          <div>
            <label className={labelCls}>Unit</label>
            <select value={singleUnit} onChange={(e) => setSingleUnit(e.target.value)} className={inputCls}>
              <option value="cups">cups</option>
              <option value="tbsp">tbsp</option>
              <option value="tsp">tsp</option>
              <option value="g">g</option>
              <option value="ml">mL</option>
              <option value="oz">oz</option>
              <option value="lb">lb</option>
              <option value="pcs">pcs</option>
            </select>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 px-4 py-2.5">
            <div className="text-xs text-[#6B4423] dark:text-amber-300/70">Converted Amount</div>
            <div className="text-lg font-bold font-mono tabular-nums text-[#16A34A] dark:text-emerald-400">
              {convertedSingle !== null
                ? `${formatFraction(convertedSingle)} ${singleUnit} (${formatNum(convertedSingle, 2)})`
                : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Preset Recipe Serving Table */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#422006] dark:text-amber-100">Example Dish Conversion Preview</span>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_DISHES.map((d, idx) => (
              <button
                key={d.name}
                type="button"
                onClick={() => loadPreset(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  presetIdx === idx
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-amber-100/70 dark:bg-[#1B110B] text-[#422006] dark:text-amber-200 hover:bg-amber-200/70'
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-amber-200/70 dark:border-amber-900/50">
          <table className="w-full text-sm text-left">
            <thead className="bg-amber-50 dark:bg-[#1B110B] text-xs uppercase text-[#6B4423] dark:text-amber-300/80">
              <tr>
                <th className="px-4 py-3">Ingredient</th>
                <th className="px-4 py-3 text-right">For {origServings || '—'} Servings</th>
                <th className="px-4 py-3 text-right">For {newServings || '—'} Servings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 dark:divide-amber-900/40 bg-white dark:bg-[#2C1C12]">
              {preset.items.map((item) => {
                const scaled = valid ? item.qty * ratio : 0;
                return (
                  <tr key={item.name}>
                    <td className="px-4 py-3 font-medium text-[#422006] dark:text-amber-50">{item.name}</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#6B4423] dark:text-amber-200/75">
                      {formatFraction(item.qty)} {item.unit}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-bold text-[#EA580C]">
                      {valid ? `${formatFraction(scaled)} ${item.unit} (${formatNum(scaled, 2)})` : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={copyPresetTable} className={primaryBtnCls} disabled={!valid}>
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Converted Table'}
        </button>
        <button type="button" onClick={reset} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 3: Cooking Measurement Converter (Volume)
   ============================================================ */
export function CookingMeasurementConverter() {
  const [amount, setAmount] = useState('1');
  const [fromUnit, setFromUnit] = useState('cup');
  const [toUnit, setToUnit] = useState('ml');
  const { copied, copy } = useCopyFeedback();

  const val = parseFloat(amount);
  const valid = Number.isFinite(val) && val >= 0;
  const fromDef = VOLUME_UNITS.find((u) => u.id === fromUnit) ?? VOLUME_UNITS[3];
  const toDef = VOLUME_UNITS.find((u) => u.id === toUnit) ?? VOLUME_UNITS[5];

  const mlValue = valid ? val * fromDef.mlFactor : 0;
  const resultValue = valid ? mlValue / toDef.mlFactor : 0;

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const reset = () => {
    setAmount('1');
    setFromUnit('cup');
    setToUnit('ml');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#23160E] p-3.5 flex items-start gap-2.5 text-xs text-[#6B4423] dark:text-amber-200/85">
        <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
        <p>
          <strong>Volume Measurements Only:</strong> Teaspoons, tablespoons, cups, millilitres, litres, and fluid ounces
          measure volume. To convert volume into weight (grams or ounces), use our ingredient-specific{' '}
          <a href="/cups-to-grams-converter" className="underline font-semibold text-[#EA580C]">
            Cups to Grams Converter
          </a>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
        <div className="md:col-span-3">
          <label className={labelCls}>Amount</label>
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="md:col-span-3">
          <label className={labelCls}>From Volume Unit</label>
          <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className={inputCls}>
            {VOLUME_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={swapUnits}
            aria-label="Swap volume units"
            className="p-2.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#1B110B] hover:border-[#EA580C] text-[#EA580C] transition cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>
        <div className="md:col-span-4">
          <label className={labelCls}>To Volume Unit</label>
          <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className={inputCls}>
            {VOLUME_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">Converted Result</div>
          <div className="text-3xl font-extrabold font-mono tabular-nums text-[#EA580C] mt-1">
            {valid ? `${formatNum(resultValue, 3)} ${toDef.short}` : 'Enter a valid number'}
          </div>
          {valid && (
            <div className="text-xs text-[#6B4423] dark:text-amber-200/70 mt-1">
              {formatNum(val, 3)} {fromDef.short} = {formatFraction(resultValue)} {toDef.short} (approx. fraction)
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => valid && copy(`${formatNum(val, 3)} ${fromDef.short} = ${formatNum(resultValue, 3)} ${toDef.short}`)}
            className={primaryBtnCls}
            disabled={!valid}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="button" onClick={reset} className={secondaryBtnCls}>
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-[#422006] dark:text-amber-100 mb-3">All Volume Equivalents</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {VOLUME_UNITS.map((u) => {
            const converted = valid ? mlValue / u.mlFactor : 0;
            return (
              <div
                key={u.id}
                className="rounded-xl border border-amber-200/70 dark:border-amber-900/40 bg-white dark:bg-[#23160E] p-3"
              >
                <div className="text-xs text-[#6B4423] dark:text-amber-300/70">{u.label}</div>
                <div className="text-base font-bold font-mono tabular-nums text-[#422006] dark:text-amber-50 mt-0.5">
                  {valid ? formatNum(converted, 2) : '—'} <span className="text-xs font-normal">{u.short}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 4: Cups to Grams Converter (Ingredient-Specific)
   ============================================================ */
export function CupsToGramsConverter() {
  const [ingredientId, setIngredientId] = useState(INGREDIENT_DENSITIES[0].id);
  const [cups, setCups] = useState('1');
  const [cupStandard, setCupStandard] = useState<'us' | 'metric'>('us');
  const { copied, copy } = useCopyFeedback();

  const ing = INGREDIENT_DENSITIES.find((i) => i.id === ingredientId) ?? INGREDIENT_DENSITIES[0];
  const cupVal = parseFloat(cups);
  const valid = Number.isFinite(cupVal) && cupVal >= 0;
  const standardScale = cupStandard === 'metric' ? 250 / 236.588 : 1;
  const grams = valid ? cupVal * ing.gramsPerCup * standardScale : 0;
  const ounces = grams / 28.3495;
  const kg = grams / 1000;

  const grouped = INGREDIENT_DENSITIES.reduce<Record<string, typeof INGREDIENT_DENSITIES>>((acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <label className={labelCls}>Select Ingredient</label>
          <select value={ingredientId} onChange={(e) => setIngredientId(e.target.value)} className={inputCls}>
            {Object.entries(grouped).map(([cat, items]) => (
              <optgroup key={cat} label={cat}>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.gramsPerCup} g/cup)
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Amount in Cups</label>
          <input
            type="number"
            min="0"
            step="any"
            value={cups}
            onChange={(e) => setCups(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {['0.25', '0.33', '0.5', '0.75', '1', '2'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setCups(preset)}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white text-[#422006] dark:text-amber-200 transition cursor-pointer"
              >
                {formatFraction(parseFloat(preset))}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelCls}>Cup Standard</label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-amber-100/70 dark:bg-[#1B110B]">
            <button
              type="button"
              onClick={() => setCupStandard('us')}
              className={`py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                cupStandard === 'us' ? 'bg-white dark:bg-[#2C1C12] text-[#EA580C] shadow-xs' : 'text-[#6B4423] dark:text-amber-200/70'
              }`}
            >
              US Cup (237 mL)
            </button>
            <button
              type="button"
              onClick={() => setCupStandard('metric')}
              className={`py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                cupStandard === 'metric' ? 'bg-white dark:bg-[#2C1C12] text-[#EA580C] shadow-xs' : 'text-[#6B4423] dark:text-amber-200/70'
              }`}
            >
              Metric (250 mL)
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
              Approximate Weight for {ing.name}
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-[#EA580C] mt-1">
              {valid ? `${formatNum(grams, 1)} g` : 'Enter a valid cup amount'}
            </div>
            {valid && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-[#6B4423] dark:text-amber-200/80 mt-2">
                <span>≈ {formatNum(ounces, 2)} oz</span>
                <span>·</span>
                <span>≈ {formatNum(kg, 3)} kg</span>
                <span>·</span>
                <span>Density: {formatNum(ing.gramsPerCup * standardScale, 1)} g/cup</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => valid && copy(`${cups} ${cupStandard === 'us' ? 'US' : 'metric'} cup(s) of ${ing.name} ≈ ${formatNum(grams, 1)} g (${formatNum(ounces, 2)} oz)`)}
              className={primaryBtnCls}
              disabled={!valid}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCups('1');
                setIngredientId(INGREDIENT_DENSITIES[0].id);
                setCupStandard('us');
              }}
              className={secondaryBtnCls}
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
        <p className="text-xs text-[#6B4423] dark:text-amber-200/70 mt-3 pt-3 border-t border-amber-200/70 dark:border-amber-900/40">
          <strong>Ingredient Note:</strong> {ing.notes} Volume-to-weight conversions are approximate and vary slightly with humidity and packing.
        </p>
      </div>

      {/* Quick Fractions Chart for Selected Ingredient */}
      <div>
        <h3 className="text-sm font-bold text-[#422006] dark:text-amber-100 mb-3">
          Quick Reference Chart: {ing.name}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
          {[0.25, 1 / 3, 0.5, 2 / 3, 0.75, 1].map((c) => {
            const g = c * ing.gramsPerCup * standardScale;
            return (
              <div
                key={c}
                className="rounded-xl border border-amber-200/70 dark:border-amber-900/40 bg-white dark:bg-[#23160E] p-3 text-center"
              >
                <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">{formatFraction(c)} cup</div>
                <div className="text-base font-bold font-mono tabular-nums text-[#422006] dark:text-amber-50 mt-0.5">
                  {formatNum(g, 0)} g
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 5: Grams to Cups Converter (Ingredient-Specific)
   ============================================================ */
export function GramsToCupsConverter() {
  const [ingredientId, setIngredientId] = useState(INGREDIENT_DENSITIES[0].id);
  const [gramsInput, setGramsInput] = useState('240');
  const { copied, copy } = useCopyFeedback();

  const ing = INGREDIENT_DENSITIES.find((i) => i.id === ingredientId) ?? INGREDIENT_DENSITIES[0];
  const gVal = parseFloat(gramsInput);
  const valid = Number.isFinite(gVal) && gVal >= 0;
  const cups = valid ? gVal / ing.gramsPerCup : 0;
  const tbsp = cups * 16;
  const tsp = cups * 48;
  const ml = cups * 236.588;

  const grouped = INGREDIENT_DENSITIES.reduce<Record<string, typeof INGREDIENT_DENSITIES>>((acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Select Ingredient</label>
          <select value={ingredientId} onChange={(e) => setIngredientId(e.target.value)} className={inputCls}>
            {Object.entries(grouped).map(([cat, items]) => (
              <optgroup key={cat} label={cat}>
                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.gramsPerCup} g/cup)
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Weight in Grams (g)</label>
          <input
            type="number"
            min="0"
            step="any"
            value={gramsInput}
            onChange={(e) => setGramsInput(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {['50', '100', '150', '200', '250', '500'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setGramsInput(preset)}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white text-[#422006] dark:text-amber-200 transition cursor-pointer"
              >
                {preset} g
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
              Approximate US Cups for {ing.name}
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-[#EA580C] mt-1">
              {valid ? `${formatFraction(cups)} cups` : 'Enter a valid weight'}
            </div>
            {valid && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-[#6B4423] dark:text-amber-200/80 mt-2">
                <span>Decimal: {formatNum(cups, 2)} cups</span>
                <span>·</span>
                <span>≈ {formatNum(tbsp, 1)} tbsp</span>
                <span>·</span>
                <span>≈ {formatNum(tsp, 1)} tsp</span>
                <span>·</span>
                <span>≈ {formatNum(ml, 0)} mL</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => valid && copy(`${gramsInput} g of ${ing.name} ≈ ${formatFraction(cups)} US cups (${formatNum(cups, 2)} cups / ${formatNum(tbsp, 1)} tbsp)`)}
              className={primaryBtnCls}
              disabled={!valid}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => {
                setGramsInput('240');
                setIngredientId(INGREDIENT_DENSITIES[0].id);
              }}
              className={secondaryBtnCls}
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
        <p className="text-xs text-[#6B4423] dark:text-amber-200/70 mt-3 pt-3 border-t border-amber-200/70 dark:border-amber-900/40">
          <strong>Approximate Density Note:</strong> Based on {ing.gramsPerCup} g per US standard cup. {ing.notes}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 6: Temperature Cooking Converter
   ============================================================ */
export function TemperatureCookingConverter() {
  const [value, setValue] = useState('180');
  const [scale, setScale] = useState<'C' | 'F' | 'K'>('C');
  const { copied, copy } = useCopyFeedback();

  const num = parseFloat(value);
  const valid = Number.isFinite(num);

  let celsius = 0;
  let fahrenheit = 0;
  let kelvin = 0;
  if (valid) {
    if (scale === 'C') {
      celsius = num;
      fahrenheit = (num * 9) / 5 + 32;
      kelvin = num + 273.15;
    } else if (scale === 'F') {
      fahrenheit = num;
      celsius = ((num - 32) * 5) / 9;
      kelvin = celsius + 273.15;
    } else {
      kelvin = num;
      celsius = num - 273.15;
      fahrenheit = (celsius * 9) / 5 + 32;
    }
  }

  const fanCelsius = celsius - 20;
  const fanFahrenheit = fahrenheit - 25;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Temperature Value</label>
          <input
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {[
              { label: '160°C', val: '160', s: 'C' as const },
              { label: '180°C', val: '180', s: 'C' as const },
              { label: '200°C', val: '200', s: 'C' as const },
              { label: '350°F', val: '350', s: 'F' as const },
              { label: '400°F', val: '400', s: 'F' as const },
              { label: '450°F', val: '450', s: 'F' as const },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setValue(p.val);
                  setScale(p.s);
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white text-[#422006] dark:text-amber-200 transition cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelCls}>Input Scale</label>
          <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-amber-100/70 dark:bg-[#1B110B]">
            {(['C', 'F', 'K'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScale(s)}
                className={`py-2.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  scale === s ? 'bg-white dark:bg-[#2C1C12] text-[#EA580C] shadow-xs' : 'text-[#6B4423] dark:text-amber-200/75'
                }`}
              >
                {s === 'C' ? 'Celsius (°C)' : s === 'F' ? 'Fahrenheit (°F)' : 'Kelvin (K)'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-4">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Celsius</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#EA580C] mt-1">
            {valid ? `${formatNum(celsius, 1)} °C` : '—'}
          </div>
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-4">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Fahrenheit</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#D97706] mt-1">
            {valid ? `${formatNum(fahrenheit, 1)} °F` : '—'}
          </div>
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-4">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Kelvin</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#422006] dark:text-amber-50 mt-1">
            {valid ? `${formatNum(kelvin, 2)} K` : '—'}
          </div>
        </div>
      </div>

      {valid && celsius >= 100 && celsius <= 300 && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs text-emerald-900 dark:text-emerald-200">
          <strong>Convection / Fan Oven Tip:</strong> If converting a conventional oven temperature to a fan-forced
          setting, try approximately{' '}
          <span className="font-mono font-bold">
            {formatNum(fanCelsius, 0)}°C / {formatNum(fanFahrenheit, 0)}°F
          </span>{' '}
          and check doneness a few minutes early.
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => valid && copy(`${formatNum(celsius, 1)}°C = ${formatNum(fahrenheit, 1)}°F = ${formatNum(kelvin, 2)} K`)}
          className={primaryBtnCls}
          disabled={!valid}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy Result'}
        </button>
        <button
          type="button"
          onClick={() => {
            setValue('180');
            setScale('C');
          }}
          className={secondaryBtnCls}
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>

      <div>
        <h3 className="text-sm font-bold text-[#422006] dark:text-amber-100 mb-3">Common Oven Temperature Guide</h3>
        <div className="overflow-x-auto rounded-2xl border border-amber-200/70 dark:border-amber-900/50">
          <table className="w-full text-sm text-left">
            <thead className="bg-amber-50 dark:bg-[#1B110B] text-xs uppercase text-[#6B4423] dark:text-amber-300/80">
              <tr>
                <th className="px-4 py-3">Celsius</th>
                <th className="px-4 py-3">Fahrenheit</th>
                <th className="px-4 py-3">Gas Mark</th>
                <th className="px-4 py-3">Heat Level</th>
                <th className="px-4 py-3">Typical Culinary Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100 dark:divide-amber-900/40 bg-white dark:bg-[#2C1C12]">
              {OVEN_TEMPERATURE_GUIDE.map((row) => (
                <tr key={row.celsius}>
                  <td className="px-4 py-2.5 font-mono tabular-nums font-bold text-[#EA580C]">{row.celsius}°C</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums font-semibold text-[#422006] dark:text-amber-100">{row.fahrenheit}°F</td>
                  <td className="px-4 py-2.5 font-mono">{row.gasMark}</td>
                  <td className="px-4 py-2.5 font-medium">{row.description}</td>
                  <td className="px-4 py-2.5 text-[#6B4423] dark:text-amber-200/75 text-xs">{row.typicalUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
