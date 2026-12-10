// Culinary reference datasets derived from USDA FoodData Central and standard culinary weight charts (King Arthur Baking / US standard cup = 236.588 mL).

export interface IngredientDensity {
  id: string;
  name: string;
  category: 'Flours & Grains' | 'Sugars & Sweeteners' | 'Dairy & Fats' | 'Liquids' | 'Baking & Pantry' | 'Nuts & Produce';
  gramsPerCup: number;
  notes: string;
}

export const INGREDIENT_DENSITIES: IngredientDensity[] = [
  { id: 'all-purpose-flour', name: 'All-Purpose Flour (spooned & leveled)', category: 'Flours & Grains', gramsPerCup: 120, notes: 'Scooped directly from bag can weigh 135–145 g.' },
  { id: 'bread-flour', name: 'Bread Flour', category: 'Flours & Grains', gramsPerCup: 127, notes: 'Higher protein flour packs slightly denser.' },
  { id: 'whole-wheat-flour', name: 'Whole Wheat Flour', category: 'Flours & Grains', gramsPerCup: 113, notes: 'Contains bran; varies with milling fineness.' },
  { id: 'cake-flour', name: 'Cake Flour (sifted)', category: 'Flours & Grains', gramsPerCup: 114, notes: 'Fine low-protein wheat flour.' },
  { id: 'almond-flour', name: 'Almond Flour (blanched)', category: 'Flours & Grains', gramsPerCup: 96, notes: 'Lightly spooned, not packed.' },
  { id: 'cornstarch', name: 'Cornstarch / Cornflour', category: 'Flours & Grains', gramsPerCup: 128, notes: 'Fine starch powder.' },
  { id: 'rolled-oats', name: 'Rolled Oats (Old-Fashioned)', category: 'Flours & Grains', gramsPerCup: 90, notes: 'Uncooked dry oats.' },
  { id: 'white-rice-raw', name: 'White Rice (uncooked, long-grain)', category: 'Flours & Grains', gramsPerCup: 185, notes: 'Dry uncooked grain.' },
  { id: 'brown-rice-raw', name: 'Brown Rice (uncooked)', category: 'Flours & Grains', gramsPerCup: 190, notes: 'Dry uncooked grain.' },
  { id: 'quinoa-raw', name: 'Quinoa (uncooked)', category: 'Flours & Grains', gramsPerCup: 170, notes: 'Dry rinsed seeds.' },
  { id: 'granulated-sugar', name: 'Granulated White Sugar', category: 'Sugars & Sweeteners', gramsPerCup: 200, notes: 'Standard crystalline table sugar.' },
  { id: 'brown-sugar-packed', name: 'Brown Sugar (lightly packed)', category: 'Sugars & Sweeteners', gramsPerCup: 213, notes: 'Moist molasses sugar pressed into cup.' },
  { id: 'powdered-sugar', name: 'Powdered / Icing Sugar (unsifted)', category: 'Sugars & Sweeteners', gramsPerCup: 113, notes: 'Confectioners sugar.' },
  { id: 'honey', name: 'Honey', category: 'Sugars & Sweeteners', gramsPerCup: 340, notes: 'Dense liquid sweetener (~21 g per tbsp).' },
  { id: 'maple-syrup', name: 'Pure Maple Syrup', category: 'Sugars & Sweeteners', gramsPerCup: 315, notes: 'Grade A maple syrup.' },
  { id: 'butter', name: 'Unsalted Butter', category: 'Dairy & Fats', gramsPerCup: 227, notes: '1 US cup = 2 sticks = 16 tbsp.' },
  { id: 'olive-oil', name: 'Olive Oil / Vegetable Oil', category: 'Dairy & Fats', gramsPerCup: 216, notes: 'Cooking oil is lighter than water.' },
  { id: 'whole-milk', name: 'Whole Milk', category: 'Dairy & Fats', gramsPerCup: 244, notes: 'Standard liquid cow’s milk.' },
  { id: 'heavy-cream', name: 'Heavy Whipping Cream', category: 'Dairy & Fats', gramsPerCup: 238, notes: 'Unwhipped liquid cream.' },
  { id: 'plain-yogurt', name: 'Plain Greek Yogurt', category: 'Dairy & Fats', gramsPerCup: 245, notes: 'Thick strained yogurt.' },
  { id: 'cheddar-shredded', name: 'Cheddar Cheese (shredded)', category: 'Dairy & Fats', gramsPerCup: 113, notes: 'Loosely filled cup.' },
  { id: 'water', name: 'Water', category: 'Liquids', gramsPerCup: 237, notes: '1 US standard cup (236.59 mL).' },
  { id: 'buttermilk', name: 'Buttermilk', category: 'Liquids', gramsPerCup: 245, notes: 'Cultured buttermilk.' },
  { id: 'cocoa-powder', name: 'Unsweetened Cocoa Powder', category: 'Baking & Pantry', gramsPerCup: 85, notes: 'Lightly spooned Dutch or natural cocoa.' },
  { id: 'chocolate-chips', name: 'Semi-Sweet Chocolate Chips', category: 'Baking & Pantry', gramsPerCup: 170, notes: 'Standard baking morsels.' },
  { id: 'table-salt', name: 'Fine Table Salt', category: 'Baking & Pantry', gramsPerCup: 288, notes: '1 tsp ≈ 6 g.' },
  { id: 'kosher-salt', name: 'Kosher Salt (coarse flake)', category: 'Baking & Pantry', gramsPerCup: 180, notes: 'Varies significantly by brand (Diamond vs Morton).' },
  { id: 'baking-powder', name: 'Baking Powder', category: 'Baking & Pantry', gramsPerCup: 192, notes: '1 tsp ≈ 4 g.' },
  { id: 'peanut-butter', name: 'Creamy Peanut Butter', category: 'Nuts & Produce', gramsPerCup: 258, notes: 'Smooth spread.' },
  { id: 'chopped-walnuts', name: 'Walnuts (chopped)', category: 'Nuts & Produce', gramsPerCup: 117, notes: 'Roughly chopped halves.' },
  { id: 'almonds-whole', name: 'Whole Almonds', category: 'Nuts & Produce', gramsPerCup: 143, notes: 'Raw shelled almonds.' },
  { id: 'blueberries-fresh', name: 'Fresh Blueberries', category: 'Nuts & Produce', gramsPerCup: 148, notes: 'Whole raw berries.' },
  { id: 'spinach-raw', name: 'Raw Spinach (loosely packed)', category: 'Nuts & Produce', gramsPerCup: 30, notes: 'Fresh leafy greens.' },
  { id: 'diced-onion', name: 'Yellow Onion (chopped)', category: 'Nuts & Produce', gramsPerCup: 160, notes: 'Medium dice raw onion.' },
];

