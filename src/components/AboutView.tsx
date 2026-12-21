import { ArrowRight, Award, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import type { PageRoute } from '../types';
import { ASSETS } from '../data/catalog';
import { JewelleryImage } from './JewelleryImage';

interface AboutViewProps {
  onNavigate: (page: PageRoute) => void;
}

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Artisan Craftsmanship',
    description:
      'Every choker, temple haar, jhumka, and kada is chosen for crisp detailing, harmonious proportions, and lasting heirloom comfort.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Quality',
    description:
      'We clearly communicate purity finishes, approximate weights, and clear Indian Rupee (₹) pricing—with direct confirmation before every order.',
  },
  {
    icon: Award,
    title: 'Timeless Heritage',
    description:
      'Inspired by the royal elegance of Hyderabad, our collections bridge classic bridal grandeur with wearable contemporary silhouettes.',
  },
  {
    icon: HeartHandshake,
    title: 'Personal Care',
    description:
      'From first WhatsApp enquiry to private family appointments in Bandlaguda, we take pride in unhurried, trustworthy service.',
  },
];

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="animate-fade-in bg-[#FAF8F3]">
      {/* Hero Split */}
      <section className="border-b border-[#E0D2B8] bg-[#F4EFE4]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:px-10 lg:py-20">
            <p className="text-[12px] font-medium tracking-[0.2em] text-[#8F6D2C]">
              Our Story
            </p>
            <h1 className="mt-3 font-serif text-[40px] font-medium leading-[1.08] text-[#141311] sm:text-[54px]">
              Crafted With Grace, Treasured for Generations
            </h1>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-[#6C6458] sm:text-[16px]">
              Welcome to Elegant Jewellery, a dedicated jewellery house serving families in Chandrayangutta, Bandlaguda, and across Hyderabad. We believe jewellery is more than adornment—it marks weddings, blessings, milestones, and everyday expressions of love.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="inline-flex h-12 items-center gap-2 bg-[#141311] px-7 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-12 items-center border border-[#141311] px-7 text-[13px] font-medium text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#FAF8F3]"
              >
                <span>Visit Our Showroom</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[500px]">
            <JewelleryImage
              src={ASSETS.goldBangles}
              alt="Handcrafted antique gold bangles and carved kadas"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
            What Defines Us
          </p>
          <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[42px]">
            A Commitment to Quality &amp; Elegance
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="border border-[#E0D2B8] bg-white p-7"
            >
              <Icon className="h-6 w-6 stroke-[1.5] text-[#8F6D2C]" />
              <h3 className="mt-5 font-serif text-[22px] font-semibold text-[#141311]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6C6458]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section className="bg-[#141311] py-16 text-[#FAF8F3] lg:py-20">
        <div className="mx-auto max-w-[900px] px-4 text-center sm:px-6">
          <p className="font-serif text-[28px] italic leading-relaxed text-[#EEE4D0] sm:text-[36px]">
            “True elegance never chases passing trends—it honours heritage, celebrates the wearer, and remains radiant through every chapter of life.”
          </p>
          <p className="mt-6 text-xs font-medium tracking-[0.2em] text-[#C9A356]">
            Elegant Jewellery · Hyderabad
          </p>
        </div>
      </section>

      {/* Second Split: Hyderabad Experience */}
      <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-20">
        <div className="aspect-[4/3] overflow-hidden border border-[#E0D2B8] lg:col-span-6">
          <JewelleryImage
            src={ASSETS.goldEarrings}
            alt="South Indian gold pearl-drop jhumka earrings"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 lg:pl-6">
          <p className="text-[12px] font-medium tracking-[0.18em] text-[#8F6D2C]">
            Tailored Experience
          </p>
          <h2 className="mt-2 font-serif text-[34px] font-medium leading-tight text-[#141311] sm:text-[40px]">
            From Bridal Trousseau to Everyday Grace
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6C6458]">
            Whether you are curating a complete wedding suite, selecting a milestone solitaire ring, or gifting fine sterling silver, our team provides honest guidance on design pairing, sizing, and care. Browse online at your convenience and connect with us directly on WhatsApp whenever you are ready.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E0D2B8] pt-6">
            <div>
              <div className="font-serif text-[30px] font-semibold text-[#141311]">
                10 Categories
              </div>
              <div className="mt-0.5 text-xs text-[#6C6458]">
                Gold, silver, diamond, bridal &amp; more
              </div>
            </div>
            <div>
              <div className="font-serif text-[30px] font-semibold text-[#141311]">
                Open Daily
              </div>
              <div className="mt-0.5 text-xs text-[#6C6458]">
                10:30 AM – 9:00 PM in Bandlaguda
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
