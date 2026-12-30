import { useState } from 'react';
import { CheckCircle2, Clock, Copy, ExternalLink, MessageCircle, MapPin, Send } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { text } from 'framer-motion/client';

const ENQUIRY_TYPES = [
  'Bulk Order / Event',
  'Party Packs & 1 Ltr Tubs',
  'Seasonal Availability',
  'General Question',
];

const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  'Laxmi Residency, Kamrej Char Rasta, Surat, Gujarat'
)}&output=embed`;

const MAPS_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name}, ${BRAND.address}`
)}`;

export function ContactEnquirySection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: ENQUIRY_TYPES[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (error) setError('');
    if (prepared) setPrepared(false);
    if (copied) setCopied(false);
  };

  const buildSummaryText = () =>
    [
      `Enquiry for ${BRAND.name}`,
      `Type: ${form.topic}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `${form.topic} — ${form.name.trim() || BRAND.name}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Please enter your name, phone number, and message.');
      return;
    }
    setError('');
    setPrepared(true);
  };
    const handleWhatsApp = () => {
  if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
    setError('Please enter your name, phone number, and message.');
    return;
  }

  const text = buildSummaryText();
  const whatsappNumber = "919537202480";

  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
    "_blank"
  );
};
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative py-16 sm:py-24 bg-vanilla-cream cream-pattern overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Enquiry Message Builder (Frontend-only, honest mailto/copy handoff) */}
          <Reveal className="lg:col-span-6">
            <div className="rounded-[2.25rem] bg-pure-white p-6 sm:p-9 border border-chocolate-brown/8 shadow-[var(--shadow-cream)]">
              <span className="inline-flex items-center gap-2 rounded-full bg-strawberry-pink/45 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-chocolate-brown">
                Bulk Order &amp; Enquiry
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-[2.1rem] font-semibold text-chocolate-brown leading-tight">
                Write a message to our parlour
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-chocolate-brown/72">
                Prepare your enquiry details below and send it straight from your email
                app—or copy and share it with us on a phone call.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-chocolate-brown/75 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="e.g., Rahul Patel"
                      className="w-full rounded-2xl bg-vanilla-cream/70 px-4 py-3 text-sm text-chocolate-brown placeholder:text-chocolate-brown/45 border border-chocolate-brown/12 focus:outline-none focus:ring-2 focus:ring-strawberry-pink/70 focus:border-chocolate-brown/30 transition"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-chocolate-brown/75 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full rounded-2xl bg-vanilla-cream/70 px-4 py-3 text-sm text-chocolate-brown placeholder:text-chocolate-brown/45 border border-chocolate-brown/12 focus:outline-none focus:ring-2 focus:ring-strawberry-pink/70 focus:border-chocolate-brown/30 transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-chocolate-brown/75 mb-2"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={handleChange('topic')}
                    className="w-full rounded-2xl bg-vanilla-cream/70 px-4 py-3 text-sm text-chocolate-brown border border-chocolate-brown/12 focus:outline-none focus:ring-2 focus:ring-strawberry-pink/70 focus:border-chocolate-brown/30 transition"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-chocolate-brown/75 mb-2"
                  >
                    Message / Event Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Share your preferred flavours, quantity, event date, or question..."
                    className="w-full rounded-2xl bg-vanilla-cream/70 px-4 py-3 text-sm text-chocolate-brown placeholder:text-chocolate-brown/45 border border-chocolate-brown/12 focus:outline-none focus:ring-2 focus:ring-strawberry-pink/70 focus:border-chocolate-brown/30 transition resize-y"
                  />
                </div>

                {error && (
                  <p className="rounded-2xl bg-strawberry-pink/35 px-4 py-2.5 text-sm font-medium text-chocolate-brown">
                    {error}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" variant="primary" size="lg"   onClick={handleWhatsApp} className="w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  Prepare Enquiry Message
                </Button>
                {/* <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-chocolate-brown/50 focus-visible:ring-offset-2 focus-visible:ring-offset-vanilla-cream cursor-pointer bg-chocolate-brown text-vanilla-cream hover:bg-[#49291e] shadow-[0_12px_28px_-10px_rgba(91,53,40,0.45)] px-7 py-3.5 text-[15px] sm:text-base w-full sm:w-auto"
>
                   <MessageCircle className="h-4 w-4" />
                    WhatsApp Order
                  </button> */}
                  </div>

                {prepared && (
                  <div className="rounded-[1.5rem] bg-soft-mint/65 p-5 border border-[#2f855a]/20 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-[#2f855a] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-chocolate-brown">
                          Your message is ready to send!
                        </p>
                        <p className="mt-1 text-xs text-chocolate-brown/75 leading-relaxed">
                         Click below to open WhatsApp with your enquiry message ready to send.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {/* <a
                       href={'https://wa.me/919537202480?text=${encodeURIComponent(buildSummaryText())}'}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-xs font-semibold text-white"
                       >
                       <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp Order
                     </a> */}
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 rounded-full bg-pure-white px-4 py-2 text-xs font-semibold text-chocolate-brown border border-chocolate-brown/15 hover:bg-vanilla-cream transition-colors cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copied ? 'Copied!' : 'Copy Message'}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          {/* Location Map Card */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <div className="overflow-hidden rounded-[2.25rem] bg-pure-white p-3 border border-chocolate-brown/8 shadow-[var(--shadow-cream)]">
              <div className="relative h-80 sm:h-[380px] w-full overflow-hidden rounded-[1.75rem] bg-ice-cream-peach/30">
                <iframe
                  title="Real Janta Ice Cream location at Laxmi Residency, Kamrej Char Rasta, Surat"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 "
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-3 pt-5 pb-2 rounded-xl ">
                <div className="flex items-start gap-2.5 rounded-b-full">
                  <MapPin className="h-5 w-5 text-[#c95f76] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-lg font-semibold text-chocolate-brown leading-tight">
                      {BRAND.name}
                    </p>
                    <p className="mt-0.5 text-sm text-chocolate-brown/75">
                      {BRAND.address}
                    </p>
                  </div>
                </div>
                <a
                  href={MAPS_OPEN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-chocolate-brown px-4 py-2.5 text-xs font-semibold text-vanilla-cream hover:bg-[#49291e] transition-colors"
                >
                  Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Honest timings note without inventing opening hours */}
            <div className="flex items-start gap-3.5 rounded-[1.75rem] bg-pure-white p-5 border border-chocolate-brown/8 shadow-[var(--shadow-soft)]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ice-cream-peach/75 text-chocolate-brown">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-chocolate-brown">
                  Parlour Timings
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-chocolate-brown/75">
                  Please call any of our official phone numbers above to confirm daily
                  opening hours or reserve bulk orders ahead of your celebration.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
