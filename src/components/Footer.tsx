import { useState } from 'react';
import {
  ArrowRight,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  Phone,
  MapPin,
  SlidersHorizontal,
} from 'lucide-react';
import type { CategoryId, PageRoute } from '../types';
import { CATEGORIES } from '../data/catalog';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../utils/format';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (category: CategoryId) => void;
  onOpenPriceEditor: () => void;
}

export function Footer({
  onNavigate,
  onSelectCategory,
  onOpenPriceEditor,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.brandName}, I would like to learn more about your jewellery collections.`
  );

  return (
    <footer className="bg-[#141311] text-[#FAF8F3]">
      {/* Newsletter Strip */}
      <div className="border-b border-[#FAF8F3]/12">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-10">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[28px] sm:text-[32px] font-medium leading-tight text-[#FAF8F3]">
              Private Previews &amp; Seasonal Editions
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#E0D2B8]/80">
              Receive invitations to bridal showcases, festive launches, and curated heirloom arrivals at our Hyderabad showroom.
            </p>
          </div>
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="border border-[#C9A356]/50 bg-[#23201B] px-5 py-3.5 text-sm text-[#EEE4D0]">
                Thank you for subscribing. We look forward to sharing our upcoming collections with you.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="h-12 flex-1 border border-[#FAF8F3]/20 bg-[#23201B] px-4 text-sm text-[#FAF8F3] placeholder:text-[#E0D2B8]/55 focus:border-[#C9A356] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-[#C9A356] px-6 text-sm font-semibold text-[#141311] transition-colors hover:bg-[#EEE4D0] whitespace-nowrap shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Brand Column */}
        <div className="lg:col-span-4">
          <div className="font-serif text-[28px] font-semibold tracking-tight text-[#FAF8F3]">
            Elegant Jewellery
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#E0D2B8]/75">
            Crafting timeless Indian gold, diamond, silver, and bridal ornaments rooted in the heritage and warmth of Hyderabad.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF8F3]/20 text-[#EEE4D0] transition-colors hover:border-[#C9A356] hover:text-[#C9A356]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF8F3]/20 text-[#EEE4D0] transition-colors hover:border-[#C9A356] hover:text-[#C9A356]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF8F3]/20 text-[#EEE4D0] transition-colors hover:border-[#C9A356] hover:text-[#C9A356]"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF8F3]/20 text-[#EEE4D0] transition-colors hover:border-[#C9A356] hover:text-[#C9A356]"
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Collections Links */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[13px] font-semibold tracking-wide text-[#C9A356]">
            Collections
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#E0D2B8]/80">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="transition-colors hover:text-[#FAF8F3]"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Boutique Links */}
        <div className="lg:col-span-2">
          <h3 className="font-sans text-[13px] font-semibold tracking-wide text-[#C9A356]">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-[#E0D2B8]/80">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="transition-colors hover:text-[#FAF8F3]"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="transition-colors hover:text-[#FAF8F3]"
              >
                All Jewellery
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('offers')}
                className="transition-colors hover:text-[#FAF8F3]"
              >
                Special Offers
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="transition-colors hover:text-[#FAF8F3]"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="transition-colors hover:text-[#FAF8F3]"
              >
                Contact Showroom
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('wishlist')}
                className="transition-colors hover:text-[#FAF8F3]"
              >
                Wishlist
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[13px] font-semibold tracking-wide text-[#C9A356]">
            Hyderabad Showroom
          </h3>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#E0D2B8]/80">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A356]" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C9A356]" />
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="tabular-nums transition-colors hover:text-[#FAF8F3]"
              >
                +91 {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <p className="text-xs text-[#E0D2B8]/65">{BUSINESS_INFO.hours}</p>
            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A356] underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#FAF8F3]/12">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-3 px-4 py-5 text-xs text-[#E0D2B8]/65 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <p>
            © {new Date().getFullYear()} Elegant Jewellery, Hyderabad. Displayed prices are editable sample estimates in INR (₹); confirm final pricing at our showroom or via WhatsApp.
          </p>
          <button
            type="button"
            onClick={onOpenPriceEditor}
            className="inline-flex items-center gap-1.5 text-[#C9A356] transition-colors hover:text-[#FAF8F3] whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Edit Sample Prices</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
