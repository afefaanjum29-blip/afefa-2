import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../types';
import { CATEGORIES } from '../data/catalog';
import { formatINR } from '../utils/format';
import { JewelleryImage } from './JewelleryImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onViewProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onViewProduct,
}: ProductCardProps) {
  const categoryName =
    CATEGORIES.find((c) => c.id === product.category)?.name ?? 'Jewellery';
  const hasDiscount =
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.price;

  return (
    <article className="group flex h-full flex-col bg-[#FAF8F3] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
      {/* Product Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E0D2B8]/70 bg-[#F4EFE4]">
        <button
          type="button"
          onClick={() => onViewProduct(product)}
          className="block h-full w-full text-left"
          aria-label={`View details for ${product.name}`}
        >
          <JewelleryImage
            src={product.image}
            alt={product.name}
            objectPosition={product.objectPosition}
            imageScale={product.imageScale}
            className="h-full w-full object-cover group-hover:scale-105"
          />
        </button>

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#FAF8F3]/90 text-[#141311] backdrop-blur-sm transition-colors hover:bg-[#FAF8F3] hover:text-[#B89146]"
        >
          <Heart
            className={`h-4 w-4 stroke-[1.75] ${
              isWishlisted ? 'fill-[#B89146] text-[#B89146]' : ''
            }`}
          />
        </button>

        {/* Subtle single quiet corner label only for special offers / limited stock */}
        {(product.offerLabel || product.availability === 'Limited Stock') && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#141311]/88 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#FAF8F3]">
            {product.offerLabel ?? 'Limited Stock'}
          </span>
        )}
      </div>

      {/* Clean Unboxed Metadata & Details */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-center gap-1.5 text-[12px] text-[#6C6458]">
          <span className="truncate">{categoryName}</span>
          {product.weight && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums whitespace-nowrap shrink-0">
                {product.weight}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onViewProduct(product)}
          className="mt-1 text-left font-serif text-[20px] font-semibold leading-snug text-[#141311] transition-colors hover:text-[#8F6D2C]"
        >
          {product.name}
        </button>

        <div className="mt-1.5 flex items-baseline gap-2.5">
          <span className="tabular-nums text-[15px] font-semibold text-[#141311]">
            {formatINR(product.price)}
          </span>
          {hasDiscount && (
            <span className="tabular-nums text-[13px] text-[#6C6458] line-through">
              {formatINR(product.originalPrice!)}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-b border-[#E0D2B8]/70 pb-3 pt-3.5">
          <span className="text-[12px] text-[#6C6458] whitespace-nowrap">
            {product.availability}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-wide text-[#141311] transition-colors hover:text-[#B89146] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  );
}
