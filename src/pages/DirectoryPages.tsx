import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Search, ChevronRight, ArrowRight, Bookmark, BookOpen, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/BrandAndIcons';
import { FaqAccordion } from '../components/FaqAccordion';
import { CATEGORIES, CATEGORY_MAP, SITE_CONFIG } from '../data/siteConfig';
import { TOOLS, TOOL_BY_SLUG, type ToolDefinition } from '../data/toolsData';
import { ARTICLES, ARTICLE_BY_SLUG, type ArticleDefinition } from '../data/articlesData';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './TrustPages';
import { Adsterra300x250 } from '../components/ads';

/* ============================================================
   ALL TOOLS DIRECTORY (/tools)
   ============================================================ */
export function ToolsDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  useEffect(() => {
    const paramQ = searchParams.get('q') ?? '';
    setQuery(paramQ);
  }, [searchParams]);

  const q = query.trim().toLowerCase();
  const filtered = TOOLS.filter((tool) => {
    if (onlyBookmarked && !bookmarks.includes(tool.slug)) return false;
    if (selectedCat !== 'ALL' && tool.categoryId !== selectedCat) return false;
    if (!q) return true;
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.shortDescription.toLowerCase().includes(q) ||
      (CATEGORY_MAP[tool.categoryId]?.name.toLowerCase().includes(q) ?? false)
    );
  });

  return (
    <>
      <SeoHead
        title="All 18 Free Cooking & Food Tools | RajFoodBox"
        description="Browse and search all 18 free online cooking calculators, measurement converters, baking tools, meal planners, and grocery utilities on RajFoodBox."
        canonicalPath="/tools"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'All Tools', url: '/tools' },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">All Tools</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#422006] dark:text-amber-50">
              All {TOOLS.length} Cooking &amp; Food Tools
            </h1>
            <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/80">
              Every calculator, converter, and planner runs locally in your browser—100% free.
            </p>
          </div>
          <div className="w-full md:w-80 flex items-center gap-2 rounded-2xl bg-white dark:bg-[#2C1C12] border border-amber-200 dark:border-amber-900/60 px-3.5 py-2.5 shadow-2xs">
            <Search className="w-4 h-4 text-[#EA580C] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchParams(e.target.value ? { q: e.target.value } : {}, { replace: true });
              }}
              placeholder="Filter tools..."
              className="flex-1 bg-transparent text-sm text-[#422006] dark:text-amber-50 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCat('ALL');
              setOnlyBookmarked(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedCat === 'ALL' && !onlyBookmarked
                ? 'bg-[#EA580C] text-white'
                : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
            }`}
          >
            All ({TOOLS.length})
          </button>
          <button
            type="button"
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              onlyBookmarked
                ? 'bg-[#EA580C] text-white'
                : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" /> Saved ({bookmarks.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCat(cat.id);
                setOnlyBookmarked(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedCat === cat.id && !onlyBookmarked
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100 hover:border-[#EA580C]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-10 text-center space-y-3">
            <p className="font-bold text-[#422006] dark:text-amber-50">No tools found matching your filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCat('ALL');
                setOnlyBookmarked(false);
                setSearchParams({});
              }}
              className="rounded-xl bg-[#EA580C] text-white font-bold px-5 py-2.5 text-sm cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        )}

        <Adsterra300x250 slotId="tools-directory-bottom" />
      </div>
    </>
  );
}

/* ============================================================
   CATEGORIES INDEX (/categories)
   ============================================================ */
export function CategoriesPage() {
  return (
    <>
      <SeoHead
        title="Food & Cooking Tool Categories | RajFoodBox"
        description="Explore all 8 cooking and kitchen tool categories on RajFoodBox: Recipe Calculators, Cooking Converters, Baking Tools, Meal Planning, Grocery, Food Cost, Utilities, and Nutrition."
        canonicalPath="/categories"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Categories', url: '/categories' },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">Categories</span>
        </nav>

        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#422006] dark:text-amber-50">
            Food &amp; Cooking Tool Categories
          </h1>
          <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/80 max-w-2xl">
            Browse all {CATEGORIES.length} culinary categories covering everyday cooking, baking, budgeting, and weekly
            meal preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORIES.map((cat) => {
            const catTools = TOOLS.filter((t) => t.categoryId === cat.id);
            return (
              <div
                key={cat.id}
                className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-[#EA580C] flex items-center justify-center">
                      <ToolIcon name={cat.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#EA580C]">
                      {catTools.length} {catTools.length === 1 ? 'Tool' : 'Tools'}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-[#422006] dark:text-amber-50">
                    <Link to={`/category/${cat.slug}`} className="hover:text-[#EA580C] transition">
                      {cat.name}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-sm text-[#6B4423] dark:text-amber-200/75 leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-amber-100 dark:border-amber-900/40 pt-4">
                    {catTools.map((t) => (
                      <li key={t.slug}>
                        <Link
                          to={`/${t.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#422006] dark:text-amber-100 hover:text-[#EA580C] transition"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-[#EA580C]" />
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-amber-100 dark:border-amber-900/40">
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] hover:underline"
                  >
                    Open {cat.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <Adsterra300x250 slotId="categories-index-bottom" />
      </div>
    </>
  );
}

