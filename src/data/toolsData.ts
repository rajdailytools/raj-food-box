import type { FaqItem } from '../components/SeoHead';

export interface ToolDefinition {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  categoryId: string;
  iconName: string;
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  seoTitle: string;
  seoDescription: string;
  howToUse: string[];
  examples: { title: string; input: string; output: string }[];
  seoSections: { heading: string; body: string }[];
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}

export const TOOLS: ToolDefinition[] = [
  {
    id: 'recipe-ingredient-calculator',
    slug: 'recipe-ingredient-calculator',
    name: 'Recipe Ingredient Calculator',
    shortDescription: 'Calculate exact ingredient quantities based on your original and desired number of servings.',
    categoryId: 'recipe-calculators',
    iconName: 'Utensils',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Recipe Ingredient Calculator – Scale Ingredients by Servings | RajFoodBox',
    seoDescription: 'Calculate exact recipe ingredient quantities when changing serving sizes. Add ingredients, set original and target servings, and copy scaled amounts instantly.',
    howToUse: [
      'Enter the original serving yield stated in your recipe (for example, 4 servings).',
      'Set your desired target serving size (for example, 6 or 10 servings).',
      'Add each ingredient name, quantity, and unit, or edit the preloaded example recipe.',
      'Review the automatically calculated ingredient quantities in both decimal and kitchen fraction format, then copy or reset as needed.',
    ],
    examples: [
      { title: 'Doubling a Pasta Sauce', input: 'Original: 4 servings → Target: 8 servings (2 cups crushed tomatoes, 1.5 tbsp olive oil)', output: '4 cups crushed tomatoes, 3 tbsp olive oil (2× scale factor)' },
      { title: 'Cooking for Two', input: 'Original: 6 servings → Target: 2 servings (3 cups vegetable broth, 1.5 cups rice)', output: '1 cup vegetable broth, 1/2 cup rice (0.33× scale factor)' },
    ],
    seoSections: [
      {
        heading: 'Why Accurate Ingredient Calculation Matters',
        body: 'Manually multiplying fractions like 3/4 cup or 1 1/3 teaspoons while prepping dinner frequently leads to seasoning mistakes or unbalanced textures. A dedicated recipe ingredient calculator applies a consistent mathematical ratio across every row simultaneously so flavours stay faithful to the original dish.',
      },
      {
        heading: 'Practical Tips When Adjusting Large Batches',
        body: 'While base ingredients such as flour, grains, vegetables, and liquids scale linearly, strong seasonings such as cayenne pepper, salt, garlic, and chemical leaveners often benefit from tasting as you go when scaling above 3×. Start at roughly 80% of the scaled seasoning amount and adjust before serving.',
      },
    ],
    faqs: [
      { question: 'How does the recipe ingredient calculator compute new amounts?', answer: 'It divides your desired servings by the original servings to determine a scale multiplier, then multiplies every ingredient quantity by that ratio.' },
      { question: 'Can I view results as cooking fractions?', answer: 'Yes. The calculator displays clean decimal values alongside nearest practical kitchen fractions such as 1/4, 1/3, 1/2, and 3/4.' },
      { question: 'Are my recipes saved or uploaded to a server?', answer: 'No. All calculations happen privately in your browser without sending personal data anywhere.' },
    ],
    relatedToolSlugs: ['recipe-serving-size-converter', 'recipe-scaler', 'cups-to-grams-converter', 'recipe-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-recipe-ingredient-quantities', 'how-to-scale-a-recipe-for-more-servings'],
  },
  {
    id: 'recipe-serving-size-converter',
    slug: 'recipe-serving-size-converter',
    name: 'Recipe Serving Size Converter',
    shortDescription: 'Quickly convert single or multi-ingredient recipe quantities for any target number of servings.',
    categoryId: 'recipe-calculators',
    iconName: 'Users',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Recipe Serving Size Converter – Adjust Any Dish Yield | RajFoodBox',
    seoDescription: 'Convert recipe quantities smoothly between different serving counts. Includes preset everyday dishes, instant multiplier display, and clean kitchen fractions.',
    howToUse: [
      'Choose a quick preset recipe or enter your own serving counts.',
      'Adjust the Original Servings and New Servings sliders or numeric fields.',
      'Use the quick single-ingredient converter or edit the full dish table to see every converted measurement immediately.',
      'Copy the converted serving breakdown to your clipboard for kitchen prep.',
    ],
    examples: [
      { title: 'Family Dinner Adjustment', input: 'Original 4 servings → New 7 servings (1.75×)', output: '400 g pasta becomes 700 g pasta; 2 tbsp oil becomes 3 1/2 tbsp oil' },
      { title: 'Single Portion Lunch', input: 'Original 4 servings → New 1 serving (0.25×)', output: '2 cups cooked quinoa becomes 1/2 cup cooked quinoa' },
    ],
    seoSections: [
      {
        heading: 'Adapting Cookbook Yields to Real Households',
        body: 'Most published recipes assume four or six diners, yet solo cooks, couples, and dinner hosts rarely match those exact counts. Converting serving sizes before shopping prevents wasted produce and guarantees enough portions at the table.',
      },
      {
        heading: 'Handling Indivisible Items Like Eggs',
        body: 'When converting serving sizes produces a fractional egg such as 1.5 eggs, whisk two eggs together in a small bowl and measure roughly three-quarters of the beaten mixture (about 3 tablespoons equals half a large egg), or round to the nearest whole egg in forgiving savoury dishes.',
      },
    ],
    faqs: [
      { question: 'What is the difference between this tool and Recipe Scaler?', answer: 'The Serving Size Converter focuses on translating recipes between guest counts with quick single-item and preset dish views, while the Recipe Scaler lets you apply custom multipliers or paste multi-line ingredient lists.' },
      { question: 'Does cooking time double when I double servings?', answer: 'Usually no. Larger pots take slightly longer to come to temperature, and thicker casseroles need extra oven time, so always check doneness visually or with a thermometer.' },
    ],
    relatedToolSlugs: ['recipe-ingredient-calculator', 'recipe-scaler', 'food-portion-calculator', 'grocery-list-generator'],
    relatedArticleSlugs: ['how-to-scale-a-recipe-for-more-servings', 'how-to-estimate-food-portions'],
  },
  {
    id: 'cooking-measurement-converter',
    slug: 'cooking-measurement-converter',
    name: 'Cooking Measurement Converter',
    shortDescription: 'Convert teaspoons, tablespoons, cups, millilitres, litres, and fluid ounces with clear volume guidance.',
    categoryId: 'cooking-converters',
    iconName: 'Beaker',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Cooking Measurement Converter – Tsp, Tbsp, Cups, mL & L | RajFoodBox',
    seoDescription: 'Convert common liquid and dry volume cooking measurements including teaspoons, tablespoons, US cups, metric cups, millilitres, litres, and fluid ounces.',
    howToUse: [
      'Enter the numeric quantity you want to convert.',
      'Select the starting volume unit (such as Teaspoon, Tablespoon, US Cup, mL, L, or Fluid Ounce).',
      'Select your target unit to see the exact conversion and a complete cross-unit reference table.',
      'Use our Cups to Grams tool whenever you need to convert between volume and weight.',
    ],
    examples: [
      { title: 'Tablespoons to Millilitres', input: '4 US tablespoons', output: '59.15 mL (1/4 US cup or 2 fl oz)' },
      { title: 'Cups to Litres', input: '2.5 US cups', output: '591.47 mL (0.59 L)' },
    ],
    seoSections: [
      {
        heading: 'Volume vs. Weight in Cooking Measurements',
        body: 'Teaspoons, tablespoons, cups, millilitres, litres, and fluid ounces all measure physical volume (how much space an ingredient occupies). Grams, ounces, and pounds measure weight (mass). Volume-to-volume conversions are exact mathematical constants, whereas converting volume to weight requires knowing the specific ingredient density.',
      },
      {
        heading: 'US Customary Cup vs. Metric Cup',
        body: 'A US customary cup equals 236.588 mL (16 US tablespoons), while a metric cup used in Australia, New Zealand, and parts of Canada equals exactly 250 mL. Selecting the right cup standard avoids subtle liquid-to-dry imbalances in baking.',
      },
    ],
    faqs: [
      { question: 'How many teaspoons are in a tablespoon?', answer: 'There are exactly 3 teaspoons in 1 US tablespoon (and 16 tablespoons in 1 US cup).' },
      { question: 'Why does this converter separate volume from grams?', answer: 'Because 1 cup of water weighs ~237 g while 1 cup of all-purpose flour weighs ~120 g. Volume cannot be converted to weight accurately without choosing the ingredient.' },
    ],
    relatedToolSlugs: ['cups-to-grams-converter', 'grams-to-cups-converter', 'kitchen-unit-converter', 'baking-ingredient-calculator'],
    relatedArticleSlugs: ['complete-guide-to-cooking-measurements', 'common-cooking-conversion-mistakes'],
  },
  {
    id: 'cups-to-grams-converter',
    slug: 'cups-to-grams-converter',
    name: 'Cups to Grams Converter',
    shortDescription: 'Convert cups into grams accurately using ingredient-specific culinary density values.',
    categoryId: 'cooking-converters',
    iconName: 'Scale',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Cups to Grams Converter – Ingredient-Specific Weight Chart | RajFoodBox',
    seoDescription: 'Convert cups to grams accurately for flour, sugar, butter, rice, oats, milk, honey, and 30+ ingredients using ingredient-specific density data.',
    howToUse: [
      'Select your exact ingredient from the categorized ingredient selector (such as All-Purpose Flour, Brown Sugar, or Butter).',
      'Enter the amount in US cups or click a quick fraction button (1/4, 1/3, 1/2, 3/4, 1, 2 cups).',
      'View the approximate weight in grams, ounces, and kilograms along with ingredient packing notes.',
      'Copy the result or browse the quick cup-to-gram reference chart below the calculator.',
    ],
    examples: [
      { title: 'All-Purpose Flour', input: '2 cups All-Purpose Flour (spooned & leveled)', output: '≈ 240 g (8.47 oz)' },
      { title: 'Granulated Sugar vs. Honey', input: '1 cup Granulated Sugar vs. 1 cup Honey', output: 'Sugar ≈ 200 g; Honey ≈ 340 g' },
    ],
    seoSections: [
      {
        heading: 'Why Every Ingredient Has a Different Gram Weight Per Cup',
        body: 'A cup measures space, not mass. Light, aerated powders such as cocoa powder (~85 g/cup) or sifted flour (~120 g/cup) weigh far less than dense crystals like granulated sugar (~200 g/cup) or heavy viscous liquids like honey (~340 g/cup). Using a single generic multiplier introduces major baking errors.',
      },
      {
        heading: 'Spooned-and-Leveled vs. Scooped Flour',
        body: 'How you fill a measuring cup changes its weight by up to 25%. Our flour conversions follow the standard culinary "spoon into the cup and level with a knife" method (~120 g per US cup of all-purpose flour).',
      },
    ],
    faqs: [
      { question: 'Are cups-to-grams conversions exact?', answer: 'They are reliable culinary approximations based on standard density charts. Humidity, brand grind, and packing method can shift dry ingredient weights by 5–15%.' },
      { question: 'How many grams is 1 cup of butter?', answer: '1 US cup of unsalted butter equals approximately 227 grams (2 standard US sticks or 8 ounces).' },
    ],
    relatedToolSlugs: ['grams-to-cups-converter', 'baking-ingredient-calculator', 'cooking-measurement-converter', 'kitchen-unit-converter'],
    relatedArticleSlugs: ['cups-to-grams-conversion-guide', 'baking-measurements-explained'],
  },
  {
    id: 'grams-to-cups-converter',
    slug: 'grams-to-cups-converter',
    name: 'Grams to Cups Converter',
    shortDescription: 'Convert grams into US cups and tablespoons using ingredient-specific density data.',
    categoryId: 'cooking-converters',
    iconName: 'ArrowLeftRight',
    featured: false,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Grams to Cups Converter – Accurate Kitchen Weight to Volume | RajFoodBox',
    seoDescription: 'Convert grams to cups for flour, sugar, oats, butter, oil, rice, and more using ingredient-specific density values with practical kitchen fractions.',
    howToUse: [
      'Pick the specific ingredient you are measuring from the dropdown list.',
      'Enter the weight in grams (for example, 250 g or 100 g).',
      'Read the approximate equivalent in decimal cups, nearest kitchen cup fraction, tablespoons, and millilitres.',
    ],
    examples: [
      { title: 'Baking Flour', input: '180 g All-Purpose Flour', output: '≈ 1.5 cups (1 1/2 cups)' },
      { title: 'Rolled Oats', input: '100 g Rolled Oats', output: '≈ 1.11 cups (1 cup + 1.8 tbsp)' },
    ],
    seoSections: [
      {
        heading: 'Translating European and Metric Recipes to Cups',
        body: 'International baking recipes often list flour, butter, and sugar exclusively in grams. When you do not have a digital kitchen scale handy, converting each gram value using its ingredient density gives you clean cup and tablespoon measurements.',
      },
    ],
    faqs: [
      { question: 'How many cups is 100 grams of flour?', answer: '100 grams of spooned and leveled all-purpose flour is approximately 0.83 US cups (about 3/4 cup plus 1 1/3 tablespoons).' },
      { question: 'How many cups is 200 grams of white sugar?', answer: '200 grams of standard granulated white sugar equals approximately 1 US cup.' },
    ],
    relatedToolSlugs: ['cups-to-grams-converter', 'baking-ingredient-calculator', 'cooking-measurement-converter', 'kitchen-unit-converter'],
    relatedArticleSlugs: ['grams-to-cups-conversion-guide', 'how-to-convert-baking-ingredients'],
  },
  {
    id: 'temperature-cooking-converter',
    slug: 'temperature-cooking-converter',
    name: 'Temperature Cooking Converter',
    shortDescription: 'Convert oven and cooking temperatures between Celsius, Fahrenheit, Kelvin, and Gas Marks.',
    categoryId: 'cooking-converters',
    iconName: 'Thermometer',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Cooking Temperature Converter – Celsius, Fahrenheit & Oven Chart | RajFoodBox',
    seoDescription: 'Convert oven and cooking temperatures between Celsius (°C), Fahrenheit (°F), and Kelvin (K) with fan/convection guidance and Gas Mark reference table.',
    howToUse: [
      'Enter a temperature value in Celsius, Fahrenheit, or Kelvin.',
      'Select the input unit or click any common oven preset (180°C / 350°F, 200°C / 400°F, etc.).',
      'Check the instant converted outputs, fan-forced oven adjustment note, and full oven heat guide below.',
    ],
    examples: [
      { title: 'Standard Baking Oven', input: '180 °C', output: '356 °F (typically rounded to 350 °F on US dials) • Gas Mark 4' },
      { title: 'High-Heat Roasting', input: '425 °F', output: '218.3 °C (set to 220 °C) • Gas Mark 7' },
    ],
    seoSections: [
      {
        heading: 'Conventional vs. Fan / Convection Oven Adjustment',
        body: 'Convection (fan-assisted) ovens circulate hot air around pans, transferring heat faster than conventional static ovens. A standard culinary rule is to reduce the recipe temperature by 20°C (or 25°F) when switching from a conventional setting to a fan setting, and check baked goods a few minutes early.',
      },
    ],
    faqs: [
      { question: 'What is 180°C in Fahrenheit for baking?', answer: '180°C equals exactly 356°F; in everyday baking, 180°C is treated as the standard equivalent of a 350°F moderate oven.' },
      { question: 'Why is Kelvin included?', answer: 'Kelvin is helpful for food science, sugar syrup crystallization experiments, and laboratory culinary calculations.' },
    ],
    relatedToolSlugs: ['kitchen-unit-converter', 'cooking-time-calculator', 'baking-ingredient-calculator', 'cooking-timer'],
    relatedArticleSlugs: ['cooking-temperature-conversion-guide', 'celsius-vs-fahrenheit-in-cooking'],
  },
  {
    id: 'cooking-time-calculator',
    slug: 'cooking-time-calculator',
    name: 'Cooking Time Calculator',
    shortDescription: 'Estimate approximate cooking durations by food item, quantity, and cooking method.',
    categoryId: 'kitchen-utilities',
    iconName: 'Clock',
    featured: false,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Cooking Time Calculator – Approximate Kitchen Duration Estimator | RajFoodBox',
    seoDescription: 'Estimate approximate cooking times based on food type, quantity, and method (oven, stovetop, air fryer, pressure cooker, slow cooker) with food safety reminders.',
    howToUse: [
      'Select a food category and specific food item.',
      'Choose your cooking method (Oven Roast, Stovetop, Air Fryer, Pressure Cooker, or Slow Cooker).',
      'Enter the weight, thickness, or batch quantity to view an approximate time range and recommended temperature.',
      'Always verify doneness with a food thermometer or texture test, as actual times vary by appliance.',
    ],
    examples: [
      { title: 'Whole Roasted Chicken', input: '1.8 kg Whole Chicken • Oven Roast', output: 'Approx. 82–102 minutes at 190°C / 375°F (+ 15 min rest)' },
      { title: 'Air Fryer Potatoes', input: '500 g Diced Potatoes • Air Fryer', output: 'Approx. 17–21 minutes at 200°C / 400°F' },
    ],
    seoSections: [
      {
        heading: 'Why Cooking Times Are Always Estimates',
        body: 'Two identical recipes can finish 10 minutes apart depending on starting fridge temperature, pan material (dark cast iron vs. shiny aluminum), cut thickness, oven calibration, and altitude. Treat every calculated duration as a planning guide and check early.',
      },
    ],
    faqs: [
      { question: 'Are these cooking times guaranteed to make meat safe?', answer: 'No. All outputs are approximate planning estimates. Always confirm poultry reaches 74°C (165°F) and fish reaches 63°C (145°F) with a probe thermometer.' },
      { question: 'Can I send the estimated time straight to a timer?', answer: 'Yes! Click the link to open the RajFoodBox Cooking Timer and start a live countdown with an alarm.' },
    ],
    relatedToolSlugs: ['cooking-timer', 'temperature-cooking-converter', 'food-portion-calculator', 'meal-planner'],
    relatedArticleSlugs: ['cooking-timer-guide', 'cooking-tips-for-beginners'],
  },
  {
    id: 'food-cost-calculator',
    slug: 'food-cost-calculator',
    name: 'Food Cost Calculator',
    shortDescription: 'Calculate exact ingredient usage expenses from package prices, quantities used, and trim waste.',
    categoryId: 'food-cost-calculators',
    iconName: 'Coins',
    featured: false,
    popular: false,
    recentlyAdded: true,
    seoTitle: 'Food Cost Calculator – Ingredient Unit Price & Usage Expense | RajFoodBox',
    seoDescription: 'Calculate the true cost of ingredients used in cooking from store package price, package size, quantity used, and optional trim/prep waste percentage.',
    howToUse: [
      'Choose your preferred currency symbol (USD $, INR ₹, EUR €, GBP £).',
      'Enter the store package price and total package size (for example, $4.50 for 1000 g).',
      'Enter the quantity used in your meal and optional trim/peel waste percentage (such as 10% for peeled vegetables).',
      'Add multiple items to calculate your combined food cost breakdown.',
    ],
    examples: [
      { title: 'Olive Oil Usage Cost', input: '$12.00 per 750 mL bottle • 45 mL used', output: 'Usage Cost: $0.72 ($0.016 per mL)' },
      { title: 'Peeled Potatoes with 12% Waste', input: '$3.00 per 1000 g bag • 500 g edible needed • 12% peel waste', output: 'Effective Gross Qty: 568.18 g • Cost: $1.70' },
    ],
    seoSections: [
      {
        heading: 'Accounting for Trim Loss and Yield Percentage',
        body: 'Raw produce and meats lose weight during peeling, coring, and trimming. Including a realistic waste percentage reveals the true usable cost per edible gram—essential for grocery budgeting and small catering kitchens.',
      },
    ],
    faqs: [
      { question: 'How is unit cost calculated?', answer: 'Unit cost equals Package Price divided by Total Package Quantity. Used cost multiplies that unit rate by the quantity consumed (adjusted for waste if specified).' },
    ],
    relatedToolSlugs: ['recipe-cost-calculator', 'grocery-list-generator', 'weekly-meal-planner', 'food-portion-calculator'],
    relatedArticleSlugs: ['food-cost-per-serving-explained', 'how-to-calculate-recipe-costs'],
  },
  {
    id: 'recipe-cost-calculator',
    slug: 'recipe-cost-calculator',
    name: 'Recipe Cost Calculator',
    shortDescription: 'Calculate total recipe cost, cost per serving, and ingredient-by-ingredient expense share.',
    categoryId: 'food-cost-calculators',
    iconName: 'Receipt',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Recipe Cost Calculator – Total Cost & Cost Per Serving | RajFoodBox',
    seoDescription: 'Calculate total recipe cost, cost per serving, ingredient expense share, and target menu pricing for home budgeting, baking businesses, and catering.',
    howToUse: [
      'Enter your recipe name, total servings yielded, and currency symbol.',
      'For each ingredient, input the purchase price, purchase size, and amount used in the recipe (same unit).',
      'Review the live total recipe cost, cost per serving, most expensive ingredient, and optional catering markup estimate.',
      'Copy the cost summary report for budgeting or menu planning.',
    ],
    examples: [
      { title: 'Homemade Vegetable Curry (4 servings)', input: '6 ingredients totaling $8.60', output: '$2.15 per serving • Suggested 30% food-cost menu price: $7.17' },
    ],
    seoSections: [
      {
        heading: 'Understanding Cost Per Serving for Home & Food Businesses',
        body: 'Knowing your cost per serving helps families compare home-cooked meals against takeout and helps home bakers or cafes price items sustainably. Industry kitchens commonly target a 25%–35% food cost percentage to cover packaging, utilities, and labour.',
      },
    ],
    faqs: [
      { question: 'Must package size and used amount share the same unit?', answer: 'Yes, for exact math enter both in grams, millilitres, or pieces (for example, 1000 g bought and 250 g used). You can use our Kitchen Unit Converter first if units differ.' },
    ],
    relatedToolSlugs: ['food-cost-calculator', 'recipe-ingredient-calculator', 'grocery-list-generator', 'baking-ingredient-calculator'],
    relatedArticleSlugs: ['how-to-calculate-recipe-costs', 'food-cost-per-serving-explained'],
  },
  {
    id: 'meal-planner',
    slug: 'meal-planner',
    name: 'Meal Planner',
    shortDescription: 'Plan a complete daily menu with editable breakfast, lunch, dinner, snacks, and ingredients.',
    categoryId: 'meal-planning',
    iconName: 'ClipboardList',
    featured: false,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Daily Meal Planner – Organize Meals & Ingredients Online | RajFoodBox',
    seoDescription: 'Create a structured daily meal plan with editable meals, serving counts, prep notes, and ingredients. Automatically saves in your browser and exports to your grocery list.',
    howToUse: [
      'Select or label the day you are planning.',
      'Edit meal names, prep notes, and comma-separated ingredients for Breakfast, Lunch, Dinner, and Snacks.',
      'Add extra snack or beverage slots if needed; your plan saves automatically to browser storage.',
      'Click "Send to Grocery List" to transfer all planned ingredients directly into the Grocery List Generator.',
    ],
    examples: [
      { title: 'Balanced Weekday Plan', input: 'Oatmeal with berries • Quinoa chickpea bowl • Lentil vegetable soup • Apple & almonds', output: 'Organized 4-meal schedule + 12 consolidated grocery ingredients' },
    ],
    seoSections: [
      {
        heading: 'Why Daily Meal Planning Saves Time and Reduces Waste',
        body: 'Deciding what to cook at 6 PM when hungry often triggers impulse orders or forgotten produce in the crisper drawer. Spending five minutes mapping out breakfast, lunch, dinner, and snacks lets you prep overlapping ingredients once.',
      },
    ],
    faqs: [
      { question: 'Where is my meal plan stored?', answer: 'Your meal plan is saved locally in your browser via localStorage so it stays available when you revisit on the same device without needing an account.' },
    ],
    relatedToolSlugs: ['weekly-meal-planner', 'grocery-list-generator', 'recipe-nutrition-calculator', 'food-portion-calculator'],
    relatedArticleSlugs: ['how-to-plan-breakfast-lunch-and-dinner', 'meal-preparation-for-beginners'],
  },
  {
    id: 'weekly-meal-planner',
    slug: 'weekly-meal-planner',
    name: 'Weekly Meal Planner',
    shortDescription: 'Build a full 7-day meal schedule across breakfast, lunch, dinner, and snacks with grocery export.',
    categoryId: 'meal-planning',
    iconName: 'CalendarDays',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Weekly Meal Planner – Free 7-Day Family Meal Schedule | RajFoodBox',
    seoDescription: 'Plan all seven days of meals across breakfast, lunch, dinner, and snacks. Save locally in your browser, load balanced templates, copy text, or send ingredients to a grocery list.',
    howToUse: [
      'Switch between Monday through Sunday or view the full 7-day overview grid.',
      'Type your dish name and key ingredients into Breakfast, Lunch, Dinner, and Snack slots.',
      'Use "Load Balanced Sample Week" for instant inspiration or start from a clean slate.',
      'Copy the full weekly menu or click "Export Ingredients to Grocery List" in one click.',
    ],
    examples: [
      { title: '7-Day Family Rotation', input: '28 meal slots across Mon–Sun with shared staples (rice, spinach, tomatoes, oats)', output: 'Printable weekly menu + ready-to-shop grocery checklist' },
    ],
    seoSections: [
      {
        heading: 'Designing a Stress-Free Weekly Menu',
        body: 'A realistic weekly plan reuses perishable ingredients across two or three meals—for instance, roasting a double tray of sweet potatoes on Monday for Tuesday lunch bowls. Grouping similar prep tasks keeps weeknight cooking under 30 minutes.',
      },
    ],
    faqs: [
      { question: 'Can I print or share my weekly meal plan?', answer: 'Yes. Use the Copy Plan button to paste it into WhatsApp, Notes, or email, or use your browser print option for a clean fridge sheet.' },
    ],
    relatedToolSlugs: ['meal-planner', 'grocery-list-generator', 'food-cost-calculator', 'recipe-cost-calculator'],
    relatedArticleSlugs: ['weekly-meal-planning-guide', 'how-to-plan-family-meals', 'how-to-reduce-food-waste-at-home'],
  },
  {
    id: 'grocery-list-generator',
    slug: 'grocery-list-generator',
    name: 'Grocery List Generator',
    shortDescription: 'Create categorized shopping checklists from manual items or your meal plans with export options.',
    categoryId: 'grocery-planning',
    iconName: 'ShoppingBasket',
    featured: true,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Grocery List Generator – Categorized Shopping Checklist | RajFoodBox',
    seoDescription: 'Generate an organized grocery shopping list with quantities, units, aisle categories, purchased checkboxes, meal-plan import, copy, and TXT/CSV export.',
    howToUse: [
      'Add ingredients manually with quantity, unit, and store aisle category (Produce, Dairy, Grains, Proteins, Spices, Pantry).',
      'Or click "Import from Meal Plans" to pull ingredients saved in your Daily or Weekly Meal Planner.',
      'Check off items as you shop, filter by aisle or remaining items, and copy or export your list as TXT or CSV.',
    ],
    examples: [
      { title: 'Aisle-Grouped Shopping Trip', input: '14 ingredients across Produce, Dairy, and Pantry', output: 'Sorted checklist with remaining count and one-click CSV/text export' },
    ],
    seoSections: [
      {
        heading: 'Grouping Groceries by Store Aisle Saves Time',
        body: 'Randomly ordered shopping notes force you to backtrack across supermarket aisles and increase impulse buys. Sorting items into Produce, Dairy, Proteins, Pantry, and Spices lets you sweep through the store efficiently and stick to your budget.',
      },
    ],
    faqs: [
      { question: 'Does my grocery list persist if I refresh the page?', answer: 'Yes, items and purchased checkmarks are saved automatically in your browser localStorage.' },
    ],
    relatedToolSlugs: ['weekly-meal-planner', 'meal-planner', 'food-cost-calculator', 'recipe-ingredient-calculator'],
    relatedArticleSlugs: ['how-to-create-a-grocery-shopping-list', 'how-to-reduce-food-waste-at-home'],
  },
  {
    id: 'recipe-scaler',
    slug: 'recipe-scaler',
    name: 'Recipe Scaler',
    shortDescription: 'Scale any ingredient list up or down using custom multipliers (0.25× to 10×) with fraction math.',
    categoryId: 'recipe-calculators',
    iconName: 'Sliders',
    featured: false,
    popular: true,
    recentlyAdded: true,
    seoTitle: 'Recipe Scaler – Multiply or Halve Ingredient Lists Online | RajFoodBox',
    seoDescription: 'Scale recipe ingredients up or down by any multiplier (0.5×, 1.5×, 2×, 3× or custom). Paste text lists or edit rows for accurate fractional and decimal scaling.',
    howToUse: [
      'Choose a quick preset multiplier (0.5× Half, 1.5×, 2× Double, 3× Triple) or enter a custom scale factor.',
      'Edit the structured rows or paste a plain-text ingredient list (e.g. "2.5 cups flour") into the Quick Paste box.',
      'Copy the scaled ingredient list and review the baking/seasoning scaling advisory for large batches.',
    ],
    examples: [
      { title: 'Halving a Cookie Batch', input: '0.5× on 2 1/4 cups flour, 1 cup butter, 3/4 cup brown sugar', output: '1 1/8 cups flour, 1/2 cup butter, 3/8 cup brown sugar' },
    ],
    seoSections: [
      {
        heading: 'Scaling Savoury Dishes vs. Baked Goods',
        body: 'Soups, curries, stir-fries, and pasta dishes scale easily from half-batches to banquet trays. Baked goods rely on pan geometry and heat transfer; when doubling a cake batter, use two identical pans rather than one deep pan to avoid a raw center.',
      },
    ],
    faqs: [
      { question: 'Can I paste ingredients written with fractions like 1 1/2 cups?', answer: 'Yes. The quick parser recognizes whole numbers, decimals, simple fractions (3/4), and mixed fractions (1 1/2).' },
    ],
    relatedToolSlugs: ['recipe-ingredient-calculator', 'recipe-serving-size-converter', 'baking-ingredient-calculator', 'cups-to-grams-converter'],
    relatedArticleSlugs: ['how-to-scale-a-recipe-for-more-servings', 'how-to-calculate-recipe-ingredient-quantities'],
  },
  {
    id: 'kitchen-unit-converter',
    slug: 'kitchen-unit-converter',
    name: 'Kitchen Unit Converter',
    shortDescription: 'Convert kitchen weights, volumes, and temperatures in clearly separated, accurate tabs.',
    categoryId: 'cooking-converters',
    iconName: 'Ruler',
    featured: false,
    popular: false,
    recentlyAdded: true,
    seoTitle: 'Kitchen Unit Converter – Weight, Volume & Temperature | RajFoodBox',
    seoDescription: 'Convert everyday kitchen units accurately with logically separated Weight (g, kg, oz, lb), Volume (mL, L, tsp, tbsp, cup, fl oz), and Temperature (°C, °F, K) converters.',
    howToUse: [
      'Select the measurement type tab: Weight, Volume, or Temperature.',
      'Enter your value and choose the starting unit.',
      'Read all equivalent units instantly in the aligned conversion table and copy any value with one click.',
    ],
    examples: [
      { title: 'Weight Conversion', input: '1 lb (pound)', output: '453.59 g • 16 oz • 0.45 kg' },
      { title: 'Volume Conversion', input: '500 mL', output: '2.11 US cups • 2.00 metric cups • 16.91 fl oz' },
    ],
    seoSections: [
      {
        heading: 'Why Weight, Volume, and Temperature Stay Separate',
        body: 'Keeping mass (grams/ounces/pounds), volume (millilitres/cups/spoons), and temperature (°C/°F) in distinct tabs prevents the classic kitchen blunder of confusing fluid ounces (volume) with dry ounces (weight).',
      },
    ],
    faqs: [
      { question: 'Is 1 fluid ounce the same as 1 ounce by weight?', answer: 'Only for water (approximately). Fluid ounces measure volume (~29.57 mL), while avoirdupois ounces measure weight (~28.35 g).' },
    ],
    relatedToolSlugs: ['cooking-measurement-converter', 'cups-to-grams-converter', 'temperature-cooking-converter', 'grams-to-cups-converter'],
    relatedArticleSlugs: ['complete-guide-to-cooking-measurements', 'kitchen-measurement-tools-and-their-uses'],
  },
  {
    id: 'food-portion-calculator',
    slug: 'food-portion-calculator',
    name: 'Food Portion Calculator',
    shortDescription: 'Estimate total food quantities for gatherings using configurable per-person portion sizes.',
    categoryId: 'kitchen-utilities',
    iconName: 'PieChart',
    featured: false,
    popular: false,
    recentlyAdded: true,
    seoTitle: 'Food Portion Calculator – Configurable Serving Estimator | RajFoodBox',
    seoDescription: 'Plan configurable food quantities for dinners, parties, and family meals based on adult and child guest counts. Adjust per-person grams to match your menu.',
    howToUse: [
      'Enter the number of adult guests and child guests (child portions default to 60% of an adult portion, adjustable).',
      'Choose an occasion profile (Light Lunch, Everyday Dinner, Celebration Feast) or customize grams per person for each food category.',
      'Review the total raw/prepared estimates needed across main protein, grains/pasta, vegetables, salad, dessert, and drinks.',
    ],
    examples: [
      { title: 'Dinner Party for 10 Adults', input: '10 adults • Standard Dinner profile', output: 'Main: ~1.8 kg • Dry Grains/Pasta: ~750 g • Vegetables: ~1.5 kg • Drinks: ~5 L' },
    ],
    seoSections: [
      {
        heading: 'Configurable Planning Estimates—Not Medical Prescriptions',
        body: 'Appetites vary widely depending on age, activity level, number of side dishes, and meal timing. Every per-person default in this calculator is editable so you can tailor estimates to your specific gathering rather than treating them as universal dietary rules.',
      },
    ],
    faqs: [
      { question: 'Should I calculate pasta and rice dry or cooked?', answer: 'Dry grains absorb 2–3× their weight in water. Our defaults specify dry uncooked weight (typically 75–85 g per adult for a main, or 50–60 g as a side).' },
    ],
    relatedToolSlugs: ['recipe-serving-size-converter', 'grocery-list-generator', 'recipe-cost-calculator', 'weekly-meal-planner'],
    relatedArticleSlugs: ['how-to-estimate-food-portions', 'how-to-plan-family-meals'],
  },
  {
    id: 'baking-ingredient-calculator',
    slug: 'baking-ingredient-calculator',
    name: 'Baking Ingredient Calculator',
    shortDescription: 'Calculate baker’s percentages, scale dough formulas, and convert baking ingredients by weight.',
    categoryId: 'baking-tools',
    iconName: 'Croissant',
    featured: false,
    popular: true,
    recentlyAdded: true,
    seoTitle: 'Baking Ingredient Calculator – Baker’s Percentages & Scaling | RajFoodBox',
    seoDescription: 'Scale baking recipes accurately using baker’s percentages (flour = 100%) and convert baking ingredients between grams, ounces, and cups using ingredient densities.',
    howToUse: [
      'Choose a classic baking formula preset (Artisan Bread, Pizza Dough, Vanilla Cake, Chocolate Chip Cookies) or customize your own.',
      'Set your total base flour weight in grams (which represents 100% in baker’s math) or scale by batch multiplier.',
      'Review each ingredient’s exact gram weight, baker’s percentage, hydration %, and approximate US cup equivalent.',
    ],
    examples: [
      { title: '70% Hydration Artisan Bread', input: '500 g Bread Flour (100%), 70% Water, 2% Salt, 1.4% Instant Yeast', output: '500 g flour, 350 g water, 10 g salt, 7 g yeast • Total dough: 867 g' },
    ],
    seoSections: [
      {
        heading: 'How Baker’s Percentages Simplify Every Dough Formula',
        body: 'Professional bakers express every ingredient as a percentage of the total flour weight (100%). This lets you instantly evaluate dough hydration (water ÷ flour) and resize a single loaf into twenty loaves without fraction errors.',
      },
    ],
    faqs: [
      { question: 'Why is weighing baking ingredients better than using cups?', answer: 'Flour can vary by 25–30 grams per cup depending on scooping technique. A digital gram scale guarantees consistent crumb, rise, and moisture every bake.' },
    ],
    relatedToolSlugs: ['cups-to-grams-converter', 'grams-to-cups-converter', 'temperature-cooking-converter', 'recipe-scaler'],
    relatedArticleSlugs: ['baking-measurements-explained', 'common-baking-measurement-mistakes', 'how-to-convert-baking-ingredients'],
  },
  {
    id: 'recipe-nutrition-calculator',
    slug: 'recipe-nutrition-calculator',
    name: 'Recipe Nutrition Calculator',
    shortDescription: 'Estimate recipe calories, protein, carbs, fat, and fibre using verified reference food data.',
    categoryId: 'food-nutrition-calculators',
    iconName: 'Apple',
    featured: true,
    popular: true,
    recentlyAdded: true,
    seoTitle: 'Recipe Nutrition Calculator – Calories, Protein, Carbs & Fibre | RajFoodBox',
    seoDescription: 'Calculate approximate calories, protein, carbohydrates, fat, and dietary fibre for your homemade recipes using USDA FoodData Central reference ingredient values.',
    howToUse: [
      'Set the total number of servings your recipe yields.',
      'Search and select ingredients from our verified per-100g reference dataset (derived from USDA FoodData Central) and enter gram quantities.',
      'Inspect total recipe nutrition, per-serving macros, and ingredient-level breakdown.',
      'Review the data transparency notice—unlisted custom ingredients are clearly flagged rather than guessed.',
    ],
    examples: [
      { title: 'Oatmeal Banana Bowl (1 serving)', input: '60 g Rolled Oats, 118 g Banana, 244 g Whole Milk, 15 g Almonds', output: 'Approx. 568 kcal • 20.2 g protein • 82.5 g carbs • 19.7 g fat • 11.0 g fibre' },
    ],
    seoSections: [
      {
        heading: 'Transparent Nutrition Estimates Without Fabricated Numbers',
        body: 'Every nutritional figure shown in this tool is computed strictly from standard per-100g reference data (sourced from USDA FoodData Central SR Legacy / Foundation averages). Because cooking methods, oil absorption, brand formulations, and natural crop variation alter real meals, outputs are informational estimates and never medical advice.',
      },
    ],
    faqs: [
      { question: 'Why can’t I get nutrition values for an arbitrary unlisted brand item?', answer: 'RajFoodBox never invents or fabricates nutritional numbers. Only ingredients present in our verified reference dataset are summed into macro totals; unlisted items are clearly marked as excluded from totals.' },
      { question: 'Are these values suitable for medical dietary management?', answer: 'No. They are general home-cooking estimates. Consult a registered dietitian or use packaged nutrition labels for clinical or medical diets.' },
    ],
    relatedToolSlugs: ['meal-planner', 'weekly-meal-planner', 'recipe-ingredient-calculator', 'food-portion-calculator'],
    relatedArticleSlugs: ['how-to-calculate-recipe-nutrition', 'understanding-calories-in-recipes', 'protein-carbohydrates-and-fat-explained'],
  },
  {
    id: 'cooking-timer',
    slug: 'cooking-timer',
    name: 'Cooking Timer',
    shortDescription: 'Run multiple simultaneous kitchen timers with start, pause, resume, custom times, and sound alarm.',
    categoryId: 'kitchen-utilities',
    iconName: 'Timer',
    featured: false,
    popular: true,
    recentlyAdded: false,
    seoTitle: 'Online Cooking Timer – Multi-Timer Kitchen Countdown with Alarm | RajFoodBox',
    seoDescription: 'Free browser-based cooking timer supporting multiple named timers (pasta, oven, simmer), custom durations, pause/resume, Web Audio chime alarm, and browser notifications.',
    howToUse: [
      'Use a quick preset (3 min, 5 min, 10 min, 15 min, 20 min, 30 min) or enter a custom label and hours/minutes/seconds.',
      'Click "Add Timer" to track several dishes simultaneously (such as Pasta Boil and Oven Roast).',
      'Use Start, Pause, Resume, +1 Min, or Reset on any timer card, and optionally enable desktop notifications.',
    ],
    examples: [
      { title: 'Multi-Dish Dinner Coordination', input: 'Timer 1: Roasted Veggies (25:00) • Timer 2: Pasta Al Dente (09:00) • Timer 3: Rest Meat (10:00)', output: 'Independent live countdowns with distinct audio chime on completion' },
    ],
    seoSections: [
      {
        heading: 'Managing Multiple Timers While Cooking',
        body: 'Coordinating a multi-component meal is much easier when every burner and oven rack has its own labeled countdown. This timer runs locally with Web Audio sound synthesis so it works reliably without external audio files or logins.',
      },
    ],
    faqs: [
      { question: 'Will the alarm sound if my device is muted?', answer: 'Browser audio respects your device volume and mute switch. Test the chime button once before stepping away from the kitchen.' },
      { question: 'Can I run more than one cooking timer at once?', answer: 'Yes! Add as many labeled kitchen timers as you need and control each independently.' },
    ],
    relatedToolSlugs: ['cooking-time-calculator', 'temperature-cooking-converter', 'meal-planner', 'recipe-ingredient-calculator'],
    relatedArticleSlugs: ['cooking-timer-guide', 'how-to-organize-your-kitchen'],
  },
];

export const TOOL_BY_SLUG: Record<string, ToolDefinition> = Object.fromEntries(
  TOOLS.map((t) => [t.slug, t])
);
