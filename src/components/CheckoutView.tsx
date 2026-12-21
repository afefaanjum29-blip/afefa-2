import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import type { CartItem, CheckoutForm, OrderRecord, Product } from '../types';
import {
  buildOrderWhatsAppUrl,
  formatINR,
  generateOrderId,
} from '../utils/format';
import { JewelleryImage } from './JewelleryImage';

interface CheckoutViewProps {
  cart: CartItem[];
  products: Product[];
  onOrderComplete: (order: OrderRecord) => void;
  onContinueShopping: () => void;
  onBackToCollections: () => void;
}

const INITIAL_FORM: CheckoutForm = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: 'Hyderabad',
  pincode: '500005',
  paymentPreference: 'WhatsApp Confirmation',
  notes: '',
};

export function CheckoutView({
  cart,
  products,
  onOrderComplete,
  onContinueShopping,
  onBackToCollections,
}: CheckoutViewProps) {
  const [form, setForm] = useState<CheckoutForm>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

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

  const subtotal = lineItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const deliveryCharge = subtotal === 0 || subtotal >= 10000 ? 0 : 250;
  const total = subtotal + deliveryCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!form.address.trim()) {
      setError('Please enter your delivery address.');
      return;
    }
    if (!form.pincode.trim() || form.pincode.replace(/\D/g, '').length < 6) {
      setError('Please enter a valid 6-digit postal code.');
      return;
    }
    setError(null);

    const order: OrderRecord = {
      orderId: generateOrderId(),
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customer: { ...form },
      items: lineItems.map((i) => ({
        name: i.product.name,
        sku: i.product.sku,
        quantity: i.quantity,
        unitPrice: i.product.price,
        lineTotal: i.lineTotal,
        weight: i.product.weight,
      })),
      subtotal,
      deliveryCharge,
      total,
    };

    setConfirmedOrder(order);
    onOrderComplete(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    const waUrl = buildOrderWhatsAppUrl(confirmedOrder);
    return (
      <div className="animate-fade-in mx-auto max-w-[780px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="border border-[#E0D2B8] bg-white p-7 sm:p-10">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="mt-1 h-8 w-8 shrink-0 text-[#8F6D2C]" />
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8F6D2C]">
                Order Enquiry Saved
              </p>
              <h1 className="mt-1 font-serif text-[34px] font-medium leading-tight text-[#141311]">
                Thank You, {confirmedOrder.customer.fullName}
              </h1>
              <p className="mt-2 text-sm text-[#6C6458]">
                Reference <strong className="tabular-nums text-[#141311]">{confirmedOrder.orderId}</strong> · {confirmedOrder.createdAt}
              </p>
            </div>
          </div>

          <div className="mt-7 border-y border-[#E0D2B8] py-5">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6C6458]">
              Order Summary
            </h2>
            <ul className="mt-3 divide-y divide-[#E0D2B8]/60 text-sm">
              {confirmedOrder.items.map((item) => (
                <li
                  key={item.sku}
                  className="flex items-center justify-between gap-4 py-2.5"
                >
                  <div>
                    <div className="font-medium text-[#141311]">
                      {item.name}
                    </div>
                    <div className="tabular-nums text-xs text-[#6C6458]">
                      {item.sku} · Qty {item.quantity} × {formatINR(item.unitPrice)}
                    </div>
                  </div>
                  <span className="tabular-nums font-semibold text-[#141311]">
                    {formatINR(item.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 space-y-1.5 border-t border-[#E0D2B8] pt-3 text-sm">
              <div className="flex justify-between text-[#6C6458]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(confirmedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6C6458]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {confirmedOrder.deliveryCharge === 0
                    ? 'Complimentary'
                    : formatINR(confirmedOrder.deliveryCharge)}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 text-base font-semibold text-[#141311]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-sm text-[#6C6458]">
            <p className="font-semibold text-[#141311]">Delivery Details</p>
            <p className="mt-1">
              {confirmedOrder.customer.address}, {confirmedOrder.customer.city} –{' '}
              {confirmedOrder.customer.pincode}
            </p>
            <p className="tabular-nums mt-0.5">
              Phone: {confirmedOrder.customer.phone} · {confirmedOrder.customer.paymentPreference}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 bg-[#141311] px-6 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send Order on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onContinueShopping}
              className="inline-flex h-12 items-center justify-center border border-[#E0D2B8] px-6 text-[13px] font-medium text-[#141311] transition-colors hover:border-[#141311]"
            >
              Continue Shopping
            </button>
          </div>

          <p className="mt-4 text-xs text-[#6C6458]">
            Clicking &ldquo;Send Order on WhatsApp&rdquo; opens your pre-filled order message directly with Elegant Jewellery (+91 9908346156) to confirm final price and dispatch timing.
          </p>
        </div>
      </div>
    );
  }

  if (lineItems.length === 0) {
    return (
      <div className="animate-fade-in mx-auto max-w-[640px] px-4 py-24 text-center sm:px-6">
        <ShoppingBag className="mx-auto h-11 w-11 stroke-[1.25] text-[#8F6D2C]" />
        <h1 className="mt-4 font-serif text-[36px] font-medium text-[#141311]">
          Your shopping bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#6C6458]">
          Add your favourite jewellery pieces to proceed with checkout or WhatsApp ordering.
        </p>
        <button
          type="button"
          onClick={onBackToCollections}
          className="mt-7 bg-[#141311] px-7 py-3.5 text-xs font-semibold tracking-wide text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
        >
          Browse Collections
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in bg-[#FAF8F3]">
      <section className="border-b border-[#E0D2B8] bg-[#F4EFE4]">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-10">
          <button
            type="button"
            onClick={onBackToCollections}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6C6458] transition-colors hover:text-[#141311]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Collections</span>
          </button>
          <h1 className="mt-3 font-serif text-[38px] font-medium leading-tight text-[#141311] sm:text-[46px]">
            Checkout &amp; Order Enquiry
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#6C6458]">
            Enter your delivery details below to save your order summary and confirm immediately with our Hyderabad showroom on WhatsApp.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Customer Details Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 lg:col-span-7"
          noValidate
        >
          <div className="border border-[#E0D2B8] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-[26px] font-medium text-[#141311]">
              Customer &amp; Delivery Details
            </h2>

            {error && (
              <div
                role="alert"
                className="mt-4 border border-[#8F3A2A]/30 bg-[#FDF3F2] px-4 py-3 text-sm text-[#7A271A]"
              >
                {error}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="co-name"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your full name"
                  className="h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Phone Number *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="tabular-nums h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-email"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="co-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-address"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Delivery Address *
                </label>
                <textarea
                  id="co-address"
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House/Flat No., Street, Landmark, Area"
                  className="w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-city"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  City *
                </label>
                <input
                  id="co-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="co-pincode"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Postal Code *
                </label>
                <input
                  id="co-pincode"
                  type="text"
                  required
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="500005"
                  className="tabular-nums h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-pref"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Preferred Confirmation Method
                </label>
                <select
                  id="co-pref"
                  value={form.paymentPreference}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentPreference: e.target.value as CheckoutForm['paymentPreference'],
                    })
                  }
                  className="h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                >
                  <option value="WhatsApp Confirmation">
                    WhatsApp Confirmation &amp; Payment
                  </option>
                  <option value="Cash on Delivery (Enquiry)">
                    Cash on Delivery (Subject to Confirmation)
                  </option>
                  <option value="Showroom Pickup (Hyderabad)">
                    Showroom Pickup — Bandlaguda, Hyderabad
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-notes"
                  className="mb-1.5 block text-xs font-semibold text-[#141311]"
                >
                  Sizing or Gifting Notes (Optional)
                </label>
                <textarea
                  id="co-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Ring/bangle size preference, gift wrap note, or delivery timing"
                  className="w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 bg-[#141311] px-6 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
            >
              <span>Place Order Enquiry</span>
            </button>
          </div>
        </form>

        {/* Sticky Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-[92px] border border-[#E0D2B8] bg-[#F4EFE4] p-6 sm:p-8">
            <h2 className="font-serif text-[26px] font-medium text-[#141311]">
              Order Summary
            </h2>

            <ul className="mt-5 divide-y divide-[#E0D2B8]">
              {lineItems.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="flex gap-3.5 py-3.5">
                  <div className="h-16 w-20 shrink-0 overflow-hidden border border-[#E0D2B8] bg-white">
                    <JewelleryImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.objectPosition}
                      imageScale={product.imageScale}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-serif text-[17px] font-semibold text-[#141311]">
                      {product.name}
                    </div>
                    <div className="tabular-nums text-xs text-[#6C6458]">
                      Qty {quantity} × {formatINR(product.price)}
                    </div>
                    <div className="tabular-nums mt-1 text-sm font-semibold text-[#141311]">
                      {formatINR(lineTotal)}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#E0D2B8] pt-4 text-sm">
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
              <div className="flex justify-between border-t border-[#E0D2B8] pt-3 text-lg font-semibold text-[#141311]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#6C6458]">
              Prices displayed are sample estimates in Indian Rupees (₹). Our team will confirm exact availability and final pricing before payment.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
