import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Plus,
  Printer,
  RotateCcw,
  Share2,
  ShoppingBasket,
  Trash2,
} from 'lucide-react';
import type { RecipeDefinition } from '../../data/recipesData';
import {
  formatScaledQuantity,
  scaleIngredientQuantity,
  type ShoppingCategory,
} from '../../utils/recipeMath';

const SHOPPING_CATEGORIES: ShoppingCategory[] = [
  'Meat',
  'Vegetables',
  'Dairy',
  'Spices',
  'Oils',
  'Grains',
  'Other',
];

interface CustomShoppingItem {
  id: string;
  name: string;
  quantityText: string;
  category: ShoppingCategory;
}

interface SmartShoppingListProps {
  recipe: RecipeDefinition;
  servings: number;
}

export function SmartShoppingList({ recipe, servings }: SmartShoppingListProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [removedRecipeIds, setRemovedRecipeIds] = useState<string[]>([]);
  const [customItems, setCustomItems] = useState<CustomShoppingItem[]>([]);

  const [newName, setNewName] = useState('');
  const [newQty, setNewQty] = useState('');
  const [newCat, setNewCat] = useState<ShoppingCategory>('Other');
  const [statusMessage, setStatusMessage] = useState('');

  const itemsByCategory = useMemo(() => {
    const map: Record<
      ShoppingCategory,
      { id: string; name: string; qtyLabel: string; isCustom?: boolean; note?: string }[]
    > = {
      Vegetables: [],
      Meat: [],
      Dairy: [],
      Spices: [],
      Oils: [],
      Grains: [],
      Other: [],
    };

    for (const ing of recipe.ingredients) {
      if (removedRecipeIds.includes(ing.id)) continue;
      const scaled = scaleIngredientQuantity(ing, recipe.defaultServings, servings);
      const { displayValue, displayUnit } = formatScaledQuantity(scaled, ing.unit, {
        autoUpgradeMetric: true,
      });
      map[ing.shoppingCategory].push({
        id: ing.id,
        name: ing.name,
        qtyLabel: `${displayValue} ${displayUnit}`,
        note: ing.scalable === false ? 'pan-depth base' : undefined,
      });
    }

    for (const custom of customItems) {
      map[custom.category].push({
        id: custom.id,
        name: custom.name,
        qtyLabel: custom.quantityText || '1 item',
        isCustom: true,
      });
    }

    return map;
  }, [recipe, servings, removedRecipeIds, customItems]);

  const totalCount = SHOPPING_CATEGORIES.reduce((sum, c) => sum + itemsByCategory[c].length, 0);
  const activeCheckedCount = SHOPPING_CATEGORIES.reduce(
    (sum, c) => sum + itemsByCategory[c].filter((item) => checkedIds.includes(item.id)).length,
    0
  );

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const removeItem = (id: string, isCustom?: boolean) => {
    if (isCustom) {
      setCustomItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      setRemovedRecipeIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
    setCheckedIds((prev) => prev.filter((x) => x !== id));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    setCustomItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmed,
        quantityText: newQty.trim() || '1',
        category: newCat,
      },
    ]);
    setNewName('');
    setNewQty('');
  };

  const buildPlainTextList = () => {
    const lines: string[] = [
      `Shopping List — ${recipe.title} (${servings} ${servings === 1 ? 'serving' : 'servings'})`,
      'Generated on RajFoodBox.online',
      '',
    ];
    for (const cat of SHOPPING_CATEGORIES) {
      const list = itemsByCategory[cat];
      if (!list.length) continue;
      lines.push(`${cat.toUpperCase()}:`);
      for (const item of list) {
        const box = checkedIds.includes(item.id) ? '[x]' : '[ ]';
        lines.push(`${box} ${item.qtyLabel} — ${item.name}`);
      }
      lines.push('');
    }
    return lines.join('\n').trim();
  };

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextList());
      flashStatus('Shopping list copied to clipboard.');
    } catch {
      flashStatus('Clipboard access unavailable in this browser.');
    }
  };

  const handleShare = async () => {
    const text = buildPlainTextList();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `Shopping List: ${recipe.title}`,
          text,
        });
        flashStatus('Shopping list shared.');
        return;
      } catch {
        // User cancelled or share failed; fall through to copy
      }
    }
    await handleCopy();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="shopping-list"
      aria-labelledby="shopping-list-heading"
      className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/80 dark:border-amber-900/50 p-5 sm:p-7 shadow-xs space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-100 dark:border-amber-900/40 pb-5">
        <div>
          <h2
            id="shopping-list-heading"
            className="text-xl sm:text-2xl font-extrabold text-[#422006] dark:text-amber-50 flex items-center gap-2.5"
          >
            <ShoppingBasket className="w-6 h-6 text-[#EA580C] shrink-0" />
            Smart Shopping List ({servings} {servings === 1 ? 'Serving' : 'Servings'})
          </h2>
          <p className="text-sm text-[#6B4423] dark:text-amber-200/75 mt-1">
            Auto-synced with your selected serving count and grouped by grocery aisle ·{' '}
            <span className="font-mono font-semibold text-[#16A34A]">
              {activeCheckedCount}/{totalCount} collected
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white px-3.5 py-2 text-xs font-bold transition cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Copy List
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] hover:border-[#EA580C] text-[#422006] dark:text-amber-100 px-3.5 py-2 text-xs font-bold transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#EA580C]" /> Print
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-[#FFFBEB] dark:bg-[#21150D] hover:border-[#EA580C] text-[#422006] dark:text-amber-100 px-3.5 py-2 text-xs font-bold transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#EA580C]" /> Share
          </button>
          {removedRecipeIds.length > 0 && (
            <button
              type="button"
              onClick={() => setRemovedRecipeIds([])}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-900/60 px-3 py-2 text-xs font-bold text-[#6B4423] dark:text-amber-200 hover:border-[#EA580C] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Restore Removed ({removedRecipeIds.length})
            </button>
          )}
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2"
        >
          <Check className="w-4 h-4 shrink-0" />
          {statusMessage}
        </div>
      )}

      {/* Add Custom Ingredient Form */}
      <form
        onSubmit={handleAddCustom}
        className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 rounded-2xl bg-[#FFFBEB] dark:bg-[#21150D] border border-amber-200/75 dark:border-amber-900/45 p-3.5"
      >
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add custom ingredient (e.g. Mint chutney)"
          aria-label="Custom ingredient name"
          className="sm:col-span-5 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-3 py-2 text-sm text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
        />
        <input
          type="text"
          value={newQty}
          onChange={(e) => setNewQty(e.target.value)}
          placeholder="Qty (e.g. 1 bunch)"
          aria-label="Custom ingredient quantity"
          className="sm:col-span-3 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-3 py-2 text-sm text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
        />
        <select
          value={newCat}
          onChange={(e) => setNewCat(e.target.value as ShoppingCategory)}
          aria-label="Custom ingredient category"
          className="sm:col-span-2 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-[#2C1C12] px-2.5 py-2 text-sm font-semibold text-[#422006] dark:text-amber-50 focus:border-[#EA580C] focus:outline-none"
        >
          {SHOPPING_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="sm:col-span-2 min-h-[40px] inline-flex items-center justify-center gap-1 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      {/* Categorized Shopping Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SHOPPING_CATEGORIES.map((cat) => {
          const list = itemsByCategory[cat];
          if (!list.length) return null;
          return (
            <div
              key={cat}
              className="rounded-2xl border border-amber-200/75 dark:border-amber-900/45 bg-[#FFFBEB]/60 dark:bg-[#21150D]/70 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
                  {cat}
                </h3>
                <span className="text-xs font-mono text-[#6B4423] dark:text-amber-200/70">
                  {list.length} {list.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <ul className="divide-y divide-amber-100 dark:divide-amber-900/35">
                {list.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id} className="py-2 flex items-start justify-between gap-2">
                      <label className="flex items-start gap-2.5 cursor-pointer min-w-0 flex-1">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item.id)}
                          className="mt-0.5 w-4 h-4 accent-[#16A34A] rounded shrink-0 cursor-pointer"
                        />
                        <span
                          className={`text-sm leading-snug ${
                            checked
                              ? 'line-through text-stone-400 dark:text-amber-200/40'
                              : 'text-[#422006] dark:text-amber-50'
                          }`}
                        >
                          <strong className="font-mono tabular-nums text-[#EA580C] dark:text-orange-400 mr-1.5">
                            {item.qtyLabel}
                          </strong>
                          {item.name}
                          {item.note && (
                            <span className="text-xs text-[#6B4423] dark:text-amber-300/70 ml-1">
                              ({item.note})
                            </span>
                          )}
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.isCustom)}
                        aria-label={`Remove ${item.name} from shopping list`}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
