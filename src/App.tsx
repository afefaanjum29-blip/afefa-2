/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type {
  CartItem,
  CategoryId,
  OrderRecord,
  PageRoute,
  PriceOverride,
  Product,
} from './types';
import { INITIAL_PRODUCTS } from './data/catalog';
import { BUSINESS_INFO, buildWhatsAppUrl } from './utils/format';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CollectionsView } from './components/CollectionsView';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { WishlistView } from './components/WishlistView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { PriceEditorModal } from './components/PriceEditorModal';

const STORAGE_KEYS = {
  cart: 'ej_cart_v1',
  wishlist: 'ej_wishlist_v1',
  overrides: 'ej_price_overrides_v1',
  orders: 'ej_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [priceEditorOpen, setPriceEditorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [priceOverrides, setPriceOverrides] = useState<
    Record<string, PriceOverride>
  >(() => readStorage<Record<string, PriceOverride>>(STORAGE_KEYS.overrides, {}));

  const products = useMemo<Product[]>(() => {
    return INITIAL_PRODUCTS.map((product) => {
      const override = priceOverrides[product.id];
      if (!override) return product;
      return {
        ...product,
        price: override.price ?? product.price,
        originalPrice: override.originalPrice ?? product.originalPrice,
        availability: override.availability ?? product.availability,
      };
    });
  }, [priceOverrides]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.overrides,
        JSON.stringify(priceOverrides)
      );
    } catch {
      // ignore storage errors
    }
  }, [priceOverrides]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'collections' && selectedCategory !== 'all') {
      // Preserve explicit category when coming from a category button
    }
    if (page === 'offers') {
      setSelectedCategory('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: CategoryId) => {
    setSelectedCategory(category);
    setCurrentPage('collections');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory('all');
    setCurrentPage('collections');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (productId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
    const product = products.find((p) => p.id === productId);
    showToast(
      product ? `Added “${product.name}” to your bag` : 'Added to shopping bag'
    );
  };

  const handleBuyNow = (productId: string, quantity = 1) => {
    handleAddToCart(productId, quantity);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    showToast('Item removed from bag');
  };

  const handleToggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(
          product ? `Removed “${product.name}” from wishlist` : 'Removed from wishlist'
        );
        return prev.filter((id) => id !== productId);
      }
      showToast(
        product ? `Saved “${product.name}” to wishlist` : 'Saved to wishlist'
      );
      return [...prev, productId];
    });
  };

  const handleOrderComplete = (order: OrderRecord) => {
    try {
      const existing = readStorage<OrderRecord[]>(STORAGE_KEYS.orders, []);
      window.localStorage.setItem(
        STORAGE_KEYS.orders,
        JSON.stringify([order, ...existing].slice(0, 20))
      );
    } catch {
      // ignore storage errors
    }
    setCart([]);
    showToast(`Order enquiry ${order.orderId} saved`);
  };

  const handleSavePriceOverride = (
    productId: string,
    override: PriceOverride
  ) => {
    setPriceOverrides((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], ...override },
    }));
    showToast('Sample price updated');
  };

  const handleResetPrices = () => {
    setPriceOverrides({});
    showToast('Sample prices reset to defaults');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const syncedActiveProduct = useMemo(() => {
    if (!activeProduct) return null;
    return products.find((p) => p.id === activeProduct.id) ?? activeProduct;
  }, [activeProduct, products]);

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.brandName}, I would like to enquire about your jewellery collections.`
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3] text-[#141311]">
      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          if (page === 'collections') setSelectedCategory('all');
          navigate(page);
        }}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onViewProduct={setActiveProduct}
            onSelectCategory={handleSelectCategory}
            onNavigate={navigate}
          />
        )}

        {(currentPage === 'collections' || currentPage === 'offers') && (
          <CollectionsView
            products={products}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            offersOnly={currentPage === 'offers'}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onViewProduct={setActiveProduct}
            onOpenPriceEditor={() => setPriceEditorOpen(true)}
          />
        )}

        {currentPage === 'wishlist' && (
          <WishlistView
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(id) => handleAddToCart(id, 1)}
            onViewProduct={setActiveProduct}
            onExploreCollections={() => handleSelectCategory('all')}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutView
            cart={cart}
            products={products}
            onOrderComplete={handleOrderComplete}
            onContinueShopping={() => navigate('home')}
            onBackToCollections={() => handleSelectCategory('all')}
          />
        )}

        {currentPage === 'about' && <AboutView onNavigate={navigate} />}

        {currentPage === 'contact' && <ContactView />}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectCategory={handleSelectCategory}
        onOpenPriceEditor={() => setPriceEditorOpen(true)}
      />

      {/* Product Detail Modal */}
      <ProductModal
        product={syncedActiveProduct}
        isWishlisted={
          syncedActiveProduct ? wishlist.includes(syncedActiveProduct.id) : false
        }
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Shopping Bag Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        products={products}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => navigate('checkout')}
        onExploreCollections={() => handleSelectCategory('all')}
      />

      {/* Editable Sample Price Manager */}
      <PriceEditorModal
        open={priceEditorOpen}
        onClose={() => setPriceEditorOpen(false)}
        products={products}
        onSaveOverride={handleSavePriceOverride}
        onResetAll={handleResetPrices}
      />

      {/* Subtle Floating WhatsApp Quick-Chat Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Elegant Jewellery on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#141311] text-[#C9A356] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#C9A356] hover:text-[#141311]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      {/* Transient Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed bottom-5 left-1/2 z-50 -translate-x-1/2 bg-[#141311] px-5 py-2.5 text-xs font-medium text-[#FAF8F3] shadow-xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
