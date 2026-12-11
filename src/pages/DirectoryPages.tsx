import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  FileEdit,
  Search,
  Sigma,
  User,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  ARTICLE_CATEGORIES,
  ARTICLE_CATEGORY_MAP,
  GUIDE_CATEGORIES,
  GUIDE_CATEGORY_MAP,
} from '../content/categories';
import {
  DRAFT_GUIDES,
  PUBLISHED_GUIDES,
  getDraftGuidesByCategory,
  getPublishedGuidesByCategory,
  searchGuideEntries,
} from '../content/guides';
import {
  PUBLISHED_ARTICLES,
  PUBLISHED_ARTICLE_BY_SLUG,
  getPublishedArticlesByCategory,
  searchPublishedArticles,
} from '../content/articles';
import type { GuideKind } from '../content/types';
import { SeoHead } from '../components/SeoHead';
import { MathIcon } from '../components/BrandAndIcons';
import { GuideCard } from '../components/GuideCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './TrustPages';

interface AllGuidesPageProps {
  presetKind?: GuideKind;
  pageTitle?: string;
  pageDescription?: string;
  canonicalPath?: string;
}

export function AllGuidesPage({
  presetKind,
  pageTitle = 'All Mathematics Guides',
  pageDescription = 'Search and browse step-by-step mathematics tool guides, formula explanations, and beginner tutorials on RajMathBox.info.',
  canonicalPath = '/guides',
}: AllGuidesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialType = (searchParams.get('type') as GuideKind | null) || presetKind || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedKind, setSelectedKind] = useState<string>(initialType);
  const [onlySaved, setOnlySaved] = useState(false);

  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) next.set('q', val);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const filteredPublished = useMemo(() => {
    let list = searchGuideEntries(PUBLISHED_GUIDES, query);
    if (selectedCategory !== 'all') list = list.filter((g) => g.categorySlug === selectedCategory);
    if (selectedKind !== 'all') list = list.filter((g) => g.kind === selectedKind);
    if (onlySaved) list = list.filter((g) => bookmarks.includes(g.slug));
    return list;
  }, [query, selectedCategory, selectedKind, onlySaved, bookmarks]);

  const filteredDrafts = useMemo(() => {
    let list = searchGuideEntries(DRAFT_GUIDES, query);
    if (selectedCategory !== 'all') list = list.filter((g) => g.categorySlug === selectedCategory);
    if (selectedKind !== 'all') list = list.filter((g) => g.kind === selectedKind);
    return list;
  }, [query, selectedCategory, selectedKind]);

  return (
    <>
      <SeoHead
        title={`${pageTitle} | ${SITE_CONFIG.brandName}`}
        description={pageDescription}
        canonicalPath={canonicalPath}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: pageTitle, url: canonicalPath },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-4">
            <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="font-medium text-[#18213B] dark:text-[#F1F5FF]">{pageTitle}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] tracking-tight">
            {pageTitle}
          </h1>
          <p className="mt-2.5 text-base text-[#64708A] dark:text-[#9EB0D1] max-w-3xl leading-relaxed">
            {pageDescription}
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-4 sm:p-5 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search by tool name, math topic, formula, or keyword..."
                aria-label="Search guides"
                className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] pl-10 pr-4 py-2.5 text-sm text-[#18213B] dark:text-[#F1F5FF] placeholder:text-[#64708A] dark:placeholder:text-[#9EB0D1] focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
                className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] px-3.5 py-2.5 text-sm text-[#18213B] dark:text-[#F1F5FF] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">All 20 Categories</option>
                {GUIDE_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name} ({getPublishedGuidesByCategory(cat.slug).length} Published)
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => setOnlySaved((p) => !p)}
                className={`w-full h-full min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  onlySaved
                    ? 'border-[#EAB308] bg-[#EAB308]/15 text-[#A16207] dark:text-[#FACC15]'
                    : 'border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] text-[#18213B] dark:text-[#F1F5FF] hover:border-[#2563EB]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${onlySaved ? 'fill-current' : ''}`} />
                Saved ({bookmarks.length})
              </button>
            </div>
          </div>

          {!presetKind && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                { value: 'all', label: 'All Types' },
                { value: 'tool-tutorial', label: 'Tool Tutorials' },
                { value: 'formula-guide', label: 'Formula Guides' },
                { value: 'beginner-guide', label: 'Beginner Guides' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setSelectedKind(tab.value)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    selectedKind === tab.value
                      ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                      : 'bg-[#F5F7FF] dark:bg-[#0B1020] text-[#64708A] dark:text-[#9EB0D1] hover:text-[#18213B] dark:hover:text-[#F1F5FF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Published Guides Section */}
        <section className="mb-14">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
              Published Guides ({filteredPublished.length})
            </h2>
            <Link
              to="/guide-template-preview"
              className="text-xs sm:text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              Inspect 18-Section Guide Template →
            </Link>
          </div>

          {filteredPublished.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPublished.map((guide) => (
                <GuideCard
                  key={guide.slug}
                  guide={guide}
                  isBookmarked={isBookmarked(guide.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-8 text-center">
              <BookOpen className="w-8 h-8 text-[#312E81] dark:text-[#60A5FA] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">
                {onlySaved
                  ? 'No Saved Published Guides Yet'
                  : query.trim()
                  ? `No published guides matched "${query.trim()}"`
                  : '0 Published Guides Currently Live'}
              </h3>
              <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1] max-w-xl mx-auto leading-relaxed">
                RajMathBox.info does not publish fabricated tool instructions. Once author-verified content is added
                and switched from <code className="font-mono text-xs px-1 py-0.5 rounded bg-[#F5F7FF] dark:bg-[#0B1020]">draft</code> to{' '}
                <code className="font-mono text-xs px-1 py-0.5 rounded bg-[#F5F7FF] dark:bg-[#0B1020]">published</code> in{' '}
                <code className="font-mono text-xs px-1 py-0.5 rounded bg-[#F5F7FF] dark:bg-[#0B1020]">src/content/guides.ts</code>,
                each guide goes live here automatically.
              </p>
            </div>
          )}
        </section>

        {/* Planned Draft Guide Topics (Clearly Separated & Never Counted as Published) */}
        {!onlySaved && filteredDrafts.length > 0 && (
          <section className="pt-8 border-t border-[#DFE5F2] dark:border-[#243055]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1] inline-flex items-center gap-1.5">
                  <FileEdit className="w-3.5 h-3.5" />
                  Editorial Draft Queue
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
                  Planned Mathematics Guide Topics ({filteredDrafts.length} Draft)
                </h2>
                <p className="mt-1 text-sm text-[#64708A] dark:text-[#9EB0D1]">
                  These planned topics are configured in draft mode awaiting verified instructions and examples. They
                  are excluded from published counts and the sitemap.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDrafts.map((draft) => (
                <GuideCard key={draft.slug} guide={draft} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export function CategoriesPage() {
  return (
    <>
      <SeoHead
        title={`Mathematics Guide Categories (20) | ${SITE_CONFIG.brandName}`}
        description="Browse all 20 mathematics guide categories on RajMathBox.info including percentage, fraction, scientific, algebra, equations, geometry, and exam mathematics."
        canonicalPath="/categories"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Categories', url: '/categories' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-4">
          <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-[#18213B] dark:text-[#F1F5FF]">All 20 Categories</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] tracking-tight">
          Mathematics Guide Categories
        </h1>
        <p className="mt-2.5 text-base text-[#64708A] dark:text-[#9EB0D1] max-w-3xl">
          Explore all 20 structured mathematics guide categories. Each card displays the accurate count of published
          guides currently live in that category.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GUIDE_CATEGORIES.map((cat) => {
            const publishedCount = getPublishedGuidesByCategory(cat.slug).length;
            const draftCount = getDraftGuidesByCategory(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm hover:shadow-md hover:border-[#2563EB]/45 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] group-hover:bg-[#312E81] group-hover:text-white dark:group-hover:bg-[#2563EB] flex items-center justify-center transition-colors shrink-0">
                      <MathIcon name={cat.iconName} className="w-6 h-6" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                      {publishedCount} Published
                    </span>
                  </div>
                  <h2 className="mt-5 text-lg font-bold text-[#18213B] dark:text-[#F1F5FF] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DFE5F2]/80 dark:border-[#243055] flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA] inline-flex items-center gap-1.5">
                    Explore Category
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  {draftCount > 0 && (
                    <span className="text-xs font-medium text-[#64708A] dark:text-[#9EB0D1]">
                      {draftCount} Planned Draft
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const category = slug ? GUIDE_CATEGORY_MAP[slug] : undefined;
  if (!category) {
    return <NotFoundPage />;
  }

  const publishedGuides = getPublishedGuidesByCategory(category.slug);
  const draftGuides = getDraftGuidesByCategory(category.slug);
  const relatedCategories = category.relatedCategorySlugs
    .map((s) => GUIDE_CATEGORY_MAP[s])
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <SeoHead
        title={`${category.name} | ${SITE_CONFIG.brandName}`}
        description={category.description}
        canonicalPath={`/category/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Categories', url: '/categories' },
          { name: category.name, url: `/category/${category.slug}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-6">
          <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/categories" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Categories
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-[#18213B] dark:text-[#F1F5FF]">{category.name}</span>
        </nav>

        <header className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm mb-10">
          <div className="flex flex-wrap items-center gap-4">
            <span className="w-14 h-14 rounded-2xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <MathIcon name={category.iconName} className="w-7 h-7" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                {publishedGuides.length} Published {publishedGuides.length === 1 ? 'Guide' : 'Guides'}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
                {category.name}
              </h1>
            </div>
          </div>
          <p className="mt-4 text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed max-w-3xl">
            {category.description}
          </p>
        </header>

        {/* Published Guides in Category */}
        <section className="mb-12">
          <h2 className="text-xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] mb-5">
            Published Guides in {category.name} ({publishedGuides.length})
          </h2>

          {publishedGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {publishedGuides.map((g) => (
                <GuideCard
                  key={g.slug}
                  guide={g}
                  isBookmarked={isBookmarked(g.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7">
              <p className="text-sm sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                There are currently <strong className="font-semibold text-[#18213B] dark:text-[#F1F5FF]">0 published guides</strong>{' '}
                in {category.name}. Verified step-by-step tutorials will appear here as soon as they are published by{' '}
                {SITE_CONFIG.owner}.
              </p>
            </div>
          )}
        </section>

        {/* Draft Topics in Category */}
        {draftGuides.length > 0 && (
          <section className="mb-12">
            <h2 className="text-lg font-extrabold text-[#18213B] dark:text-[#F1F5FF] mb-4">
              Planned Draft Guide Topics ({draftGuides.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {draftGuides.map((d) => (
                <GuideCard key={d.slug} guide={d} />
              ))}
            </div>
          </section>
        )}

        {/* Related Categories */}
        {relatedCategories.length > 0 && (
          <section className="pt-8 border-t border-[#DFE5F2] dark:border-[#243055]">
            <h2 className="text-xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] mb-5">
              Related Mathematics Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedCategories.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/category/${rel.slug}`}
                  className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-5 hover:border-[#2563EB]/45 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                      <MathIcon name={rel.iconName} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-[#18213B] dark:text-[#F1F5FF] group-hover:text-[#2563EB] truncate">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-[#64708A] dark:text-[#9EB0D1]">
                        {getPublishedGuidesByCategory(rel.slug).length} Published
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export function LearningArticlesPage() {
  const [query, setQuery] = useState('');
  const filteredArticles = useMemo(() => searchPublishedArticles(query), [query]);

  return (
    <>
      <SeoHead
        title={`Mathematics Learning Articles (14 Topics) | ${SITE_CONFIG.brandName}`}
        description="Explore educational mathematics learning articles across 14 core subjects including Algebra, Arithmetic, Number System, Geometry, Mensuration, Trigonometry, Statistics, and Competitive Exam Mathematics."
        canonicalPath="/articles"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Learning Articles', url: '/articles' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-4">
          <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-[#18213B] dark:text-[#F1F5FF]">Learning Articles</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] tracking-tight">
          Educational Mathematics Learning Articles
        </h1>
        <p className="mt-2.5 text-base text-[#64708A] dark:text-[#9EB0D1] max-w-3xl">
          Structured educational study articles covering 14 mathematics subject areas with clear definitions, formulas,
          and worked examples.
        </p>

        {/* Search Published Articles */}
        <div className="mt-6 max-w-xl relative">
          <Search className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search published learning articles..."
            aria-label="Search learning articles"
            className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] pl-10 pr-4 py-3 text-sm text-[#18213B] dark:text-[#F1F5FF] placeholder:text-[#64708A] dark:placeholder:text-[#9EB0D1] focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        {/* All 14 Educational Article Categories */}
        <section className="mt-10">
          <h2 className="text-xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] mb-5">
            14 Mathematics Subject Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ARTICLE_CATEGORIES.map((cat) => {
              const count = getPublishedArticlesByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/articles/category/${cat.slug}`}
                  className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-5 shadow-sm hover:shadow-md hover:border-[#2563EB]/45 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] group-hover:bg-[#312E81] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                        <MathIcon name={cat.iconName} className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                        {count} Published
                      </span>
                    </div>
                    <h3 className="mt-4 font-bold text-base text-[#18213B] dark:text-[#F1F5FF] group-hover:text-[#2563EB]">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#DFE5F2]/80 dark:border-[#243055] flex items-center justify-between text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    <span>Browse Subject</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Published Articles Listing */}
        <section className="mt-14 pt-8 border-t border-[#DFE5F2] dark:border-[#243055]">
          <h2 className="text-xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] mb-5">
            Published Learning Articles ({filteredArticles.length})
          </h2>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm hover:shadow-md hover:border-[#2563EB]/45 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
                      {ARTICLE_CATEGORY_MAP[art.categorySlug]?.name || 'Mathematics'}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#18213B] dark:text-[#F1F5FF] group-hover:text-[#2563EB]">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1] line-clamp-2">
                      {art.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#DFE5F2]/80 dark:border-[#243055] flex items-center justify-between text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-8 text-center">
              <p className="text-sm sm:text-base text-[#64708A] dark:text-[#9EB0D1] max-w-xl mx-auto leading-relaxed">
                {PUBLISHED_ARTICLES.length === 0
                  ? '0 learning articles are currently published. Add original mathematics articles to src/content/articles.ts with status: "published" to publish them cleanly here.'
                  : `No published articles matched "${query}".`}
              </p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export function ArticleCategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? ARTICLE_CATEGORY_MAP[slug] : undefined;

  if (!category) {
    return <NotFoundPage />;
  }

  const articles = getPublishedArticlesByCategory(category.slug);

  return (
    <>
      <SeoHead
        title={`${category.name} Articles | ${SITE_CONFIG.brandName}`}
        description={category.description}
        canonicalPath={`/articles/category/${category.slug}`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Learning Articles', url: '/articles' },
          { name: category.name, url: `/articles/category/${category.slug}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-6">
          <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/articles" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Learning Articles
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="font-medium text-[#18213B] dark:text-[#F1F5FF]">{category.name}</span>
        </nav>

        <header className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm mb-8">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-2xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <MathIcon name={category.iconName} className="w-6 h-6" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                {articles.length} Published {articles.length === 1 ? 'Article' : 'Articles'}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
                {category.name}
              </h1>
            </div>
          </div>
          <p className="mt-4 text-base text-[#64708A] dark:text-[#9EB0D1] max-w-3xl">{category.description}</p>
        </header>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((art) => (
              <Link
                key={art.slug}
                to={`/articles/${art.slug}`}
                className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm hover:shadow-md hover:border-[#2563EB]/45 transition-all flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF] group-hover:text-[#2563EB]">
                    {art.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1] line-clamp-2">
                    {art.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#DFE5F2]/80 dark:border-[#243055] flex items-center justify-between text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-8">
            <p className="text-sm sm:text-base text-[#64708A] dark:text-[#9EB0D1]">
              There are currently <strong className="font-semibold text-[#18213B] dark:text-[#F1F5FF]">0 published articles</strong>{' '}
              in {category.name}. Original mathematics study articles will appear here once published.
            </p>
            <Link
              to="/articles"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              ← Back to All 14 Article Topics
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? PUBLISHED_ARTICLE_BY_SLUG[slug] : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const category = ARTICLE_CATEGORY_MAP[article.categorySlug];

  return (
    <>
      <SeoHead
        title={article.seoTitle || `${article.title} | ${SITE_CONFIG.brandName}`}
        description={article.seoDescription || article.shortDescription}
        canonicalPath={`/articles/${article.slug}`}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Learning Articles', url: '/articles' },
          ...(category ? [{ name: category.name, url: `/articles/category/${category.slug}` }] : []),
          { name: article.title, url: `/articles/${article.slug}` },
        ]}
        faqs={article.faqs}
        articleSchema={{
          headline: article.title,
          description: article.seoDescription || article.shortDescription,
          datePublished: article.publishedDate,
          dateModified: article.updatedDate || article.publishedDate,
          section: category?.name || 'Mathematics',
          author: article.author || SITE_CONFIG.owner,
        }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-6">
          <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/articles" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
            Learning Articles
          </Link>
          {category && (
            <>
              <ChevronRight className="w-4 h-4" />
              <Link to={`/articles/category/${category.slug}`} className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#18213B] dark:text-[#F1F5FF] font-medium">{article.title}</span>
        </nav>

        <header className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm mb-8">
          {category && (
            <Link
              to={`/articles/category/${category.slug}`}
              className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              {category.name}
            </Link>
          )}
          <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF] leading-tight">
            {article.title}
          </h1>
          {article.intro && (
            <p className="mt-4 text-base sm:text-lg text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
              {article.intro}
            </p>
          )}
          <div className="mt-5 pt-4 border-t border-[#DFE5F2] dark:border-[#243055] flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#64708A] dark:text-[#9EB0D1]">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#312E81] dark:text-[#60A5FA]" />
              {article.author}
            </span>
            {article.updatedDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#312E81] dark:text-[#60A5FA]" />
                {article.updatedDate}
              </span>
            )}
            {article.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#312E81] dark:text-[#60A5FA]" />
                {article.readTime}
              </span>
            )}
          </div>
        </header>

        <div className="space-y-8">
          {article.sections?.map((sec, idx) => (
            <section
              key={idx}
              className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF]">{sec.heading}</h2>
              {sec.subheading && (
                <h3 className="mt-1.5 text-base font-semibold text-[#2563EB] dark:text-[#60A5FA]">{sec.subheading}</h3>
              )}
              <div className="mt-3 space-y-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          {article.formulas && article.formulas.length > 0 && (
            <section className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4 flex items-center gap-2">
                <Sigma className="w-5 h-5 text-[#312E81] dark:text-[#EAB308]" />
                Key Formulas
              </h2>
              <div className="space-y-4">
                {article.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border-l-4 border-l-[#EAB308] border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                      {f.name}
                    </p>
                    <p className="mt-1.5 font-mono text-base font-semibold text-[#18213B] dark:text-[#F1F5FF]">
                      {f.expression}
                    </p>
                    {f.explanation && (
                      <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1]">{f.explanation}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {article.faqs && article.faqs.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">Frequently Asked Questions</h2>
              <FaqAccordion items={article.faqs} />
            </section>
          )}
        </div>
      </article>
    </>
  );
}
