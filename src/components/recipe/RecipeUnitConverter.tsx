import React, { useState } from 'react';
import { ArrowLeftRight, Scale } from 'lucide-react';
import { INGREDIENT_DENSITIES, formatNum } from '../../data/foodDatasets';
import {
  convertTemperature,
  convertVolume,
  convertVolumeToWeightByIngredient,
  convertWeight,
  convertWeightToVolumeByIngredient,
} from '../../utils/recipeMath';

type ConverterTab = 'weight' | 'volume' | 'temperature' | 'density';

const WEIGHT_OPTIONS = [
  { id: 'g', label: 'Gram (g)' },
  { id: 'kg', label: 'Kilogram (kg)' },
  { id: 'mg', label: 'Milligram (mg)' },
  { id: 'oz', label: 'Ounce (oz)' },
  { id: 'lb', label: 'Pound (lb)' },
];

const VOLUME_OPTIONS = [
  { id: 'ml', label: 'Millilitre (ml)' },
  { id: 'litre', label: 'Litre (L)' },
  { id: 'teaspoon', label: 'Teaspoon (tsp)' },
  { id: 'tablespoon', label: 'Tablespoon (tbsp)' },
  { id: 'cup', label: 'Cup (US 236.6 ml)' },
];

export function RecipeUnitConverter() {
  const [tab, setTab] = useState<ConverterTab>('weight');
  const [amountStr, setAmountStr] = useState('400');

  // Weight state
  const [wFrom, setWFrom] = useState('g');
  const [wTo, setWTo] = useState('kg');

  // Volume state
  const [vFrom, setVFrom] = useState('ml');
  const [vTo, setVTo] = useState('litre');

  // Temperature state
  const [tFrom, setTFrom] = useState<'C' | 'F'>('C');

  // Ingredient-specific Volume <-> Weight state
  const [densityDir, setDensityDir] = useState<'vol-to-wt' | 'wt-to-vol'>('vol-to-wt');
  const [densityId, setDensityId] = useState('all-purpose-flour');
  const [dVolUnit, setDVolUnit] = useState('cup');
  const [dWtUnit, setDWtUnit] = useState('g');

  const rawNum = Number(amountStr);
  const safeVal = Number.isFinite(rawNum) ? rawNum : 0;
  const nonNegVal = Math.max(0, safeVal);

  const selectedIngredient =
    INGREDIENT_DENSITIES.find((d) => d.id === densityId) || INGREDIENT_DENSITIES[0];

  let resultDisplay = '0';
  let resultUnit = '';
  let formulaCaption = '';

  if (tab === 'weight') {
    const res = convertWeight(nonNegVal, wFrom, wTo);
    resultDisplay = formatNum(res, res < 1 ? 4 : 3);
    resultUnit = wTo;
    formulaCaption = `${formatNum(nonNegVal, 3)} ${wFrom} = ${resultDisplay} ${wTo}`;
  } else if (tab === 'volume') {
    const res = convertVolume(nonNegVal, vFrom, vTo);
    resultDisplay = formatNum(res, res < 1 ? 4 : 3);
    resultUnit = vTo;
    formulaCaption = `${formatNum(nonNegVal, 3)} ${vFrom} = ${resultDisplay} ${vTo}`;
  } else if (tab === 'temperature') {
    const tTo = tFrom === 'C' ? 'F' : 'C';
    const res = convertTemperature(safeVal, tFrom, tTo);
    resultDisplay = formatNum(res, 1);
    resultUnit = `°${tTo}`;
    formulaCaption =
      tFrom === 'C'
        ? `(${formatNum(safeVal, 1)}°C × 9/5) + 32 = ${resultDisplay}°F`
        : `(${formatNum(safeVal, 1)}°F − 32) × 5/9 = ${resultDisplay}°C`;
  } else {
    if (densityDir === 'vol-to-wt') {
      const { result, gramsPerCup } = convertVolumeToWeightByIngredient(
        nonNegVal,
        dVolUnit,
        dWtUnit,
        densityId
      );
      resultDisplay = formatNum(result, result < 1 ? 4 : 2);
      resultUnit = dWtUnit;
      formulaCaption = `${selectedIngredient.name}: 1 US cup ≈ ${gramsPerCup} g`;
    } else {
      const { result, gramsPerCup } = convertWeightToVolumeByIngredient(
        nonNegVal,
        dWtUnit,
        dVolUnit,
        densityId
      );
      resultDisplay = formatNum(result, result < 1 ? 3 : 2);
      resultUnit = dVolUnit;
      formulaCaption = `${selectedIngredient.name}: 1 US cup ≈ ${gramsPerCup} g`;
    }
  }

  const handleTabSwitch = (nextTab: ConverterTab) => {
    setTab(nextTab);
    if (nextTab === 'weight') setAmountStr('400');
    if (nextTab === 'volume') setAmountStr('250');
    if (nextTab === 'temperature') setAmountStr('180');
    if (nextTab === 'density') setAmountStr('2');
  };

  return (
    <section
      id="unit-converter"
      aria-labelledby="unit-converter-heading"
      className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-5"
    >
      <div>
        <h2
          id="unit-converter-heading"
          className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
        >
          <Scale className="w-6 h-6 text-[#EA580C] shrink-0" />
          Recipe Unit Converter
        </h2>
        <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
          Convert weight, volume, oven or oil temperatures, and ingredient-specific volume-to-weight measures without
          leaving the recipe.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Unit converter mode">
        {(
          [
            { id: 'weight', label: 'Weight (g, kg, mg, oz, lb)' },
            { id: 'volume', label: 'Volume (ml, L, tsp, tbsp, cup)' },
            { id: 'temperature', label: 'Temperature (°C ↔ °F)' },
            { id: 'density', label: 'Cup ↔ Gram (By Ingredient)' },
          ] as { id: ConverterTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => handleTabSwitch(item.id)}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              tab === item.id
                ? 'bg-[#EA580C] text-white'
                : 'bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-3">
          <label
            htmlFor="recipe-conv-input"
            className="block text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80 mb-1.5"
          >
            Value
          </label>
          <input
            id="recipe-conv-input"
            type="number"
            step="any"
            min={tab === 'temperature' ? undefined : 0}
            value={amountStr}
            onChange={(e) => setAmountStr(e.target.value)}
            className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2.5 font-mono text-sm font-bold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
          />
        </div>

        {tab === 'weight' && (
          <>
            <div className="md:col-span-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80 mb-1.5">
                From Unit
              </label>
              <select
                value={wFrom}
                onChange={(e) => setWFrom(e.target.value)}
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2.5 text-sm font-semibold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
              >
                {WEIGHT_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                aria-label="Swap weight units"
                onClick={() => {
                  const prev = wFrom;
                  setWFrom(wTo);
                  setWTo(prev);
                }}
                className="w-10 h-10 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] text-[#EA580C] hover:border-[#EA580C] flex items-center justify-center cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80 mb-1.5">
                To Unit
              </label>
              <select
                value={wTo}
                onChange={(e) => setWTo(e.target.value)}
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2.5 text-sm font-semibold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
              >
                {WEIGHT_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {tab === 'volume' && (
          <>
            <div className="md:col-span-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80 mb-1.5">
                From Unit
              </label>
              <select
                value={vFrom}
                onChange={(e) => setVFrom(e.target.value)}
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2.5 text-sm font-semibold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
              >
                {VOLUME_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                aria-label="Swap volume units"
                onClick={() => {
                  const prev = vFrom;
                  setVFrom(vTo);
                  setVTo(prev);
                }}
                className="w-10 h-10 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] text-[#EA580C] hover:border-[#EA580C] flex items-center justify-center cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80 mb-1.5">
                To Unit
              </label>
              <select
                value={vTo}
                onChange={(e) => setVTo(e.target.value)}
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2.5 text-sm font-semibold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
              >
                {VOLUME_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {tab === 'temperature' && (
          <div className="md:col-span-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTFrom('C')}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition ${
                tFrom === 'C'
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200 dark:border-amber-900/60 text-[#422006] dark:text-amber-100'
              }`}
            >
              Celsius (°C) → Fahrenheit (°F)
            </button>
            <button
              type="button"
              onClick={() => setTFrom('F')}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition ${
                tFrom === 'F'
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200 dark:border-amber-900/60 text-[#422006] dark:text-amber-100'
              }`}
            >
              Fahrenheit (°F) → Celsius (°C)
            </button>
          </div>
        )}

        {tab === 'density' && (
          <>
            <div className="md:col-span-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-200/80 mb-1.5">
                Ingredient (Specific Density)
              </label>
              <select
                value={densityId}
                onChange={(e) => setDensityId(e.target.value)}
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-3.5 py-2.5 text-sm font-semibold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
              >
                {INGREDIENT_DENSITIES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.gramsPerCup} g/cup)
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-4 flex items-center gap-2">
              {densityDir === 'vol-to-wt' ? (
                <>
                  <select
                    aria-label="Volume unit"
                    value={dVolUnit}
                    onChange={(e) => setDVolUnit(e.target.value)}
                    className="flex-1 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-2.5 py-2.5 text-xs sm:text-sm font-semibold text-[#422006] dark:text-amber-50"
                  >
                    {VOLUME_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.id}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label="Switch volume to weight direction"
                    onClick={() => setDensityDir('wt-to-vol')}
                    className="w-9 h-9 rounded-lg border border-amber-200 dark:border-amber-900/60 text-[#EA580C] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                  <select
                    aria-label="Weight unit"
                    value={dWtUnit}
                    onChange={(e) => setDWtUnit(e.target.value)}
                    className="flex-1 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-2.5 py-2.5 text-xs sm:text-sm font-semibold text-[#422006] dark:text-amber-50"
                  >
                    {WEIGHT_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.id}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <>
                  <select
                    aria-label="Weight unit"
                    value={dWtUnit}
                    onChange={(e) => setDWtUnit(e.target.value)}
                    className="flex-1 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-2.5 py-2.5 text-xs sm:text-sm font-semibold text-[#422006] dark:text-amber-50"
                  >
                    {WEIGHT_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.id}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label="Switch weight to volume direction"
                    onClick={() => setDensityDir('vol-to-wt')}
                    className="w-9 h-9 rounded-lg border border-amber-200 dark:border-amber-900/60 text-[#EA580C] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                  <select
                    aria-label="Volume unit"
                    value={dVolUnit}
                    onChange={(e) => setDVolUnit(e.target.value)}
                    className="flex-1 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] px-2.5 py-2.5 text-xs sm:text-sm font-semibold text-[#422006] dark:text-amber-50"
                  >
                    {VOLUME_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.id}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </>
        )}
      </div>

      {/* Output Bar */}
      <div className="rounded-2xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/80 dark:border-amber-900/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-300/75">
            Converted Result
          </p>
          <p className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold tabular-nums text-[#EA580C]">
            {resultDisplay} <span className="text-lg font-bold text-[#422006] dark:text-amber-100">{resultUnit}</span>
          </p>
        </div>
        <div className="text-xs text-[#6B4423] dark:text-amber-200/80 sm:text-right max-w-sm">
          <p className="font-mono font-semibold text-[#422006] dark:text-amber-100">{formulaCaption}</p>
          {tab === 'density' && (
            <p className="mt-1">
              {selectedIngredient.notes} (Never assumes 1 cup flour = 1 cup water.)
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