export interface VolumeUnit {
  id: string;
  label: string;
  short: string;
  mlFactor: number;
  note: string;
}

export const VOLUME_UNITS: VolumeUnit[] = [
  { id: 'tsp', label: 'Teaspoon (US)', short: 'tsp', mlFactor: 4.92892, note: '1/3 tablespoon' },
  { id: 'tbsp', label: 'Tablespoon (US)', short: 'tbsp', mlFactor: 14.7868, note: '3 teaspoons' },
  { id: 'floz', label: 'Fluid Ounce (US)', short: 'fl oz', mlFactor: 29.5735, note: '2 tablespoons' },
  { id: 'cup', label: 'Cup (US Customary)', short: 'cup', mlFactor: 236.588, note: '16 tablespoons / 8 fl oz' },
  { id: 'metric_cup', label: 'Metric Cup (AU/NZ/CA)', short: 'metric cup', mlFactor: 250, note: 'Exact 250 mL' },
  { id: 'ml', label: 'Millilitre', short: 'mL', mlFactor: 1, note: 'Metric base liquid unit' },
  { id: 'l', label: 'Litre', short: 'L', mlFactor: 1000, note: '1,000 millilitres' },
  { id: 'pint', label: 'Pint (US)', short: 'pt', mlFactor: 473.176, note: '2 US cups' },
  { id: 'quart', label: 'Quart (US)', short: 'qt', mlFactor: 946.353, note: '4 US cups' },
  { id: 'gallon', label: 'Gallon (US)', short: 'gal', mlFactor: 3785.41, note: '16 US cups' },
];

export interface WeightUnit {
  id: string;
  label: string;
  short: string;
  gramsFactor: number;
}

