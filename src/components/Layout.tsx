import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Moon, Sun, Menu, X, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { RajFoodBoxLogo, ToolIcon } from './BrandAndIcons';
import { CATEGORIES, SITE_CONFIG } from '../data/siteConfig';
import { TOOLS } from '../data/toolsData';
import { ARTICLES } from '../data/articlesData';
import { RECIPES } from '../data/recipesData';
import { Adsterra320x50, AdsterraSocialBar } from './ads';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('rajfoodbox-theme', 'dark');
      } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('rajfoodbox-theme', 'light');
      } catch {}
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const matchedTools = q
    ? TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          t.slug.toLowerCase().includes(q)
      ).slice(0, 6)
    : TOOLS.filter((t) => t.popular).slice(0, 5);

  const matchedRecipes = q
    ? RECIPES.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.shortIntro.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.keywords.some((k) => k.toLowerCase().includes(q))
      ).slice(0, 4)
    : RECIPES.slice(0, 2);

  const matchedArticles = q
    ? ARTICLES.filter(
        (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/tools?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const popularFooterTools = TOOLS.filter((t) => t.popular).slice(0, 6);
  const hideBannerAds = [
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
    '/404',
  ].includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBEB] dark:bg-[#21150D] text-[#422006] dark:text-[#FEF3C7]">
      {/* Global Adsterra Social Bar — loaded strictly once */}
      <AdsterraSocialBar />
      {/* Exact RajToolBox Sticky Header Structure */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#190F09]/95 backdrop-blur-md border-b border-amber-200/70 dark:border-amber-900/45">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: Identical Logo Placement */}
          <Link to="/" aria-label="RajFoodBox Homepage" className="focus:outline-none">
            <RajFoodBoxLogo />
          </Link>

          {/* Center: Clean Single-Line Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#6B4423] dark:text-amber-200/85">
            <Link to="/tools" className="hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0">
              All Tools
            </Link>
            <Link to="/recipes" className="hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0">
              Recipes
            </Link>
            <Link to="/categories" className="hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0">
              Categories
            </Link>
            <Link to="/articles" className="hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0">
              Guides
            </Link>
            <Link to="/about" className="hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0">
              About
            </Link>
          </nav>

          {/* Right: Exact RajToolBox Rounded-Square Action Buttons (Search, Dark Mode, Mobile Menu) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools and articles"
              className="w-10 h-10 rounded-xl border border-amber-200/80 dark:border-amber-900/55 bg-white dark:bg-[#2C1C12] hover:border-[#EA580C] text-[#EA580C] flex items-center justify-center shadow-2xs transition cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-amber-200/80 dark:border-amber-900/55 bg-white dark:bg-[#2C1C12] hover:border-[#EA580C] text-[#EA580C] flex items-center justify-center shadow-2xs transition cursor-pointer"
            >
              {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-xl border border-amber-200/80 dark:border-amber-900/55 bg-white dark:bg-[#2C1C12] hover:border-[#EA580C] text-[#422006] dark:text-amber-100 flex items-center justify-center shadow-2xs transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#190F09] px-4 py-4 shadow-lg">
            <nav className="flex flex-col gap-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'Smart Recipes', to: '/recipes' },
                { label: 'All 18 Cooking Tools', to: '/tools' },
                { label: 'Tool Categories (8)', to: '/categories' },
                { label: 'Cooking & Food Guides (30)', to: '/articles' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-3.5 py-2.5 rounded-xl font-semibold text-sm text-[#422006] dark:text-amber-100 hover:bg-amber-50 dark:hover:bg-[#2C1C12] hover:text-[#EA580C] transition"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center p-4 pt-20"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200 dark:border-amber-900/60 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-amber-100 dark:border-amber-900/45">
              <Search className="w-5 h-5 text-[#EA580C] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recipes, 18 cooking tools & 30 guides..."
                className="flex-1 bg-transparent text-sm text-[#422006] dark:text-amber-50 placeholder:text-stone-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-stone-400 hover:text-[#422006] dark:hover:text-amber-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
            <div className="p-4 max-h-[65vh] overflow-y-auto space-y-4">
              {matchedRecipes.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#16A34A] px-2 mb-2">
                    {q ? 'Matching Smart Recipes' : 'Featured Smart Recipe'}
                  </div>
                  <div className="space-y-1">
                    {matchedRecipes.map((rec) => (
                      <Link
                        key={rec.slug}
                        to={`/recipes/${rec.slug}/`}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-amber-50 dark:hover:bg-[#21150D] transition"
                      >
                        <img
                          src={rec.heroImage}
                          alt={rec.title}
                          className="w-10 h-10 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[#422006] dark:text-amber-50 truncate">{rec.title}</div>
                          <div className="text-xs text-[#6B4423] dark:text-amber-200/70 truncate">
                            {rec.cuisine} · {rec.totalTimeMinutes} min · Scales 1–100
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#EA580C] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C] px-2 mb-2">
                  {q ? 'Matching Tools' : 'Popular Cooking Tools'}
                </div>
                {matchedTools.length === 0 ? (
                  <p className="text-sm text-[#6B4423] dark:text-amber-200/70 px-2 py-2">No tools matched "{searchQuery}".</p>
                ) : (
                  <div className="space-y-1">
                    {matchedTools.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/${tool.slug}`}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-amber-50 dark:hover:bg-[#21150D] transition"
                      >
                        <span className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-[#EA580C] flex items-center justify-center shrink-0">
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[#422006] dark:text-amber-50 truncate">{tool.name}</div>
                          <div className="text-xs text-[#6B4423] dark:text-amber-200/70 truncate">{tool.shortDescription}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#EA580C] shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {matchedArticles.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#D97706] px-2 mb-2">
                    Matching Guides
                  </div>
                  <div className="space-y-1">
                    {matchedArticles.map((art) => (
                      <Link
                        key={art.slug}
                        to={`/articles/${art.slug}`}
                        className="block px-3 py-2 rounded-xl hover:bg-amber-50 dark:hover:bg-[#21150D] transition"
                      >
                        <div className="text-sm font-semibold text-[#422006] dark:text-amber-50">{art.title}</div>
                        <div className="text-xs text-[#6B4423] dark:text-amber-200/65">{art.category} · {art.readTime}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile-friendly 320x50 Banner below header (non-sticky, content pages only) */}
      {!hideBannerAds && (
        <div className="w-full max-w-6xl mx-auto px-2 sm:px-6 pt-2">
          <Adsterra320x50 slotId="header-below-320x50" className="my-2" />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Mobile-friendly 320x50 Banner above footer */}
      {!hideBannerAds && (
        <div className="w-full max-w-6xl mx-auto px-2 sm:px-6 mt-10">
          <Adsterra320x50 slotId="footer-above-320x50" className="my-2" />
        </div>
      )}

      {/* Exact RajToolBox Footer Architecture */}
      <footer className="bg-white dark:bg-[#190F09] border-t border-amber-200/75 dark:border-amber-900/45 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column matching RajToolBox screenshot */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block">
                <RajFoodBoxLogo size="lg" />
              </Link>
              <p className="text-sm font-medium text-[#6B4423] dark:text-amber-200/85">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </p>
              <p className="text-sm text-[#6B4423] dark:text-amber-200/75 leading-relaxed">
                {SITE_CONFIG.description} All ingredient calculations, conversions, and meal planners run locally in
                your browser.
              </p>
              <div className="space-y-2.5 pt-2 text-sm text-[#6B4423] dark:text-amber-200/80">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="underline decoration-amber-300 hover:text-[#EA580C] transition"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D97706] shrink-0" />
                  <span>
                    Founder: {SITE_CONFIG.owner} · {SITE_CONFIG.network}
                  </span>
                </div>
              </div>
            </div>

            {/* CATEGORIES Column */}
            <div className="lg:col-span-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C] mb-4">
                Categories
              </h2>
              <ul className="space-y-2.5 text-sm text-[#6B4423] dark:text-amber-200/80">
                {CATEGORIES.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link to={`/category/${cat.slug}`} className="hover:text-[#EA580C] transition">
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    to="/categories"
                    className="inline-flex items-center gap-1 font-semibold text-[#EA580C] hover:underline"
                  >
                    View All Categories <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* POPULAR TOOLS Column */}
            <div className="lg:col-span-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C] mb-4">
                Popular Tools
              </h2>
              <ul className="space-y-2.5 text-sm text-[#6B4423] dark:text-amber-200/80">
                {popularFooterTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link to={`/${tool.slug}`} className="hover:text-[#EA580C] transition">
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* RESOURCES & LEGAL Column */}
            <div className="lg:col-span-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C] mb-4">
                Information
              </h2>
              <ul className="space-y-2.5 text-sm text-[#6B4423] dark:text-amber-200/80">
                <li>
                  <Link to="/recipes" className="hover:text-[#EA580C] transition">
                    Smart Recipes
                  </Link>
                </li>
                <li>
                  <Link to="/articles" className="hover:text-[#EA580C] transition">
                    Cooking Guides (30)
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#EA580C] transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#EA580C] transition">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-[#EA580C] transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="hover:text-[#EA580C] transition">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/disclaimer" className="hover:text-[#EA580C] transition">
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-amber-100 dark:border-amber-900/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B4423] dark:text-amber-200/60">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain.replace('https://', '')}). Founded by{' '}
              <strong className="text-[#422006] dark:text-amber-100">{SITE_CONFIG.owner}</strong> · Part of{' '}
              {SITE_CONFIG.network}.
            </p>
            <p>100% Free Client-Side Food &amp; Cooking Utilities</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
