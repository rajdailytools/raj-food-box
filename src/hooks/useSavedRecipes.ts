import { useCallback, useEffect, useState } from 'react';

const SAVED_RECIPES_KEY = 'rajfoodbox-saved-recipes-v1';

export function useSavedRecipes() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_RECIPES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_RECIPES_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [savedSlugs]);

  const toggleSavedRecipe = useCallback((slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const isRecipeSaved = useCallback(
    (slug: string) => savedSlugs.includes(slug),
    [savedSlugs]
  );

  return { savedSlugs, toggleSavedRecipe, isRecipeSaved };
}
