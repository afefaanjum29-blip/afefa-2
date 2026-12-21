import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  buildContactWhatsAppUrl,
  buildWhatsAppUrl,
} from '../utils/format';

export function ContactView() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.brandName}, I would like to enquire about your showroom collections.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-in bg-[#FAF8F3]">
      {/* Page Header */}
      <section className="border-b border-[#E0D2B8] bg-[#F4EFE4]">
        <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
          <p className="text-[12px] font-medium tracking-[0.2em] text-[#8F6D2C]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-medium leading-tight text-[#141311] sm:text-[50px]">
            Contact Our Showroom
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#6C6458]">
            Visit us in Chandrayangutta, Bandlaguda, Hyderabad for personal consultations, bridal styling, or direct orders via phone and WhatsApp.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16">
        {/* Left: Business Details & Quick Actions */}
        <div className="space-y-6 lg:col-span-5">
          <div className="border border-[#E0D2B8] bg-white p-7">
            <h2 className="font-serif text-[28px] font-medium text-[#141311]">
              Elegant Jewellery
            </h2>

            <div className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6C6458]">
                    Business Address
                  </div>
                  <p className="mt-1 leading-relaxed text-[#141311]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6C6458]">
                    Contact Number
                  </div>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneTel}`}
                    className="tabular-nums mt-1 block text-[16px] font-semibold text-[#141311] hover:text-[#8F6D2C]"
                  >
                    +91 {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6C6458]">
                    Showroom Hours
                  </div>
                  <p className="mt-1 text-[#141311]">{BUSINESS_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="inline-flex h-12 items-center justify-center gap-2 bg-[#141311] px-5 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 bg-[#C9A356] px-5 text-[13px] font-semibold text-[#141311] transition-colors hover:bg-[#B89146] hover:text-[#FAF8F3] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="border border-[#E0D2B8] bg-white p-7">
            <h2 className="font-serif text-[26px] font-medium text-[#141311]">
              Send an Enquiry
            </h2>

            {submitted ? (
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 border border-[#C9A356]/50 bg-[#F4EFE4] p-4 text-sm text-[#141311]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D2C]" />
                  <div>
                    <p className="font-semibold">Enquiry noted, {name}.</p>
                    <p className="mt-1 text-xs text-[#6C6458]">
                      For the fastest reply from our Hyderabad showroom, send this message directly via WhatsApp below.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={buildContactWhatsAppUrl(name, phone, message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[#141311] px-4 text-xs font-semibold text-[#FAF8F3] hover:bg-[#B89146]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="inline-flex h-11 items-center justify-center border border-[#E0D2B8] px-4 text-xs font-medium text-[#141311] hover:border-[#141311]"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="ct-name"
                    className="mb-1.5 block text-xs font-semibold text-[#141311]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ct-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#141311]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="tabular-nums h-11 w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ct-message"
                    className="mb-1.5 block text-xs font-semibold text-[#141311]"
                  >
                    Message
                  </label>
                  <textarea
                    id="ct-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about bridal sets, ring sizes, availability, or visiting times..."
                    className="w-full border border-[#E0D2B8] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#141311] focus:border-[#B89146] focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="h-11 flex-1 bg-[#141311] px-5 text-[13px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B89146]"
                  >
                    Submit Enquiry
                  </button>
                  <a
                    href={buildContactWhatsAppUrl(name, phone, message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 border border-[#141311] px-5 text-[13px] font-medium text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#FAF8F3] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right: Google Maps Location Section */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex h-full flex-col border border-[#E0D2B8] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0D2B8] px-6 py-4">
              <div>
                <h2 className="font-serif text-[24px] font-medium text-[#141311]">
                  Find Us on Google Maps
                </h2>
                <p className="text-xs text-[#6C6458]">
                  Chandrayangutta, Bandlaguda, Hyderabad – 500005
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8F6D2C] underline-offset-4 hover:underline whitespace-nowrap"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="relative min-h-[420px] flex-1 bg-[#F4EFE4]">
              <iframe
                title="Elegant Jewellery Location — Chandrayangutta, Bandlaguda, Hyderabad"
                src={BUSINESS_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
