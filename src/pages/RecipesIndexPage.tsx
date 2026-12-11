import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  ChefHat,
  ChevronRight,
  Clock,
  Search,
  Users,
} from 'lucide-react';
import {
  DISCOVERY_CATEGORIES,
  RECIPES,
  type DiscoveryCategory,
} from '../data/recipesData';
import { SeoHead } from '../components/SeoHead';
import { useSavedRecipes } from '../hooks/useSavedRecipes';
import { Adsterra300x250 } from '../components/ads';

export function RecipesIndexPage() {
  const [query, setQuery] = useState('');
  const [selectedDiscovery, setSelectedDiscovery] = useState<'ALL' | DiscoveryCategory>('ALL');
  const [onlySaved, setOnlySaved] = useState(false);
  const { savedSlugs, isRecipeSaved, toggleSavedRecipe } = useSavedRecipes();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECIPES.filter((r) => {
      if (onlySaved && !savedSlugs.includes(r.slug)) return false;
      if (selectedDiscovery !== 'ALL' && !r.discoveryCategories.includes(selectedDiscovery)) {
        return false;
      }
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.shortIntro.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedDiscovery, onlySaved, savedSlugs]);

  return (
    <>
      <SeoHead
        title="Smart Recipes & Trending Food Collection | RajFoodBox"
        description="Discover interactive smart recipes on RajFoodBox with live serving size calculators, ingredient unit converters, shopping lists, cooking timers, and verified USDA nutrition estimates."
        canonicalPath="/recipes"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Recipes', url: '/recipes' },
        ]}
        itemListSchema={{
          name: 'RajFoodBox Smart Recipes Collection',
          description:
            'Interactive home-cooking recipes with serving size scaling, unit conversion, shopping lists, and cooking mode.',
          items: RECIPES.map((r) => ({
            name: r.title,
            url: `/recipes/${r.slug}/`,
          })),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-8 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75"
        >
          <Link to="/" className="hover:text-[#EA580C]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">Smart Recipes</span>
        </nav>

        {/* Page Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
              Interactive Smart Recipe System
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#422006] dark:text-amber-50">
              Smart Recipes &amp; Food Discovery
            </h1>
            <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/80 max-w-2xl leading-relaxed">
              Every recipe on RajFoodBox includes an instant serving size calculator (1–100 people), ingredient-specific
              unit converter, categorized shopping list, step-by-step Cooking Mode, multi-timer, and nutrition breakdown.
            </p>
          </div>

          <div className="w-full md:w-80 flex items-center gap-2 rounded-2xl bg-white dark:bg-[#2C1C12] border border-amber-200 dark:border-amber-900/60 px-3.5 py-2.5 shadow-2xs">
            <Search className="w-4 h-4 text-[#EA580C] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search smart recipes..."
              aria-label="Search smart recipes"
              className="flex-1 bg-transparent text-sm text-[#422006] dark:text-amber-50 focus:outline-none"
            />
          </div>
        </div>

        {/* Discovery Categories Filter Bar */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter recipes by discovery category">
          <button
            type="button"
            onClick={() => {
              setSelectedDiscovery('ALL');
              setOnlySaved(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedDiscovery === 'ALL' && !onlySaved
                ? 'bg-[#EA580C] text-white'
                : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
            }`}
          >
            All Published ({RECIPES.length})
          </button>

          <button
            type="button"
            onClick={() => setOnlySaved((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              onlySaved
                ? 'bg-[#EA580C] text-white'
                : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" /> Saved ({savedSlugs.length})
          </button>

          {DISCOVERY_CATEGORIES.map((cat) => {
            const count = RECIPES.filter((r) => r.discoveryCategories.includes(cat.name)).length;
            const active = selectedDiscovery === cat.name && !onlySaved;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedDiscovery(cat.name);
                  setOnlySaved(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Recipe Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((recipe) => {
              const saved = isRecipeSaved(recipe.slug);
              return (
                <article
                  key={recipe.id}
                  className="group rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 overflow-hidden shadow-xs hover:shadow-md hover:border-[#EA580C]/50 transition flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/recipes/${recipe.slug}/`}
                      className="block aspect-16/10 bg-amber-100 dark:bg-[#1B110B] overflow-hidden"
                    >
                      <img
                        src={recipe.heroImage}
                        alt={recipe.heroImageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
                        <div>
                          <span className="text-[#EA580C] font-bold">{recipe.editorialLabel}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{recipe.category}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSavedRecipe(recipe.slug)}
                          aria-label={saved ? `Unsave ${recipe.title}` : `Save ${recipe.title}`}
                          aria-pressed={saved}
                          className={`p-1 rounded-lg transition cursor-pointer ${
                            saved ? 'text-[#EA580C]' : 'text-stone-400 hover:text-[#EA580C]'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <h2 className="mt-2.5 text-lg font-extrabold text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C] transition leading-snug">
                        <Link to={`/recipes/${recipe.slug}/`}>{recipe.title}</Link>
                      </h2>

                      <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed line-clamp-3">
                        {recipe.shortIntro}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#6B4423] dark:text-amber-200/80">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#EA580C]" /> {recipe.totalTimeMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#EA580C]" /> Scales 1–100
                        </span>
                        <span>Published {recipe.publishedDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-amber-100 dark:border-amber-900/40 flex items-center justify-between text-xs font-bold">
                    <Link
                      to={`/recipes/${recipe.slug}/`}
                      className="inline-flex items-center gap-1 text-[#EA580C]"
                    >
                      Open Smart Recipe
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <span className="font-normal text-[#6B4423] dark:text-amber-300/70">
                      {recipe.dietaryType}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-10 text-center space-y-3">
            <ChefHat className="w-8 h-8 text-[#EA580C] mx-auto" />
            <h2 className="text-lg font-extrabold text-[#422006] dark:text-amber-50">
              {onlySaved
                ? 'No saved recipes yet'
                : `No published recipes in ${selectedDiscovery === 'ALL' ? 'this search' : selectedDiscovery} yet`}
            </h2>
            <p className="text-sm text-[#6B4423] dark:text-amber-200/80 max-w-lg mx-auto">
              RajFoodBox publishes tested, original smart recipes rather than filler entries. Reset the filter to view
              available recipes, or use our 18 kitchen calculators with any of your own recipes.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedDiscovery('ALL');
                  setOnlySaved(false);
                }}
                className="rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-5 py-2.5 text-sm cursor-pointer"
              >
                Show Published Recipes
              </button>
              <Link
                to="/tools"
                className="rounded-xl border border-amber-200 dark:border-amber-900/60 px-5 py-2.5 text-sm font-bold text-[#422006] dark:text-amber-100 hover:border-[#EA580C]"
              >
                Open 18 Cooking Calculators
              </Link>
            </div>
          </div>
        )}

        <Adsterra300x250 slotId="recipes-index-bottom" />
      </div>
    </>
  );
}
