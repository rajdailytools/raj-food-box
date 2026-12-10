import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  softwareApp?: {
    name: string;
    description: string;
    category: string;
  };
  articleSchema?: {
    headline: string;
    description: string;
    datePublished: string;
    dateModified: string;
    section: string;
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  breadcrumbs,
  faqs,
  softwareApp,
  articleSchema,
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.brandName,
        url: `${SITE_CONFIG.domain}/`,
        founder: {
          '@type': 'Person',
          name: SITE_CONFIG.owner,
        },
        parentOrganization: {
          '@type': 'Organization',
          name: SITE_CONFIG.network,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.domain}/#website`,
        url: `${SITE_CONFIG.domain}/`,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.description,
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.domain}/tools?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_CONFIG.domain}${crumb.url === '/' ? '/' : crumb.url}`,
        })),
      });
    }

    if (softwareApp) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: softwareApp.name,
        description: softwareApp.description,
        applicationCategory: 'LifestyleApplication',
        applicationSubCategory: softwareApp.category,
        operatingSystem: 'All',
        url: canonicalUrl,
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.owner,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    }

    if (articleSchema) {
      graph.push({
        '@type': 'Article',
        headline: articleSchema.headline,
        description: articleSchema.description,
        articleSection: articleSchema.section,
        datePublished: articleSchema.datePublished,
        dateModified: articleSchema.dateModified,
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.owner,
        },
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const scriptId = 'rajfoodbox-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, canonicalPath, ogType, breadcrumbs, faqs, softwareApp, articleSchema]);

  return null;
}
