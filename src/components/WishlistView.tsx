import { Heart, MessageCircle, ShoppingBag, Trash2 } from 'lucide-react';
import type { Product } from '../types';
import { CATEGORIES } from '../data/catalog';
import { buildProductWhatsAppUrl, formatINR } from '../utils/format';
import { JewelleryImage } from './JewelleryImage';

interface WishlistViewProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onViewProduct: (product: Product) => void;
  onExploreCollections: () => void;
}

export function WishlistView({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onViewProduct,
  onExploreCollections,
}: WishlistViewProps) {
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="animate-fade-in bg-[#FAF8F3]">
      <section className="border-b border-[#E0D2B8] bg-[#F4EFE4]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-10">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#8F6D2C]">
            Saved Pieces
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-medium leading-tight text-[#141311] sm:text-[48px]">
            Your Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#6C6458]">
            Keep your favourite pieces together for bridal comparisons, gifting, or showroom visits.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-10">
        {savedProducts.length === 0 ? (
          <div className="border border-[#E0D2B8] bg-[#F4EFE4]/50 px-6 py-20 text-center">
            <Heart className="mx-auto h-10 w-10 stroke-[1.25] text-[#8F6D2C]" />
            <h2 className="mt-4 font-serif text-[28px] font-medium text-[#141311]">
              No saved pieces yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#6C6458]">
              Tap the heart icon on any necklace, ring, bangle, or earring set to save it here.
            </p>
            <button
              type="button"
              onClick={onExploreCollections}
              className="mt-6 bg-[#141311] px-7 py-3 text-xs font-semibold tracking-wide text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {savedProducts.map((product) => {
              const catName =
                CATEGORIES.find((c) => c.id === product.category)?.name ?? 'Jewellery';
              return (
                <article
                  key={product.id}
                  className="flex flex-col border border-[#E0D2B8] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => onViewProduct(product)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#F4EFE4]"
                  >
                    <JewelleryImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.objectPosition}
                      imageScale={product.imageScale}
                      className="h-full w-full object-cover hover:scale-105"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-xs text-[#6C6458]">
                      {catName}
                      {product.weight ? ` · ${product.weight}` : ''}
                    </div>
                    <button
                      type="button"
                      onClick={() => onViewProduct(product)}
                      className="mt-1 text-left font-serif text-[21px] font-semibold text-[#141311] hover:text-[#8F6D2C]"
                    >
                      {product.name}
                    </button>
                    <div className="tabular-nums mt-1.5 text-[15px] font-semibold text-[#141311]">
                      {formatINR(product.price)}
                    </div>

                    <div className="mt-auto flex items-center gap-2 pt-5">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id)}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 bg-[#141311] px-3 text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Move to Bag</span>
                      </button>
                      <a
                        href={buildProductWhatsAppUrl(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire on WhatsApp about ${product.name}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E0D2B8] text-[#141311] hover:border-[#141311]"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E0D2B8] text-[#6C6458] hover:border-[#141311] hover:text-[#141311]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
