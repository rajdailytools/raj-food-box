import { INGREDIENT_DENSITIES, WEIGHT_UNITS, VOLUME_UNITS } from '../data/foodDatasets';

export type RecipeUnit =
  | 'g'
  | 'kg'
  | 'mg'
  | 'oz'
  | 'lb'
  | 'ml'
  | 'litre'
  | 'tsp'
  | 'tbsp'
  | 'cup'
  | 'pieces'
  | 'cloves';

export type ShoppingCategory =
  | 'Vegetables'
  | 'Meat'
  | 'Dairy'
  | 'Spices'
  | 'Oils'
  | 'Grains'
  | 'Other';

export interface NutritionPer100g {
  calories: number; // kcal
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  saturatedFat: number; // g
  fibre: number; // g
  sugar: number; // g
  sodium: number; // mg
}

export interface NutritionTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  saturatedFat: number;
  fibre: number;
  sugar: number;
  sodium: number;
}

export interface RecipeIngredient {
  id: string;
  name: string;
  group: string;
  baseQuantity: number;
  unit: RecipeUnit;
  shoppingCategory: ShoppingCategory;
  prepNote?: string;
  scalable?: boolean; // defaults to true
  nonScalableNote?: string;
  /** Approximate gram weight of 1 unit of this ingredient for accurate nutrition & density math */
  gramsPerUnit: number;
  /** Optional absorbed/edible grams for the base recipe (e.g. frying oil absorption) */
  edibleGramsForBaseRecipe?: number;
  /** Optional density reference ID from INGREDIENT_DENSITIES */
  densityId?: string;
  /** USDA FoodData Central reference nutrition per 100g edible portion */
  nutritionPer100g?: NutritionPer100g;
}

/**
 * Clamp serving count safely between 1 and 100, preventing NaN / Infinity / negatives.
 */
export function clampServings(value: number, fallback = 4): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(100, Math.max(1, Math.round(value)));
}

/**
 * Scale an ingredient quantity precisely using:
 * New Quantity = Original Quantity * (Selected Servings / Original Servings)
 */
export function scaleIngredientQuantity(
  ingredient: RecipeIngredient,
  originalServings: number,
  selectedServings: number
): number {
  const safeOriginal = Math.max(1, originalServings);
  const safeSelected = clampServings(selectedServings, safeOriginal);
  if (ingredient.scalable === false) {
    return ingredient.baseQuantity;
  }
  const scaled = ingredient.baseQuantity * (safeSelected / safeOriginal);
  if (!Number.isFinite(scaled) || scaled < 0) return 0;
  return scaled;
}

/**
 * Format scaled quantities accurately without excessive rounding while keeping units natural.
 * Supports upgrading large g -> kg and ml -> litre optionally when requested or keeping exact units.
 */
export function formatScaledQuantity(
  quantity: number,
  unit: RecipeUnit,
  options?: { autoUpgradeMetric?: boolean }
): { displayValue: string; displayUnit: string } {
  if (!Number.isFinite(quantity) || quantity < 0) {
    return { displayValue: '0', displayUnit: unit };
  }

  let val = quantity;
  let u: string = unit;

  if (options?.autoUpgradeMetric) {
    if (unit === 'g' && val >= 1000 && val % 100 === 0) {
      val = val / 1000;
      u = 'kg';
    } else if (unit === 'ml' && val >= 1000 && val % 100 === 0) {
      val = val / 1000;
      u = 'litre';
    }
  }

  // Determine precision by unit so small spice measures stay accurate (e.g. 0.25 tsp, 1.5 tbsp)
  let decimals = 1;
  if (u === 'tsp' || u === 'tbsp' || u === 'cup' || u === 'kg' || u === 'litre' || u === 'lb' || u === 'oz') {
    decimals = 2;
  } else if (u === 'pieces' || u === 'cloves') {
    decimals = val < 2 ? 2 : 1;
  } else if (u === 'g' || u === 'ml' || u === 'mg') {
    decimals = val < 10 ? 1 : 0;
  }

  const rounded = Number(val.toFixed(decimals));
  const formatted = rounded.toLocaleString(undefined, {
    maximumFractionDigits: decimals,
  });

  // Pluralize readable units when value is 1
  if (u === 'pieces' && rounded === 1) u = 'piece';
  if (u === 'cloves' && rounded === 1) u = 'clove';
  if (u === 'cup' && rounded > 1) u = 'cups';

  return { displayValue: formatted, displayUnit: u };
}

/**
 * Calculate verified ingredient-level nutrition totals for a recipe at a given serving size.
 */
