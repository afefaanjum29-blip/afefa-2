import { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { PriceOverride, Product } from '../types';
import { formatINR } from '../utils/format';

interface PriceEditorModalProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onSaveOverride: (productId: string, override: PriceOverride) => void;
  onResetAll: () => void;
}

export function PriceEditorModal({
  open,
  onClose,
  products,
  onSaveOverride,
  onResetAll,
}: PriceEditorModalProps) {
  const [draftPrices, setDraftPrices] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    const map: Record<string, string> = {};
    products.forEach((p) => {
      map[p.id] = String(p.price);
    });
    setDraftPrices(map);
  }, [open, products]);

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

  const handlePriceBlur = (productId: string) => {
    const raw = Number(draftPrices[productId]);
    if (Number.isFinite(raw) && raw > 0) {
      onSaveOverride(productId, { price: Math.round(raw) });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Edit Sample Product Prices"
      onClick={onClose}
    >
      <div
        className="animate-fade-up flex max-h-[88vh] w-full max-w-[780px] flex-col bg-[#FAF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E0D2B8] px-6 py-5">
          <div>
            <h2 className="font-serif text-[28px] font-semibold leading-tight text-[#141311]">
              Edit Sample Product Prices
            </h2>
            <p className="mt-1 text-xs text-[#6C6458]">
              Customize INR (₹) sample prices and availability locally in your browser. No unverified live bullion rates are used.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close price editor"
            className="flex h-9 w-9 shrink-0 items-center justify-center text-[#141311] hover:text-[#B89146]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="slim-scroll flex-1 overflow-y-auto px-6 py-4">
          <div className="divide-y divide-[#E0D2B8]/70">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="truncate font-serif text-[18px] font-semibold text-[#141311]">
                    {product.name}
                  </div>
                  <div className="tabular-nums text-xs text-[#6C6458]">
                    {product.sku} · Current: {formatINR(product.price)}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <label className="relative flex items-center">
                    <span className="pointer-events-none absolute left-2.5 text-xs text-[#6C6458]">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={draftPrices[product.id] ?? String(product.price)}
                      onChange={(e) =>
                        setDraftPrices((prev) => ({
                          ...prev,
                          [product.id]: e.target.value,
                        }))
                      }
                      onBlur={() => handlePriceBlur(product.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur();
                        }
                      }}
                      aria-label={`Price in INR for ${product.name}`}
                      className="tabular-nums h-9 w-28 border border-[#E0D2B8] bg-white pl-6 pr-2 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                    />
                  </label>

                  <select
                    value={product.availability}
                    onChange={(e) =>
                      onSaveOverride(product.id, {
                        availability: e.target.value as Product['availability'],
                      })
                    }
                    aria-label={`Availability for ${product.name}`}
                    className="h-9 border border-[#E0D2B8] bg-white px-2 text-xs text-[#141311] focus:border-[#B89146] focus:outline-none"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Limited Stock">Limited Stock</option>
                    <option value="Made to Order">Made to Order</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E0D2B8] bg-[#F4EFE4] px-6 py-4">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6C6458] hover:text-[#141311]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Default Sample Prices</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#141311] px-6 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#B89146]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
