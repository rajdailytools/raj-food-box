import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronRight,
  Clock,
  Flame,
  Lightbulb,
  Play,
  Printer,
  RefreshCw,
  Share2,
  ShieldAlert,
  Thermometer,
  Utensils,
} from 'lucide-react';
import { RECIPES, RECIPE_BY_SLUG, type RecipeDefinition } from '../data/recipesData';
import { TOOL_BY_SLUG, type ToolDefinition } from '../data/toolsData';
import { ARTICLE_BY_SLUG, type ArticleDefinition } from '../data/articlesData';
import { SeoHead } from '../components/SeoHead';
import { FaqAccordion } from '../components/FaqAccordion';
import { ToolCard } from '../components/ToolCard';
import { Adsterra300x250 } from '../components/ads';
import { useSavedRecipes } from '../hooks/useSavedRecipes';
import { useBookmarks } from '../hooks/useBookmarks';
import {
  calculateRecipeNutrition,
  formatScaledQuantity,
  scaleIngredientQuantity,
} from '../utils/recipeMath';
import { ServingAndIngredients } from '../components/recipe/ServingAndIngredients';
import { RecipeUnitConverter } from '../components/recipe/RecipeUnitConverter';
import { SmartShoppingList } from '../components/recipe/SmartShoppingList';
import {
  CookingModeOverlay,
  CookingTimerWidget,
} from '../components/recipe/CookingModeAndTimer';
import { NutritionAndCostTools } from '../components/recipe/NutritionAndCostTools';
import { NotFoundPage } from './TrustPages';

function minutesToIsoDuration(mins: number): string {
  const safe = Math.max(0, Math.round(mins));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  if (h > 0 && m > 0) return `PT${h}H${m}M`;
  if (h > 0) return `PT${h}H`;
  return `PT${m}M`;
}

export function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const recipe: RecipeDefinition | undefined = slug ? RECIPE_BY_SLUG[slug] : undefined;

  if (!recipe) {
    return <NotFoundPage />;
  }

  return <RecipeDetailView key={recipe.slug} recipe={recipe} />;
}

