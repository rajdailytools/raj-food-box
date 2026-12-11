import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Smartphone,
  Layers,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { SeoHead, type FaqItem } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/BrandAndIcons';
import { FaqAccordion } from '../components/FaqAccordion';
import { CATEGORIES, SITE_CONFIG } from '../data/siteConfig';
import { TOOLS } from '../data/toolsData';
import { ARTICLES } from '../data/articlesData';
import { DISCOVERY_CATEGORIES, RECIPES } from '../data/recipesData';
import { useBookmarks } from '../hooks/useBookmarks';
import { Adsterra300x250, Adsterra320x50 } from '../components/ads';

const HOME_FAQS: FaqItem[] = [
  {
    question: 'Are all 18 RajFoodBox cooking tools completely free to use?',
    answer:
      'Yes. Every cooking calculator, measurement converter, meal planner, grocery generator, and kitchen timer on RajFoodBox is 100% free with no account signup or paywalls.',
  },
  {
    question: 'Do my recipes, meal plans, or grocery lists leave my device?',
    answer:
      'No. Just like the rest of the RajToolBox Network, RajFoodBox processes all calculations locally in your browser. Saved meal plans, grocery lists, and bookmarked tools are stored only in your own browser storage.',
  },
  {
    question: 'Why does Cups to Grams ask me to select a specific ingredient?',
    answer:
      'A cup measures volume while grams measure weight. One cup of sifted flour weighs roughly 120 g, while one cup of honey weighs roughly 340 g. Choosing the exact ingredient ensures accurate density-based conversions.',
  },
  {
    question: 'Where does the Recipe Nutrition Calculator get its numbers?',
    answer:
      'Our nutrition estimator uses verified per-100g reference values derived from USDA FoodData Central averages. It never fabricates nutritional figures, and all outputs are clearly labeled as approximate home-cooking estimates.',
  },
  {
    question: 'Who created and maintains RajFoodBox?',
    answer:
      'RajFoodBox was founded by Raj Singh Sengar as part of the RajToolBox Network—dedicated to building fast, practical, privacy-respecting online utilities for everyday life.',
  },
];