export function calculateRecipeNutrition(
  ingredients: RecipeIngredient[],
  originalServings: number,
  selectedServings: number
): {
  perServing: NutritionTotals;
  baseRecipeTotal: NutritionTotals;
  selectedTotal: NutritionTotals;
  coveredIngredients: number;
  totalIngredients: number;
} {
  const safeOriginal = Math.max(1, originalServings);
  const safeSelected = clampServings(selectedServings, safeOriginal);

  const baseRecipeTotal: NutritionTotals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    saturatedFat: 0,
    fibre: 0,
    sugar: 0,
    sodium: 0,
  };

  let coveredIngredients = 0;

  for (const ing of ingredients) {
    if (!ing.nutritionPer100g) continue;
    coveredIngredients += 1;
    const grams =
      typeof ing.edibleGramsForBaseRecipe === 'number'
        ? ing.edibleGramsForBaseRecipe
        : ing.baseQuantity * ing.gramsPerUnit;
    const factor = grams / 100;
    const n = ing.nutritionPer100g;

    baseRecipeTotal.calories += n.calories * factor;
    baseRecipeTotal.protein += n.protein * factor;
    baseRecipeTotal.carbs += n.carbs * factor;
    baseRecipeTotal.fat += n.fat * factor;
    baseRecipeTotal.saturatedFat += n.saturatedFat * factor;
    baseRecipeTotal.fibre += n.fibre * factor;
    baseRecipeTotal.sugar += n.sugar * factor;
    baseRecipeTotal.sodium += n.sodium * factor;
  }

  const scaleTotals = (totals: NutritionTotals, mult: number): NutritionTotals => ({
    calories: Math.round(totals.calories * mult),
    protein: Number((totals.protein * mult).toFixed(1)),
    carbs: Number((totals.carbs * mult).toFixed(1)),
    fat: Number((totals.fat * mult).toFixed(1)),
    saturatedFat: Number((totals.saturatedFat * mult).toFixed(1)),
    fibre: Number((totals.fibre * mult).toFixed(1)),
    sugar: Number((totals.sugar * mult).toFixed(1)),
    sodium: Math.round(totals.sodium * mult),
  });

  const perServing = scaleTotals(baseRecipeTotal, 1 / safeOriginal);
  const baseRounded = scaleTotals(baseRecipeTotal, 1);
  const selectedTotal = scaleTotals(baseRecipeTotal, safeSelected / safeOriginal);

  return {
    perServing,
    baseRecipeTotal: baseRounded,
    selectedTotal,
    coveredIngredients,
    totalIngredients: ingredients.length,
  };
}

/**
 * Separate Unit Conversion Helpers for Recipe Unit Converter
 * Weight: g, kg, mg, oz, lb
 * Volume: ml, litre, teaspoon, tablespoon, cup
 * Temperature: Celsius, Fahrenheit
 * Volume <-> Weight uses ingredient-specific density from INGREDIENT_DENSITIES (never assumes water density).
 */
const WEIGHT_TO_GRAMS: Record<string, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
};

const VOLUME_TO_ML: Record<string, number> = {
  ml: 1,
  litre: 1000,
  teaspoon: 4.92892159375,
  tablespoon: 14.78676478125,
  cup: 236.5882365,
};

export function convertWeight(value: number, from: string, to: string): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  const f = WEIGHT_TO_GRAMS[from];
  const t = WEIGHT_TO_GRAMS[to];
  if (!f || !t) return 0;
  return (value * f) / t;
}

export function convertVolume(value: number, from: string, to: string): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  const f = VOLUME_TO_ML[from];
  const t = VOLUME_TO_ML[to];
  if (!f || !t) return 0;
  return (value * f) / t;
}

export function convertTemperature(value: number, from: 'C' | 'F', to: 'C' | 'F'): number {
  if (!Number.isFinite(value)) return 0;
  if (from === to) return value;
  if (from === 'C' && to === 'F') return (value * 9) / 5 + 32;
  return ((value - 32) * 5) / 9;
}

export function convertVolumeToWeightByIngredient(
  value: number,
  fromVolumeUnit: string,
  toWeightUnit: string,
  densityId: string
): { result: number; gramsPerCup: number } {
  const ing = INGREDIENT_DENSITIES.find((d) => d.id === densityId) || INGREDIENT_DENSITIES[0];
  const ml = convertVolume(value, fromVolumeUnit, 'ml');
  const cups = ml / VOLUME_TO_ML.cup;
  const grams = cups * ing.gramsPerCup;
  const result = convertWeight(grams, 'g', toWeightUnit);
  return { result, gramsPerCup: ing.gramsPerCup };
}

export function convertWeightToVolumeByIngredient(
  value: number,
  fromWeightUnit: string,
  toVolumeUnit: string,
  densityId: string
): { result: number; gramsPerCup: number } {
  const ing = INGREDIENT_DENSITIES.find((d) => d.id === densityId) || INGREDIENT_DENSITIES[0];
  const grams = convertWeight(value, fromWeightUnit, 'g');
  const cups = grams / ing.gramsPerCup;
  const ml = cups * VOLUME_TO_ML.cup;
  const result = convertVolume(ml, 'ml', toVolumeUnit);
  return { result, gramsPerCup: ing.gramsPerCup };
}

// Keep unused reference check clean if datasets are needed elsewhere
export const SUPPORTED_WEIGHT_COUNT = WEIGHT_UNITS.length;
export const SUPPORTED_VOLUME_COUNT = VOLUME_UNITS.length;
