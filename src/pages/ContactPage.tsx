import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { CONSULTING_SERVICES, LEAPS_CONTACT } from '../data/leapsData';
import { SlideIn } from '../components/MotionPrimitives';

interface ContactPageProps {
  initialServiceTitle?: string;
}

const SERVICE_OPTIONS = [
  ...CONSULTING_SERVICES.map((s) => s.title),
  'General Advisory / Custom Engagement',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  initialServiceTitle,
}) => {
  const [serviceNeeded, setServiceNeeded] = useState(
    initialServiceTitle && SERVICE_OPTIONS.includes(initialServiceTitle)
      ? initialServiceTitle
      : SERVICE_OPTIONS[0]
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialServiceTitle && SERVICE_OPTIONS.includes(initialServiceTitle)) {
      setServiceNeeded(initialServiceTitle);
    }
  }, [initialServiceTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please describe your project or inquiry (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen overflow-x-clip">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#F7EFE6] via-[#FAF8F5] to-[#EDF4EA] border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="left">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              Book a Consultation · {LEAPS_CONTACT.domain}
            </p>
            <h1 className="text-4xl sm:text-5xl font-display font-semibold text-[#1C1917] tracking-tight max-w-3xl text-balance leading-[1.08]">
              Have a project in mind? Let&apos;s talk.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#44403C] max-w-2xl leading-relaxed">
              Reach our advisory principals directly on WhatsApp, call during office hours, or submit a brief consulting request below.
            </p>
          </SlideIn>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct WhatsApp, Contacts, Office Hours & Map */}
          <div className="lg:col-span-5 space-y-6">
            <SlideIn direction="left">
              <div className="bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                    Direct Consulting Desk
                  </h2>
                  <p className="mt-1 text-sm text-[#57534E]">
                    WhatsApp is the fastest way to reach our principals in Pakistan.
                  </p>
                </div>

                {/* WhatsApp Leadership Cards */}
                <div className="space-y-3.5">
                  {LEAPS_CONTACT.leaders.map((leader) => (
                    <div
                      key={leader.phoneDisplay}
                      className="p-4 rounded-xl bg-[#F7EFE6]/70 border border-[#DEC6AE] space-y-3"
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-[#1C1917]">
                          {leader.name}
                        </p>
                        <p className="text-xs text-[#57534E]">{leader.role}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={`https://wa.me/${leader.phoneIntl}?text=${encodeURIComponent(
                            `Assalam-o-Alaikum ${leader.name}, I would like to discuss ${serviceNeeded} with LEAPS.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-semibold transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Now</span>
                        </a>
                        <a
                          href={`tel:${leader.tel}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#D8D0C3] text-xs font-mono tabular-nums font-medium text-[#1C1917] hover:border-[#6F1D24]"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#6F1D24]" />
                          <span>{leader.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Address, Email & Office Hours */}
                <div className="pt-5 border-t border-[#E5DFD5] space-y-4 text-sm text-[#44403C]">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#4F6A44] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Office Hours</p>
                      <p className="mt-0.5">{LEAPS_CONTACT.officeHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#6F1D24] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Office Address</p>
                      <p className="mt-0.5">{LEAPS_CONTACT.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#6F1D24] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1C1917]">Official Emails</p>
                      <div className="mt-0.5 flex flex-col gap-0.5">
                        <a
                          href={`mailto:${LEAPS_CONTACT.emailOfficial}`}
                          className="hover:text-[#6F1D24] underline decoration-[#D8D0C3]"
                        >
                          {LEAPS_CONTACT.emailOfficial}
                        </a>
                        <a
                          href={`mailto:${LEAPS_CONTACT.emailPrimary}`}
                          className="hover:text-[#6F1D24] underline decoration-[#D8D0C3]"
                        >
                          {LEAPS_CONTACT.emailPrimary}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SlideIn>

            {/* Location Map Card (Hayatabad, Peshawar) */}
            <SlideIn direction="up" delay={0.08}>
              <div className="bg-white border border-[#DEC6AE] rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#E5DFD5] flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24]">
                    Secretariat Location · Hayatabad, Peshawar
                  </span>
                  <a
                    href="https://maps.google.com/?q=Hayatabad,Peshawar,Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#4F6A44] hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
                <div className="aspect-[16/10] bg-[#F2EDE6]">
                  <iframe
                    title="LEAPS Hayatabad Peshawar Office Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=71.4150%2C33.9650%2C71.4750%2C34.0050&layer=mapnik"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </SlideIn>
          </div>

          {/* Right Column: Clean 4-Field Consulting Inquiry Form (Name, Email, Service Needed, Message) */}
          <div className="lg:col-span-7">
            <SlideIn direction="right" delay={0.08}>
              <div className="bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#EFF4EC] text-[#4F6A44] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                      Consultation Request Ready
                    </h2>
                    <p className="text-sm text-[#44403C] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{name}</strong>. Your inquiry regarding{' '}
                      <strong>{serviceNeeded}</strong> is prepared. Send it straight via WhatsApp now for an immediate response from our team.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`https://wa.me/923249835152?text=${encodeURIComponent(
                          `Assalam-o-Alaikum Dr. Nasir Azam,\nName: ${name}\nEmail: ${email}\nService Needed: ${serviceNeeded}\nMessage: ${message}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#25D366] hover:bg-[#1EBE5B] text-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${LEAPS_CONTACT.emailOfficial}?subject=${encodeURIComponent(
                          `Consulting Inquiry: ${serviceNeeded} — ${name}`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nEmail: ${email}\nService Needed: ${serviceNeeded}\n\n${message}`
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage('');
                        }}
                        className="px-5 py-3 rounded-lg text-sm font-semibold border border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EDE6] cursor-pointer"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                        Request a Consultation
                      </h2>
                      <p className="mt-1 text-sm text-[#57534E]">
                        Share your institutional challenge or scope. Our principals typically respond within one business day.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#44403C] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#44403C] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@institution.edu.pk"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#44403C] mb-1.5"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="contact-service"
                        value={serviceNeeded}
                        onChange={(e) => setServiceNeeded(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-[#FAF8F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                      >
                        {SERVICE_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#44403C] mb-1.5"
                      >
                        Project Scope / Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe your institution, compliance or setup goal, and timeline..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Prepare &amp; Send Inquiry</span>
                      </button>

                      <a
                        href={`https://wa.me/923249835152?text=${encodeURIComponent(
                          `Assalam-o-Alaikum Dr. Nasir Azam, I would like a quick consultation regarding ${serviceNeeded}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#EFF4EC] text-[#4F6A44] hover:bg-[#4F6A44] hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Or Chat on WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </div>
  );
};
