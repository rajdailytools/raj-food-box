import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Mail, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';

function LegalShell({
  title,
  seoTitle,
  seoDescription,
  canonicalPath,
  children,
}: {
  title: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        canonicalPath={canonicalPath}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: title, url: canonicalPath },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#6B4423] dark:text-amber-300/75">
          <Link to="/" className="hover:text-[#EA580C]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="font-semibold text-[#422006] dark:text-amber-50">{title}</span>
        </nav>

        <article className="rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 p-6 sm:p-10 shadow-xs space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#422006] dark:text-amber-50">{title}</h1>
          <div className="space-y-4 text-sm sm:text-base text-[#6B4423] dark:text-amber-200/85 leading-relaxed">
            {children}
          </div>
        </article>
      </div>
    </>
  );
}

export function AboutPage() {
  return (
    <LegalShell
      title="About Us"
      seoTitle="About RajFoodBox – Founded by Raj Singh Sengar | RajToolBox Network"
      seoDescription="Learn about RajFoodBox, our mission to simplify everyday cooking calculations and meal planning, and founder Raj Singh Sengar of the RajToolBox Network."
      canonicalPath="/about"
    >
      <p>
        <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain.replace('https://', '')}) is a dedicated food,
        cooking, baking, and meal-planning utility platform built to make everyday kitchen math faster, clearer, and
        more reliable.
      </p>
      <p>
        Founded by <strong>{SITE_CONFIG.owner}</strong> as part of the <strong>{SITE_CONFIG.network}</strong>,
        RajFoodBox follows the same core philosophy as RajToolBox: every tool should load instantly, remain 100% free
        without mandatory signups, respect your privacy by running directly in your browser, and rely on honest,
        accurate data.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">What We Build</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>18 Functional Kitchen Utilities:</strong> From ingredient-specific Cups to Grams converters and
          baker’s percentage calculators to recipe cost sheets, daily/weekly meal planners, grocery checklist
          generators, USDA-referenced nutrition estimators, and multi-dish kitchen timers.
        </li>
        <li>
          <strong>30 Practical Cooking Guides:</strong> Clear, jargon-free articles answering everyday cooking
          measurement, portioning, storage, and budgeting questions.
        </li>
      </ul>
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#1B110B] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-bold text-[#422006] dark:text-amber-50">
            <ShieldCheck className="w-5 h-5 text-[#16A34A]" /> Founder &amp; Publisher
          </div>
          <p className="text-sm">
            {SITE_CONFIG.owner} · {SITE_CONFIG.network}
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-5 py-2.5 text-sm transition whitespace-nowrap"
        >
          Explore All 18 Tools <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </LegalShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <LegalShell
      title="Contact Us"
      seoTitle="Contact RajFoodBox – Feedback, Corrections & Suggestions"
      seoDescription="Get in touch with Raj Singh Sengar and the RajFoodBox team for cooking tool suggestions, ingredient density additions, or website feedback."
      canonicalPath="/contact"
    >
      <p>
        Have a suggestion for a new cooking calculator, noticed a density or conversion question, or want to reach
        founder <strong>{SITE_CONFIG.owner}</strong>? Send a message below or email us directly.
      </p>

      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-[#1B110B] p-4 flex items-center gap-3">
        <Mail className="w-5 h-5 text-[#EA580C] shrink-0" />
        <div className="text-sm">
          Direct Email:{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#EA580C] underline">
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 p-6 space-y-2">
          <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-5 h-5" /> Message Prepared Successfully
          </div>
          <p className="text-sm text-emerald-900 dark:text-emerald-200">
            Thank you, {name}! Your feedback regarding &ldquo;{subject}&rdquo; has been validated. Since RajFoodBox is a
            privacy-first client-side site with no tracking backend, you can also send this directly via your email
            client to{' '}
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`[RajFoodBox] ${subject}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
              className="underline font-bold"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setMessage('');
            }}
            className="mt-2 rounded-xl border border-emerald-300 px-4 py-2 text-xs font-bold text-emerald-900 dark:text-emerald-200 cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-2" noValidate>
          {error && (
            <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/30 p-3 text-sm text-red-700 dark:text-red-300">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Topic</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            >
              <option>Tool Suggestion</option>
              <option>Ingredient Density / Data Feedback</option>
              <option>Bug Report</option>
              <option>General Inquiry</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Message</label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Write your feedback or question..."
              className="w-full rounded-xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-[#1B110B] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-6 py-3 text-sm transition cursor-pointer"
          >
            Validate &amp; Submit Message
          </button>
        </form>
      )}
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      seoTitle="Privacy Policy | RajFoodBox"
      seoDescription="Read the RajFoodBox Privacy Policy explaining how our client-side cooking calculators process data locally without collecting unnecessary personal information."
      canonicalPath="/privacy-policy"
    >
      <p>
        <strong>Effective Date:</strong> December 2026 · <strong>Owner:</strong> {SITE_CONFIG.owner} (
        {SITE_CONFIG.network})
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">1. Local-First Processing</h2>
      <p>
        All 18 cooking calculators, recipe scalers, meal planners, grocery list generators, and timers on{' '}
        {SITE_CONFIG.domain} run directly inside your web browser. Recipes, ingredient prices, meal schedules, and
        grocery lists are never transmitted to or stored on external RajFoodBox servers.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">2. Browser Local Storage</h2>
      <p>
        To keep your Daily Meal Plan, Weekly Meal Plan, Grocery List, bookmarked tools, and light/dark theme preference
        available when you revisit, RajFoodBox stores those settings solely in your device’s browser{' '}
        <code className="font-mono text-xs">localStorage</code>. You can clear this data at any time via your browser
        settings or the Reset buttons inside each tool.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">3. Contact</h2>
      <p>
        For privacy questions, contact {SITE_CONFIG.owner} at{' '}
        <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#EA580C] underline font-semibold">
          {SITE_CONFIG.email}
        </a>
        .
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      title="Terms and Conditions"
      seoTitle="Terms and Conditions | RajFoodBox"
      seoDescription="Terms and Conditions governing use of RajFoodBox online cooking calculators, guides, and kitchen tools."
      canonicalPath="/terms-and-conditions"
    >
      <p>
        By accessing <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain}), operated by{' '}
        <strong>{SITE_CONFIG.owner}</strong> ({SITE_CONFIG.network}), you agree to these Terms and Conditions.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">1. Free Utility Access</h2>
      <p>
        All calculators, converters, planners, timers, and cooking guides on RajFoodBox are provided free of charge for
        personal, educational, and culinary planning use.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">2. Accuracy &amp; Practical Judgement</h2>
      <p>
        While we use standard mathematical formulas and verified culinary references, real-world cooking depends on
        ingredient brands, equipment calibration, and preparation habits. Users remain responsible for verifying food
        safety temperatures, allergens, and commercial pricing calculations.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">3. Intellectual Property</h2>
      <p>
        Original articles, interface layouts, and brand assets on RajFoodBox belong to {SITE_CONFIG.owner} /{' '}
        {SITE_CONFIG.network}. You may freely copy or export your own calculated recipes, meal plans, and grocery lists.
      </p>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell
      title="Disclaimer"
      seoTitle="Culinary, Nutrition & Cooking Time Disclaimer | RajFoodBox"
      seoDescription="Important disclaimer covering approximate cooking times, ingredient density conversions, portion estimates, and reference nutrition calculations on RajFoodBox."
      canonicalPath="/disclaimer"
    >
      <p>
        The tools and articles on <strong>{SITE_CONFIG.brandName}</strong> (founded by {SITE_CONFIG.owner},{' '}
        {SITE_CONFIG.network}) are intended strictly for general culinary convenience and educational reference.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">Nutrition &amp; Dietary Estimates</h2>
      <p>
        Values shown in the Recipe Nutrition Calculator are estimates calculated from standard per-100g reference
        averages (USDA FoodData Central). They are not medical advice, clinical nutrition prescriptions, or allergen
        guarantees. Consult a licensed healthcare provider or registered dietitian for therapeutic diets.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">Cooking Times &amp; Food Safety</h2>
      <p>
        Cooking Time Calculator outputs are approximate planning ranges. Actual cook time varies with food thickness,
        starting temperature, cookware, and appliance power. Always confirm meat, poultry, and seafood reach safe
        internal temperatures using a calibrated food thermometer.
      </p>
      <h2 className="text-xl font-extrabold text-[#422006] dark:text-amber-50 pt-2">Ingredient Density &amp; Portions</h2>
      <p>
        Cups-to-grams and grams-to-cups results reflect typical culinary densities and may vary by brand grind,
        moisture, and packing technique. Food Portion Calculator defaults are configurable hospitality planning figures
        rather than universal dietary recommendations.
      </p>
    </LegalShell>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) | RajFoodBox"
        description="The page you requested could not be found on RajFoodBox. Explore our 18 free cooking tools and 30 kitchen guides."
        canonicalPath="/404"
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <div className="text-6xl font-extrabold font-mono text-[#EA580C]">404</div>
        <h1 className="text-3xl font-extrabold text-[#422006] dark:text-amber-50">Page Not Found</h1>
        <p className="text-sm sm:text-base text-[#6B4423] dark:text-amber-200/80">
          We couldn’t find that kitchen page. Jump back to the homepage or browse all 18 free cooking tools.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold px-6 py-3 text-sm transition"
          >
            Go to Homepage
          </Link>
          <Link
            to="/tools"
            className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] text-[#422006] dark:text-amber-100 font-bold px-6 py-3 text-sm transition"
          >
            Browse All 18 Tools
          </Link>
        </div>
      </div>
    </>
  );
}
