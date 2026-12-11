import { SITE_CONFIG } from './siteConfig';
import type { FaqItem } from '../components/SeoHead';
import type { RecipeIngredient } from '../utils/recipeMath';

export type RecipeDietaryType = 'Non-Vegetarian' | 'Vegetarian' | 'Vegan';
export type RecipeDifficulty = 'Easy' | 'Medium' | 'Advanced';

export type DiscoveryCategory =
  | 'Trending Indian Recipes'
  | 'Trending International Recipes'
  | 'Viral Street Food'
  | 'Trending Desserts'
  | 'Trending Breakfast'
  | 'Trending Healthy Recipes'
  | 'Trending Vegetarian Recipes'
  | 'Trending Chicken Recipes'
  | 'Festival Special Recipes'
  | 'Seasonal Recipes';

export const DISCOVERY_CATEGORIES: {
  id: string;
  name: DiscoveryCategory;
  description: string;
}[] = [
  { id: 'trending-indian', name: 'Trending Indian Recipes', description: 'Modern fusion and beloved Indian home-cooked dishes.' },
  { id: 'trending-chicken', name: 'Trending Chicken Recipes', description: 'Flavourful marinated, skillet, and creamy spiced chicken meals.' },
  { id: 'viral-street-food', name: 'Viral Street Food', description: 'Crispy handheld street-style snacks made fresh at home.' },
  { id: 'trending-international', name: 'Trending International Recipes', description: 'Cross-cultural comfort food and global kitchen favourites.' },
  { id: 'trending-vegetarian', name: 'Trending Vegetarian Recipes', description: 'Vibrant meatless curries, bowls, and crispy snacks.' },
  { id: 'trending-healthy', name: 'Trending Healthy Recipes', description: 'Balanced high-protein and nutrient-dense everyday meals.' },
  { id: 'trending-breakfast', name: 'Trending Breakfast', description: 'Quick morning dishes, high-protein wraps, and warm bakes.' },
  { id: 'trending-desserts', name: 'Trending Desserts', description: 'Homemade sweets, festive treats, and crisp pastries.' },
  { id: 'festival-special', name: 'Festival Special Recipes', description: 'Celebratory family dishes made for festive gatherings.' },
  { id: 'seasonal', name: 'Seasonal Recipes', description: 'Comforting recipes suited to fresh seasonal produce.' },
];

export interface RecipeStep {
  stepNumber: number;
  phase: 'Preparation' | 'Cooking' | 'Assembly';
  title: string;
  instruction: string;
  durationMinutes?: number;
  temperature?: string;
  safetyNote?: string;
  image?: string;
  imageAlt?: string;
  /** Ingredient IDs used in this specific step (auto-scaled inside Cooking Mode!) */
  ingredientIds?: string[];
}

export interface RecipeSubstitution {
  original: string;
  substitute: string;
  notes: string;
}

