import { useEffect } from 'react';
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, Product } from '../types';
import { BUSINESS_INFO, buildWhatsAppUrl, formatINR } from '../utils/format';
import { JewelleryImage } from './JewelleryImage';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onExploreCollections: () => void;
}

export function CartDrawer({
  open,
  onClose,
  cart,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onExploreCollections,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const lineItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const freeDeliveryThreshold = 10000;
  const deliveryCharge = subtotal === 0 || subtotal >= freeDeliveryThreshold ? 0 : 250;
  const total = subtotal + deliveryCharge;

  const bagWhatsAppMessage = [
    `Hello ${BUSINESS_INFO.brandName},`,
    `I would like to enquire about the pieces in my shopping bag:`,
    ``,
    ...lineItems.map(
      (i, idx) =>
        `${idx + 1}. ${i.product.name} (${i.product.sku}) × ${i.quantity} = ${formatINR(i.lineTotal)}`
    ),
    ``,
    `Estimated Total: ${formatINR(total)}`,
    `Please confirm current availability and final showroom price.`,
  ].join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141311]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="animate-slide-in-right flex h-full w-full max-w-[440px] flex-col bg-[#FAF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E0D2B8] px-6 py-5">
          <div>
            <h2 className="font-serif text-[26px] font-semibold leading-none text-[#141311]">
              Shopping Bag
            </h2>
            <p className="tabular-nums mt-1 text-xs text-[#6C6458]">
              {lineItems.reduce((n, i) => n + i.quantity, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center text-[#141311] transition-colors hover:text-[#B89146]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Content */}
        {lineItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="h-10 w-10 stroke-[1.25] text-[#8F6D2C]" />
            <h3 className="mt-4 font-serif text-[24px] font-medium text-[#141311]">
              Your bag is empty
            </h3>
            <p className="mt-2 max-w-xs text-sm text-[#6C6458]">
              Explore our curated gold, diamond, silver, and bridal collections to add timeless pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreCollections();
              }}
              className="mt-6 bg-[#141311] px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <>
            <div className="slim-scroll flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-[#E0D2B8]/80">
                {lineItems.map(({ product, quantity, lineTotal }) => (
                  <li key={product.id} className="flex gap-4 py-4">
                    <div className="h-20 w-24 shrink-0 overflow-hidden border border-[#E0D2B8]/80 bg-[#F4EFE4]">
                      <JewelleryImage
                        src={product.image}
                        alt={product.name}
                        objectPosition={product.objectPosition}
                        imageScale={product.imageScale}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate font-serif text-[18px] font-semibold leading-snug text-[#141311]">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#6C6458] transition-colors hover:text-[#141311]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="tabular-nums mt-0.5 text-xs text-[#6C6458]">
                        {formatINR(product.price)} each
                        {product.weight ? ` · ${product.weight}` : ''}
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex h-8 items-center border border-[#E0D2B8] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-full w-8 items-center justify-center text-[#141311] hover:bg-[#F4EFE4]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-medium text-[#141311]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, quantity + 1)
                            }
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-full w-8 items-center justify-center text-[#141311] hover:bg-[#F4EFE4]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-semibold text-[#141311]">
                          {formatINR(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Summary Footer */}
            <div className="border-t border-[#E0D2B8] bg-[#F4EFE4]/80 px-6 py-5">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#6C6458]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#141311]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#6C6458]">
                  <span>Delivery</span>
                  <span className="tabular-nums text-[#141311]">
                    {deliveryCharge === 0
                      ? 'Complimentary'
                      : formatINR(deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E0D2B8] pt-2.5 text-base font-semibold text-[#141311]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              {subtotal < freeDeliveryThreshold && (
                <p className="mt-2 text-xs text-[#6C6458]">
                  Add {formatINR(freeDeliveryThreshold - subtotal)} more for complimentary insured delivery.
                </p>
              )}

              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCheckout();
                  }}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#141311] px-5 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={buildWhatsAppUrl(bagWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[#141311] px-5 text-[13px] font-medium text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#FAF8F3]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
