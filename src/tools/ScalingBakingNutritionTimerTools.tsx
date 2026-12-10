import React, { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Plus,
  Trash2,
  RotateCcw,
  Play,
  Pause,
  Bell,
  Volume2,
  AlertCircle,
  Info,
} from 'lucide-react';
import {
  INGREDIENT_DENSITIES,
  NUTRITION_DATABASE,
  VOLUME_UNITS,
  WEIGHT_UNITS,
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
   TOOL 13: Recipe Scaler (Smart Text + Multiplier Parser)
   ============================================================ */
const SAMPLE_SCALER_TEXT = `2 1/4 cups all-purpose flour
1 tsp baking soda
1 cup unsalted butter, softened
3/4 cup granulated sugar
3/4 cup packed brown sugar
2 large eggs
2 cups chocolate chips`;

function parseLeadingAmount(line: string): { qty: number | null; rest: string } {
  const trimmed = line.trim();
  const mixed = trimmed.match(/^(\d+)\s+(\d+)\/(\d+)\s*(.*)$/);
  if (mixed) {
    const den = Number(mixed[3]);
    if (den > 0) return { qty: Number(mixed[1]) + Number(mixed[2]) / den, rest: mixed[4] };
  }
  const frac = trimmed.match(/^(\d+)\/(\d+)\s*(.*)$/);
  if (frac) {
    const den = Number(frac[2]);
    if (den > 0) return { qty: Number(frac[1]) / den, rest: frac[3] };
  }
  const dec = trimmed.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
  if (dec) {
    return { qty: Number(dec[1]), rest: dec[2] };
  }
  return { qty: null, rest: trimmed };
}

export function RecipeScalerTool() {
  const [multiplier, setMultiplier] = useState('2');
  const [rawText, setRawText] = useState(SAMPLE_SCALER_TEXT);
  const { copied, copy } = useCopyFeedback();

  const mult = parseFloat(multiplier);
  const valid = Number.isFinite(mult) && mult > 0 && mult <= 50;

  const lines = rawText.split('\n').filter((l) => l.trim().length > 0);
  const scaledLines = lines.map((line) => {
    const parsed = parseLeadingAmount(line);
    if (parsed.qty === null || !valid) {
      return { original: line, scaled: line, numeric: null as number | null };
    }
    const val = parsed.qty * mult;
    return {
      original: line,
      scaled: `${formatFraction(val)} ${parsed.rest}`.trim(),
      numeric: val,
    };
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <div>
          <label className={labelCls}>Scale Multiplier (e.g., 0.5 for half, 2 for double)</label>
          <input
            type="number"
            min="0.1"
            max="50"
            step="0.25"
            value={multiplier}
            onChange={(e) => setMultiplier(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: '0.5× Half', val: '0.5' },
            { label: '1.5×', val: '1.5' },
            { label: '2× Double', val: '2' },
            { label: '3× Triple', val: '3' },
            { label: '4× Quad', val: '4' },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setMultiplier(p.val)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                multiplier === p.val
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-amber-100/80 dark:bg-[#1B110B] text-[#422006] dark:text-amber-200 hover:bg-amber-200/80'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {!valid && (
        <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/30 p-3 text-sm text-red-700 dark:text-red-300">
          Please enter a positive scale multiplier between 0.1 and 50.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Original Recipe Ingredients (one per line)</label>
          <textarea
            rows={8}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className={`${inputCls} font-mono text-xs leading-relaxed`}
            placeholder="2 cups flour&#10;1/2 tsp salt"
          />
        </div>
        <div>
          <label className={labelCls}>Scaled Output ({valid ? `${formatNum(mult, 2)}×` : '—'})</label>
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#1B110B] p-4 min-h-[200px] space-y-2">
            {scaledLines.map((row, idx) => (
              <div key={idx} className="flex items-baseline justify-between gap-3 text-sm border-b border-amber-200/50 dark:border-amber-900/30 pb-1.5 last:border-0">
                <span className="font-semibold text-[#422006] dark:text-amber-50">{row.scaled}</span>
                {row.numeric !== null && (
                  <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-amber-200/55 shrink-0">
                    ({formatNum(row.numeric, 2)})
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {valid && mult >= 2.5 && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#23160E] p-3.5 text-xs text-[#6B4423] dark:text-amber-200/85">
          <strong>Large Batch Advisory ({formatNum(mult, 1)}×):</strong> For batches 2.5× or larger, start with ~80% of
          scaled salt, spices, and baking powder, then adjust to taste. Divide baked batters into multiple standard pans.
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => copy(scaledLines.map((l) => l.scaled).join('\n'))}
          className={primaryBtnCls}
          disabled={!valid}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Scaled List' : 'Copy Scaled List'}
        </button>
        <button
          type="button"
          onClick={() => {
            setMultiplier('2');
            setRawText(SAMPLE_SCALER_TEXT);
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
   TOOL 14: Kitchen Unit Converter (Strict Weight / Volume / Temp Tabs)
   ============================================================ */
export function KitchenUnitConverterTool() {
  const [tab, setTab] = useState<'weight' | 'volume' | 'temperature'>('weight');
  const [amount, setAmount] = useState('250');
  const [weightUnit, setWeightUnit] = useState('g');
  const [volumeUnit, setVolumeUnit] = useState('ml');
  const [tempUnit, setTempUnit] = useState<'C' | 'F' | 'K'>('C');
  const { copied, copy } = useCopyFeedback();

  const val = parseFloat(amount);
  const valid = Number.isFinite(val) && (tab === 'temperature' || val >= 0);

  const handleTabSwitch = (next: 'weight' | 'volume' | 'temperature') => {
    setTab(next);
    if (next === 'weight') setAmount('250');
    if (next === 'volume') setAmount('500');
    if (next === 'temperature') setAmount('180');
  };

  let results: { label: string; value: string; unit: string }[] = [];
  if (valid) {
    if (tab === 'weight') {
      const base = WEIGHT_UNITS.find((u) => u.id === weightUnit) ?? WEIGHT_UNITS[1];
      const grams = val * base.gramsFactor;
      results = WEIGHT_UNITS.map((u) => ({
        label: u.label,
        value: formatNum(grams / u.gramsFactor, 3),
        unit: u.short,
      }));
    } else if (tab === 'volume') {
      const base = VOLUME_UNITS.find((u) => u.id === volumeUnit) ?? VOLUME_UNITS[5];
      const ml = val * base.mlFactor;
      results = VOLUME_UNITS.map((u) => ({
        label: u.label,
        value: formatNum(ml / u.mlFactor, 3),
        unit: u.short,
      }));
    } else {
      const c = tempUnit === 'C' ? val : tempUnit === 'F' ? ((val - 32) * 5) / 9 : val - 273.15;
      const f = (c * 9) / 5 + 32;
      const k = c + 273.15;
      results = [
        { label: 'Celsius', value: formatNum(c, 2), unit: '°C' },
        { label: 'Fahrenheit', value: formatNum(f, 2), unit: '°F' },
        { label: 'Kelvin', value: formatNum(k, 2), unit: 'K' },
      ];
    }
  }

  return (
    <div className="space-y-6">
      <div className="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-amber-100/80 dark:bg-[#1B110B]">
        {(['weight', 'volume', 'temperature'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => handleTabSwitch(t)}
            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
              tab === t
                ? 'bg-[#EA580C] text-white shadow-xs'
                : 'text-[#422006] dark:text-amber-200 hover:bg-amber-200/60 dark:hover:bg-[#2C1C12]'
            }`}
          >
            {t} Units
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Value to Convert</label>
          <input
            type="number"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div>
          <label className={labelCls}>Starting {tab.charAt(0).toUpperCase() + tab.slice(1)} Unit</label>
          {tab === 'weight' && (
            <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value)} className={inputCls}>
              {WEIGHT_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.short})
                </option>
              ))}
            </select>
          )}
          {tab === 'volume' && (
            <select value={volumeUnit} onChange={(e) => setVolumeUnit(e.target.value)} className={inputCls}>
              {VOLUME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.short})
                </option>
              ))}
            </select>
          )}
          {tab === 'temperature' && (
            <select value={tempUnit} onChange={(e) => setTempUnit(e.target.value as 'C' | 'F' | 'K')} className={inputCls}>
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
              <option value="K">Kelvin (K)</option>
            </select>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {results.map((r) => (
          <div
            key={r.label}
            className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/60 dark:bg-[#1B110B] p-4 flex items-center justify-between gap-2"
          >
            <div>
              <div className="text-xs text-[#6B4423] dark:text-amber-300/75">{r.label}</div>
              <div className="text-xl font-bold font-mono tabular-nums text-[#EA580C] mt-0.5">
                {r.value} <span className="text-xs font-semibold text-[#422006] dark:text-amber-200">{r.unit}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copy(`${r.value} ${r.unit}`)}
              className="p-2 rounded-lg text-stone-400 hover:text-[#EA580C] transition cursor-pointer"
              aria-label={`Copy ${r.label}`}
            >
              {copied ? <Check className="w-4 h-4 text-[#16A34A]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 15: Food Portion Calculator (Configurable Estimates)
   ============================================================ */
interface PortionCategory {
  id: string;
  label: string;
  perAdult: number;
  unit: string;
  note: string;
}

const DEFAULT_PORTIONS: PortionCategory[] = [
  { id: 'protein', label: 'Main Protein (raw meat/tofu/paneer)', perAdult: 170, unit: 'g', note: 'Adjustable per dish' },
  { id: 'grains', label: 'Dry Rice / Pasta / Grains', perAdult: 75, unit: 'g', note: 'Uncooked dry weight' },
  { id: 'veg', label: 'Cooked Side Vegetables', perAdult: 140, unit: 'g', note: 'Trimmed raw weight' },
  { id: 'salad', label: 'Fresh Leafy Salad', perAdult: 55, unit: 'g', note: 'Light side greens' },
  { id: 'dessert', label: 'Dessert / Sweet', perAdult: 95, unit: 'g', note: 'Cake slice or pudding' },
  { id: 'drinks', label: 'Beverages (water/juice)', perAdult: 450, unit: 'mL', note: '2 glasses per person' },
];

export function FoodPortionCalculatorTool() {
  const [adults, setAdults] = useState('6');
  const [children, setChildren] = useState('2');
  const [childFactor, setChildFactor] = useState('0.6');
  const [portions, setPortions] = useState<PortionCategory[]>(DEFAULT_PORTIONS);
  const { copied, copy } = useCopyFeedback();

  const a = Math.max(0, parseInt(adults, 10) || 0);
  const c = Math.max(0, parseInt(children, 10) || 0);
  const cf = Math.min(1, Math.max(0.2, parseFloat(childFactor) || 0.6));
  const equivalentAdults = a + c * cf;

  const updatePortion = (id: string, val: number) => {
    setPortions((prev) => prev.map((p) => (p.id === id ? { ...p, perAdult: Math.max(0, val) } : p)));
  };

  const applyProfile = (mult: number) => {
    setPortions(DEFAULT_PORTIONS.map((p) => ({ ...p, perAdult: Math.round(p.perAdult * mult) })));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#23160E] p-3.5 flex items-start gap-2.5 text-xs text-[#6B4423] dark:text-amber-200/85">
        <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
        <p>
          <strong>Configurable Planning Estimates:</strong> Portion sizes below are flexible meal-planning defaults,
          not universal dietary recommendations. Adjust any per-adult value to match your guests’ preferences and menu.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
        <div>
          <label className={labelCls}>Adult Guests</label>
          <input type="number" min="0" value={adults} onChange={(e) => setAdults(e.target.value)} className={`${inputCls} font-mono tabular-nums`} />
        </div>
        <div>
          <label className={labelCls}>Child Guests</label>
          <input type="number" min="0" value={children} onChange={(e) => setChildren(e.target.value)} className={`${inputCls} font-mono tabular-nums`} />
        </div>
        <div>
          <label className={labelCls}>Child Portion Ratio</label>
          <select value={childFactor} onChange={(e) => setChildFactor(e.target.value)} className={inputCls}>
            <option value="0.5">50% of adult</option>
            <option value="0.6">60% of adult (Default)</option>
            <option value="0.75">75% of adult</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => applyProfile(0.8)} className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white transition cursor-pointer">
            Light Meal
          </button>
          <button type="button" onClick={() => applyProfile(1)} className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white transition cursor-pointer">
            Standard
          </button>
          <button type="button" onClick={() => applyProfile(1.25)} className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white transition cursor-pointer">
            Feast
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-amber-200/80 dark:border-amber-900/50">
        <table className="w-full text-sm text-left">
          <thead className="bg-amber-50 dark:bg-[#1B110B] text-xs uppercase text-[#6B4423] dark:text-amber-300/80">
            <tr>
              <th className="px-4 py-3">Food Group</th>
              <th className="px-4 py-3">Per Adult (Editable)</th>
              <th className="px-4 py-3 text-right">Estimated Total Needed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-100 dark:divide-amber-900/40 bg-white dark:bg-[#2C1C12]">
            {portions.map((p) => {
              const total = p.perAdult * equivalentAdults;
              const formatted =
                p.unit === 'g' && total >= 1000
                  ? `${formatNum(total / 1000, 2)} kg (${formatNum(total, 0)} g)`
                  : p.unit === 'mL' && total >= 1000
                  ? `${formatNum(total / 1000, 2)} L (${formatNum(total, 0)} mL)`
                  : `${formatNum(total, 0)} ${p.unit}`;
              return (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#422006] dark:text-amber-50">{p.label}</div>
                    <div className="text-xs text-[#6B4423] dark:text-amber-200/65">{p.note}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 max-w-[140px]">
                      <input
                        type="number"
                        min="0"
                        value={p.perAdult}
                        onChange={(e) => updatePortion(p.id, parseFloat(e.target.value) || 0)}
                        className={`${inputCls} py-1.5 font-mono tabular-nums`}
                      />
                      <span className="text-xs font-mono text-[#6B4423] dark:text-amber-300/75">{p.unit}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums font-bold text-[#EA580C]">
                    {formatted}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            const summary = [
              `Food Portion Estimate (${a} adults, ${c} children):`,
              ...portions.map((p) => `- ${p.label}: ${formatNum(p.perAdult * equivalentAdults, 0)} ${p.unit}`),
            ].join('\n');
            copy(summary);
          }}
          className={primaryBtnCls}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Estimate' : 'Copy Portion Plan'}
        </button>
        <button
          type="button"
          onClick={() => {
            setAdults('6');
            setChildren('2');
            setPortions(DEFAULT_PORTIONS);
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
   TOOL 16: Baking Ingredient Calculator (Baker's % + Density)
   ============================================================ */
interface BakingItem {
  id: string;
  name: string;
  pct: number;
  densityId: string;
}

const BAKING_PRESETS: { name: string; flourGrams: number; items: BakingItem[] }[] = [
  {
    name: 'Artisan Country Bread (70% Hydration)',
    flourGrams: 500,
    items: [
      { id: 'f', name: 'Bread Flour (Base 100%)', pct: 100, densityId: 'bread-flour' },
      { id: 'w', name: 'Water', pct: 70, densityId: 'water' },
      { id: 's', name: 'Fine Sea Salt', pct: 2, densityId: 'table-salt' },
      { id: 'y', name: 'Instant Yeast', pct: 1.4, densityId: 'baking-powder' },
    ],
  },
  {
    name: 'Neapolitan-Style Pizza Dough (65% Hydration)',
    flourGrams: 500,
    items: [
      { id: 'f', name: 'All-Purpose / Bread Flour', pct: 100, densityId: 'bread-flour' },
      { id: 'w', name: 'Warm Water', pct: 65, densityId: 'water' },
      { id: 'o', name: 'Olive Oil', pct: 3, densityId: 'olive-oil' },
      { id: 's', name: 'Fine Salt', pct: 2.5, densityId: 'table-salt' },
      { id: 'y', name: 'Dry Yeast', pct: 0.6, densityId: 'baking-powder' },
    ],
  },
  {
    name: 'Classic Butter Cake Formula',
    flourGrams: 240,
    items: [
      { id: 'f', name: 'Cake / All-Purpose Flour', pct: 100, densityId: 'all-purpose-flour' },
      { id: 'su', name: 'Granulated Sugar', pct: 100, densityId: 'granulated-sugar' },
      { id: 'b', name: 'Unsalted Butter', pct: 65, densityId: 'butter' },
      { id: 'm', name: 'Whole Milk', pct: 75, densityId: 'whole-milk' },
      { id: 'bp', name: 'Baking Powder', pct: 3.5, densityId: 'baking-powder' },
    ],
  },
];

export function BakingIngredientCalculatorTool() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [flourGrams, setFlourGrams] = useState(String(BAKING_PRESETS[0].flourGrams));
  const [items, setItems] = useState<BakingItem[]>(BAKING_PRESETS[0].items);
  const { copied, copy } = useCopyFeedback();

  const baseFlour = parseFloat(flourGrams);
  const valid = Number.isFinite(baseFlour) && baseFlour > 0;

  const selectPreset = (idx: number) => {
    setPresetIdx(idx);
    setFlourGrams(String(BAKING_PRESETS[idx].flourGrams));
    setItems(BAKING_PRESETS[idx].items);
  };

  const totalWeight = valid ? items.reduce((sum, it) => sum + (baseFlour * it.pct) / 100, 0) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {BAKING_PRESETS.map((p, idx) => (
          <button
            key={p.name}
            type="button"
            onClick={() => selectPreset(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
              presetIdx === idx
                ? 'bg-[#EA580C] text-white'
                : 'bg-amber-100/80 dark:bg-[#1B110B] text-[#422006] dark:text-amber-200 hover:bg-amber-200/80'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label className={labelCls}>Base Flour Weight (100%) in Grams</label>
          <input
            type="number"
            min="50"
            step="10"
            value={flourGrams}
            onChange={(e) => setFlourGrams(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-3.5">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Total Formula Weight</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#EA580C]">
            {valid ? `${formatNum(totalWeight, 1)} g` : '—'}
          </div>
        </div>
        <div className="rounded-2xl bg-amber-50 dark:bg-[#1B110B] border border-amber-200 dark:border-amber-900/50 p-3.5">
          <div className="text-xs text-[#6B4423] dark:text-amber-300/75">Total Formula Weight (oz)</div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-[#422006] dark:text-amber-50">
            {valid ? `${formatNum(totalWeight / 28.3495, 2)} oz` : '—'}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-amber-200/80 dark:border-amber-900/50">
        <table className="w-full text-sm text-left">
          <thead className="bg-amber-50 dark:bg-[#1B110B] text-xs uppercase text-[#6B4423] dark:text-amber-300/80">
            <tr>
              <th className="px-4 py-3">Baking Ingredient</th>
              <th className="px-4 py-3">Baker’s %</th>
              <th className="px-4 py-3 text-right">Weight (g)</th>
              <th className="px-4 py-3 text-right">Approx. US Volume</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-100 dark:divide-amber-900/40 bg-white dark:bg-[#2C1C12]">
            {items.map((item, idx) => {
              const grams = valid ? (baseFlour * item.pct) / 100 : 0;
              const density = INGREDIENT_DENSITIES.find((d) => d.id === item.densityId);
              const approxCups = density ? grams / density.gramsPerCup : null;
              const volumeText =
                approxCups === null
                  ? '—'
                  : approxCups < 0.12
                  ? `≈ ${formatNum(approxCups * 48, 1)} tsp`
                  : `≈ ${formatFraction(approxCups)} cup`;
              return (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-semibold text-[#422006] dark:text-amber-50">{item.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 max-w-[110px]">
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        disabled={idx === 0}
                        value={item.pct}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((x) => (x.id === item.id ? { ...x, pct: parseFloat(e.target.value) || 0 } : x))
                          )
                        }
                        className={`${inputCls} py-1 font-mono tabular-nums disabled:opacity-60`}
                      />
                      <span className="text-xs font-mono">%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums font-bold text-[#EA580C]">
                    {valid ? `${formatNum(grams, 1)} g` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[#6B4423] dark:text-amber-200/80">
                    {valid ? volumeText : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            if (!valid) return;
            const out = [
              `${BAKING_PRESETS[presetIdx].name} (${baseFlour} g base flour):`,
              ...items.map((i) => `- ${i.name} (${i.pct}%): ${formatNum((baseFlour * i.pct) / 100, 1)} g`),
              `Total Dough/Batter Weight: ${formatNum(totalWeight, 1)} g`,
            ].join('\n');
            copy(out);
          }}
          className={primaryBtnCls}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Formula' : 'Copy Baking Formula'}
        </button>
        <button type="button" onClick={() => selectPreset(0)} className={secondaryBtnCls}>
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   TOOL 17: Recipe Nutrition Calculator (Verified USDA Reference Data Only)
   ============================================================ */
interface NutritionEntry {
  id: string;
  ingredientId: string;
  grams: string;
}

const DEFAULT_NUTRITION_ENTRIES: NutritionEntry[] = [
  { id: 'n1', ingredientId: 'rolled-oats', grams: '60' },
  { id: 'n2', ingredientId: 'banana-raw', grams: '118' },
  { id: 'n3', ingredientId: 'whole-milk', grams: '244' },
  { id: 'n4', ingredientId: 'almonds-raw', grams: '15' },
];

export function RecipeNutritionCalculatorTool() {
  const [servings, setServings] = useState('1');
  const [entries, setEntries] = useState<NutritionEntry[]>(DEFAULT_NUTRITION_ENTRIES);
  const [selectedAddId, setSelectedAddId] = useState(NUTRITION_DATABASE[0].id);
  const [addGrams, setAddGrams] = useState('100');
  const { copied, copy } = useCopyFeedback();

  const srv = parseFloat(servings);
  const validSrv = Number.isFinite(srv) && srv > 0;

  const totals = entries.reduce(
    (acc, entry) => {
      const ref = NUTRITION_DATABASE.find((i) => i.id === entry.ingredientId);
      const g = parseFloat(entry.grams);
      if (!ref || !Number.isFinite(g) || g <= 0) return acc;
      const ratio = g / 100;
      acc.kcal += ref.kcal * ratio;
      acc.protein += ref.protein * ratio;
      acc.carbs += ref.carbs * ratio;
      acc.fat += ref.fat * ratio;
      acc.fibre += ref.fibre * ratio;
      acc.totalGrams += g;
      return acc;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0, totalGrams: 0 }
  );

  const perSrv = validSrv
    ? {
        kcal: totals.kcal / srv,
        protein: totals.protein / srv,
        carbs: totals.carbs / srv,
        fat: totals.fat / srv,
        fibre: totals.fibre / srv,
      }
    : null;

  const groupedDb = NUTRITION_DATABASE.reduce<Record<string, typeof NUTRITION_DATABASE>>((acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  }, {});

  const handleAdd = () => {
    const g = parseFloat(addGrams);
    if (!Number.isFinite(g) || g <= 0) return;
    setEntries((prev) => [...prev, { id: String(Date.now()), ingredientId: selectedAddId, grams: addGrams }]);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-300 dark:border-amber-800/60 bg-amber-50 dark:bg-[#23160E] p-3.5 flex items-start gap-2.5 text-xs text-[#6B4423] dark:text-amber-200/85">
        <AlertCircle className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
        <p>
          <strong>Data Transparency &amp; Estimate Disclaimer:</strong> Nutritional values are calculated exclusively
          from per-100g standard reference data (USDA FoodData Central SR Legacy / Foundation averages). Results are
          informational estimates that depend on brand formulation, preparation method, oil absorption, and serving
          size—never fabricated values or medical dietary prescriptions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/40 dark:bg-[#23160E] p-4">
        <div className="md:col-span-5">
          <label className={labelCls}>Verified Reference Ingredient</label>
          <select
            value={selectedAddId}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedAddId(id);
              const found = NUTRITION_DATABASE.find((x) => x.id === id);
              if (found) setAddGrams(String(found.defaultUnitGrams));
            }}
            className={inputCls}
          >
            {Object.entries(groupedDb).map(([cat, list]) => (
              <optgroup key={cat} label={cat}>
                {list.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.kcal} kcal / 100g)
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <label className={labelCls}>Quantity (grams)</label>
          <input
            type="number"
            min="1"
            step="any"
            value={addGrams}
            onChange={(e) => setAddGrams(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="md:col-span-2">
          <label className={labelCls}>Servings</label>
          <input
            type="number"
            min="1"
            step="1"
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            className={`${inputCls} font-mono tabular-nums`}
          />
        </div>
        <div className="md:col-span-2">
          <button type="button" onClick={handleAdd} className={`${primaryBtnCls} w-full`}>
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {/* Macro Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Calories', val: perSrv ? `${formatNum(perSrv.kcal, 0)} kcal` : '—', total: `${formatNum(totals.kcal, 0)} total`, accent: 'text-[#EA580C]' },
          { label: 'Protein', val: perSrv ? `${formatNum(perSrv.protein, 1)} g` : '—', total: `${formatNum(totals.protein, 1)} g total`, accent: 'text-[#16A34A] dark:text-emerald-400' },
          { label: 'Carbs', val: perSrv ? `${formatNum(perSrv.carbs, 1)} g` : '—', total: `${formatNum(totals.carbs, 1)} g total`, accent: 'text-[#D97706]' },
          { label: 'Fat', val: perSrv ? `${formatNum(perSrv.fat, 1)} g` : '—', total: `${formatNum(totals.fat, 1)} g total`, accent: 'text-[#422006] dark:text-amber-50' },
          { label: 'Fibre', val: perSrv ? `${formatNum(perSrv.fibre, 1)} g` : '—', total: `${formatNum(totals.fibre, 1)} g total`, accent: 'text-[#16A34A] dark:text-emerald-400' },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#1B110B] p-4"
          >
            <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">{card.label} / serving</div>
            <div className={`text-xl font-extrabold font-mono tabular-nums mt-1 ${card.accent}`}>{card.val}</div>
            <div className="text-[11px] font-mono text-stone-500 dark:text-amber-200/55 mt-0.5">{card.total}</div>
          </div>
        ))}
      </div>

      {/* Ingredient Breakdown Table */}
      <div className="overflow-x-auto rounded-2xl border border-amber-200/80 dark:border-amber-900/50">
        <table className="w-full text-sm text-left">
          <thead className="bg-amber-50 dark:bg-[#1B110B] text-xs uppercase text-[#6B4423] dark:text-amber-300/80">
            <tr>
              <th className="px-4 py-3">Ingredient</th>
              <th className="px-4 py-3">Grams</th>
              <th className="px-4 py-3 text-right">Calories</th>
              <th className="px-4 py-3 text-right">Protein</th>
              <th className="px-4 py-3 text-right">Carbs</th>
              <th className="px-4 py-3 text-right">Fat</th>
              <th className="px-4 py-3 text-right">Fibre</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-100 dark:divide-amber-900/40 bg-white dark:bg-[#2C1C12]">
            {entries.map((entry) => {
              const ref = NUTRITION_DATABASE.find((x) => x.id === entry.ingredientId);
              if (!ref) return null;
              const g = Math.max(0, parseFloat(entry.grams) || 0);
              const r = g / 100;
              return (
                <tr key={entry.id}>
                  <td className="px-4 py-2.5">
                    <div className="font-semibold text-[#422006] dark:text-amber-50">{ref.name}</div>
                    <div className="text-[11px] text-stone-500 dark:text-amber-200/55">{ref.unitHint}</div>
                  </td>
                  <td className="px-4 py-2.5">
                    <input
                      type="number"
                      min="0"
                      value={entry.grams}
                      onChange={(e) =>
                        setEntries((p) => p.map((x) => (x.id === entry.id ? { ...x, grams: e.target.value } : x)))
                      }
                      className={`${inputCls} py-1 w-24 font-mono tabular-nums`}
                    />
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatNum(ref.kcal * r, 0)}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatNum(ref.protein * r, 1)}g</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatNum(ref.carbs * r, 1)}g</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatNum(ref.fat * r, 1)}g</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatNum(ref.fibre * r, 1)}g</td>
                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEntries((p) => p.filter((x) => x.id !== entry.id))}
                      aria-label="Remove ingredient"
                      className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            if (!perSrv) return;
            copy(
              `Estimated Nutrition Per Serving (${servings} servings): ${formatNum(perSrv.kcal, 0)} kcal | Protein ${formatNum(perSrv.protein, 1)}g | Carbs ${formatNum(perSrv.carbs, 1)}g | Fat ${formatNum(perSrv.fat, 1)}g | Fibre ${formatNum(perSrv.fibre, 1)}g (USDA reference estimates)`
            );
          }}
          className={primaryBtnCls}
          disabled={!perSrv}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Nutrition' : 'Copy Nutrition Summary'}
        </button>
        <button
          type="button"
          onClick={() => {
            setServings('1');
            setEntries(DEFAULT_NUTRITION_ENTRIES);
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
   TOOL 18: Cooking Timer (Multi-Timer + Web Audio Alarm)
   ============================================================ */
interface KitchenTimer {
  id: string;
  label: string;
  initialSeconds: number;
  remainingSeconds: number;
  running: boolean;
  finished: boolean;
}

function playAlarmChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [880, 1108.73, 1318.51];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.18);
      gain.gain.setValueAtTime(0.22, ctx.currentTime + i * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.18);
      osc.stop(ctx.currentTime + i * 0.18 + 0.42);
    });
  } catch {
    // ignore audio block
  }
}

function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export function CookingTimerTool() {
  const [timers, setTimers] = useState<KitchenTimer[]>([
    { id: 't1', label: 'Pasta Boil', initialSeconds: 600, remainingSeconds: 600, running: false, finished: false },
    { id: 't2', label: 'Oven Roast', initialSeconds: 1500, remainingSeconds: 1500, running: false, finished: false },
  ]);
  const [newLabel, setNewLabel] = useState('');
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('5');
  const [seconds, setSeconds] = useState('0');
  const [notifEnabled, setNotifEnabled] = useState(
    typeof Notification !== 'undefined' && Notification.permission === 'granted'
  );
  const finishedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (!t.running || t.finished) return t;
          if (t.remainingSeconds <= 1) {
            if (!finishedRef.current.has(t.id)) {
              finishedRef.current.add(t.id);
              playAlarmChime();
              if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                new Notification(`RajFoodBox Timer Done: ${t.label}`, {
                  body: 'Your cooking timer has finished!',
                });
              }
            }
            return { ...t, remainingSeconds: 0, running: false, finished: true };
          }
          return { ...t, remainingSeconds: t.remainingSeconds - 1 };
        })
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const addTimer = (labelText: string, totalSecs: number) => {
    if (totalSecs <= 0) return;
    const id = String(Date.now() + Math.random());
    setTimers((prev) => [
      ...prev,
      {
        id,
        label: labelText.trim() || `Kitchen Timer ${prev.length + 1}`,
        initialSeconds: totalSecs,
        remainingSeconds: totalSecs,
        running: false,
        finished: false,
      },
    ]);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = (parseInt(hours, 10) || 0) * 3600 + (parseInt(minutes, 10) || 0) * 60 + (parseInt(seconds, 10) || 0);
    if (total <= 0) return;
    addTimer(newLabel, total);
    setNewLabel('');
  };

  const toggleRun = (id: string) => {
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (t.finished) {
          finishedRef.current.delete(t.id);
          return { ...t, remainingSeconds: t.initialSeconds, running: true, finished: false };
        }
        return { ...t, running: !t.running };
      })
    );
  };

  const resetTimer = (id: string) => {
    finishedRef.current.delete(id);
    setTimers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, remainingSeconds: t.initialSeconds, running: false, finished: false } : t))
    );
  };

  const addOneMin = (id: string) => {
    finishedRef.current.delete(id);
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, remainingSeconds: t.remainingSeconds + 60, initialSeconds: Math.max(t.initialSeconds, t.remainingSeconds + 60), finished: false }
          : t
      )
    );
  };

  const requestNotif = async () => {
    if (typeof Notification === 'undefined') return;
    const res = await Notification.requestPermission();
    setNotifEnabled(res === 'granted');
  };

  return (
    <div className="space-y-6">
      {/* Custom Timer Creator */}
      <form
        onSubmit={handleCustomSubmit}
        className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/50 dark:bg-[#23160E] p-4"
      >
        <div className="sm:col-span-4">
          <label className={labelCls}>Timer Label</label>
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="e.g. Simmer Sauce"
            className={inputCls}
          />
        </div>
        <div className="grid grid-cols-3 sm:contents gap-2">
          <div className="sm:col-span-2">
            <label className={labelCls}>Hours</label>
            <input type="number" min="0" max="24" value={hours} onChange={(e) => setHours(e.target.value)} className={`${inputCls} font-mono tabular-nums`} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Minutes</label>
            <input type="number" min="0" max="59" value={minutes} onChange={(e) => setMinutes(e.target.value)} className={`${inputCls} font-mono tabular-nums`} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Seconds</label>
            <input type="number" min="0" max="59" value={seconds} onChange={(e) => setSeconds(e.target.value)} className={`${inputCls} font-mono tabular-nums`} />
          </div>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={`${primaryBtnCls} w-full`}>
            <Plus className="w-4 h-4" /> Add Timer
          </button>
        </div>
      </form>

      {/* Quick Presets + Audio Test */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: '+ 3 min (Soft Egg)', sec: 180 },
            { label: '+ 5 min (Tea/Blanch)', sec: 300 },
            { label: '+ 10 min (Pasta)', sec: 600 },
            { label: '+ 15 min (Rice)', sec: 900 },
            { label: '+ 25 min (Roast)', sec: 1500 },
          ].map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => addTimer(p.label.replace('+ ', ''), p.sec)}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-100/80 dark:bg-[#1B110B] hover:bg-[#EA580C] hover:text-white text-[#422006] dark:text-amber-200 transition cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={playAlarmChime} className={secondaryBtnCls}>
            <Volume2 className="w-4 h-4" /> Test Alarm
          </button>
          {typeof Notification !== 'undefined' && !notifEnabled && (
            <button type="button" onClick={requestNotif} className={secondaryBtnCls}>
              <Bell className="w-4 h-4" /> Enable Alerts
            </button>
          )}
        </div>
      </div>

      {/* Active Timer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {timers.map((t) => {
          const pct = t.initialSeconds > 0 ? ((t.initialSeconds - t.remainingSeconds) / t.initialSeconds) * 100 : 0;
          return (
            <div
              key={t.id}
              className={`rounded-2xl border p-5 transition ${
                t.finished
                  ? 'border-[#16A34A] bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'border-amber-200/80 dark:border-amber-900/50 bg-white dark:bg-[#1B110B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-base text-[#422006] dark:text-amber-50 truncate">{t.label}</h3>
                <button
                  type="button"
                  onClick={() => setTimers((p) => p.filter((x) => x.id !== t.id))}
                  aria-label="Delete timer"
                  className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-4xl font-extrabold font-mono tabular-nums tracking-tight text-[#EA580C] my-3">
                {formatClock(t.remainingSeconds)}
              </div>

              <div className="w-full h-2 rounded-full bg-amber-100 dark:bg-[#2C1C12] overflow-hidden mb-4">
                <div
                  className={`h-full transition-all duration-300 ${t.finished ? 'bg-[#16A34A]' : 'bg-[#EA580C]'}`}
                  style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                />
              </div>

              {t.finished && (
                <div className="text-xs font-bold text-[#16A34A] dark:text-emerald-400 mb-3">
                  Time is up! Check your dish.
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => toggleRun(t.id)} className={primaryBtnCls}>
                  {t.running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {t.running ? 'Pause' : t.finished ? 'Restart' : t.remainingSeconds < t.initialSeconds ? 'Resume' : 'Start'}
                </button>
                <button type="button" onClick={() => addOneMin(t.id)} className={secondaryBtnCls}>
                  +1 Min
                </button>
                <button type="button" onClick={() => resetTimer(t.id)} className={secondaryBtnCls}>
                  <RotateCcw className="w-4 h-4" /> Reset
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
