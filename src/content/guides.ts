import { SITE_CONFIG } from '../data/siteConfig';
import type { GuideEntry } from './types';

/**
 * ============================================================================
 * RAJMATHBOX.INFO — STRUCTURED GUIDE CONTENT REPOSITORY
 * ============================================================================
 * How to publish a guide:
 * 1. Find the draft entry below (or append a new GuideEntry object).
 * 2. Fill in only the sections relevant to your guide (shortIntroduction,
 *    whatIsThisTool, stepByStepInstructions, inputFieldExplanations,
 *    practicalExample, stepByStepExampleSolution, formulas, tables,
 *    screenshots, commonMistakes, tipsForBetterResults, faqs, etc.).
 * 3. Optional: Add `relatedToolLink` ONLY when you have a real live URL.
 * 4. Change `status: 'draft'` to `status: 'published'` and update dates.
 * 5. Run `npm run build` — published guides automatically appear across
 *    Homepage, Categories, All Guides, Search, and `/guides/<slug>`.
 *
 * IMPORTANT:
 * - All 20 initial topics below remain in `status: 'draft'` until author
 *   Raj Singh Sengar supplies and approves their actual guide content.
 * - Draft guides are NEVER counted in published counts, NEVER rendered as
 *   fake public articles, and ALWAYS excluded from public/sitemap.xml.
 * ============================================================================
 */
