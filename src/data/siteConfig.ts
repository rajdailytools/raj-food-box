export const SITE_CONFIG = {
  brandName: 'RajFoodBox',
  domain: 'https://rajfoodbox.online',
  owner: 'Raj Singh Sengar',
  network: 'RajToolBox Network',
  email: 'rajfoodboxofficial@gmail.com',
  tagline: 'Cook Smarter. Plan Better. Eat Happier.',
  description:
    'Useful online cooking calculators, recipe tools, meal planners and kitchen utilities for everyday cooking.',
  images: {
    heroWorkspace: '/src/assets/images/hero_kitchen_workspace_1796879246034.jpg',
    bakingStudio: '/src/assets/images/baking_measurement_studio_1796879227031.jpg',
    mealPrep: '/src/assets/images/meal_prep_containers_1796879228073.jpg',
    utensilsSpices: '/src/assets/images/cooking_utensils_spices_1796879230721.jpg',
  },
} as const;

export interface CategoryDef {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  iconName: string;
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'recipe-calculators',
    slug: 'recipe-calculators',
    name: 'Recipe Calculators',
    shortLabel: 'RECIPE',
    description: 'Scale recipes, adjust serving sizes, and calculate exact ingredient quantities for any batch.',
    iconName: 'Utensils',
  },
  {
    id: 'cooking-converters',
    slug: 'cooking-converters',
    name: 'Cooking Converters',
    shortLabel: 'CONVERTER',
    description: 'Convert cups, grams, millilitres, spoons, kitchen units, and oven temperatures accurately.',
    iconName: 'Scale',
  },
  {
    id: 'baking-tools',
    slug: 'baking-tools',
    name: 'Baking Tools',
    shortLabel: 'BAKING',
    description: 'Calculate baker’s percentages, scale dough batches, and convert dry baking ingredients by weight.',
    iconName: 'Croissant',
  },
  {
    id: 'meal-planning',
    slug: 'meal-planning',
    name: 'Meal Planning',
    shortLabel: 'MEAL PLAN',
    description: 'Organize daily and seven-day family meal schedules across breakfast, lunch, dinner, and snacks.',
    iconName: 'CalendarDays',
  },
  {
    id: 'grocery-planning',
    slug: 'grocery-planning',
    name: 'Grocery Planning',
    shortLabel: 'GROCERY',
    description: 'Build categorized shopping checklists from your recipes or meal plans with copy and export options.',
    iconName: 'ShoppingBasket',
  },
  {
    id: 'food-cost-calculators',
    slug: 'food-cost-calculators',
    name: 'Food Cost Calculators',
    shortLabel: 'FOOD COST',
    description: 'Estimate ingredient expenses, total recipe costs, and cost per serving for home or catering budgets.',
    iconName: 'Receipt',
  },
  {
    id: 'kitchen-utilities',
    slug: 'kitchen-utilities',
    name: 'Kitchen Utilities',
    shortLabel: 'KITCHEN',
    description: 'Manage multiple cooking timers, estimate cooking durations, and plan configurable food portions.',
    iconName: 'Timer',
  },
  {
    id: 'food-nutrition-calculators',
    slug: 'food-nutrition-calculators',
    name: 'Food Nutrition Calculators',
    shortLabel: 'NUTRITION',
    description: 'Estimate calories, protein, carbohydrates, fat, and fibre using verified reference ingredient data.',
    iconName: 'Apple',
  },
];

export const CATEGORY_MAP: Record<string, CategoryDef> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);
