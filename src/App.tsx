import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import {
  ToolsDirectoryPage,
  CategoriesPage,
  CategoryDetailPage,
  ArticlesIndexPage,
  ArticleDetailPage,
} from './pages/DirectoryPages';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
  NotFoundPage,
} from './pages/TrustPages';
import { RecipesIndexPage } from './pages/RecipesIndexPage';
import { RecipeDetailPage } from './pages/RecipeDetailPage';
import { TOOLS } from './data/toolsData';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<ToolsDirectoryPage />} />
          <Route path="/recipes" element={<RecipesIndexPage />} />
          <Route path="/recipes/:slug" element={<RecipeDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/category/:slug" element={<CategoryDetailPage />} />
          <Route path="/articles" element={<ArticlesIndexPage />} />
          <Route path="/articles/:slug" element={<ArticleDetailPage />} />

          {/* All 18 Individual Tool Routes at Exact Requested Root URLs */}
          {TOOLS.map((tool) => (
            <Route key={tool.slug} path={`/${tool.slug}`} element={<ToolDetailPage tool={tool} />} />
          ))}

          {/* Trust & Branding Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
