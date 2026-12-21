import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Download,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import type { CategoryId, PageRoute, Product } from '../types';
import { ASSETS, CATEGORIES, TESTIMONIALS } from '../data/catalog';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../utils/format';
import { JewelleryImage } from './JewelleryImage';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onViewProduct: (product: Product) => void;
  onSelectCategory: (category: CategoryId) => void;
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onViewProduct,
  onSelectCategory,
  onNavigate,
}: HomeViewProps) {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const specialOffers = products.filter((p) => p.isOffer).slice(0, 3);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const whatsappConsultUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.brandName}, I would like help selecting jewellery for a special occasion.`
  );

  return (
    <div className="animate-fade-in">
      {/* 1. Hero Banner with Seamless Looping 1080p Background Video */}
      <section className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-[#0D0D0C] lg:min-h-[660px]">
        <div className="absolute inset-0">
          {!videoFailed ? (
            <video
              ref={videoRef}
              src={ASSETS.heroVideo}
              poster={ASSETS.heroBridal}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              onError={() => setVideoFailed(true)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover object-[70%_center]"
            />
          ) : (
            <JewelleryImage
              src={ASSETS.heroBridal}
              alt="Elegant Jewellery 22K gold bridal temple necklace set"
              objectPosition="72% 48%"
              loading="eager"
              className="h-full w-full object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0D0C]/92 via-[#0D0D0C]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D0D0C]/60 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 py-20 sm:px-6 lg:px-10">
          <div className="max-w-[540px] animate-fade-up">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#CBA65F]">
              Chandrayangutta, Bandlaguda · Hyderabad
            </p>
            <h1 className="mt-4 font-serif text-[44px] font-medium leading-[1.06] tracking-tight text-[#F7F5EF] sm:text-[58px] lg:text-[66px]">
              Elegance That Shines Forever
            </h1>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-[#F7F5EF]/88 sm:text-[17px]">
              Discover timeless jewellery crafted for every special moment.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#CBA65F] px-8 text-[13px] font-semibold tracking-wide text-[#0D0D0C] transition-colors hover:bg-[#F7F5EF] whitespace-nowrap shrink-0"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={whatsappConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#F7F5EF]/35 bg-[#0D0D0C]/45 px-6 text-[13px] font-medium text-[#F7F5EF] backdrop-blur-sm transition-colors hover:border-[#CBA65F] hover:text-[#CBA65F] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Discreet Video Playback & Download Controls */}
        {!videoFailed && (
          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              className="flex h-9 w-9 items-center justify-center border border-[#F7F5EF]/25 bg-[#0D0D0C]/55 text-[#F7F5EF] backdrop-blur-sm transition-colors hover:border-[#CBA65F] hover:text-[#CBA65F]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <a
              href={ASSETS.heroVideo}
              download="elegant-jewellery-hero-1080p.mp4"
              aria-label="Download hero video (1080p MP4)"
              title="Download 1080p Hero Video"
              className="flex h-9 items-center gap-1.5 border border-[#F7F5EF]/25 bg-[#0D0D0C]/55 px-3 text-[11px] font-medium text-[#F7F5EF] backdrop-blur-sm transition-colors hover:border-[#CBA65F] hover:text-[#CBA65F]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">1080p MP4</span>
            </a>
          </div>
        )}
      </section>

      {/* Quiet Boutique Assurance Strip */}
      <section className="border-b border-[#E0D2B8] bg-[#F4EFE4]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
            <div>
              <h2 className="font-sans text-[13px] font-semibold text-[#141311]">
                Trusted Craftsmanship
              </h2>
              <p className="mt-0.5 text-xs text-[#6C6458]">
                Carefully inspected gold, silver, and diamond finishes.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
            <div>
              <h2 className="font-sans text-[13px] font-semibold text-[#141311]">
                Bridal Styling
              </h2>
              <p className="mt-0.5 text-xs text-[#6C6458]">
                Custom heirloom coordination for weddings and celebrations.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
            <div>
              <h2 className="font-sans text-[13px] font-semibold text-[#141311]">
                Safe Delivery
              </h2>
              <p className="mt-0.5 text-xs text-[#6C6458]">
                Tamper-proof velvet packaging across Hyderabad and India.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
            <div>
              <h2 className="font-sans text-[13px] font-semibold text-[#141311]">
                Bandlaguda Showroom
              </h2>
              <p className="mt-0.5 text-xs text-[#6C6458]">
                Open daily 10:30 AM – 9:00 PM for private viewing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections (All 10 Categories) */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
              Signature Categories
            </p>
            <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[42px]">
              Explore Our Collections
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141311] underline-offset-4 transition-colors hover:text-[#8F6D2C] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View All Jewellery</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:gap-5">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className="group flex flex-col text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#E0D2B8]/80 bg-[#F4EFE4]">
                <JewelleryImage
                  src={category.image}
                  alt={category.name}
                  objectPosition={category.objectPosition}
                  className="h-full w-full object-cover group-hover:scale-105"
                />
              </div>
              <span className="mt-2.5 font-serif text-[19px] font-semibold leading-snug text-[#141311] transition-colors group-hover:text-[#8F6D2C]">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Best-Selling Jewellery */}
      <section className="border-t border-[#E0D2B8]/70 bg-[#F4EFE4]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
                Patron Favourites
              </p>
              <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[42px]">
                Best-Selling Jewellery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141311] underline-offset-4 transition-colors hover:text-[#8F6D2C] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Shop Bestsellers</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {bestSellers.map((product) => (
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
        </div>
      </section>

      {/* 4. Editorial Promotional Banner + Special Offers */}
      <section className="bg-[#141311] text-[#FAF8F3]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[460px]">
            <JewelleryImage
              src={ASSETS.bridalNecklace}
              alt="Bridal ruby gold choker and layered haar set"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:px-14 lg:py-20">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#C9A356]">
              Seasonal Bridal Showcase
            </p>
            <h2 className="mt-3 font-serif text-[36px] font-medium leading-[1.12] text-[#FAF8F3] sm:text-[46px]">
              Curated Privilege on Bridal &amp; Festive Editions
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-[#E0D2B8]/85">
              Enjoy thoughtful seasonal savings on selected bridal chokers, pearl-drop jhumkas, and sterling silver gift sets. Prices listed in INR are editable sample estimates—message us directly for final showroom availability.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('offers')}
                className="inline-flex h-12 items-center gap-2 bg-[#C9A356] px-7 text-[13px] font-semibold text-[#141311] transition-colors hover:bg-[#FAF8F3] whitespace-nowrap shrink-0"
              >
                <span>Explore Special Offers</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-12 items-center gap-2 border border-[#FAF8F3]/25 px-6 text-[13px] font-medium text-[#FAF8F3] transition-colors hover:border-[#C9A356] hover:text-[#C9A356] whitespace-nowrap shrink-0"
              >
                <span>Visit Showroom</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Highlight Row */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
              Limited Availability
            </p>
            <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[42px]">
              Special Offers
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('offers')}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141311] underline-offset-4 transition-colors hover:text-[#8F6D2C] hover:underline whitespace-nowrap shrink-0"
          >
            <span>See All Offers</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {specialOffers.map((product) => (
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
      </section>

      {/* 5. New Arrivals */}
      <section className="border-t border-[#E0D2B8]/70 bg-[#F4EFE4]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
                Just Unveiled
              </p>
              <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[42px]">
                New Arrivals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141311] underline-offset-4 transition-colors hover:text-[#8F6D2C] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {newArrivals.map((product) => (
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
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-xl">
          <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
            Client Stories
          </p>
          <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[42px]">
            Words From Our Patrons
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#E0D2B8] bg-[#FAF8F3] p-7"
            >
              <p className="font-serif text-[21px] italic leading-relaxed text-[#141311]">
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-[#E0D2B8]/70 pt-4">
                <div className="text-sm font-semibold text-[#141311]">
                  {item.name}
                </div>
                <div className="mt-0.5 text-xs text-[#6C6458]">
                  {item.occasion} · {item.location}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
