import { productData } from './products/[slug]/productData';

const BASE = 'https://www.visanixglobal.com';

export default function sitemap() {
  // ── Root site routes ──────────────────────────────────────────────────────
  const root = [
    { url: `${BASE}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/industries`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/calculator`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE}/ptfe-supplier-delhi`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/ptfe-supplier-india`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/engineering-plastics`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/privacy-policy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/terms-of-service`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${BASE}/cookie-policy`, changeFrequency: 'yearly', priority: 0.2 },
  ];

  // Root engineering plastics slugs
  const rootEP = [
    'cast-nylon-sheet', 'cast-nylon-rod', 'nylon-rod', 'pvc-sheet', 'pp-sheet',
    'pp-rod', 'pu-sheet', 'pu-rod', 'delrin-sheet', 'delrin-rod', 'peek-sheet',
    'acrylic-rod', 'ep-custom-components',
  ].map(slug => ({
    url: `${BASE}/engineering-plastics/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Root industry slugs
  const rootIndustries = [
    'pharmaceutical', 'chemical-processing', 'oil-and-gas',
    'food-processing', 'water-treatment', 'industrial-manufacturing',
  ].map(slug => ({
    url: `${BASE}/industries/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // ── Polymers section (/polymers) ──────────────────────────────────────────
  const polymers = [
    { url: `${BASE}/polymers`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/polymers/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/polymers/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/polymers/industries`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/polymers/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/polymers/engineering-plastics`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/polymers/products/ptfe-sheet-comparison`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/polymers/products/ptfe-grades`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const polymersProducts = Object.keys(productData).map(slug => ({
    url: `${BASE}/polymers/products/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const polymersEP = [
    'cast-nylon-sheet', 'cast-nylon-rod', 'nylon-rod', 'pvc-sheet', 'pp-sheet',
    'pp-rod', 'pu-sheet', 'pu-rod', 'delrin-sheet', 'delrin-rod', 'peek-sheet',
    'acrylic-rod', 'ep-custom-components',
  ].map(slug => ({
    url: `${BASE}/polymers/engineering-plastics/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const polymersIndustries = [
    'pharmaceutical', 'chemical-processing', 'oil-and-gas',
    'food-processing', 'water-treatment', 'industrial-manufacturing',
  ].map(slug => ({
    url: `${BASE}/polymers/industries/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // ── Impex section (/impex) ────────────────────────────────────────────────
  const impex = [
    { url: `${BASE}/impex`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/impex/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/impex/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/impex/contact`, changeFrequency: 'monthly', priority: 0.8 },
  ];

  return [
    ...root,
    ...rootEP,
    ...rootIndustries,
    ...polymers,
    ...polymersProducts,
    ...polymersEP,
    ...polymersIndustries,
    ...impex,
  ];
}