export const ALL_GUIDES: GuideEntry[] = [
  {
    slug: 'how-to-use-a-percentage-calculator',
    title: 'How to Use a Percentage Calculator',
    categorySlug: 'percentage-calculator-guides',
    shortDescription: 'Draft guide topic covering how to enter base values, percent rates, and interpret percentage outputs.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Percentage Calculator',
    keywords: ['percentage', 'percent', 'percentage change', 'percentage calculator guide'],
    featured: true,
    popular: true,
    seoTitle: 'How to Use a Percentage Calculator – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Step-by-step tutorial on using a percentage calculator accurately with formulas, examples, and common mistake checks.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-a-fraction-calculator',
    title: 'How to Use a Fraction Calculator',
    categorySlug: 'fraction-calculator-guides',
    shortDescription: 'Draft guide topic explaining numerators, denominators, mixed numbers, and simplified fraction results.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Fraction Calculator',
    keywords: ['fraction', 'numerator', 'denominator', 'mixed number', 'fraction calculator guide'],
    featured: true,
    popular: true,
    seoTitle: 'How to Use a Fraction Calculator – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Learn how to enter proper, improper, and mixed fractions into a fraction calculator and understand reduced results.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-a-scientific-calculator',
    title: 'How to Use a Scientific Calculator',
    categorySlug: 'scientific-calculator-guides',
    shortDescription: 'Draft guide topic covering scientific functions, parentheses, exponents, roots, and angle modes.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Scientific Calculator',
    keywords: ['scientific calculator', 'exponents', 'logarithms', 'sin cos tan', 'deg rad'],
    featured: true,
    popular: true,
    seoTitle: 'How to Use a Scientific Calculator – Complete Guide | RajMathBox.info',
    seoDescription: 'Understand scientific calculator keys, parentheses, powers, logarithms, and degree vs. radian settings.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-an-algebra-calculator',
    title: 'How to Use an Algebra Calculator',
    categorySlug: 'algebra-calculator-guides',
    shortDescription: 'Draft guide topic for writing algebraic expressions, variables, and coefficients cleanly.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Algebra Calculator',
    keywords: ['algebra', 'variables', 'polynomials', 'algebra calculator guide'],
    featured: true,
    popular: true,
    seoTitle: 'How to Use an Algebra Calculator – Step-by-Step Tutorial | RajMathBox.info',
    seoDescription: 'Learn how to input variables, exponents, and algebraic expressions accurately into an algebra calculator.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-an-equation-solver',
    title: 'How to Use an Equation Solver',
    categorySlug: 'equation-solver-guides',
    shortDescription: 'Draft guide topic on structuring linear and multi-step equations and reading step-by-step solutions.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Equation Solver',
    keywords: ['equation solver', 'linear equation', 'solve for x'],
    featured: true,
    popular: true,
    seoTitle: 'How to Use an Equation Solver – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Learn how to enter equations properly in an equation solver and verify each algebraic solution step.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-a-quadratic-equation-solver',
    title: 'How to Use a Quadratic Equation Solver',
    categorySlug: 'quadratic-equation-guides',
    shortDescription: 'Draft guide topic explaining standard form ax² + bx + c = 0, discriminant checks, and roots.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Quadratic Equation Solver',
    keywords: ['quadratic equation', 'discriminant', 'roots', 'ax^2 + bx + c'],
    featured: true,
    popular: true,
    seoTitle: 'How to Use a Quadratic Equation Solver – Complete Guide | RajMathBox.info',
    seoDescription: 'Step-by-step instructions for identifying coefficients a, b, and c and understanding quadratic roots.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-simplify-mathematical-expressions',
    title: 'How to Simplify Mathematical Expressions',
    categorySlug: 'expression-simplification-guides',
    shortDescription: 'Draft guide topic on order of operations, grouping symbols, and combining like terms.',
    status: 'draft',
    kind: 'beginner-guide',
    toolName: 'Expression Simplifier',
    keywords: ['simplify expressions', 'BODMAS', 'PEMDAS', 'like terms'],
    seoTitle: 'How to Simplify Mathematical Expressions – Guide | RajMathBox.info',
    seoDescription: 'Learn how to format and simplify algebraic and arithmetic expressions with clear rules and examples.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-lcm',
    title: 'How to Calculate LCM',
    categorySlug: 'lcm-and-hcf-guides',
    shortDescription: 'Draft guide topic covering Least Common Multiple methods, input formatting, and worked examples.',
    status: 'draft',
    kind: 'beginner-guide',
    toolName: 'LCM Calculator',
    keywords: ['LCM', 'least common multiple', 'common multiple'],
    popular: true,
    seoTitle: 'How to Calculate LCM – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Understand how to find the Least Common Multiple (LCM) using prime factorization and LCM tools.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-hcf-or-gcd',
    title: 'How to Calculate HCF or GCD',
    categorySlug: 'lcm-and-hcf-guides',
    shortDescription: 'Draft guide topic explaining Highest Common Factor (Greatest Common Divisor) methods and tool usage.',
    status: 'draft',
    kind: 'beginner-guide',
    toolName: 'HCF / GCD Calculator',
    keywords: ['HCF', 'GCD', 'highest common factor', 'greatest common divisor'],
    seoTitle: 'How to Calculate HCF or GCD – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Step-by-step guide to calculating HCF (GCD) and interpreting common factor tool outputs.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-check-prime-numbers',
    title: 'How to Check Prime Numbers',
    categorySlug: 'prime-number-guides',
    shortDescription: 'Draft guide topic on testing whether an integer is prime or composite and avoiding edge-case mistakes.',
    status: 'draft',
    kind: 'beginner-guide',
    toolName: 'Prime Number Checker',
    keywords: ['prime numbers', 'composite numbers', 'primality check'],
    seoTitle: 'How to Check Prime Numbers – Beginner Guide | RajMathBox.info',
    seoDescription: 'Learn how prime number checkers work, divisibility shortcuts, and why 1 is neither prime nor composite.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-a-factorization-calculator',
    title: 'How to Use a Factorization Calculator',
    categorySlug: 'factorization-guides',
    shortDescription: 'Draft guide topic explaining factor pairs, prime factors, and polynomial factorization outputs.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Factorization Calculator',
    keywords: ['factorization', 'prime factors', 'factor tree', 'polynomial factoring'],
    seoTitle: 'How to Use a Factorization Calculator – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Learn how to use a factorization calculator to find integer factors and prime factor breakdowns.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-average',
    title: 'How to Calculate Average',
    categorySlug: 'average-calculator-guides',
    shortDescription: 'Draft guide topic covering arithmetic mean formulas, comma-separated inputs, and interpreting averages.',
    status: 'draft',
    kind: 'beginner-guide',
    toolName: 'Average Calculator',
    keywords: ['average', 'arithmetic mean', 'average formula'],
    seoTitle: 'How to Calculate Average – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Learn how to calculate arithmetic mean step by step and enter datasets correctly in an average calculator.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-a-ratio-calculator',
    title: 'How to Use a Ratio Calculator',
    categorySlug: 'ratio-and-proportion-guides',
    shortDescription: 'Draft guide topic for simplifying ratios, solving proportions, and checking equivalent ratio scales.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Ratio Calculator',
    keywords: ['ratio', 'proportion', 'simplify ratio', 'ratio calculator guide'],
    seoTitle: 'How to Use a Ratio Calculator – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Step-by-step instructions for simplifying ratios and solving proportions using a ratio calculator.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-profit-and-loss',
    title: 'How to Calculate Profit and Loss',
    categorySlug: 'profit-and-loss-guides',
    shortDescription: 'Draft guide topic explaining cost price, selling price, and profit/loss percentage formulas.',
    status: 'draft',
    kind: 'formula-guide',
    toolName: 'Profit and Loss Calculator',
    keywords: ['profit and loss', 'cost price', 'selling price', 'profit percentage'],
    seoTitle: 'How to Calculate Profit and Loss – Formulas & Guide | RajMathBox.info',
    seoDescription: 'Understand cost price, selling price, profit percentage, and loss percentage formulas with clear examples.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-simple-interest',
    title: 'How to Calculate Simple Interest',
    categorySlug: 'simple-and-compound-interest-guides',
    shortDescription: 'Draft guide topic explaining principal, annual interest rate, time period, and SI = (P × R × T) / 100.',
    status: 'draft',
    kind: 'formula-guide',
    toolName: 'Simple Interest Calculator',
    keywords: ['simple interest', 'SI formula', 'principal', 'interest rate'],
    seoTitle: 'How to Calculate Simple Interest – Formula & Guide | RajMathBox.info',
    seoDescription: 'Learn how to calculate simple interest using P, R, and T values and verify interest calculator results.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-compound-interest',
    title: 'How to Calculate Compound Interest',
    categorySlug: 'simple-and-compound-interest-guides',
    shortDescription: 'Draft guide topic covering compounding frequency, annual vs. quarterly compounding, and CI formulas.',
    status: 'draft',
    kind: 'formula-guide',
    toolName: 'Compound Interest Calculator',
    keywords: ['compound interest', 'CI formula', 'compounding frequency'],
    seoTitle: 'How to Calculate Compound Interest – Formula & Guide | RajMathBox.info',
    seoDescription: 'Understand compounding periods, effective growth, and step-by-step compound interest tool usage.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-area-and-perimeter',
    title: 'How to Calculate Area and Perimeter',
    categorySlug: 'area-and-perimeter-guides',
    shortDescription: 'Draft guide topic on 2D shape formulas, consistent measurement units, and area vs. perimeter checks.',
    status: 'draft',
    kind: 'formula-guide',
    toolName: 'Area and Perimeter Calculator',
    keywords: ['area', 'perimeter', '2D shapes', 'mensuration'],
    seoTitle: 'How to Calculate Area and Perimeter – Shape Formulas & Guide | RajMathBox.info',
    seoDescription: 'Learn area and perimeter formulas for rectangles, triangles, and circles with clear unit guidance.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-calculate-volume',
    title: 'How to Calculate Volume',
    categorySlug: 'volume-calculator-guides',
    shortDescription: 'Draft guide topic covering 3D solid formulas (cube, cylinder, cone, sphere) and cubic units.',
    status: 'draft',
    kind: 'formula-guide',
    toolName: 'Volume Calculator',
    keywords: ['volume', '3D geometry', 'cylinder volume', 'sphere volume', 'cubic units'],
    seoTitle: 'How to Calculate Volume – 3D Solid Formulas & Guide | RajMathBox.info',
    seoDescription: 'Step-by-step guide to calculating volume for cubes, cylinders, spheres, and cones with unit accuracy.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-use-a-geometry-calculator',
    title: 'How to Use a Geometry Calculator',
    categorySlug: 'geometry-guides',
    shortDescription: 'Draft guide topic explaining geometric inputs, angle units, triangle properties, and diagram labels.',
    status: 'draft',
    kind: 'tool-tutorial',
    toolName: 'Geometry Calculator',
    keywords: ['geometry', 'angles', 'triangles', 'circles', 'geometry calculator guide'],
    seoTitle: 'How to Use a Geometry Calculator – Step-by-Step Guide | RajMathBox.info',
    seoDescription: 'Learn how to select shapes, enter side lengths or angles, and interpret geometry calculator outputs.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
  {
    slug: 'how-to-understand-basic-mathematics-formulas',
    title: 'How to Understand Basic Mathematics Formulas',
    categorySlug: 'mathematics-formula-guides',
    shortDescription: 'Draft guide topic explaining formula symbols, units, rearranging equations, and checking results.',
    status: 'draft',
    kind: 'formula-guide',
    toolName: 'Mathematics Formula Reference',
    keywords: ['math formulas', 'basic mathematics', 'formula notation', 'rearranging formulas'],
    featured: true,
    seoTitle: 'How to Understand Basic Mathematics Formulas – Guide | RajMathBox.info',
    seoDescription: 'Learn how to read mathematical notation, substitute values accurately, and apply core formulas step by step.',
    author: SITE_CONFIG.owner,
    publishedDate: '',
    updatedDate: '',
  },
];

export const PUBLISHED_GUIDES: GuideEntry[] = ALL_GUIDES.filter((g) => g.status === 'published');
export const DRAFT_GUIDES: GuideEntry[] = ALL_GUIDES.filter((g) => g.status === 'draft');

export const PUBLISHED_GUIDE_BY_SLUG: Record<string, GuideEntry> = Object.fromEntries(
  PUBLISHED_GUIDES.map((g) => [g.slug, g])
);

export function getPublishedGuidesByCategory(categorySlug: string): GuideEntry[] {
  return PUBLISHED_GUIDES.filter((g) => g.categorySlug === categorySlug);
}

export function getDraftGuidesByCategory(categorySlug: string): GuideEntry[] {
  return DRAFT_GUIDES.filter((g) => g.categorySlug === categorySlug);
}

export function searchGuideEntries(entries: GuideEntry[], rawQuery: string): GuideEntry[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return entries;
  return entries.filter((g) => {
    const formulaHit = g.formulas?.some(
      (f) => f.name.toLowerCase().includes(q) || f.expression.toLowerCase().includes(q)
    );
    return (
      g.title.toLowerCase().includes(q) ||
      g.shortDescription.toLowerCase().includes(q) ||
      g.toolName.toLowerCase().includes(q) ||
      g.categorySlug.toLowerCase().includes(q) ||
      g.keywords.some((k) => k.toLowerCase().includes(q)) ||
      Boolean(formulaHit)
    );
  });
}
