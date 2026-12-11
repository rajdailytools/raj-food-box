import type { GuideCategory, LearningArticleCategory } from './types';

/**
 * All 20 Mathematics Guide Categories for RajMathBox.info
 */
export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    slug: 'percentage-calculator-guides',
    name: 'Percentage Calculator Guides',
    shortLabel: 'PERCENTAGE',
    description: 'Step-by-step guides on entering values, interpreting percentage change, and checking everyday percent formulas.',
    iconName: 'Percent',
    relatedCategorySlugs: ['ratio-and-proportion-guides', 'profit-and-loss-guides', 'simple-and-compound-interest-guides'],
  },
  {
    slug: 'fraction-calculator-guides',
    name: 'Fraction Calculator Guides',
    shortLabel: 'FRACTIONS',
    description: 'Instructions for working with proper, improper, and mixed fractions across arithmetic and simplification tools.',
    iconName: 'Divide',
    relatedCategorySlugs: ['lcm-and-hcf-guides', 'ratio-and-proportion-guides', 'percentage-calculator-guides'],
  },
  {
    slug: 'scientific-calculator-guides',
    name: 'Scientific Calculator Guides',
    shortLabel: 'SCIENTIFIC',
    description: 'Tutorials explaining scientific notation, powers, roots, logarithms, parentheses, and degree vs. radian modes.',
    iconName: 'Sigma',
    relatedCategorySlugs: ['algebra-calculator-guides', 'expression-simplification-guides', 'mathematics-formula-guides'],
  },
  {
    slug: 'algebra-calculator-guides',
    name: 'Algebra Calculator Guides',
    shortLabel: 'ALGEBRA',
    description: 'Learn how to format variables, polynomials, and algebraic expressions accurately inside algebra tools.',
    iconName: 'Variable',
    relatedCategorySlugs: ['equation-solver-guides', 'quadratic-equation-guides', 'expression-simplification-guides'],
  },
  {
    slug: 'equation-solver-guides',
    name: 'Equation Solver Guides',
    shortLabel: 'EQUATIONS',
    description: 'Guides explaining how to write linear and multi-step equations clearly and verify each step of the solution.',
    iconName: 'Equal',
    relatedCategorySlugs: ['algebra-calculator-guides', 'quadratic-equation-guides', 'expression-simplification-guides'],
  },
  {
    slug: 'quadratic-equation-guides',
    name: 'Quadratic Equation Guides',
    shortLabel: 'QUADRATIC',
    description: 'Walkthroughs on identifying coefficients a, b, and c, interpreting the discriminant, and understanding real or complex roots.',
    iconName: 'Superscript',
    relatedCategorySlugs: ['equation-solver-guides', 'factorization-guides', 'algebra-calculator-guides'],
  },
  {
    slug: 'expression-simplification-guides',
    name: 'Expression Simplification Guides',
    shortLabel: 'SIMPLIFY',
    description: 'Tutorials covering order of operations, combining like terms, and formatting expressions for simplification tools.',
    iconName: 'Braces',
    relatedCategorySlugs: ['algebra-calculator-guides', 'factorization-guides', 'equation-solver-guides'],
  },
  {
    slug: 'lcm-and-hcf-guides',
    name: 'LCM and HCF Guides',
    shortLabel: 'LCM & HCF',
    description: 'Clear guides on finding Least Common Multiple and Highest Common Factor (GCD) using prime factors and division methods.',
    iconName: 'Binary',
    relatedCategorySlugs: ['prime-number-guides', 'factorization-guides', 'fraction-calculator-guides'],
  },
  {
    slug: 'prime-number-guides',
    name: 'Prime Number Guides',
    shortLabel: 'PRIMES',
    description: 'Tutorials on testing primality, understanding composite numbers, and reading prime factorization outputs.',
    iconName: 'Hash',
    relatedCategorySlugs: ['factorization-guides', 'lcm-and-hcf-guides', 'number-system-guides'],
  },
  {
    slug: 'factorization-guides',
    name: 'Factorization Guides',
    shortLabel: 'FACTORS',
    description: 'Step-by-step usage guides for integer factor pairs, prime factor trees, and algebraic polynomial factoring.',
    iconName: 'GitBranch',
    relatedCategorySlugs: ['prime-number-guides', 'lcm-and-hcf-guides', 'quadratic-equation-guides'],
  },
  {
    slug: 'average-calculator-guides',
    name: 'Average Calculator Guides',
    shortLabel: 'AVERAGE',
    description: 'Learn how to enter data lists, handle weighted averages, and interpret arithmetic mean results accurately.',
    iconName: 'BarChart3',
    relatedCategorySlugs: ['percentage-calculator-guides', 'ratio-and-proportion-guides', 'competitive-exam-mathematics-guides'],
  },
  {
    slug: 'ratio-and-proportion-guides',
    name: 'Ratio and Proportion Guides',
    shortLabel: 'RATIO',
    description: 'Guides on simplifying ratios, solving missing proportion terms, and scaling proportional quantities.',
    iconName: 'Scale',
    relatedCategorySlugs: ['fraction-calculator-guides', 'percentage-calculator-guides', 'average-calculator-guides'],
  },
  {
    slug: 'profit-and-loss-guides',
    name: 'Profit and Loss Guides',
    shortLabel: 'PROFIT & LOSS',
    description: 'Tutorials explaining cost price, selling price, markup, discount, and profit or loss percentage calculations.',
    iconName: 'TrendingUp',
    relatedCategorySlugs: ['percentage-calculator-guides', 'simple-and-compound-interest-guides', 'competitive-exam-mathematics-guides'],
  },
  {
    slug: 'simple-and-compound-interest-guides',
    name: 'Simple and Compound Interest Guides',
    shortLabel: 'INTEREST',
    description: 'Step-by-step guides on entering principal, rate, time period, and compounding frequency accurately.',
    iconName: 'Landmark',
    relatedCategorySlugs: ['percentage-calculator-guides', 'profit-and-loss-guides', 'mathematics-formula-guides'],
  },
  {
    slug: 'area-and-perimeter-guides',
    name: 'Area and Perimeter Guides',
    shortLabel: 'AREA & PERIMETER',
    description: 'Usage guides and formulas for 2D shapes including rectangles, triangles, circles, parallelograms, and trapezoids.',
    iconName: 'Square',
    relatedCategorySlugs: ['volume-calculator-guides', 'geometry-guides', 'mathematics-formula-guides'],
  },
  {
    slug: 'volume-calculator-guides',
    name: 'Volume Calculator Guides',
    shortLabel: 'VOLUME',
    description: 'Tutorials for calculating 3D capacities of cubes, cylinders, cones, spheres, and prisms with consistent units.',
    iconName: 'Box',
    relatedCategorySlugs: ['area-and-perimeter-guides', 'geometry-guides', 'mathematics-formula-guides'],
  },
  {
    slug: 'geometry-guides',
    name: 'Geometry Guides',
    shortLabel: 'GEOMETRY',
    description: 'Structured tutorials covering angles, triangles, circles, coordinate geometry, and Pythagorean relationships.',
    iconName: 'Compass',
    relatedCategorySlugs: ['area-and-perimeter-guides', 'volume-calculator-guides', 'mathematics-formula-guides'],
  },
  {
    slug: 'mathematics-formula-guides',
    name: 'Mathematics Formula Guides',
    shortLabel: 'FORMULAS',
    description: 'Reference guides explaining core arithmetic, algebra, mensuration, and exam mathematics formulas step by step.',
    iconName: 'BookOpen',
    relatedCategorySlugs: ['algebra-calculator-guides', 'geometry-guides', 'competitive-exam-mathematics-guides'],
  },
  {
    slug: 'number-system-guides',
    name: 'Number System Guides',
    shortLabel: 'NUMBERS',
    description: 'Guides covering natural, whole, integer, rational, real numbers, divisibility rules, and base conversions.',
    iconName: 'Layers',
    relatedCategorySlugs: ['prime-number-guides', 'lcm-and-hcf-guides', 'competitive-exam-mathematics-guides'],
  },
  {
    slug: 'competitive-exam-mathematics-guides',
    name: 'Competitive Exam Mathematics Guides',
    shortLabel: 'EXAM MATH',
    description: 'Structured study guides for aptitude exams covering speed-accuracy methods, formulas, and problem-solving checklists.',
    iconName: 'GraduationCap',
    relatedCategorySlugs: ['percentage-calculator-guides', 'profit-and-loss-guides', 'mathematics-formula-guides'],
  },
];

