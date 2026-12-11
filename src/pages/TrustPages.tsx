import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SeoHead } from '../components/SeoHead';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title={`About Us | ${SITE_CONFIG.brandName}`}
        description={`Learn about ${SITE_CONFIG.brandName}, founded by ${SITE_CONFIG.owner} as part of the ${SITE_CONFIG.network}, dedicated to clear mathematics tool guides and tutorials.`}
        canonicalPath="/about"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about' },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <header className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7 sm:p-10 shadow-sm">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            {SITE_CONFIG.network}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
            About {SITE_CONFIG.brandName}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
            {SITE_CONFIG.description}
          </p>
        </header>

        <section className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7 sm:p-8 shadow-sm space-y-4 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
          <h2 className="text-xl font-bold text-[#18213B] dark:text-[#F1F5FF]">Our Educational Mission</h2>
          <p>
            Online mathematics calculators are fast, but getting the right answer still depends on understanding how to
            format inputs, choose the proper formula, and interpret the output. <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.brandName}</strong>{' '}
            was created as a focused, distraction-free guides and tutorials platform that teaches the reasoning behind
            every calculation.
          </p>
          <p>
            Unlike tool directories that mix calculators with minimal explanations, {SITE_CONFIG.brandName} is built
            exclusively for step-by-step tool guides, input field walkthroughs, worked examples, mathematical formulas,
            and structured study articles across 20 mathematics guide categories and 14 educational subject areas.
          </p>
        </section>

        <section className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-[#18213B] dark:text-[#F1F5FF] flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#EAB308]" />
            Founder &amp; Editorial Standards
          </h2>
          <p className="text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
            <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.brandName}</strong> is founded and
            maintained by <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.owner}</strong> under the{' '}
            <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.network}</strong>. Every published guide
            is reviewed for mathematical accuracy, plain-English clarity, and transparent educational sourcing before
            moving from draft to live publication.
          </p>
          <ul className="pt-2 space-y-2.5 text-sm sm:text-[15px] text-[#18213B] dark:text-[#F1F5FF]">
            {[
              'Step-by-step instructions written for students, teachers, and self-learners.',
              'Verified mathematical formulas with clear symbol definitions and units.',
              'Honest editorial status — unpublished topics remain clearly labeled as draft.',
              'Free, accessible educational reading in both light and dark modes.',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Guide Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title={`Contact Us | ${SITE_CONFIG.brandName}`}
        description={`Get in touch with ${SITE_CONFIG.brandName} and founder ${SITE_CONFIG.owner} for guide requests, mathematical corrections, or educational feedback.`}
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Contact Us', url: '/contact' },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <header className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            Get in Touch
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
            Contact {SITE_CONFIG.brandName}
          </h1>
          <p className="mt-2.5 text-base text-[#64708A] dark:text-[#9EB0D1] max-w-2xl">
            Have a mathematics tool guide request, formula correction, or question for {SITE_CONFIG.owner}? Reach out
            directly by email or prepare a message below.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm space-y-5 h-fit">
            <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">Direct Contact</h2>
            <div className="space-y-3 text-sm text-[#64708A] dark:text-[#9EB0D1]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                {SITE_CONFIG.email}
              </a>
              <p>
                <strong className="text-[#18213B] dark:text-[#F1F5FF]">Founder:</strong> {SITE_CONFIG.owner}
              </p>
              <p>
                <strong className="text-[#18213B] dark:text-[#F1F5FF]">Network:</strong> {SITE_CONFIG.network}
              </p>
              <p>
                <strong className="text-[#18213B] dark:text-[#F1F5FF]">Website:</strong> {SITE_CONFIG.domain}
              </p>
            </div>
          </div>

          <div className="md:col-span-7 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-7 shadow-sm">
            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#2563EB] dark:text-[#60A5FA] mx-auto" />
                <h2 className="text-xl font-bold text-[#18213B] dark:text-[#F1F5FF]">Message Ready to Send</h2>
                <p className="text-sm text-[#64708A] dark:text-[#9EB0D1] max-w-md mx-auto">
                  Thank you, {name}. Because {SITE_CONFIG.brandName} is a privacy-friendly static guide site, click
                  below to open your email app with your message pre-filled for {SITE_CONFIG.email}.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                      `[RajMathBox.info] ${topic} from ${name}`
                    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] hover:bg-[#2563EB] text-white text-sm font-bold px-5 py-2.5 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="rounded-xl border border-[#DFE5F2] dark:border-[#243055] px-4 py-2.5 text-sm font-semibold text-[#18213B] dark:text-[#F1F5FF] cursor-pointer"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] px-4 py-2.5 text-sm text-[#18213B] dark:text-[#F1F5FF] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] px-4 py-2.5 text-sm text-[#18213B] dark:text-[#F1F5FF] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1] mb-1.5">
                    Subject
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] px-4 py-2.5 text-sm text-[#18213B] dark:text-[#F1F5FF] focus:border-[#2563EB] focus:outline-none"
                  >
                    <option value="Guide Suggestion">Request a Mathematics Guide</option>
                    <option value="Correction">Report a Formula or Typo Correction</option>
                    <option value="General Inquiry">General Educational Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1] mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your question, topic request, or feedback..."
                    className="w-full rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] px-4 py-2.5 text-sm text-[#18213B] dark:text-[#F1F5FF] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#312E81] hover:bg-[#2563EB] text-white font-bold text-sm px-6 py-3 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Prepare Email Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title={`Privacy Policy | ${SITE_CONFIG.brandName}`}
        description={`Privacy policy explaining how ${SITE_CONFIG.brandName} handles local preferences and protects visitor privacy.`}
        canonicalPath="/privacy-policy"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy-policy' },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <article className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7 sm:p-10 shadow-sm space-y-6 text-sm sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
          <h1 className="text-3xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">Privacy Policy</h1>
          <p>
            <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain})
            is an educational mathematics guides website operated by {SITE_CONFIG.owner} under the {SITE_CONFIG.network}.
            We respect your privacy and keep data collection to a minimum.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">1. Local Browser Preferences</h2>
            <p>
              We use browser <code className="font-mono text-xs">localStorage</code> solely to remember your light/dark
              theme selection and any published guides you choose to bookmark on your device. This data remains locally
              in your browser and is not transmitted to our servers.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">2. Voluntary Contact Messages</h2>
            <p>
              If you email us at{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#2563EB] dark:text-[#60A5FA] underline">
                {SITE_CONFIG.email}
              </a>
              , your contact details are used solely to respond to your inquiry or review your guide suggestion.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">3. External Links</h2>
            <p>
              When a published guide links to an external mathematics tool or educational resource, that external
              website operates under its own privacy policy. We encourage reviewing third-party privacy policies when
              visiting external sites.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title={`Terms & Conditions | ${SITE_CONFIG.brandName}`}
        description={`Terms and conditions governing use of educational guides, tutorials, and articles on ${SITE_CONFIG.brandName}.`}
        canonicalPath="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Terms & Conditions', url: '/terms-and-conditions' },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <article className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7 sm:p-10 shadow-sm space-y-6 text-sm sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
          <h1 className="text-3xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">Terms &amp; Conditions</h1>
          <p>
            By accessing <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.brandName}</strong>, you
            agree to use the guides, formulas, examples, and educational articles on this website responsibly for
            personal learning, teaching, or reference purposes.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">1. Intellectual Property</h2>
            <p>
              All original written guides, structured tutorials, diagrams, and branding published on{' '}
              {SITE_CONFIG.brandName} belong to {SITE_CONFIG.owner} ({SITE_CONFIG.network}) unless otherwise credited.
              You may share links to pages freely, but you may not republish full guides verbatim without written
              permission.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF]">2. Accuracy &amp; Updates</h2>
            <p>
              We strive to keep all mathematical formulas, worked examples, and tool usage tutorials accurate and clear.
              Content may be updated, expanded, or corrected at any time without prior notice.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}