/* ============================================================
   SINGLE CATEGORY PAGE (/category/:slug)
   ============================================================ */
export function CategoryDetailPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!category) return <NotFoundPage />;

  const catTools = TOOLS.filter((t) => t.categoryId === category.id);
  const catArticles = ARTICLES.filter((a) => a.category === category.name);

  return (
    <>
      <SeoHead
        title={`${category.name} – Free Online Kitchen Tools | RajFoodBox`}
        description={category.description}
        canonicalPath={`/category/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Categories', url: '/categories' },
          { name: category.name, url: `/category/${category.slug}` },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <Link to="/categories" className="hover:text-[#EA580C]">Categories</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">{category.name}</span>
        </nav>

        <header className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-950/60 text-[#EA580C] flex items-center justify-center shrink-0">
            <ToolIcon name={category.iconName} className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#422006] dark:text-amber-50">{category.name}</h1>
            <p className="mt-2 text-sm sm:text-base text-[#6B4423] dark:text-amber-200/80 max-w-2xl">
              {category.description}
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {catTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>

        {/* Adsterra 300x250 Banner in category content area */}
        <Adsterra300x250 slotId={`category-${category.slug}`} />

        {catArticles.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#422006] dark:text-amber-50">
              Guides in {category.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {catArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-5 hover:border-[#EA580C] transition"
                >
                  <div className="text-xs text-[#6B4423] dark:text-amber-300/75">{art.readTime}</div>
                  <h3 className="mt-1.5 font-bold text-base text-[#422006] dark:text-amber-50">{art.title}</h3>
                  <p className="mt-2 text-xs text-[#6B4423] dark:text-amber-200/75 line-clamp-2">{art.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

/* ============================================================
   ARTICLES INDEX PAGE (/articles — All 30 Guides)
   ============================================================ */
export function ArticlesIndexPage() {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('ALL');

  const articleCategories = Array.from(new Set(ARTICLES.map((a) => a.category)));
  const q = query.trim().toLowerCase();

  const filtered = ARTICLES.filter((art) => {
    if (selectedCat !== 'ALL' && art.category !== selectedCat) return false;
    if (!q) return true;
    return (
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <SeoHead
        title="30 Cooking, Measurement & Meal Planning Guides | RajFoodBox"
        description="Read 30 practical, original food and cooking guides covering cups-to-grams conversions, recipe scaling, baking math, meal prep, grocery planning, and kitchen safety."
        canonicalPath="/articles"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Cooking Guides', url: '/articles' },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">Cooking Guides</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#422006] dark:text-amber-50">
              Cooking, Baking &amp; Meal Planning Guides ({ARTICLES.length})
            </h1>
            <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/80 max-w-2xl">
              Practical kitchen references, worked conversion examples, and everyday food tips authored for{' '}
              {SITE_CONFIG.brandName}.
            </p>
          </div>
          <div className="w-full md:w-80 flex items-center gap-2 rounded-2xl bg-white dark:bg-[#2C1C12] border border-amber-200 dark:border-amber-900/60 px-3.5 py-2.5 shadow-2xs">
            <Search className="w-4 h-4 text-[#EA580C] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 30 guides..."
              className="flex-1 bg-transparent text-sm text-[#422006] dark:text-amber-50 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat('ALL')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              selectedCat === 'ALL'
                ? 'bg-[#EA580C] text-white'
                : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100'
            }`}
          >
            All Topics ({ARTICLES.length})
          </button>
          {articleCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#EA580C] text-white'
                  : 'bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 text-[#422006] dark:text-amber-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <article
              key={art.slug}
              className="group rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 shadow-xs hover:shadow-md hover:border-[#EA580C]/45 transition flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
                  <span className="text-[#EA580C] font-bold">{art.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{art.readTime}</span>
                </div>
                <h2 className="mt-2.5 text-lg font-extrabold text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C] transition">
                  <Link to={`/articles/${art.slug}`}>{art.title}</Link>
                </h2>
                <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/75 leading-relaxed line-clamp-3">
                  {art.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-amber-100 dark:border-amber-900/40 flex items-center justify-between text-xs font-bold">
                <Link to={`/articles/${art.slug}`} className="inline-flex items-center gap-1 text-[#EA580C]">
                  Read Full Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <span className="font-normal text-stone-400 dark:text-amber-200/45">{art.publishedDate}</span>
              </div>
            </article>
          ))}
        </div>

        <Adsterra300x250 slotId="articles-index-bottom" />
      </div>
    </>
  );
}