export const WEIGHT_UNITS: WeightUnit[] = [
  { id: 'mg', label: 'Milligram', short: 'mg', gramsFactor: 0.001 },
  { id: 'g', label: 'Gram', short: 'g', gramsFactor: 1 },
  { id: 'kg', label: 'Kilogram', short: 'kg', gramsFactor: 1000 },
  { id: 'oz', label: 'Ounce (avoirdupois)', short: 'oz', gramsFactor: 28.3495 },
  { id: 'lb', label: 'Pound', short: 'lb', gramsFactor: 453.592 },
];

export interface OvenGuideRow {
  celsius: number;
  fahrenheit: number;
  gasMark: string;
  description: string;
  typicalUse: string;
}

export const OVEN_TEMPERATURE_GUIDE: OvenGuideRow[] = [
  { celsius: 120, fahrenheit: 250, gasMark: '1/2', description: 'Very Slow / Low', typicalUse: 'Meringues, slow-drying tomatoes, dehydrating herbs' },
  { celsius: 150, fahrenheit: 300, gasMark: '2', description: 'Slow Oven', typicalUse: 'Slow braises, custards, dense fruitcakes' },
  { celsius: 165, fahrenheit: 325, gasMark: '3', description: 'Moderately Slow', typicalUse: 'Cheesecakes, slow-roasted meats, large cakes' },
  { celsius: 180, fahrenheit: 350, gasMark: '4', description: 'Moderate (Standard)', typicalUse: 'Cookies, layer cakes, muffins, casseroles' },
  { celsius: 190, fahrenheit: 375, gasMark: '5', description: 'Moderately Hot', typicalUse: 'Pies, brownies, roasted vegetables, quick breads' },
  { celsius: 205, fahrenheit: 400, gasMark: '6', description: 'Hot Oven', typicalUse: 'Crisp roasted potatoes, sheet-pan meals, scones' },
  { celsius: 220, fahrenheit: 425, gasMark: '7', description: 'Very Hot', typicalUse: 'Puff pastry, artisan bread crusts, seared vegetables' },
  { celsius: 230, fahrenheit: 450, gasMark: '8', description: 'Extremely Hot', typicalUse: 'Homemade pizza, flatbreads, high-heat roasting' },
];

export interface CookingTimeEntry {
  id: string;
  food: string;
  category: 'Poultry & Meat' | 'Seafood' | 'Vegetables' | 'Grains & Legumes' | 'Baking';
  methods: {
    method: 'Oven Roast' | 'Stovetop Boil/Simmer' | 'Air Fryer' | 'Pressure Cooker' | 'Slow Cooker';
    baseMinutes: number;
    perUnitMinutes: number;
    unitLabel: string;
    defaultQty: number;
    tempGuide: string;
    safeNote: string;
  }[];
}