export interface RecipeDefinition {
  id: string;
  slug: string;
  title: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  shortIntro: string;
  overview: string[];
  whyYouWillLoveIt: string[];
  heroImage: string;
  heroImageAlt: string;
  author: string;
  cuisine: string;
  category: string;
  discoveryCategories: DiscoveryCategory[];
  /** Honest editorial badge — never fabricated search volume or fake ratings */
  editorialLabel: "Editor's Pick" | 'New Recipe' | 'Seasonal Recipe' | 'Popular Category' | 'Trend-Inspired';
  editorialNote: string;
  dietaryType: RecipeDietaryType;
  difficulty: RecipeDifficulty;
  defaultServings: number;
  yieldDescription: string; // e.g. "8 crispy chalupas (2 per person)"
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  totalTimeMinutes: number;
  ingredients: RecipeIngredient[];
  substitutions: RecipeSubstitution[];
  equipment: string[];
  steps: RecipeStep[];
  stepPhotos: {
    src: string;
    alt: string;
    caption: string;
    stepRef: string;
  }[];
  expertTips: string[];
  commonMistakes: { mistake: string; fix: string }[];
  storageInstructions: string[];
  reheatingInstructions: string[];
  faqs: FaqItem[];
  relatedRecipeSlugs: string[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
  publishedDate: string;
  updatedDate: string;
  keywords: string[];
  nutritionDisclaimer: string;
}

export const RECIPES: RecipeDefinition[] = [
  {
    id: 'butter-chicken-chalupa',
    slug: 'butter-chicken-chalupa',
    title: 'Butter Chicken Chalupa Recipe',
    h1: 'How to Make Butter Chicken Chalupa at Home – Easy Step-by-Step Recipe',
    seoTitle: 'Butter Chicken Chalupa Recipe – Easy Homemade Crispy Chicken Chalupa | RajFoodBox',
    metaDescription:
      'Learn how to make Butter Chicken Chalupa at home with crispy shells, creamy butter chicken filling and easy step-by-step instructions. Adjust ingredients for any number of servings with our free recipe calculator.',
    shortIntro:
      'Golden, blistered homemade chalupa flatbread shells folded crisp and filled with rich, velvety tomato butter chicken, crunchy shredded lettuce, red onion, and fresh cilantro.',
    overview: [
      'Butter Chicken Chalupa combines two comforting favourites in one handheld dish: a lightly puffed, crispy fried flatbread shell inspired by classic chalupas and a thick, aromatic North Indian murgh makhani (butter chicken) filling.',
      'Unlike runny restaurant curries that soak through a taco shell in seconds, this homemade butter chicken filling is simmered down to a glossy, spoon-coating consistency so every bite stays crisp on the outside and rich inside. Use the interactive serving calculator below to scale every ingredient accurately for 1 to 100 people.',
    ],
    whyYouWillLoveIt: [
      'Crispy-outside, chewy-inside homemade chalupa shells made from pantry flour, milk, oil, and baking powder—no yeast waiting time.',
      'Thick, balanced makhani butter chicken sauce that clings to every bite instead of making the shell soggy.',
      'Ready in under 55 minutes with straightforward skillet cooking and simple Indian pantry spices.',
      'Scales smoothly from a solo 1-person dinner to a 20-person weekend party using the built-in Smart Serving Calculator and Shopping List.',
    ],
    heroImage: '/src/assets/images/butter_chicken_chalupa_hero_1796965943771.jpg',
    heroImageAlt:
      'Three golden crispy homemade Butter Chicken Chalupas filled with creamy tomato butter chicken, shredded lettuce, diced red onions, cilantro, and a light cream drizzle alongside lime wedges',
    author: SITE_CONFIG.owner,
    cuisine: 'Indian-Mexican Fusion',
    category: 'Chicken & Street Food Fusion',
    discoveryCategories: [
      'Trending Indian Recipes',
      'Trending Chicken Recipes',
      'Viral Street Food',
      'Trending International Recipes',
    ],
    editorialLabel: 'Trend-Inspired',
    editorialNote:
      'Editorially curated Indian-Mexican fusion recipe combining crispy chalupa shells with classic homemade butter chicken.',
    dietaryType: 'Non-Vegetarian',
    difficulty: 'Medium',
    defaultServings: 4,
    yieldDescription: '8 crispy chalupas (2 per serving)',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    totalTimeMinutes: 55,
    ingredients: [
      // Chicken Marinade
      {
        id: 'chicken-boneless',
        name: 'Boneless Chicken (thighs or breast, bite-sized cubes)',
        group: 'Chicken Marinade',
        baseQuantity: 400,
        unit: 'g',
        shoppingCategory: 'Meat',
        prepNote: 'cut into 2 cm even cubes',
        gramsPerUnit: 1,
        nutritionPer100g: {
          calories: 143,
          protein: 21.1,
          carbs: 0,
          fat: 5.9,
          saturatedFat: 1.6,
          fibre: 0,
          sugar: 0,
          sodium: 77,
        },
      },
      {
        id: 'plain-yogurt',
        name: 'Plain Thick Yogurt (curd)',
        group: 'Chicken Marinade',
        baseQuantity: 60,
        unit: 'g',
        shoppingCategory: 'Dairy',
        prepNote: 'room temperature',
        gramsPerUnit: 1,
        densityId: 'plain-yogurt',
        nutritionPer100g: {
          calories: 61,
          protein: 3.5,
          carbs: 4.7,
          fat: 3.3,
          saturatedFat: 2.1,
          fibre: 0,
          sugar: 4.7,
          sodium: 46,
        },
      },
      {
        id: 'kashmiri-chili',
        name: 'Kashmiri Red Chilli Powder (or mild paprika)',
        group: 'Chicken Marinade',
        baseQuantity: 1.5,
        unit: 'tsp',
        shoppingCategory: 'Spices',
        prepNote: 'divided (1 tsp marinade, 1/2 tsp gravy)',
        gramsPerUnit: 2.5,
        nutritionPer100g: {
          calories: 282,
          protein: 14.1,
          carbs: 53.9,
          fat: 12.9,
          saturatedFat: 2.1,
          fibre: 34.9,
          sugar: 10.3,
          sodium: 68,
        },
      },
      {
        id: 'garam-masala',
        name: 'Garam Masala',
        group: 'Chicken Marinade',
        baseQuantity: 1,
        unit: 'tsp',
        shoppingCategory: 'Spices',
        prepNote: 'divided',
        gramsPerUnit: 2.2,
        nutritionPer100g: {
          calories: 379,
          protein: 15.0,
          carbs: 45.0,
          fat: 15.0,
          saturatedFat: 1.5,
          fibre: 14.0,
          sugar: 2.0,
          sodium: 100,
        },
      },
      {
        id: 'ginger-garlic',
        name: 'Fresh Ginger (minced)',
        group: 'Chicken Marinade',
        baseQuantity: 15,
        unit: 'g',
        shoppingCategory: 'Vegetables',
        prepNote: 'finely grated (about 1 tbsp)',
        gramsPerUnit: 1,
        nutritionPer100g: {
          calories: 80,
          protein: 1.8,
          carbs: 17.8,
          fat: 0.8,
          saturatedFat: 0.2,
          fibre: 2.0,
          sugar: 1.7,
          sodium: 13,
        },
      },
      {
        id: 'garlic-cloves',
        name: 'Garlic',
        group: 'Chicken Marinade',
        baseQuantity: 4,
        unit: 'cloves',
        shoppingCategory: 'Vegetables',
        prepNote: 'finely minced',
        gramsPerUnit: 3,
        nutritionPer100g: {
          calories: 149,
          protein: 6.4,
          carbs: 33.1,
          fat: 0.5,
          saturatedFat: 0.1,
          fibre: 2.1,
          sugar: 1.0,
          sodium: 17,
        },
      },
      {
        id: 'lemon-juice',
        name: 'Fresh Lemon or Lime Juice',
        group: 'Chicken Marinade',
        baseQuantity: 1,
        unit: 'tbsp',
        shoppingCategory: 'Vegetables',
        prepNote: 'plus extra wedges to serve',
        gramsPerUnit: 15,
        nutritionPer100g: {
          calories: 22,
          protein: 0.4,
          carbs: 6.9,
          fat: 0.2,
          saturatedFat: 0,
          fibre: 0.3,
          sugar: 2.5,
          sodium: 1,
        },
      },

      // Butter Chicken Gravy
      {
        id: 'unsalted-butter',
        name: 'Unsalted Butter',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 40,
        unit: 'g',
        shoppingCategory: 'Dairy',
        prepNote: 'divided (20 g for searing, 20 g for finishing gravy)',
        gramsPerUnit: 1,
        densityId: 'butter',
        nutritionPer100g: {
          calories: 717,
          protein: 0.9,
          carbs: 0.1,
          fat: 81.1,
          saturatedFat: 51.4,
          fibre: 0,
          sugar: 0.1,
          sodium: 11,
        },
      },
      {
        id: 'yellow-onion',
        name: 'Medium Onion',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 100,
        unit: 'g',
        shoppingCategory: 'Vegetables',
        prepNote: 'finely chopped',
        gramsPerUnit: 1,
        densityId: 'diced-onion',
        nutritionPer100g: {
          calories: 40,
          protein: 1.1,
          carbs: 9.3,
          fat: 0.1,
          saturatedFat: 0,
          fibre: 1.7,
          sugar: 4.2,
          sodium: 4,
        },
      },
      {
        id: 'ripe-tomatoes',
        name: 'Ripe Tomato Puree (or crushed tomatoes)',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 300,
        unit: 'g',
        shoppingCategory: 'Vegetables',
        prepNote: 'smooth puree, unsalted',
        gramsPerUnit: 1,
        nutritionPer100g: {
          calories: 38,
          protein: 1.6,
          carbs: 9.0,
          fat: 0.2,
          saturatedFat: 0,
          fibre: 1.9,
          sugar: 4.9,
          sodium: 20,
        },
      },
      {
        id: 'heavy-cream',
        name: 'Fresh Cream (or heavy whipping cream)',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 60,
        unit: 'ml',
        shoppingCategory: 'Dairy',
        prepNote: 'room temperature, plus a light drizzle to finish',
        gramsPerUnit: 1.0,
        densityId: 'heavy-cream',
        nutritionPer100g: {
          calories: 340,
          protein: 2.8,
          carbs: 2.7,
          fat: 36.1,
          saturatedFat: 23.0,
          fibre: 0,
          sugar: 2.7,
          sodium: 27,
        },
      },
      {
        id: 'kasuri-methi',
        name: 'Dried Fenugreek Leaves (Kasuri Methi)',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 1,
        unit: 'tbsp',
        shoppingCategory: 'Spices',
        prepNote: 'crushed between palms',
        gramsPerUnit: 2,
        nutritionPer100g: {
          calories: 323,
          protein: 23.0,
          carbs: 58.0,
          fat: 6.4,
          saturatedFat: 1.5,
          fibre: 24.6,
          sugar: 0,
          sodium: 67,
        },
      },
      {
        id: 'ground-cumin',
        name: 'Ground Cumin & Coriander Powder',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 1,
        unit: 'tsp',
        shoppingCategory: 'Spices',
        prepNote: '1/2 tsp each',
        gramsPerUnit: 2.1,
        nutritionPer100g: {
          calories: 375,
          protein: 17.8,
          carbs: 44.2,
          fat: 22.3,
          saturatedFat: 1.5,
          fibre: 10.5,
          sugar: 2.3,
          sodium: 168,
        },
      },
      {
        id: 'sugar-pinch',
        name: 'Sugar (or honey)',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 1,
        unit: 'tsp',
        shoppingCategory: 'Other',
        prepNote: 'balances tomato acidity',
        gramsPerUnit: 4.2,
        densityId: 'granulated-sugar',
        nutritionPer100g: {
          calories: 387,
          protein: 0,
          carbs: 100,
          fat: 0,
          saturatedFat: 0,
          fibre: 0,
          sugar: 100,
          sodium: 1,
        },
      },
      {
        id: 'salt-fine',
        name: 'Fine Salt',
        group: 'Creamy Butter Chicken Filling',
        baseQuantity: 1.5,
        unit: 'tsp',
        shoppingCategory: 'Spices',
        prepNote: 'divided across marinade, gravy, and dough',
        gramsPerUnit: 5.8,
        densityId: 'table-salt',
        nutritionPer100g: {
          calories: 0,
          protein: 0,
          carbs: 0,
          fat: 0,
          saturatedFat: 0,
          fibre: 0,
          sugar: 0,
          sodium: 38758,
        },
      },

      // Crispy Homemade Chalupa Shells
      {
        id: 'all-purpose-flour',
        name: 'All-Purpose Flour (Maida)',
        group: 'Crispy Homemade Chalupa Shells',
        baseQuantity: 240,
        unit: 'g',
        shoppingCategory: 'Grains',
        prepNote: 'approx. 2 US cups spooned & leveled',
        gramsPerUnit: 1,
        densityId: 'all-purpose-flour',
        nutritionPer100g: {
          calories: 364,
          protein: 10.3,
          carbs: 76.3,
          fat: 1.0,
          saturatedFat: 0.2,
          fibre: 2.7,
          sugar: 0.3,
          sodium: 2,
        },
      },
      {
        id: 'baking-powder',
        name: 'Baking Powder',
        group: 'Crispy Homemade Chalupa Shells',
        baseQuantity: 1.5,
        unit: 'tsp',
        shoppingCategory: 'Other',
        prepNote: 'gives the shell its signature airy blisters',
        gramsPerUnit: 4,
        densityId: 'baking-powder',
        nutritionPer100g: {
          calories: 53,
          protein: 0,
          carbs: 27.7,
          fat: 0,
          saturatedFat: 0,
          fibre: 0.2,
          sugar: 0,
          sodium: 10600,
        },
      },
      {
        id: 'warm-milk',
        name: 'Warm Whole Milk',
        group: 'Crispy Homemade Chalupa Shells',
        baseQuantity: 120,
        unit: 'ml',
        shoppingCategory: 'Dairy',
        prepNote: 'lukewarm, add gradually while kneading',
        gramsPerUnit: 1.03,
        densityId: 'whole-milk',
        nutritionPer100g: {
          calories: 61,
          protein: 3.2,
          carbs: 4.8,
          fat: 3.3,
          saturatedFat: 1.9,
          fibre: 0,
          sugar: 5.1,
          sodium: 43,
        },
      },
      {
        id: 'dough-oil',
        name: 'Neutral Cooking Oil (for dough & searing)',
        group: 'Crispy Homemade Chalupa Shells',
        baseQuantity: 2,
        unit: 'tbsp',
        shoppingCategory: 'Oils',
        prepNote: 'sunflower, canola, or avocado oil',
        gramsPerUnit: 13.6,
        densityId: 'olive-oil',
        nutritionPer100g: {
          calories: 884,
          protein: 0,
          carbs: 0,
          fat: 100,
          saturatedFat: 10.3,
          fibre: 0,
          sugar: 0,
          sodium: 0,
        },
      },
      {
        id: 'frying-oil',
        name: 'Neutral Oil for Shallow Frying Shells',
        group: 'Crispy Homemade Chalupa Shells',
        baseQuantity: 250,
        unit: 'ml',
        shoppingCategory: 'Oils',
        scalable: false,
        nonScalableNote: 'Minimum 2–3 cm skillet depth for frying; reuse across batches rather than scaling linearly.',
        gramsPerUnit: 0.92,
        edibleGramsForBaseRecipe: 32, // Estimated ~4 g absorbed per fried chalupa shell (8 shells)
        nutritionPer100g: {
          calories: 884,
          protein: 0,
          carbs: 0,
          fat: 100,
          saturatedFat: 10.3,
          fibre: 0,
          sugar: 0,
          sodium: 0,
        },
      },

      // Fresh Toppings & Garnish
      {
        id: 'iceberg-lettuce',
        name: 'Crisp Iceberg or Romaine Lettuce',
        group: 'Fresh Toppings & Garnish',
        baseQuantity: 80,
        unit: 'g',
        shoppingCategory: 'Vegetables',
        prepNote: 'finely shredded and patted completely dry',
        gramsPerUnit: 1,
        nutritionPer100g: {
          calories: 14,
          protein: 0.9,
          carbs: 3.0,
          fat: 0.1,
          saturatedFat: 0,
          fibre: 1.2,
          sugar: 2.0,
          sodium: 10,
        },
      },
      {
        id: 'red-onion-topping',
        name: 'Red Onion (for garnish)',
        group: 'Fresh Toppings & Garnish',
        baseQuantity: 40,
        unit: 'g',
        shoppingCategory: 'Vegetables',
        prepNote: 'finely diced or thinly sliced',
        gramsPerUnit: 1,
        nutritionPer100g: {
          calories: 40,
          protein: 1.1,
          carbs: 9.3,
          fat: 0.1,
          saturatedFat: 0,
          fibre: 1.7,
          sugar: 4.2,
          sodium: 4,
        },
      },
      {
        id: 'fresh-cilantro',
        name: 'Fresh Coriander / Cilantro Leaves',
        group: 'Fresh Toppings & Garnish',
        baseQuantity: 15,
        unit: 'g',
        shoppingCategory: 'Vegetables',
        prepNote: 'roughly chopped',
        gramsPerUnit: 1,
        nutritionPer100g: {
          calories: 23,
          protein: 2.1,
          carbs: 3.7,
          fat: 0.5,
          saturatedFat: 0,
          fibre: 2.8,
          sugar: 0.9,
          sodium: 46,
        },
      },
      {
        id: 'lime-wedges',
        name: 'Fresh Lime',
        group: 'Fresh Toppings & Garnish',
        baseQuantity: 1,
        unit: 'pieces',
        shoppingCategory: 'Vegetables',
        prepNote: 'cut into wedges for serving',
        gramsPerUnit: 67,
        edibleGramsForBaseRecipe: 20,
        nutritionPer100g: {
          calories: 30,
          protein: 0.7,
          carbs: 10.5,
          fat: 0.2,
          saturatedFat: 0,
          fibre: 2.8,
          sugar: 1.7,
          sodium: 2,
        },
      },
    ],
    substitutions: [
      {
        original: 'Boneless Chicken',
        substitute: 'Paneer cubes (400 g) or extra-firm pressed tofu',
        notes: 'Pan-sear paneer lightly until golden for a vegetarian Butter Paneer Chalupa.',
      },
      {
        original: 'Fresh Cream / Heavy Cream',
        substitute: 'Cashew cream (35 g soaked cashews blended with 45 ml warm water) or evaporated milk',
        notes: 'Keeps the makhani filling velvety while lowering saturated fat or making it dairy-light.',
      },
      {
        original: 'Homemade Fried Chalupa Shells',
        substitute: 'Store-bought thick flatbreads (gordita shells or mini naan) brushed with oil and air-fried at 190°C for 4–5 min',
        notes: 'Faster weeknight shortcut with less frying oil while still giving crisp folded edges.',
      },
      {
        original: 'Kashmiri Red Chilli Powder',
        substitute: 'Sweet paprika + a pinch of cayenne pepper',
        notes: 'Delivers the same vibrant orange-red colour without overpowering heat.',
      },
      {
        original: 'Kasuri Methi (Dried Fenugreek)',
        substitute: 'Skip or add 1/4 tsp ground coriander + extra fresh cilantro',
        notes: 'Kasuri methi provides authentic butter chicken aroma, though the dish still tastes great without it.',
      },
    ],
    equipment: [
      'Heavy-bottomed skillet or cast-iron pan (for searing chicken and simmering gravy)',
      'Deep heavy skillet or kadhai + heat-safe metal tongs (for frying and folding chalupa shells)',
      'Mixing bowls (1 for chicken marinade, 1 for chalupa dough)',
      'Rolling pin and clean floured work surface',
      'Wire cooling rack lined with paper towels (keeps fried shells crisp underneath)',
      'Digital instant-read thermometer (recommended to verify chicken reaches 74°C / 165°F)',
    ],
    steps: [
      {
        stepNumber: 1,
        phase: 'Preparation',
        title: 'Marinate the Chicken Cubes',
        instruction:
          'Pat the chicken cubes dry with paper towels and toss in a bowl with plain yogurt, 1 tsp Kashmiri red chilli powder, 1/2 tsp garam masala, half the grated ginger and minced garlic, lemon juice, and 1/2 tsp salt. Coat evenly and let rest for 15 minutes while you prepare the chalupa dough.',
        durationMinutes: 15,
        safetyNote: 'Wash hands, knife, and cutting board thoroughly with warm soapy water after handling raw poultry.',
        ingredientIds: ['chicken-boneless', 'plain-yogurt', 'kashmiri-chili', 'garam-masala', 'ginger-garlic', 'garlic-cloves', 'lemon-juice', 'salt-fine'],
      },
      {
        stepNumber: 2,
        phase: 'Preparation',
        title: 'Knead & Rest the Chalupa Dough',
        instruction:
          'Whisk the all-purpose flour, baking powder, and 1/2 tsp salt in a mixing bowl. Rub in 1 tbsp oil until lightly crumbly, then pour in warm milk a little at a time and knead for 3 minutes until you get a soft, smooth, non-sticky dough. Cover with a damp towel and rest 15 minutes.',
        durationMinutes: 15,
        ingredientIds: ['all-purpose-flour', 'baking-powder', 'warm-milk', 'dough-oil', 'salt-fine'],
      },
      {
        stepNumber: 3,
        phase: 'Cooking',
        title: 'Sear the Marinated Chicken',
        instruction:
          'Heat 1 tbsp oil and half the butter (20 g) in a heavy skillet over medium-high heat. Lay the marinated chicken pieces in a single uncrowded layer and sear 3–4 minutes per side until lightly charred at the edges and nearly cooked through. Transfer to a clean plate (work in two batches if cooking for 6+ servings).',
        durationMinutes: 7,
        temperature: 'Medium-High Heat (approx. 190°C pan surface)',
        safetyNote: 'Do not crowd the pan; overcrowding steams the chicken instead of browning it.',
        ingredientIds: ['chicken-boneless', 'unsalted-butter', 'dough-oil'],
      },
      {
        stepNumber: 4,
        phase: 'Cooking',
        title: 'Simmer the Thick Butter Chicken Filling',
        instruction:
          'Reduce heat to medium in the same skillet. Sauté the chopped yellow onion for 4 minutes until soft and golden, then stir in the remaining ginger, garlic, ground cumin-coriander, and remaining Kashmiri chilli powder for 45 seconds. Add tomato puree, remaining salt, and sugar; simmer 8–10 minutes until thick and darkened. Return chicken (with resting juices), stir in remaining butter, crushed kasuri methi, remaining garam masala, and fresh cream. Simmer gently 3–4 minutes until glossy and thick enough to mound on a spoon.',
        durationMinutes: 15,
        temperature: 'Medium to Low Simmer (internal chicken temp ≥ 74°C / 165°F)',
        safetyNote: 'Verify the thickest chicken piece reaches 74°C (165°F) before turning off the heat.',
        image: '/src/assets/images/chalupa_step_butter_chicken_1796965908750.jpg',
        imageAlt: 'Tender seared chicken simmering in glossy tomato butter makhani gravy with cream swirl in cast-iron skillet',
        ingredientIds: ['yellow-onion', 'ripe-tomatoes', 'unsalted-butter', 'heavy-cream', 'kasuri-methi', 'ground-cumin', 'sugar-pinch', 'salt-fine'],
      },
      {
        stepNumber: 5,
        phase: 'Cooking',
        title: 'Roll & Fry Crispy Folded Chalupa Shells',
        instruction:
          'Divide the rested dough into 8 equal balls (2 per serving) and roll each into a 14–15 cm (5.5–6 inch) round about 3 mm thick—prick lightly a few times with a fork so it blisters evenly without ballooning into a hollow ball. Heat 2–3 cm of neutral oil in a deep skillet to 175–180°C (350°F). Fry one round at a time for 35–45 seconds until puffed and pale golden, then gently fold in half with metal tongs and fry 30–40 seconds per side until deeply crisp and golden-brown. Drain upright on a wire rack.',
        durationMinutes: 10,
        temperature: '175–180°C / 350°F oil temperature',
        safetyNote: 'Keep handles turned inward and lower dough gently away from yourself to prevent hot oil splatters.',
        image: '/src/assets/images/chalupa_step_crispy_shells_1796965905372.jpg',
        imageAlt: 'Freshly fried golden-brown blistered chalupa shells resting upright on a wire rack beside rolled dough rounds',
        ingredientIds: ['frying-oil'],
      },
      {
        stepNumber: 6,
        phase: 'Assembly',
        title: 'Assemble & Serve Immediately',
        instruction:
          'Spoon a generous helping of warm, thick butter chicken into each crispy chalupa shell right before serving. Top with dry shredded iceberg lettuce, finely diced red onion, chopped fresh cilantro, a light drizzle of cream if desired, and a fresh squeeze of lime.',
        durationMinutes: 3,
        image: '/src/assets/images/chalupa_step_assemble_serve_1796965906678.jpg',
        imageAlt: 'Spooning creamy butter chicken into a crispy homemade chalupa shell with bowls of lettuce, red onion, cilantro, and lime wedges',
        ingredientIds: ['iceberg-lettuce', 'red-onion-topping', 'fresh-cilantro', 'lime-wedges'],
      },
    ],
    stepPhotos: [
      {
        src: '/src/assets/images/chalupa_step_butter_chicken_1796965908750.jpg',
        alt: 'Simmering charred spiced chicken pieces in velvety tomato butter makhani gravy with fresh cream',
        caption: 'Simmer the makhani gravy until glossy and thick so it coats the chicken without dripping.',
        stepRef: 'Step 4 — Thick Butter Chicken Filling',
      },
      {
        src: '/src/assets/images/chalupa_step_crispy_shells_1796965905372.jpg',
        alt: 'Golden puffed homemade chalupa shells draining crisp on a wire rack next to rolled dough discs',
        caption: 'Fold each blistered flatbread gently with tongs while frying and cool upright on a wire rack.',
        stepRef: 'Step 5 — Crispy Homemade Chalupa Shells',
      },
      {
        src: '/src/assets/images/chalupa_step_assemble_serve_1796965906678.jpg',
        alt: 'Assembling homemade Butter Chicken Chalupas with shredded lettuce, red onions, cilantro, and lime',
        caption: 'Fill the warm crisp shells right before serving and finish with dry crisp toppings.',
        stepRef: 'Step 6 — Assemble & Serve Immediately',
      },
    ],
    expertTips: [
      'Reduce the gravy thicker than regular butter chicken: if a spoon leaves a brief trail across the skillet bottom, the consistency is ideal for chalupa shells.',
      'Dock each rolled dough circle 5–6 times with a fork—this keeps the exterior blistered and crunchy without inflating into a puri that is hard to fold.',
      'Drain fried shells on a wire rack instead of flat on paper towels alone; trapped steam underneath softens the bottom curve.',
      'Pat washed lettuce completely dry in a clean kitchen towel so surface water never softens the crisp shell.',
      'When cooking for 8–20 people, keep fried shells warm and crisp on a sheet pan in a 100°C (210°F) oven for up to 20 minutes while finishing the last batch.',
    ],
    commonMistakes: [
      {
        mistake: 'Watery butter chicken sauce soaking through the shell',
        fix: 'Simmer the tomato gravy uncovered for an extra 3–4 minutes before folding in cream so excess moisture evaporates.',
      },
      {
        mistake: 'Oil too cool when frying chalupa dough',
        fix: 'Test with a tiny pinch of dough first—it should sizzle and rise to the surface within 2 seconds (175–180°C / 350°F). Cool oil makes shells heavy and greasy.',
      },
      {
        mistake: 'Filling chalupas too far ahead of mealtime',
        fix: 'Keep the filling and shells separate until guests are seated, then assemble to order in 2 minutes.',
      },
      {
        mistake: 'Overcrowding the skillet when scaling up chicken',
        fix: 'For 6+ servings, sear the marinated chicken in 2–3 batches so it browns cleanly instead of releasing liquid.',
      },
    ],
    storageInstructions: [
      'Store leftover butter chicken filling separately from the chalupa shells and fresh garnishes.',
      'Refrigerate cooled butter chicken in an airtight container for up to 3 days (or freeze for up to 2 months).',
      'Keep leftover unfried dough wrapped tightly in the refrigerator for up to 24 hours; let it come to room temperature for 15 minutes before rolling.',
      'Store cooled, unfilled fried chalupa shells in an airtight container lined with a dry paper towel at room temperature for up to 2 days.',
    ],
    reheatingInstructions: [
      'Reheat butter chicken filling gently in a covered skillet over medium-low heat with 1–2 tbsp water or milk until steaming hot throughout (74°C / 165°F).',
      'Re-crisp cooled chalupa shells in an air fryer at 180°C (355°F) for 2–3 minutes or in a 190°C (375°F) oven for 4–5 minutes. Avoid microwaving the shells, as steam turns them chewy.',
      'Assemble with fresh shredded lettuce, red onion, and cilantro only after both shell and filling are hot.',
    ],
    faqs: [
      {
        question: 'What is a Butter Chicken Chalupa?',
        answer:
          'A Butter Chicken Chalupa is an Indian-Mexican fusion dish made by filling a freshly fried, puffed, crispy flatbread shell (chalupa) with thick, creamy spiced butter chicken (murgh makhani) and crisp toppings like shredded lettuce, red onion, cilantro, and lime.',
      },
      {
        question: 'Can I make the butter chicken filling ahead of time?',
        answer:
          'Yes. The butter chicken filling actually deepens in flavour when made up to 24 hours ahead. Cool it completely, refrigerate in an airtight container, and reheat gently on the stovetop right before frying or crisping the chalupa shells.',
      },
      {
        question: 'How do I keep the chalupa shell crispy?',
        answer:
          'Fry at 175–180°C (350°F), cool shells upright on a wire rack so steam escapes, simmer the butter chicken until thick rather than soupy, pat lettuce completely dry, and assemble right before eating.',
      },
      {
        question: 'Can I make this recipe less spicy?',
        answer:
          'Yes. Use sweet paprika or mild Kashmiri chilli powder and reduce the quantity by half. The yogurt, butter, and cream naturally mellow the spices, making this very family-friendly.',
      },
      {
        question: 'What can I use instead of fresh cream?',
        answer:
          'Blend 35 g of soaked raw cashews with 45 ml warm water until silky smooth for a dairy-light substitute, or use full-fat coconut milk or evaporated milk in equal measure.',
      },
      {
        question: 'How do I store leftover filling?',
        answer:
          'Transfer cooled butter chicken into an airtight container and store in the fridge for up to 3 days or freeze for up to 2 months. Always keep it separate from the fried shells.',
      },
      {
        question: 'How do I reheat the filling and shells?',
        answer:
          'Warm the butter chicken on the stovetop over medium-low heat with a splash of water until hot (74°C / 165°F). Re-crisp empty shells in an oven at 190°C for 4–5 minutes or an air fryer at 180°C for 2–3 minutes.',
      },
      {
        question: 'Can I adjust the recipe for 2 or 10 people?',
        answer:
          'Yes. Use the Smart Serving Size Calculator right above the ingredient list to pick 2, 10, or any custom serving count from 1 to 100. Every scalable ingredient, nutrition total, and shopping list item updates automatically—just remember to sear chicken and fry shells in batches for larger groups.',
      },
    ],
    relatedRecipeSlugs: [],
    relatedToolSlugs: [
      'recipe-scaler',
      'cups-to-grams-converter',
      'grocery-list-generator',
      'cooking-timer',
    ],
    relatedArticleSlugs: [
      'how-to-scale-a-recipe-for-more-servings',
      'how-to-store-food-safely',
      'how-to-calculate-recipe-costs',
    ],
    publishedDate: '2026-12-10',
    updatedDate: '2026-12-10',
    keywords: [
      'Butter Chicken Chalupa Recipe',
      'Homemade Crispy Chicken Chalupa',
      'Indian Mexican Fusion Recipe',
      'Butter Chicken Tacos',
      'Homemade Chalupa Shells',
      'Smart Recipe Calculator',
    ],
    nutritionDisclaimer:
      'Nutrition values are estimated from USDA FoodData Central per-100g ingredient reference data (including estimated ~4 g frying oil absorbed per chalupa shell). Actual nutrition varies with chicken cut, dairy fat percentage, ingredient brands, and serving portions.',
  },
];

export const RECIPE_BY_SLUG: Record<string, RecipeDefinition> = Object.fromEntries(
  RECIPES.map((r) => [r.slug, r])
);