/* ============================================================
   ARTICLE DETAIL PAGE (/articles/:slug)
   ============================================================ */
export function ArticleDetailPage() {
  const { slug } = useParams();
  const article: ArticleDefinition | undefined = slug ? ARTICLE_BY_SLUG[slug] : undefined;
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!article) return <NotFoundPage />;

  const relatedTools = article.relatedToolSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => ARTICLE_BY_SLUG[s])
    .filter((a): a is ArticleDefinition => Boolean(a));

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Cooking Guides', url: '/articles' },
    { name: article.title, url: `/articles/${article.slug}` },
  ];

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/articles/${article.slug}`}
        ogType="article"
        breadcrumbs={breadcrumbs}
        faqs={article.faqs}
        articleSchema={{
          headline: article.title,
          description: article.seoDescription,
          datePublished: article.publishedDate,
          dateModified: article.publishedDate,
          section: article.category,
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <Link to="/articles" className="hover:text-[#EA580C]">Cooking Guides</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">{article.title}</span>
        </nav>

        <article className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 sm:p-10 space-y-8 shadow-xs">
          <header className="space-y-3 border-b border-amber-100 dark:border-amber-900/40 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6B4423] dark:text-amber-300/75">
              <span className="text-[#EA580C] font-bold uppercase tracking-wider">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {SITE_CONFIG.owner}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {article.publishedDate}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#422006] dark:text-amber-50">
              {article.title}
            </h1>
            <p className="text-base text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
              {article.intro}
            </p>
          </header>

          {/* 300x250 Banner after introductory content */}
          <Adsterra300x250 slotId={`article-intro-${article.slug}`} />

          <div className="space-y-8">
            {article.sections.map((sec, secIdx) => (
              <React.Fragment key={sec.heading}>
                <section className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50">
                    {sec.heading}
                  </h2>
                  {sec.subheading && (
                    <h3 className="text-base font-bold text-[#EA580C]">{sec.subheading}</h3>
                  )}
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-sm sm:text-base text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {sec.exampleBox && (
                    <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/75 dark:bg-[#1B110B] p-4 sm:p-5">
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                        <span>{sec.exampleBox.label}</span>
                      </div>
                      <p className="mt-2 font-mono text-xs sm:text-sm text-[#422006] dark:text-amber-100 leading-relaxed">
                        {sec.exampleBox.detail}
                      </p>
                    </div>
                  )}
                </section>
                {/* 300x250 Banner between major sections on longer articles */}
                {article.sections.length >= 3 && secIdx === 1 && (
                  <Adsterra300x250 slotId={`article-mid-${article.slug}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </article>

        {/* FAQs */}
        {article.faqs.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold text-[#422006] dark:text-amber-50 mb-4">
              Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={article.faqs} />
          </section>
        )}

        {/* 300x250 Banner before related tools / related articles */}
        {(relatedTools.length > 0 || relatedArticles.length > 0) && (
          <Adsterra300x250 slotId={`article-related-${article.slug}`} />
        )}

        {/* Related Interactive Tools */}
        {relatedTools.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold text-[#422006] dark:text-amber-50 mb-4">
              Try Related RajFoodBox Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedArticles.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6">
            <h2 className="text-lg font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-[#EA580C]" /> Continue Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/articles/${rel.slug}`}
                  className="rounded-2xl border border-amber-100 dark:border-amber-900/45 bg-amber-50/50 dark:bg-[#1B110B] p-4 hover:border-[#EA580C] transition"
                >
                  <div className="text-xs font-bold text-[#EA580C]">{rel.category}</div>
                  <div className="mt-1 font-bold text-sm text-[#422006] dark:text-amber-50">{rel.title}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