export const COOKING_TIME_DATA: CookingTimeEntry[] = [
  {
    id: 'chicken-breast',
    food: 'Boneless Chicken Breast',
    category: 'Poultry & Meat',
    methods: [
      { method: 'Oven Roast', baseMinutes: 18, perUnitMinutes: 4, unitLabel: 'per 250g (approx. 1 breast)', defaultQty: 2, tempGuide: '200°C / 400°F', safeNote: 'Verify internal temp reaches 74°C (165°F).' },
      { method: 'Air Fryer', baseMinutes: 14, perUnitMinutes: 2, unitLabel: 'per 250g batch', defaultQty: 2, tempGuide: '190°C / 375°F', safeNote: 'Flip halfway; cook until 74°C (165°F) inside.' },
      { method: 'Stovetop Boil/Simmer', baseMinutes: 12, perUnitMinutes: 2, unitLabel: 'per 250g', defaultQty: 2, tempGuide: 'Gentle simmer', safeNote: 'Do not boil aggressively to keep tender.' },
    ],
  },
  {
    id: 'whole-chicken',
    food: 'Whole Chicken',
    category: 'Poultry & Meat',
    methods: [
      { method: 'Oven Roast', baseMinutes: 20, perUnitMinutes: 40, unitLabel: 'kg (kilograms)', defaultQty: 1.5, tempGuide: '190°C / 375°F', safeNote: 'Check thickest part of thigh reaches 74°C (165°F); rest 15 min.' },
      { method: 'Slow Cooker', baseMinutes: 120, perUnitMinutes: 90, unitLabel: 'kg (kilograms)', defaultQty: 1.5, tempGuide: 'LOW setting', safeNote: 'Allow 4–6 hours total on LOW.' },
      { method: 'Pressure Cooker', baseMinutes: 10, perUnitMinutes: 13, unitLabel: 'kg (kilograms)', defaultQty: 1.5, tempGuide: 'High Pressure + 15 min natural release', safeNote: 'Add at least 250 mL liquid in pot.' },
    ],
  },
  {
    id: 'salmon-fillet',
    food: 'Salmon Fillet',
    category: 'Seafood',
    methods: [
      { method: 'Oven Roast', baseMinutes: 12, perUnitMinutes: 2, unitLabel: 'cm thickness (approx.)', defaultQty: 2.5, tempGuide: '200°C / 400°F', safeNote: 'Flakes easily with a fork; USDA recommends 63°C (145°F).' },
      { method: 'Air Fryer', baseMinutes: 8, perUnitMinutes: 1.5, unitLabel: 'cm thickness', defaultQty: 2.5, tempGuide: '190°C / 375°F', safeNote: 'Check early as thin tails cook faster.' },
    ],
  },
  {
    id: 'potatoes-cubed',
    food: 'Potatoes (diced / wedges)',
    category: 'Vegetables',
    methods: [
      { method: 'Oven Roast', baseMinutes: 25, perUnitMinutes: 5, unitLabel: 'per 500g', defaultQty: 2, tempGuide: '215°C / 420°F', safeNote: 'Spread in a single layer; toss halfway.' },
      { method: 'Stovetop Boil/Simmer', baseMinutes: 14, perUnitMinutes: 2, unitLabel: 'per 500g', defaultQty: 2, tempGuide: 'Rolling simmer', safeNote: 'Start in cold salted water; tender when pierced.' },
      { method: 'Air Fryer', baseMinutes: 16, perUnitMinutes: 3, unitLabel: 'per 500g', defaultQty: 1, tempGuide: '200°C / 400°F', safeNote: 'Shake basket every 6 minutes.' },
    ],
  },
  {
    id: 'broccoli-florets',
    food: 'Broccoli Florets',
    category: 'Vegetables',
    methods: [
      { method: 'Oven Roast', baseMinutes: 16, perUnitMinutes: 2, unitLabel: 'per 300g', defaultQty: 1, tempGuide: '215°C / 420°F', safeNote: 'Roast until crisp-tender with lightly charred edges.' },
      { method: 'Stovetop Boil/Simmer', baseMinutes: 4, perUnitMinutes: 1, unitLabel: 'per 300g', defaultQty: 1, tempGuide: 'Steaming / Boiling', safeNote: 'Avoid overcooking to retain bright green color.' },
      { method: 'Air Fryer', baseMinutes: 8, perUnitMinutes: 1.5, unitLabel: 'per 300g', defaultQty: 1, tempGuide: '190°C / 375°F', safeNote: 'Toss lightly with oil before air frying.' },
    ],
  },
  {
    id: 'white-rice',
    food: 'Long-Grain White Rice',
    category: 'Grains & Legumes',
    methods: [
      { method: 'Stovetop Boil/Simmer', baseMinutes: 15, perUnitMinutes: 2, unitLabel: 'cups dry rice', defaultQty: 1, tempGuide: 'Covered lowest simmer + 5 min rest', safeNote: 'Typical ratio: 1 cup rinsed rice to 1.5–2 cups water.' },
      { method: 'Pressure Cooker', baseMinutes: 4, perUnitMinutes: 0.5, unitLabel: 'cups dry rice', defaultQty: 2, tempGuide: 'High Pressure + 10 min natural release', safeNote: 'Use 1:1 to 1:1.25 rice-to-water ratio.' },
    ],
  },
  {
    id: 'dry-lentils',
    food: 'Brown / Green Lentils (dry)',
    category: 'Grains & Legumes',
    methods: [
      { method: 'Stovetop Boil/Simmer', baseMinutes: 25, perUnitMinutes: 3, unitLabel: 'cups dry lentils', defaultQty: 1, tempGuide: 'Gentle simmer', safeNote: 'Use ~3 cups water per cup of rinsed lentils.' },
      { method: 'Pressure Cooker', baseMinutes: 10, perUnitMinutes: 1, unitLabel: 'cups dry lentils', defaultQty: 1, tempGuide: 'High Pressure + 10 min natural release', safeNote: 'Add salt after cooking for softer skins.' },
    ],
  },
  {
    id: 'sponge-cake',
    food: 'Standard Layer Cake / Muffins',
    category: 'Baking',
    methods: [
      { method: 'Oven Roast', baseMinutes: 22, perUnitMinutes: 6, unitLabel: 'standard cake layers (8-inch)', defaultQty: 2, tempGuide: '180°C / 350°F', safeNote: 'Bake until a toothpick inserted in the center comes out clean.' },
    ],
  },
];