export const GUIDE_CATEGORY_MAP: Record<string, GuideCategory> = Object.fromEntries(
  GUIDE_CATEGORIES.map((c) => [c.slug, c])
);

/**
 * All 14 Educational Learning Article Categories for RajMathBox.info
 */
export const ARTICLE_CATEGORIES: LearningArticleCategory[] = [
  { slug: 'basic-mathematics', name: 'Basic Mathematics', description: 'Core foundational arithmetic, place value, and order of operations concepts.', iconName: 'BookOpen' },
  { slug: 'algebra', name: 'Algebra', description: 'Variables, expressions, linear equations, polynomials, and quadratic concepts.', iconName: 'Variable' },
  { slug: 'arithmetic', name: 'Arithmetic', description: 'Everyday calculations including averages, ratios, profit, loss, and interest.', iconName: 'Sigma' },
  { slug: 'number-system', name: 'Number System', description: 'Number classifications, divisibility, LCM, HCF, primes, and factors.', iconName: 'Hash' },
  { slug: 'fractions-and-decimals', name: 'Fractions and Decimals', description: 'Operations, conversions, and comparisons between fractions and decimals.', iconName: 'Divide' },
  { slug: 'percentage', name: 'Percentage', description: 'Percentage basics, increases, decreases, discounts, and reverse percentages.', iconName: 'Percent' },
  { slug: 'geometry', name: 'Geometry', description: 'Lines, angles, triangles, circles, polygons, and coordinate geometry.', iconName: 'Compass' },
  { slug: 'mensuration', name: 'Mensuration', description: '2D area, perimeter, surface area, and 3D volume measurement methods.', iconName: 'Box' },
  { slug: 'trigonometry', name: 'Trigonometry', description: 'Trigonometric ratios, identities, angles, and right-triangle relationships.', iconName: 'Triangle' },
  { slug: 'statistics', name: 'Statistics', description: 'Mean, median, mode, range, and data interpretation fundamentals.', iconName: 'BarChart3' },
  { slug: 'probability', name: 'Probability', description: 'Events, sample spaces, combinations, and basic probability rules.', iconName: 'Sparkles' },
  { slug: 'mathematical-formulas', name: 'Mathematical Formulas', description: 'Organized formula sheets with symbol definitions and application notes.', iconName: 'ScrollText' },
  { slug: 'competitive-exam-mathematics', name: 'Competitive Exam Mathematics', description: 'Quantitative aptitude methods and formula summaries for exams.', iconName: 'GraduationCap' },
  { slug: 'calculator-tutorials', name: 'Calculator Tutorials', description: 'Best practices for entering expressions and verifying math tool outputs.', iconName: 'BookMarked' },
];

export const ARTICLE_CATEGORY_MAP: Record<string, LearningArticleCategory> = Object.fromEntries(
  ARTICLE_CATEGORIES.map((c) => [c.slug, c])
);
