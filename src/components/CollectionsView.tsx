import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { CategoryId, Product } from '../types';
import { CATEGORIES, PRICE_RANGES } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface CollectionsViewProps {
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  offersOnly?: boolean;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onViewProduct: (product: Product) => void;
  onOpenPriceEditor: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export function CollectionsView({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  offersOnly = false,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onViewProduct,
  onOpenPriceEditor,
}: CollectionsViewProps) {
  const [priceRangeId, setPriceRangeId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const activeCategoryInfo = useMemo(() => {
    if (selectedCategory === 'all') return null;
    return CATEGORIES.find((c) => c.id === selectedCategory) ?? null;
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const range =
      PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];

    const list = products.filter((p) => {
      if (offersOnly && !p.isOffer) return false;
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      if (p.price < range.min || p.price > range.max) return false;
      if (query) {
        const catName =
          CATEGORIES.find((c) => c.id === p.category)?.name.toLowerCase() ?? '';
        return (
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.purity.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query) ||
          catName.includes(query)
        );
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else {
      sorted.sort(
        (a, b) =>
          Number(Boolean(b.isBestSeller || b.isFeatured)) -
          Number(Boolean(a.isBestSeller || a.isFeatured))
      );
    }

    return sorted;
  }, [products, selectedCategory, searchQuery, priceRangeId, sortBy, offersOnly]);

  const hasActiveFilters =
    selectedCategory !== 'all' || priceRangeId !== 'all' || searchQuery.trim().length > 0;

  const resetFilters = () => {
    onSelectCategory('all');
    setPriceRangeId('all');
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <div className="animate-fade-in bg-[#FAF8F3]">
      {/* Page Title Band */}
      <section className="border-b border-[#E0D2B8] bg-[#F4EFE4]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#8F6D2C]">
            {offersOnly ? 'Seasonal Privileges' : 'Elegant Jewellery Catalogue'}
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-medium leading-tight text-[#141311] sm:text-[50px]">
            {offersOnly
              ? 'Special Offers'
              : activeCategoryInfo
                ? activeCategoryInfo.name
                : 'All Collections'}
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#6C6458]">
            {offersOnly
              ? 'Selected bridal sets, traditional jhumkas, and sterling silver gifts featured with seasonal value. Contact our showroom for final confirmation.'
              : activeCategoryInfo
                ? activeCategoryInfo.description
                : 'Browse handcrafted gold, silver, diamond, bridal, and traditional ornaments arranged across ten signature categories.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
        {/* Category Horizontal Filter Tabs */}
        <div className="slim-scroll -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#141311] text-[#FAF8F3]'
                : 'border border-[#E0D2B8] bg-[#FAF8F3] text-[#141311] hover:border-[#B89146]'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === category.id
                  ? 'bg-[#141311] text-[#FAF8F3]'
                  : 'border border-[#E0D2B8] bg-[#FAF8F3] text-[#141311] hover:border-[#B89146]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Search, Price Filter & Sort Toolbar */}
        <div className="mt-6 flex flex-col gap-4 border-y border-[#E0D2B8]/80 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6C6458]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by piece, metal, or SKU..."
              aria-label="Search products"
              className="h-10 w-full border border-[#E0D2B8] bg-white pl-9 pr-3 text-sm text-[#141311] placeholder:text-[#6C6458]/75 focus:border-[#B89146] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={priceRangeId}
              onChange={(e) => setPriceRangeId(e.target.value)}
              aria-label="Filter by price range"
              className="h-10 border border-[#E0D2B8] bg-white px-3 pr-8 text-[13px] text-[#141311] focus:border-[#B89146] focus:outline-none"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort jewellery"
              className="h-10 border border-[#E0D2B8] bg-white px-3 pr-8 text-[13px] text-[#141311] focus:border-[#B89146] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-10 items-center gap-1.5 px-2 text-xs font-medium text-[#8F6D2C] hover:text-[#141311] whitespace-nowrap shrink-0"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Result Count & Sample Price Note */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6C6458]">
          <p className="tabular-nums">
            Showing <strong className="text-[#141311]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
          <button
            type="button"
            onClick={onOpenPriceEditor}
            className="inline-flex items-center gap-1.5 text-[#8F6D2C] underline-offset-4 hover:underline"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Sample prices in INR (editable)</span>
          </button>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 border border-[#E0D2B8] bg-[#F4EFE4]/60 px-6 py-16 text-center">
            <h2 className="font-serif text-[28px] font-medium text-[#141311]">
              No matching pieces found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#6C6458]">
              Try adjusting your price range, clearing the search query, or exploring another category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 bg-[#141311] px-6 py-3 text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