// Reliable per-100g nutritional values sourced from USDA FoodData Central (Foundation / SR Legacy reference values)
export interface NutritionIngredient {
  id: string;
  name: string;
  category: 'Grains & Flours' | 'Proteins & Legumes' | 'Dairy & Eggs' | 'Vegetables' | 'Fruits' | 'Oils, Nuts & Sweeteners';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number;
  defaultUnitGrams: number;
  unitHint: string;
}

export const NUTRITION_DATABASE: NutritionIngredient[] = [
  { id: 'all-purpose-flour', name: 'All-Purpose Wheat Flour', category: 'Grains & Flours', kcal: 364, protein: 10.3, carbs: 76.3, fat: 1.0, fibre: 2.7, defaultUnitGrams: 120, unitHint: '1 cup ≈ 120 g' },
  { id: 'whole-wheat-flour', name: 'Whole Wheat Flour', category: 'Grains & Flours', kcal: 340, protein: 13.2, carbs: 72.0, fat: 2.5, fibre: 10.7, defaultUnitGrams: 113, unitHint: '1 cup ≈ 113 g' },
  { id: 'rolled-oats', name: 'Rolled Oats (dry)', category: 'Grains & Flours', kcal: 379, protein: 13.2, carbs: 67.7, fat: 6.5, fibre: 10.1, defaultUnitGrams: 90, unitHint: '1 cup ≈ 90 g' },
  { id: 'white-rice-raw', name: 'White Rice (uncooked)', category: 'Grains & Flours', kcal: 365, protein: 7.1, carbs: 80.0, fat: 0.7, fibre: 1.3, defaultUnitGrams: 185, unitHint: '1 cup ≈ 185 g' },
  { id: 'brown-rice-raw', name: 'Brown Rice (uncooked)', category: 'Grains & Flours', kcal: 367, protein: 7.5, carbs: 76.2, fat: 3.2, fibre: 3.6, defaultUnitGrams: 190, unitHint: '1 cup ≈ 190 g' },
  { id: 'quinoa-raw', name: 'Quinoa (uncooked)', category: 'Grains & Flours', kcal: 368, protein: 14.1, carbs: 64.2, fat: 6.1, fibre: 7.0, defaultUnitGrams: 170, unitHint: '1 cup ≈ 170 g' },
  { id: 'pasta-dry', name: 'Dry Wheat Pasta', category: 'Grains & Flours', kcal: 371, protein: 13.0, carbs: 74.7, fat: 1.5, fibre: 3.2, defaultUnitGrams: 100, unitHint: 'Standard dry serving ≈ 85–100 g' },
  { id: 'bread-whole-wheat', name: 'Whole Wheat Bread', category: 'Grains & Flours', kcal: 252, protein: 12.5, carbs: 42.7, fat: 3.5, fibre: 6.0, defaultUnitGrams: 32, unitHint: '1 slice ≈ 32 g' },
  { id: 'chicken-breast-raw', name: 'Chicken Breast (boneless, skinless, raw)', category: 'Proteins & Legumes', kcal: 120, protein: 22.5, carbs: 0, fat: 2.6, fibre: 0, defaultUnitGrams: 150, unitHint: '1 medium fillet ≈ 150–170 g' },
  { id: 'salmon-raw', name: 'Atlantic Salmon (raw)', category: 'Proteins & Legumes', kcal: 208, protein: 20.4, carbs: 0, fat: 13.4, fibre: 0, defaultUnitGrams: 140, unitHint: '1 fillet ≈ 140 g' },
  { id: 'tofu-firm', name: 'Firm Tofu', category: 'Proteins & Legumes', kcal: 144, protein: 17.3, carbs: 2.8, fat: 8.7, fibre: 2.3, defaultUnitGrams: 100, unitHint: '1/2 block ≈ 150–200 g' },
  { id: 'chickpeas-cooked', name: 'Chickpeas (cooked/boiled)', category: 'Proteins & Legumes', kcal: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fibre: 7.6, defaultUnitGrams: 164, unitHint: '1 cup cooked ≈ 164 g' },
  { id: 'lentils-cooked', name: 'Lentils (cooked/boiled)', category: 'Proteins & Legumes', kcal: 116, protein: 9.0, carbs: 20.1, fat: 0.4, fibre: 7.9, defaultUnitGrams: 198, unitHint: '1 cup cooked ≈ 198 g' },
  { id: 'black-beans-cooked', name: 'Black Beans (cooked)', category: 'Proteins & Legumes', kcal: 132, protein: 8.9, carbs: 23.7, fat: 0.5, fibre: 8.7, defaultUnitGrams: 172, unitHint: '1 cup cooked ≈ 172 g' },
  { id: 'paneer', name: 'Paneer (fresh cottage cheese)', category: 'Proteins & Legumes', kcal: 265, protein: 18.3, carbs: 3.4, fat: 20.8, fibre: 0, defaultUnitGrams: 100, unitHint: '100 g cubes' },
  { id: 'egg-whole', name: 'Whole Egg (raw)', category: 'Dairy & Eggs', kcal: 143, protein: 12.6, carbs: 0.7, fat: 9.5, fibre: 0, defaultUnitGrams: 50, unitHint: '1 large egg ≈ 50 g' },
  { id: 'whole-milk', name: 'Whole Milk (3.25% fat)', category: 'Dairy & Eggs', kcal: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fibre: 0, defaultUnitGrams: 244, unitHint: '1 cup ≈ 244 g' },
  { id: 'greek-yogurt', name: 'Plain Greek Yogurt (low-fat)', category: 'Dairy & Eggs', kcal: 73, protein: 9.9, carbs: 3.9, fat: 1.9, fibre: 0, defaultUnitGrams: 170, unitHint: '3/4 cup ≈ 170 g' },
  { id: 'cheddar-cheese', name: 'Cheddar Cheese', category: 'Dairy & Eggs', kcal: 403, protein: 22.9, carbs: 3.1, fat: 33.3, fibre: 0, defaultUnitGrams: 28, unitHint: '1 oz / 1/4 cup shredded ≈ 28 g' },
  { id: 'butter-unsalted', name: 'Unsalted Butter', category: 'Dairy & Eggs', kcal: 717, protein: 0.9, carbs: 0.1, fat: 81.1, fibre: 0, defaultUnitGrams: 14, unitHint: '1 tbsp ≈ 14 g' },
  { id: 'broccoli-raw', name: 'Broccoli (raw)', category: 'Vegetables', kcal: 34, protein: 2.8, carbs: 6.6, fat: 0.4, fibre: 2.6, defaultUnitGrams: 91, unitHint: '1 cup chopped ≈ 91 g' },
  { id: 'spinach-raw', name: 'Spinach (raw)', category: 'Vegetables', kcal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fibre: 2.2, defaultUnitGrams: 30, unitHint: '1 cup raw ≈ 30 g' },
  { id: 'carrot-raw', name: 'Carrots (raw)', category: 'Vegetables', kcal: 41, protein: 0.9, carbs: 9.6, fat: 0.2, fibre: 2.8, defaultUnitGrams: 61, unitHint: '1 medium carrot ≈ 61 g' },
  { id: 'tomato-raw', name: 'Tomatoes (raw)', category: 'Vegetables', kcal: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fibre: 1.2, defaultUnitGrams: 123, unitHint: '1 medium tomato ≈ 123 g' },
  { id: 'onion-raw', name: 'Yellow Onion (raw)', category: 'Vegetables', kcal: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fibre: 1.7, defaultUnitGrams: 110, unitHint: '1 medium onion ≈ 110 g' },
  { id: 'potato-raw', name: 'Russet Potato (with skin, raw)', category: 'Vegetables', kcal: 79, protein: 2.1, carbs: 18.1, fat: 0.1, fibre: 1.3, defaultUnitGrams: 150, unitHint: '1 medium potato ≈ 150 g' },
  { id: 'sweet-potato-raw', name: 'Sweet Potato (raw)', category: 'Vegetables', kcal: 86, protein: 1.6, carbs: 20.1, fat: 0.1, fibre: 3.0, defaultUnitGrams: 130, unitHint: '1 medium ≈ 130 g' },
  { id: 'bell-pepper-red', name: 'Red Bell Pepper (raw)', category: 'Vegetables', kcal: 31, protein: 1.0, carbs: 6.0, fat: 0.3, fibre: 2.1, defaultUnitGrams: 120, unitHint: '1 medium pepper ≈ 120 g' },
  { id: 'banana-raw', name: 'Banana (raw)', category: 'Fruits', kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fibre: 2.6, defaultUnitGrams: 118, unitHint: '1 medium banana ≈ 118 g' },
  { id: 'apple-raw', name: 'Apple (with skin, raw)', category: 'Fruits', kcal: 52, protein: 0.3, carbs: 13.8, fat: 0.2, fibre: 2.4, defaultUnitGrams: 182, unitHint: '1 medium apple ≈ 182 g' },
  { id: 'blueberries-raw', name: 'Blueberries (raw)', category: 'Fruits', kcal: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fibre: 2.4, defaultUnitGrams: 148, unitHint: '1 cup ≈ 148 g' },
  { id: 'avocado-raw', name: 'Avocado (raw)', category: 'Fruits', kcal: 160, protein: 2.0, carbs: 8.5, fat: 14.7, fibre: 6.7, defaultUnitGrams: 100, unitHint: '1/2 medium avocado ≈ 75–100 g' },
  { id: 'olive-oil', name: 'Extra Virgin Olive Oil', category: 'Oils, Nuts & Sweeteners', kcal: 884, protein: 0, carbs: 0, fat: 100, fibre: 0, defaultUnitGrams: 13.5, unitHint: '1 tbsp ≈ 13.5 g' },
  { id: 'almonds-raw', name: 'Raw Almonds', category: 'Oils, Nuts & Sweeteners', kcal: 579, protein: 21.2, carbs: 21.6, fat: 49.9, fibre: 12.5, defaultUnitGrams: 28, unitHint: '1 oz (≈23 almonds) ≈ 28 g' },
  { id: 'peanut-butter', name: 'Peanut Butter (smooth)', category: 'Oils, Nuts & Sweeteners', kcal: 588, protein: 25.1, carbs: 20.0, fat: 50.4, fibre: 6.0, defaultUnitGrams: 32, unitHint: '2 tbsp ≈ 32 g' },
  { id: 'granulated-sugar', name: 'Granulated White Sugar', category: 'Oils, Nuts & Sweeteners', kcal: 387, protein: 0, carbs: 100, fat: 0, fibre: 0, defaultUnitGrams: 12.5, unitHint: '1 tbsp ≈ 12.5 g' },
  { id: 'honey', name: 'Honey', category: 'Oils, Nuts & Sweeteners', kcal: 304, protein: 0.3, carbs: 82.4, fat: 0, fibre: 0.2, defaultUnitGrams: 21, unitHint: '1 tbsp ≈ 21 g' },
  { id: 'cocoa-powder', name: 'Unsweetened Cocoa Powder', category: 'Oils, Nuts & Sweeteners', kcal: 228, protein: 19.6, carbs: 57.9, fat: 13.7, fibre: 33.2, defaultUnitGrams: 15, unitHint: '3 tbsp ≈ 15 g' },
];

export function formatFraction(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0';
  if (value === 0) return '0';
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: [number, string][] = [
    [0, ''],
    [1 / 8, '1/8'],
    [1 / 4, '1/4'],
    [1 / 3, '1/3'],
    [3 / 8, '3/8'],
    [1 / 2, '1/2'],
    [5 / 8, '5/8'],
    [2 / 3, '2/3'],
    [3 / 4, '3/4'],
    [7 / 8, '7/8'],
    [1, '1'],
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = frac;
    }
  }
  if (minDiff > 0.045) {
    return Number(value.toFixed(2)).toString();
  }
  if (best[0] === 1) {
    return String(whole + 1);
  }
  if (whole === 0) {
    return best[1] || Number(value.toFixed(2)).toString();
  }
  return best[1] ? `${whole} ${best[1]}` : String(whole);
}

export function formatNum(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Number(value.toFixed(decimals));
  return rounded.toLocaleString(undefined, { maximumFractionDigits: decimals });
}
