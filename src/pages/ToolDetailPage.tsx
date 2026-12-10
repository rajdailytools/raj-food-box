import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ChevronRight, BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ToolIcon } from '../components/BrandAndIcons';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { CATEGORY_MAP } from '../data/siteConfig';
import { TOOL_BY_SLUG, type ToolDefinition } from '../data/toolsData';
import { ARTICLE_BY_SLUG } from '../data/articlesData';
import { useBookmarks } from '../hooks/useBookmarks';
import { Adsterra300x250, Adsterra320x50 } from '../components/ads';
import {
  RecipeIngredientCalculator,
  RecipeServingSizeConverter,
  CookingMeasurementConverter,
  CupsToGramsConverter,
  GramsToCupsConverter,
  TemperatureCookingConverter,
} from '../tools/RecipeAndUnitTools';
import {
  CookingTimeCalculator,
  FoodCostCalculator,
  RecipeCostCalculator,
  MealPlannerTool,
  WeeklyMealPlannerTool,
  GroceryListGeneratorTool,
} from '../tools/CostMealGroceryTools';
import {
  RecipeScalerTool,
  KitchenUnitConverterTool,
  FoodPortionCalculatorTool,
  BakingIngredientCalculatorTool,
  RecipeNutritionCalculatorTool,
  CookingTimerTool,
} from '../tools/ScalingBakingNutritionTimerTools';

function renderToolWidget(slug: string) {
  switch (slug) {
    case 'recipe-ingredient-calculator':
      return <RecipeIngredientCalculator />;
    case 'recipe-serving-size-converter':
      return <RecipeServingSizeConverter />;
    case 'cooking-measurement-converter':
      return <CookingMeasurementConverter />;
    case 'cups-to-grams-converter':
      return <CupsToGramsConverter />;
    case 'grams-to-cups-converter':
      return <GramsToCupsConverter />;
    case 'temperature-cooking-converter':
      return <TemperatureCookingConverter />;
    case 'cooking-time-calculator':
      return <CookingTimeCalculator />;
    case 'food-cost-calculator':
      return <FoodCostCalculator />;
    case 'recipe-cost-calculator':
      return <RecipeCostCalculator />;
    case 'meal-planner':
      return <MealPlannerTool />;
    case 'weekly-meal-planner':
      return <WeeklyMealPlannerTool />;
    case 'grocery-list-generator':
      return <GroceryListGeneratorTool />;
    case 'recipe-scaler':
      return <RecipeScalerTool />;
    case 'kitchen-unit-converter':
      return <KitchenUnitConverterTool />;
    case 'food-portion-calculator':
      return <FoodPortionCalculatorTool />;
    case 'baking-ingredient-calculator':
      return <BakingIngredientCalculatorTool />;
    case 'recipe-nutrition-calculator':
      return <RecipeNutritionCalculatorTool />;
    case 'cooking-timer':
      return <CookingTimerTool />;
    default:
      return null;
  }
}

export function ToolDetailPage({ tool }: { tool: ToolDefinition }) {
  const category = CATEGORY_MAP[tool.categoryId];
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(tool.slug);

  const relatedTools = tool.relatedToolSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedArticles = tool.relatedArticleSlugs
    .map((s) => ARTICLE_BY_SLUG[s])
    .filter(Boolean);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: category?.name ?? 'Tools', url: category ? `/category/${category.slug}` : '/tools' },
    { name: tool.name, url: `/${tool.slug}` },
  ];

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        canonicalPath={`/${tool.slug}`}
        breadcrumbs={breadcrumbs}
        faqs={tool.faqs}
        softwareApp={{
          name: tool.name,
          description: tool.shortDescription,
          category: category?.name ?? 'Cooking Tools',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-10">
        {/* 1. Breadcrumbs — Exact RajToolBox Placement */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          {category && (
            <>
              <Link to={`/category/${category.slug}`} className="hover:text-[#EA580C] transition">
                {category.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            </>
          )}
          <span className="font-semibold text-[#422006] dark:text-amber-50">{tool.name}</span>
        </nav>

        {/* 2. Tool Title Section */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-950/60 text-[#EA580C] flex items-center justify-center shrink-0">
              <ToolIcon name={tool.iconName} className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                {category?.name ?? 'Kitchen Tool'} · 100% Free · Browser-Local
              </div>
              <h1 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#422006] dark:text-amber-50">
                {tool.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#6B4423] dark:text-amber-200/80 max-w-2xl leading-relaxed">
                {tool.shortDescription}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer shrink-0 ${
              saved
                ? 'border-[#EA580C] bg-orange-50 dark:bg-orange-950/50 text-[#EA580C]'
                : 'border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            {saved ? 'Bookmarked' : 'Bookmark Tool'}
          </button>
        </header>

        {/* 3. Main Interactive Tool Container */}
        <section
          aria-label={`${tool.name} calculator`}
          className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 shadow-sm p-5 sm:p-7"
        >
          {renderToolWidget(tool.slug)}
        </section>

        {/* 4. How to Use + Worked Examples Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 mb-4">
              How to Use the {tool.name}
            </h2>
            <ol className="space-y-3">
              {tool.howToUse.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
                  <span className="w-6 h-6 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-[#EA580C] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 sm:p-7">
            <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 mb-4">
              Practical Kitchen Examples
            </h2>
            <div className="space-y-4">
              {tool.examples.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-2xl border border-amber-100 dark:border-amber-900/40 bg-amber-50/50 dark:bg-[#21150D] p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#422006] dark:text-amber-50">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{ex.title}</span>
                  </div>
                  <div className="text-xs text-[#6B4423] dark:text-amber-200/75">
                    <strong>Input:</strong> {ex.input}
                  </div>
                  <div className="text-xs font-mono font-semibold text-[#EA580C]">
                    Result: {ex.output}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Adsterra 320x50 Banner between instructions/examples and SEO guide content */}
        <Adsterra320x50 slotId={`tool-mid-${tool.slug}`} />

        {/* 5. Detailed SEO Content Section */}
        <section className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 sm:p-8 space-y-6">
          {tool.seoSections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}

          {relatedArticles.length > 0 && (
            <div className="pt-4 border-t border-amber-100 dark:border-amber-900/40">
              <h3 className="text-sm font-bold text-[#422006] dark:text-amber-100 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#EA580C]" /> Related Cooking Guides
              </h3>
              <div className="flex flex-wrap gap-3">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/articles/${art.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/60 dark:bg-[#1B110B] px-4 py-2 text-xs font-bold text-[#422006] dark:text-amber-100 hover:border-[#EA580C] hover:text-[#EA580C] transition"
                  >
                    {art.title} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 6. FAQs Accordion */}
        <section aria-labelledby="tool-faqs-heading">
          <h2 id="tool-faqs-heading" className="text-2xl font-extrabold text-[#422006] dark:text-amber-50 mb-4">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={tool.faqs} />
        </section>

        {/* Adsterra 300x250 Display Banner before Related Tools */}
        <Adsterra300x250 slotId={`tool-related-${tool.slug}`} />

        {/* 7. Related Tools Grid */}
        {relatedTools.length > 0 && (
          <section aria-labelledby="related-tools-heading">
            <h2 id="related-tools-heading" className="text-2xl font-extrabold text-[#422006] dark:text-amber-50 mb-5">
              Related Food &amp; Cooking Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard
                  key={rel.slug}
                  tool={rel}
                  bookmarked={isBookmarked(rel.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