function RecipeDetailView({ recipe }: { recipe: RecipeDefinition }) {
  const [servings, setServings] = useState<number>(recipe.defaultServings);
  const [checkedIngredientIds, setCheckedIngredientIds] = useState<string[]>([]);
  const [cookingModeOpen, setCookingModeOpen] = useState(false);
  const [cookingStartStep, setCookingStartStep] = useState(0);
  const [shareFeedback, setShareFeedback] = useState('');

  const { isRecipeSaved, toggleSavedRecipe } = useSavedRecipes();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isRecipeSaved(recipe.slug);

  const baseNutrition = useMemo(
    () => calculateRecipeNutrition(recipe.ingredients, recipe.defaultServings, recipe.defaultServings),
    [recipe]
  );

  // Dynamically build Schema.org Recipe JSON-LD matching visible default recipe content (zero fabricated ratings/reviews)
  const recipeSchema = useMemo(() => {
    const ingredientLines = recipe.ingredients.map((ing) => {
      const { displayValue, displayUnit } = formatScaledQuantity(ing.baseQuantity, ing.unit);
      return `${displayValue} ${displayUnit} ${ing.name}${ing.prepNote ? ` (${ing.prepNote})` : ''}`;
    });

    return {
      name: recipe.title,
      description: recipe.metaDescription,
      image: [recipe.heroImage, ...recipe.stepPhotos.map((p) => p.src)],
      author: recipe.author,
      datePublished: recipe.publishedDate,
      dateModified: recipe.updatedDate,
      prepTimeIso: minutesToIsoDuration(recipe.prepTimeMinutes),
      cookTimeIso: minutesToIsoDuration(recipe.cookTimeMinutes),
      totalTimeIso: minutesToIsoDuration(recipe.totalTimeMinutes),
      recipeYield: `${recipe.defaultServings} servings (${recipe.yieldDescription})`,
      recipeCategory: recipe.category,
      recipeCuisine: recipe.cuisine,
      keywords: recipe.keywords,
      recipeIngredient: ingredientLines,
      recipeInstructions: recipe.steps.map((s) => ({
        name: s.title,
        text: s.instruction,
        image: s.image,
      })),
      nutrition:
        baseNutrition.coveredIngredients > 0
          ? {
              calories: `${baseNutrition.perServing.calories} calories`,
              proteinContent: `${baseNutrition.perServing.protein} g`,
              carbohydrateContent: `${baseNutrition.perServing.carbs} g`,
              fatContent: `${baseNutrition.perServing.fat} g`,
              saturatedFatContent: `${baseNutrition.perServing.saturatedFat} g`,
              fiberContent: `${baseNutrition.perServing.fibre} g`,
              sugarContent: `${baseNutrition.perServing.sugar} g`,
              sodiumContent: `${baseNutrition.perServing.sodium} mg`,
            }
          : undefined,
    };
  }, [recipe, baseNutrition]);

  const prepSteps = recipe.steps.filter((s) => s.phase === 'Preparation');
  const cookingSteps = recipe.steps.filter((s) => s.phase !== 'Preparation');

  const relatedRecipes = recipe.relatedRecipeSlugs
    .map((s) => RECIPE_BY_SLUG[s])
    .filter((r): r is RecipeDefinition => Boolean(r));
  const otherPublishedRecipes =
    relatedRecipes.length > 0
      ? relatedRecipes
      : RECIPES.filter((r) => r.slug !== recipe.slug).slice(0, 3);

  const relatedTools = recipe.relatedToolSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedArticles = recipe.relatedArticleSlugs
    .map((s) => ARTICLE_BY_SLUG[s])
    .filter((a): a is ArticleDefinition => Boolean(a));

  const toggleCheckedIngredient = (id: string) => {
    setCheckedIngredientIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShareRecipe = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? window.location.href
        : `https://rajfoodbox.online/recipes/${recipe.slug}/`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: recipe.title,
          text: recipe.shortIntro,
          url: shareUrl,
        });
        setShareFeedback('Shared!');
        setTimeout(() => setShareFeedback(''), 2000);
        return;
      } catch {
        // Fall back to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback('Link Copied');
      setTimeout(() => setShareFeedback(''), 2200);
    } catch {
      setShareFeedback('Copy URL from address bar');
      setTimeout(() => setShareFeedback(''), 2500);
    }
  };

  const openCookingAt = (idx: number) => {
    setCookingStartStep(idx);
    setCookingModeOpen(true);
  };

  return (
    <>
      <SeoHead
        title={recipe.seoTitle}
        description={recipe.metaDescription}
        canonicalPath={`/recipes/${recipe.slug}/`}
        ogType="article"
        ogImage={recipe.heroImage}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Recipes', url: '/recipes' },
          { name: recipe.title, url: `/recipes/${recipe.slug}/` },
        ]}
        faqs={recipe.faqs}
        recipeSchema={recipeSchema}
      />

      {/* Interactive Fullscreen Cooking Mode */}
      {cookingModeOpen && (
        <CookingModeOverlay
          recipe={recipe}
          servings={servings}
          initialStepIndex={cookingStartStep}
          onClose={() => setCookingModeOpen(false)}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 space-y-10">
        {/* 2. BREADCRUMBS */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75"
        >
          <Link to="/" className="hover:text-[#EA580C] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <Link to="/recipes" className="hover:text-[#EA580C] transition-colors">
            Recipes
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">{recipe.title}</span>
        </nav>

        {/* 3. RECIPE HERO SECTION */}
        <header className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Hero Image */}
            <div className="lg:col-span-6 bg-amber-100 dark:bg-[#1B110B] relative min-h-[260px] sm:min-h-[340px]">
              <img
                src={recipe.heroImage}
                alt={recipe.heroImageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
            </div>

            {/* Hero Details & Primary Controls */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3.5">
                {/* Clean Unboxed Metadata Line */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#6B4423] dark:text-amber-200/80">
                  <span className="text-[#EA580C] font-bold">{recipe.editorialLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{recipe.cuisine}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      recipe.dietaryType === 'Vegetarian' || recipe.dietaryType === 'Vegan'
                        ? 'text-[#16A34A] font-bold'
                        : 'text-[#D97706] font-bold'
                    }
                  >
                    {recipe.dietaryType}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-[1.16] text-[#422006] dark:text-amber-50">
                  {recipe.h1}
                </h1>

                <p className="text-sm sm:text-base text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                  {recipe.shortIntro}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B4423] dark:text-amber-300/75 pt-1">
                  <span>
                    By <strong className="text-[#422006] dark:text-amber-50">{recipe.author}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Updated {recipe.updatedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{recipe.category}</span>
                </div>
              </div>

              {/* 5. Jump to Recipe, Start Cooking, Save Recipe, Share Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="#serving-calculator"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold px-4 py-2.5 shadow-xs transition whitespace-nowrap"
                >
                  <ArrowDown className="w-4 h-4" /> Jump to Recipe
                </a>
                <button
                  type="button"
                  onClick={() => openCookingAt(0)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-sm font-bold px-4 py-2.5 shadow-xs transition cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4" /> Start Cooking
                </button>
                <button
                  type="button"
                  onClick={() => toggleSavedRecipe(recipe.slug)}
                  aria-pressed={saved}
                  className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                    saved
                      ? 'border-[#EA580C] bg-orange-50 dark:bg-orange-950/40 text-[#EA580C]'
                      : 'border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                  {saved ? 'Saved' : 'Save Recipe'}
                </button>
                <button
                  type="button"
                  onClick={handleShareRecipe}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] hover:border-[#EA580C] text-[#422006] dark:text-amber-100 px-4 py-2.5 text-sm font-bold transition cursor-pointer whitespace-nowrap"
                >
                  {shareFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#16A34A]" /> {shareFeedback}
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 text-[#EA580C]" /> Share
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* 4. RECIPE SUMMARY CARDS (Full-Width Strip Below Hero) */}
        <section aria-label="Recipe Quick Facts" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {[
            { label: 'Prep Time', value: `${recipe.prepTimeMinutes} min` },
            { label: 'Cook Time', value: `${recipe.cookTimeMinutes} min` },
            { label: 'Total Time', value: `${recipe.totalTimeMinutes} min` },
            { label: 'Difficulty', value: recipe.difficulty },
            { label: 'Cuisine', value: recipe.cuisine },
            { label: 'Category', value: recipe.category },
            { label: 'Default Yield', value: `${recipe.defaultServings} servings` },
            { label: 'Diet Label', value: recipe.dietaryType },
          ].map((meta) => (
            <div
              key={meta.label}
              className="rounded-2xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/45 p-3.5 text-center flex flex-col justify-center"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B4423] dark:text-amber-300/75">
                {meta.label}
              </span>
              <span className="mt-1 text-xs sm:text-sm font-extrabold text-[#422006] dark:text-amber-50 leading-snug">
                {meta.value}
              </span>
            </div>
          ))}
        </section>

        {/* Quick Section Jump Bar */}
        <nav
          aria-label="Recipe sections"
          className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold"
        >
          {[
            { href: '#serving-calculator', label: 'Serving Calculator' },
            { href: '#ingredients', label: 'Ingredients' },
            { href: '#unit-converter', label: 'Unit Converter' },
            { href: '#shopping-list', label: 'Shopping List' },
            { href: '#instructions', label: 'Instructions' },
            { href: '#cooking-timer', label: 'Cooking Timer' },
            { href: '#nutrition', label: 'Nutrition' },
            { href: '#recipe-cost', label: 'Cost Calculator' },
            { href: '#recipe-faqs', label: 'FAQs' },
            { href: '#recipe-card', label: 'Final Recipe Card' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-white dark:bg-[#2C1C12] text-[#422006] dark:text-amber-100 hover:border-[#EA580C] hover:text-[#EA580C] transition whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 6. RECIPE OVERVIEW & WHY YOU WILL LOVE THIS RECIPE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50">
              Recipe Overview
            </h2>
            <div className="space-y-3 text-sm sm:text-[15px] text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
              {recipe.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50">
              Why You Will Love This Recipe
            </h2>
            <ul className="space-y-3">
              {recipe.whyYouWillLoveIt.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Non-intrusive 300x250 Ad after intro/overview (strictly outside cooking controls) */}
        <Adsterra300x250 slotId={`recipe-intro-${recipe.slug}`} />

        {/* 7 & 8. SMART SERVING SIZE CALCULATOR + SCALED INGREDIENT LIST */}
        <ServingAndIngredients
          recipe={recipe}
          servings={servings}
          onServingsChange={setServings}
          checkedIds={checkedIngredientIds}
          onToggleChecked={toggleCheckedIngredient}
          onResetChecked={() => setCheckedIngredientIds([])}
        />

        {/* INGREDIENT SUBSTITUTIONS & KITCHEN EQUIPMENT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-[#EA580C]" /> Ingredient Substitutions
            </h2>
            <div className="divide-y divide-amber-100 dark:divide-amber-900/40">
              {recipe.substitutions.map((sub) => (
                <div key={sub.original} className="py-3.5 first:pt-1 last:pb-0">
                  <p className="text-sm font-bold text-[#422006] dark:text-amber-50">
                    {sub.original}{' '}
                    <span className="text-[#EA580C] font-semibold">→ {sub.substitute}</span>
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                    {sub.notes}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#EA580C]" /> Kitchen Equipment
            </h2>
            <ul className="space-y-2.5 text-sm text-[#6B4423] dark:text-amber-200/85">
              {recipe.equipment.map((eq) => (
                <li key={eq} className="flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
                  <span>{eq}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* RECIPE UNIT CONVERTER */}
        <RecipeUnitConverter />

        {/* 9. SMART SHOPPING LIST GENERATOR */}
        <SmartShoppingList recipe={recipe} servings={servings} />

        {/* 10 & 11. PREPARATION INSTRUCTIONS + COOKING INSTRUCTIONS + INTERACTIVE COOKING MODE CTA */}
        <section
          id="instructions"
          aria-labelledby="instructions-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                id="instructions-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
              >
                <ChefHat className="w-7 h-7 text-[#EA580C]" />
                Step-by-Step Preparation &amp; Cooking Instructions
              </h2>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
                Follow the numbered steps below or launch hands-free Cooking Mode with built-in step timers and scaled
                step ingredients.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openCookingAt(0)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 shadow-xs transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-4 h-4" /> Launch Cooking Mode
            </button>
          </div>

          {/* Preparation Phase */}
          <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 space-y-5">
            <h3 className="text-base sm:text-lg font-extrabold text-[#EA580C]">
              Part 1: Preparation Instructions
            </h3>
            <ol className="space-y-5">
              {prepSteps.map((step) => {
                const idx = recipe.steps.findIndex((s) => s.stepNumber === step.stepNumber);
                return (
                  <li
                    key={step.stepNumber}
                    className="rounded-2xl border border-amber-200/70 dark:border-amber-900/45 bg-[#FFFBEB]/65 dark:bg-[#21150D]/75 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-[#EA580C] text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
                          {step.stepNumber}
                        </span>
                        <h4 className="text-base sm:text-lg font-extrabold text-[#422006] dark:text-amber-50">
                          {step.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-3 text-xs font-semibold text-[#6B4423] dark:text-amber-200/80">
                        {step.durationMinutes && (
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Clock className="w-3.5 h-3.5 text-[#EA580C]" /> {step.durationMinutes} min
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => openCookingAt(idx)}
                          className="text-[#EA580C] font-bold hover:underline cursor-pointer"
                        >
                          Cook Step →
                        </button>
                      </div>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#422006] dark:text-amber-100/90 leading-relaxed">
                      {step.instruction}
                    </p>
                    {step.safetyNote && (
                      <p className="text-xs text-[#6B4423] dark:text-amber-300/80 flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                        <span>
                          <strong>Safety:</strong> {step.safetyNote}
                        </span>
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Cooking & Assembly Phase */}
          <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 space-y-5">
            <h3 className="text-base sm:text-lg font-extrabold text-[#EA580C]">
              Part 2: Cooking &amp; Assembly Instructions
            </h3>
            <ol className="space-y-5">
              {cookingSteps.map((step) => {
                const idx = recipe.steps.findIndex((s) => s.stepNumber === step.stepNumber);
                return (
                  <li
                    key={step.stepNumber}
                    className="rounded-2xl border border-amber-200/70 dark:border-amber-900/45 bg-[#FFFBEB]/65 dark:bg-[#21150D]/75 p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-[#EA580C] text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
                          {step.stepNumber}
                        </span>
                        <h4 className="text-base sm:text-lg font-extrabold text-[#422006] dark:text-amber-50">
                          {step.title}
                        </h4>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#6B4423] dark:text-amber-200/80">
                        {step.durationMinutes && (
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Clock className="w-3.5 h-3.5 text-[#EA580C]" /> {step.durationMinutes} min
                          </span>
                        )}
                        {step.temperature && (
                          <span className="inline-flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-[#D97706]" /> {step.temperature}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => openCookingAt(idx)}
                          className="text-[#EA580C] font-bold hover:underline cursor-pointer"
                        >
                          Cook Step →
                        </button>
                      </div>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#422006] dark:text-amber-100/90 leading-relaxed">
                      {step.instruction}
                    </p>
                    {step.safetyNote && (
                      <p className="text-xs text-[#6B4423] dark:text-amber-300/80 flex items-start gap-2">
                        <ShieldAlert className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                        <span>
                          <strong>Safety:</strong> {step.safetyNote}
                        </span>
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* STEP-BY-STEP PHOTOS */}
        {recipe.stepPhotos.length > 0 && (
          <section aria-labelledby="step-photos-heading" className="space-y-4">
            <h2
              id="step-photos-heading"
              className="text-2xl font-extrabold text-[#422006] dark:text-amber-50"
            >
              Step-by-Step Process Photos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recipe.stepPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="aspect-4/3 bg-amber-50 dark:bg-[#1B110B] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-4 space-y-1 flex-1">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                      {photo.stepRef}
                    </p>
                    <p className="text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* MULTI-STEP COOKING TIMER */}
        <CookingTimerWidget recipe={recipe} />

        {/* 12 & 13. NUTRITION CALCULATOR & RECIPE COST CALCULATOR */}
        <NutritionAndCostTools recipe={recipe} servings={servings} />

        {/* 14. EXPERT COOKING TIPS & COMMON MISTAKES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#D97706]" /> Expert Cooking Tips
            </h2>
            <ul className="space-y-3 text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
              {recipe.expertTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#EA580C]" /> Common Mistakes to Avoid
            </h2>
            <div className="space-y-3.5">
              {recipe.commonMistakes.map((item) => (
                <div
                  key={item.mistake}
                  className="rounded-2xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/75 dark:border-amber-900/45 p-4 space-y-1"
                >
                  <p className="text-sm font-bold text-[#422006] dark:text-amber-50">{item.mistake}</p>
                  <p className="text-xs sm:text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                    <strong className="text-[#16A34A]">Fix:</strong> {item.fix}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 15. STORAGE INSTRUCTIONS & REHEATING INSTRUCTIONS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50">
              Storage Instructions
            </h2>
            <ul className="space-y-2.5 text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
              {recipe.storageInstructions.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-1" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-6 sm:p-7 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-[#EA580C]" /> Reheating Instructions
            </h2>
            <ul className="space-y-2.5 text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
              {recipe.reheatingInstructions.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0 mt-1" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Non-intrusive 300x250 Ad before FAQs and Final Card */}
        <Adsterra300x250 slotId={`recipe-pre-faq-${recipe.slug}`} />

        {/* 16. FREQUENTLY ASKED QUESTIONS */}
        <section id="recipe-faqs" aria-labelledby="recipe-faqs-heading" className="scroll-mt-24 max-w-4xl mx-auto">
          <h2
            id="recipe-faqs-heading"
            className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50 mb-5 text-center"
          >
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={recipe.faqs} />
        </section>

        {/* 21. FINAL PRINTABLE RECIPE CARD */}
        <section
          id="recipe-card"
          aria-labelledby="final-card-heading"
          className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border-2 border-[#EA580C]/40 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-amber-100 dark:border-amber-900/45 pb-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                RajFoodBox Printable Recipe Card
              </p>
              <h2
                id="final-card-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50"
              >
                {recipe.title}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6B4423] dark:text-amber-200/80">
                By {recipe.author} · Prep {recipe.prepTimeMinutes}m · Cook {recipe.cookTimeMinutes}m · Total{' '}
                {recipe.totalTimeMinutes}m · Scaled for{' '}
                <strong className="font-mono text-[#EA580C]">
                  {servings} {servings === 1 ? 'serving' : 'servings'}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[42px] inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-bold px-4 py-2.5 transition cursor-pointer shrink-0 self-start"
            >
              <Printer className="w-4 h-4" /> Print Recipe Card
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 space-y-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#EA580C]">
                Ingredients ({servings} {servings === 1 ? 'Serving' : 'Servings'})
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#422006] dark:text-amber-100">
                {recipe.ingredients.map((ing) => {
                  const scaled = scaleIngredientQuantity(ing, recipe.defaultServings, servings);
                  const { displayValue, displayUnit } = formatScaledQuantity(scaled, ing.unit);
                  return (
                    <li key={ing.id}>
                      <strong className="font-mono text-[#EA580C] dark:text-orange-400">
                        {displayValue} {displayUnit}
                      </strong>{' '}
                      {ing.name}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="md:col-span-7 space-y-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#EA580C]">
                Quick Method Summary
              </h3>
              <ol className="space-y-2.5 text-xs sm:text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
                {recipe.steps.map((s) => (
                  <li key={s.stepNumber}>
                    <strong className="text-[#422006] dark:text-amber-50">
                      {s.stepNumber}. {s.title}:
                    </strong>{' '}
                    {s.instruction}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 17. RELATED RECIPES & RELATED RAJFOODBOX TOOLS / GUIDES */}
        <section className="space-y-8 pt-2">
          {otherPublishedRecipes.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#422006] dark:text-amber-50 mb-4">
                Related Recipes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {otherPublishedRecipes.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/recipes/${rel.slug}/`}
                    className="group rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 overflow-hidden hover:border-[#EA580C] transition"
                  >
                    <img
                      src={rel.heroImage}
                      alt={rel.heroImageAlt}
                      loading="lazy"
                      className="w-full aspect-16/10 object-cover"
                    />
                    <div className="p-5">
                      <p className="text-xs font-bold text-[#EA580C]">{rel.category}</p>
                      <h3 className="mt-1 font-bold text-base text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C]">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedTools.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-2xl font-extrabold text-[#422006] dark:text-amber-50">
                  Related RajFoodBox Kitchen Calculators
                </h2>
                <Link
                  to="/tools"
                  className="text-xs sm:text-sm font-bold text-[#EA580C] hover:underline inline-flex items-center gap-1"
                >
                  All 18 Tools <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedTools.map((tool) => (
                  <ToolCard
                    key={tool.slug}
                    tool={tool}
                    bookmarked={isBookmarked(tool.slug)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/45 p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="text-lg font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#EA580C]" /> Related Cooking Guides
                </h2>
                <Link to="/recipes" className="text-xs font-bold text-[#EA580C] hover:underline">
                  Explore Recipes Hub →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/articles/${art.slug}`}
                    className="rounded-2xl border border-amber-100 dark:border-amber-900/45 bg-[#FFFBEB]/60 dark:bg-[#21150D] p-4 hover:border-[#EA580C] transition"
                  >
                    <p className="text-xs font-bold text-[#EA580C]">{art.category}</p>
                    <p className="mt-1 font-bold text-sm text-[#422006] dark:text-amber-50">{art.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
