import { useEffect, useState } from 'react';
import {
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import type { Product } from '../types';
import { CATEGORIES } from '../data/catalog';
import { buildProductWhatsAppUrl, formatINR } from '../utils/format';
import { JewelleryImage } from './JewelleryImage';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, quantity: number) => void;
  onBuyNow: (productId: string, quantity: number) => void;
}

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const categoryName =
    CATEGORIES.find((c) => c.id === product.category)?.name ?? 'Jewellery';
  const hasDiscount =
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.price;
  const savings = hasDiscount ? product.originalPrice! - product.price : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative grid max-h-[92vh] w-full max-w-[980px] grid-cols-1 overflow-y-auto bg-[#FAF8F3] shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center bg-[#FAF8F3]/90 text-[#141311] backdrop-blur-sm transition-colors hover:bg-[#141311] hover:text-[#FAF8F3]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Image Column */}
        <div className="relative aspect-[4/3] w-full bg-[#F4EFE4] md:col-span-6 md:aspect-auto md:min-h-[500px]">
          <JewelleryImage
            src={product.image}
            alt={product.name}
            objectPosition={product.objectPosition}
            imageScale={product.imageScale}
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6C6458]">
              <span>{categoryName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.sku}</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-serif text-[30px] font-semibold leading-tight text-[#141311] sm:text-[34px]"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="tabular-nums text-[24px] font-semibold text-[#141311]">
                {formatINR(product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="tabular-nums text-[15px] text-[#6C6458] line-through">
                    {formatINR(product.originalPrice!)}
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#8F6D2C]">
                    Save {formatINR(savings)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-[#6C6458]">
              Sample storefront price in INR. Confirm final invoice via WhatsApp or showroom.
            </p>

            <p className="mt-5 text-[14px] leading-relaxed text-[#23201B]">
              {product.description}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#E0D2B8] py-4 text-[13px]">
              <div>
                <dt className="text-xs text-[#6C6458]">Availability</dt>
                <dd className="mt-0.5 font-medium text-[#141311]">
                  {product.availability}
                </dd>
              </div>
              {product.weight && (
                <div>
                  <dt className="text-xs text-[#6C6458]">Approx. Weight</dt>
                  <dd className="tabular-nums mt-0.5 font-medium text-[#141311]">
                    {product.weight}
                  </dd>
                </div>
              )}
              <div className="col-span-2">
                <dt className="text-xs text-[#6C6458]">Purity &amp; Finish</dt>
                <dd className="mt-0.5 font-medium text-[#141311]">
                  {product.purity}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-[#6C6458]">
              {product.craftNote}
            </p>
          </div>

          {/* Action Controls */}
          <div className="mt-7 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 items-center border border-[#E0D2B8] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#141311] hover:bg-[#F4EFE4]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="tabular-nums w-9 text-center text-sm font-medium text-[#141311]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#141311] hover:bg-[#F4EFE4]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product.id, quantity);
                  onClose();
                }}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[#141311] px-5 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146] whitespace-nowrap"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E0D2B8] bg-white text-[#141311] transition-colors hover:border-[#B89146] hover:text-[#B89146]"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted ? 'fill-[#B89146] text-[#B89146]' : ''
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  onBuyNow(product.id, quantity);
                  onClose();
                }}
                className="flex h-11 items-center justify-center bg-[#C9A356] px-4 text-[13px] font-semibold text-[#141311] transition-colors hover:bg-[#B89146] hover:text-[#FAF8F3] whitespace-nowrap"
              >
                Buy Now
              </button>
              <a
                href={buildProductWhatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 border border-[#141311] px-4 text-[13px] font-medium text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#FAF8F3] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
