import { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchSubmit: (query: string) => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'collections', label: 'Collections' },
  { id: 'offers', label: 'Offers' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Header({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  searchQuery,
  onSearchSubmit,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(localQuery.trim());
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E0D2B8] bg-[#FAF8F3]/95 backdrop-blur-md'
          : 'border-b border-[#E0D2B8]/70 bg-[#FAF8F3]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-10">
        {/* Zone 1: Single-element luxury display wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-serif text-[23px] sm:text-[26px] font-semibold tracking-tight text-[#141311] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Elegant Jewellery
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#141311]'
                    : 'text-[#6C6458] hover:text-[#141311]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#B89146] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Wishlist, Bag & Mobile Menu */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search jewellery"
            className="flex h-10 w-10 items-center justify-center text-[#141311] transition-colors hover:text-[#B89146]"
          >
            {searchOpen ? (
              <X className="h-[18px] w-[18px] stroke-[1.75]" />
            ) : (
              <Search className="h-[18px] w-[18px] stroke-[1.75]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('wishlist')}
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center text-[#141311] transition-colors hover:text-[#B89146]"
          >
            <Heart
              className={`h-[18px] w-[18px] stroke-[1.75] ${
                currentPage === 'wishlist' ? 'fill-[#B89146] text-[#B89146]' : ''
              }`}
            />
            {wishlistCount > 0 && (
              <span className="tabular-nums absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#141311] px-1 text-[10px] font-semibold text-[#FAF8F3] rounded-full">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative ml-0.5 flex h-10 items-center gap-2 bg-[#141311] px-3.5 sm:px-4 text-[12px] font-medium text-[#FAF8F3] transition-colors hover:bg-[#B89146] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-[15px] w-[15px] stroke-[1.75]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums text-[#E0D2B8]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="ml-1 flex h-10 w-10 items-center justify-center text-[#141311] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 stroke-[1.75]" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.75]" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="animate-fade-in border-t border-[#E0D2B8] bg-[#FAF8F3]">
          <form
            onSubmit={handleSearchFormSubmit}
            className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-10"
          >
            <Search className="h-4 w-4 shrink-0 text-[#6C6458]" />
            <input
              ref={searchInputRef}
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search gold necklaces, bridal chokers, jhumkas, rings, silver chains..."
              className="w-full bg-transparent text-sm text-[#141311] placeholder:text-[#6C6458]/80 focus:outline-none"
            />
            {localQuery && (
              <button
                type="button"
                onClick={() => {
                  setLocalQuery('');
                  onSearchSubmit('');
                }}
                className="text-xs text-[#6C6458] hover:text-[#141311] whitespace-nowrap shrink-0"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="bg-[#141311] px-4 py-2 text-xs font-medium text-[#FAF8F3] hover:bg-[#B89146] transition-colors whitespace-nowrap shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="animate-fade-in border-t border-[#E0D2B8] bg-[#FAF8F3] md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#E0D2B8]/60 px-4 py-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[48px] items-center justify-between text-left text-[15px] font-medium ${
                    active ? 'text-[#B89146]' : 'text-[#141311]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="text-xs text-[#6C6458]">Viewing</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('wishlist')}
              className="flex min-h-[48px] items-center justify-between text-left text-[15px] font-medium text-[#141311]"
            >
              <span>Wishlist</span>
              <span className="tabular-nums text-xs text-[#6C6458]">
                {wishlistCount} saved
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