export function DisclaimerPage() {
  return (
    <>
      <SeoHead
        title={`Educational Disclaimer | ${SITE_CONFIG.brandName}`}
        description={`Educational disclaimer for ${SITE_CONFIG.brandName}: guides, formulas, and tutorials are provided for educational and informational purposes only.`}
        canonicalPath="/disclaimer"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Disclaimer', url: '/disclaimer' },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <article className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-7 sm:p-10 shadow-sm space-y-6 text-sm sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
          <h1 className="text-3xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">Educational Disclaimer</h1>
          <p>
            All mathematics tool guides, formula explanations, worked examples, and learning articles published on{' '}
            <strong className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.brandName}</strong> are provided
            strictly for <strong className="text-[#18213B] dark:text-[#F1F5FF]">educational and informational purposes only</strong>.
          </p>
          <p>
            While we take great care to verify every mathematical formula and step-by-step solution, {SITE_CONFIG.brandName}{' '}
            makes no warranties regarding completeness or suitability for high-stakes financial, engineering, legal, or
            medical decisions. Always double-check critical calculations independently or consult a qualified subject
            specialist.
          </p>
          <p>
            {SITE_CONFIG.brandName} is an independent educational guides resource within the {SITE_CONFIG.network} and
            does not provide interactive financial or scientific calculation tools directly on this domain.
          </p>
        </article>
      </div>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`Page Not Found | ${SITE_CONFIG.brandName}`}
        description="The requested mathematics guide or page could not be found on RajMathBox.info."
        canonicalPath="/404"
        noindex={true}
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-8 h-8" />
        </div>
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
          404 • Guide Not Found
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
          This page is unavailable or not yet published
        </h1>
        <p className="mt-3 text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
          The guide URL you opened either does not exist or is still in draft review awaiting author-verified content.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] hover:bg-[#2563EB] text-white font-bold text-sm px-6 py-3 transition-colors"
          >
            Back to Homepage
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] hover:border-[#2563EB] text-[#18213B] dark:text-[#F1F5FF] font-bold text-sm px-6 py-3 transition-colors"
          >
            Browse 20 Categories
          </Link>
        </div>
      </div>
    </>
  );
}