export function HomePage() {
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const featuredTools = TOOLS.filter((t) => t.featured);
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);
  const recentTools = TOOLS.filter((t) => t.recentlyAdded);
  const featuredArticles = ARTICLES.slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    navigate(q ? `/tools?q=${encodeURIComponent(q)}` : '/tools');
  };

  return (
    <>
      <SeoHead
        title="RajFoodBox – Free Online Cooking, Recipe & Food Tools"
        description="Calculate ingredients, convert cooking measurements, plan meals and simplify everyday kitchen tasks with 18 free online food tools on RajFoodBox."
        canonicalPath="/"
        faqs={HOME_FAQS}
      />

      {/* 1. HERO SECTION — Exact RajToolBox Structure + Mandatory Food Hero Photography */}
      <section className="bg-white dark:bg-[#190F09] border-b border-amber-200/70 dark:border-amber-900/45">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-16 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Text + Search + CTAs aligned cleanly */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#EA580C]">
                Client-Side Kitchen Utilities
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#422006] dark:text-amber-50">
                Free Online Cooking, Recipe{' '}
                <span className="bg-gradient-to-r from-[#EA580C] to-[#D97706] bg-clip-text text-transparent">
                  &amp; Food Tools.
                </span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#6B4423] dark:text-amber-200/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Calculate ingredients, convert cooking measurements, plan meals and simplify everyday kitchen tasks
                with powerful online food tools.
              </p>

              {/* Exact RajToolBox Rounded Search Bar with Embedded Orange Button */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 max-w-xl mx-auto lg:mx-0 flex items-center gap-2 rounded-2xl bg-white dark:bg-[#2C1C12] border border-amber-200 dark:border-amber-900/60 shadow-sm p-2 focus-within:ring-2 focus-within:ring-[#EA580C]/35"
              >
                <Search className="w-5 h-5 text-[#EA580C] ml-3 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search 18+ free cooking tools..."
                  aria-label="Search free cooking tools"
                  className="flex-1 bg-transparent px-2 py-2 text-sm text-[#422006] dark:text-amber-50 placeholder:text-stone-400 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-5 py-2.5 text-sm transition cursor-pointer whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>

              {/* Exact RajToolBox Primary & Secondary CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-7 py-3.5 text-sm shadow-sm transition whitespace-nowrap"
                >
                  Explore All Tools ({TOOLS.length})
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#popular-tools"
                  className="inline-flex items-center justify-center rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] hover:bg-amber-50 dark:hover:bg-[#382418] text-[#422006] dark:text-amber-100 font-bold px-7 py-3.5 text-sm transition whitespace-nowrap"
                >
                  Popular Tools
                </a>
              </div>
            </div>

            {/* Mandatory Premium Homepage Food Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-amber-200/80 dark:border-amber-900/55 shadow-md bg-gradient-to-br from-amber-100 to-orange-100 dark:from-[#2C1C12] dark:to-[#1B110B] aspect-16/10">
                <img
                  src={SITE_CONFIG.images.heroWorkspace}
                  alt="Sunlit home kitchen workspace prepared for recipe planning with fresh carrots, heirloom tomatoes, basil herbs, stainless steel measuring cups and spoons, wooden cutting board, and an open recipe notebook"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Exact RajToolBox 4-Item Trust Feature Row */}
          <div className="mt-12 pt-8 border-t border-amber-100 dark:border-amber-900/40 grid grid-cols-2 md:grid-cols-4 gap-5 text-sm font-semibold text-[#422006] dark:text-amber-100">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#16A34A] shrink-0" />
              <span>100% In-Browser</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Zap className="w-5 h-5 text-[#D97706] shrink-0" />
              <span>Zero Waiting Time</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Smartphone className="w-5 h-5 text-[#EA580C] shrink-0" />
              <span>Mobile Optimized</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Layers className="w-5 h-5 text-[#16A34A] shrink-0" />
              <span>{CATEGORIES.length} Food Categories</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 pt-14">
        {/* 2. FEATURED TOOLS */}
        <section aria-labelledby="featured-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 id="featured-heading" className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
                Featured Cooking Tools
              </h2>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
                Essential daily kitchen calculators, ingredient density converters, and meal planners.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] hover:underline whitespace-nowrap"
            >
              View All {TOOLS.length} Tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.slice(0, 6).map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* SMART RECIPES & TRENDING FOOD DISCOVERY SYSTEM */}
        <section aria-labelledby="smart-recipes-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                New Interactive Feature
              </p>
              <h2
                id="smart-recipes-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50"
              >
                Smart Recipes &amp; Food Discovery
              </h2>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
                Step-by-step home recipes equipped with live serving calculators (1–100 people), unit converters,
                shopping lists, Cooking Mode, and USDA nutrition estimates.
              </p>
            </div>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] hover:underline whitespace-nowrap"
            >
              Explore Smart Recipes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {RECIPES.map((recipe) => (
            <article
              key={recipe.id}
              className="group rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 overflow-hidden shadow-xs hover:shadow-md hover:border-[#EA580C]/45 transition grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <Link
                to={`/recipes/${recipe.slug}/`}
                className="lg:col-span-5 block bg-amber-100 dark:bg-[#1B110B] min-h-[220px] overflow-hidden"
              >
                <img
                  src={recipe.heroImage}
                  alt={recipe.heroImageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
                    <span className="text-[#EA580C] font-bold">{recipe.editorialLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{recipe.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Published {recipe.publishedDate}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C] transition">
                    <Link to={`/recipes/${recipe.slug}/`}>{recipe.title}</Link>
                  </h3>
                  <p className="text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                    {recipe.shortIntro}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#422006] dark:text-amber-100">
                    <span>Total {recipe.totalTimeMinutes} min</span>
                    <span aria-hidden="true">·</span>
                    <span>{recipe.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span>{recipe.dietaryType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#16A34A]">Serving Scaler + Cooking Mode + Shopping List</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/recipes/${recipe.slug}/`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-5 py-2.5 text-sm transition"
                  >
                    Open Butter Chicken Chalupa Recipe <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/recipes"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] hover:border-[#EA580C] text-[#422006] dark:text-amber-100 font-bold px-4 py-2.5 text-sm transition"
                  >
                    Browse Recipe Categories ({DISCOVERY_CATEGORIES.length})
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* 3. POPULAR TOOLS */}
        <section id="popular-tools" aria-labelledby="popular-heading" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 id="popular-heading" className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
                Popular Kitchen Utilities
              </h2>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
                Most-used everyday recipe tools for accurate measuring, costing, and timing.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* Adsterra 300x250 Display Banner between Popular Tools and Categories */}
        <Adsterra300x250 slotId="home-mid-300x250" />

        {/* 4. TOOL CATEGORIES (All 8 Categories) */}
        <section aria-labelledby="categories-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 id="categories-heading" className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
                Browse by Food Category
              </h2>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
                Explore {TOOLS.length} specialized tools organized cleanly across {CATEGORIES.length} culinary categories.
              </p>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] hover:underline whitespace-nowrap"
            >
              All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => {
              const count = TOOLS.filter((t) => t.categoryId === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="group rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-5 shadow-xs hover:shadow-md hover:border-[#EA580C]/45 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-[#EA580C] flex items-center justify-center group-hover:bg-[#EA580C] group-hover:text-white transition">
                      <ToolIcon name={cat.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C] transition">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#6B4423] dark:text-amber-200/75 leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-amber-100 dark:border-amber-900/40 flex items-center justify-between text-xs font-semibold">
                    <span className="font-mono text-[#EA580C]">
                      {count} {count === 1 ? 'Tool' : 'Tools'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#EA580C] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 5. RECENTLY ADDED TOOLS */}
        <section aria-labelledby="recent-heading">
          <div className="mb-7">
            <h2 id="recent-heading" className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
              Recently Added Tools
            </h2>
            <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
              Newly launched kitchen calculators for baker’s percentages, food costing, nutrition, and portioning.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 6. HOW RAJFOODBOX WORKS */}
        <section className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
                  How RajFoodBox Works
                </h2>
                <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-2 leading-relaxed">
                  Every utility follows the clean, zero-friction RajToolBox workflow designed for busy kitchens and
                  mobile screens.
                </p>
              </div>
              <ol className="space-y-4">
                {[
                  {
                    num: '01',
                    title: 'Choose Your Cooking Tool',
                    desc: 'Open any of the 18 calculators, unit converters, meal planners, or timers directly—no registration required.',
                  },
                  {
                    num: '02',
                    title: 'Enter Ingredients or Serving Counts',
                    desc: 'Select ingredient-specific densities, verified USDA nutrition entries, or custom household serving sizes.',
                  },
                  {
                    num: '03',
                    title: 'Copy, Export, or Start Cooking',
                    desc: 'Review instant decimal and fraction outputs, copy formatted lists, export CSV groceries, or run live kitchen timers.',
                  },
                ].map((step) => (
                  <li key={step.num} className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-[#EA580C] font-mono font-extrabold text-sm flex items-center justify-center shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-bold text-base text-[#422006] dark:text-amber-50">{step.title}</h3>
                      <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-amber-200/70 dark:border-amber-900/50 aspect-4/3 bg-amber-50 dark:bg-[#1B110B]">
                <img
                  src={SITE_CONFIG.images.bakingStudio}
                  alt="Baking measurement setup with sifted flour on a digital kitchen scale, brown sugar, fresh eggs, stainless measuring cups, and brass measuring spoons"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. WHY USE RAJFOODBOX? */}
        <section className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-amber-200/70 dark:border-amber-900/50 aspect-4/3 bg-amber-50 dark:bg-[#1B110B]">
                <img
                  src={SITE_CONFIG.images.mealPrep}
                  alt="Weekly meal prep glass containers filled with roasted sweet potatoes, steamed broccoli, herbed quinoa, grilled tofu, and fresh greens"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
                Why Use RajFoodBox?
              </h2>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                Built by {SITE_CONFIG.owner} within the {SITE_CONFIG.network}, RajFoodBox focuses on culinary
                accuracy, transparent data, and fast kitchen usability without clutter.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {[
                  {
                    title: 'Ingredient-Specific Density Math',
                    desc: 'Never uses one generic gram-per-cup multiplier across flour, sugar, oats, and honey.',
                  },
                  {
                    title: 'Verified Reference Nutrition Data',
                    desc: 'Macro totals draw from USDA FoodData Central averages and never invent missing values.',
                  },
                  {
                    title: 'Connected Meal & Grocery Workflow',
                    desc: 'Send planned meals directly from Daily or Weekly Meal Planner to your Grocery List.',
                  },
                  {
                    title: 'Private Local-First Speed',
                    desc: 'Runs directly in your browser with instant results, dark mode, and bookmark saving.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-sm text-[#422006] dark:text-amber-50">{item.title}</h3>
                      <p className="text-xs text-[#6B4423] dark:text-amber-200/75 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Adsterra 320x50 Banner between major homepage sections */}
        <Adsterra320x50 slotId="home-between-sections-320x50" />

        {/* 8. FOOD & COOKING INFORMATION + FEATURED GUIDES */}
        <section aria-labelledby="guides-heading">
          <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-7 sm:p-10 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 id="guides-heading" className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
                  Practical Food &amp; Cooking Knowledge Library
                </h2>
                <p className="text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed">
                  Alongside our 18 interactive calculators, RajFoodBox publishes 30 original, practical cooking guides
                  covering metric-to-cup conversions, baker’s percentages, food waste reduction, grocery planning, safe
                  storage temperatures, and beginner kitchen habits.
                </p>
                <div className="pt-1">
                  <Link
                    to="/articles"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-5 py-2.5 text-sm transition"
                  >
                    <BookOpen className="w-4 h-4" /> Explore All 30 Cooking Guides
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-amber-200/70 dark:border-amber-900/50 aspect-4/3 bg-amber-50 dark:bg-[#1B110B]">
                  <img
                    src={SITE_CONFIG.images.utensilsSpices}
                    alt="Warm terracotta Dutch oven pot, wooden cooking spoons, kitchen timer, fresh rosemary and thyme herbs, and spice bowls on a bright countertop"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredArticles.map((art) => (
              <Link
                key={art.slug}
                to={`/articles/${art.slug}`}
                className="group rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 hover:shadow-md hover:border-[#EA580C]/45 transition flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
                    <span className="text-[#EA580C] font-bold">{art.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C] transition">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#6B4423] dark:text-amber-200/75 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#EA580C]">
                  Read Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Adsterra 300x250 Banner before Homepage FAQs */}
        <Adsterra300x250 slotId="home-pre-faq-300x250" />

        {/* 9. HOMEPAGE FAQS */}
        <section aria-labelledby="home-faqs-heading" className="max-w-4xl mx-auto">
          <div className="text-center mb-7">
            <h2 id="home-faqs-heading" className="text-2xl sm:text-3xl font-extrabold text-[#422006] dark:text-amber-50">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
              Quick answers about our cooking calculators, density data, and privacy.
            </p>
          </div>
          <FaqAccordion faqs={HOME_FAQS} />
        </section>
      </div>
    </>
  );
}
