import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { LEAPS_CONTACT } from '../data/leapsData';
import { Reveal } from '../components/MotionPrimitives';

const INQUIRY_TOPICS = [
  'Private School Collaboration',
  'Teacher Development & Outreach',
  'Donations & Scholarships Sponsorship',
  'Psychology & Child Support (Autism / CBT)',
  'Mentorship & Executive Coaching',
  'General Partnership Inquiry',
];

export const ContactPage: React.FC = () => {
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
      setError('Please include a brief message (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
              Contact &amp; Partnerships · {LEAPS_CONTACT.domain}
            </p>
            <h1 className="text-3xl sm:text-5xl font-display font-semibold text-[#1C1917] tracking-tight max-w-3xl text-balance">
              Partner with LEAPS in Peshawar and Across Pakistan
            </h1>
            <p className="mt-4 text-base text-[#44403C] max-w-2xl leading-relaxed">
              We welcome partnerships with schools, educators, organisations and supporters. Reach our leadership directly or send an inquiry below.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Directory Column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-sm text-[#44403C]">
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
                      <p className="font-semibold text-[#1C1917]">Email Addresses</p>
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

                <div className="pt-5 border-t border-[#E5DFD5] space-y-4">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#4F6A44]">
                    Leadership &amp; Operations
                  </p>
                  {LEAPS_CONTACT.leaders.map((leader) => (
                    <div
                      key={leader.phoneDisplay}
                      className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] space-y-2.5"
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-[#1C1917]">
                          {leader.name}
                        </p>
                        <p className="text-xs text-[#57534E]">{leader.role}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={`tel:${leader.tel}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D8D0C3] text-xs font-mono tabular-nums font-medium text-[#1C1917] hover:border-[#6F1D24]"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#6F1D24]" />
                          <span>{leader.phoneDisplay}</span>
                        </a>
                        <a
                          href={`https://wa.me/${leader.phoneIntl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF4EC] text-xs font-medium text-[#4F6A44] hover:bg-[#4F6A44] hover:text-white transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Inquiry Form Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#EFF4EC] text-[#4F6A44] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                      Thank You for Reaching Out
                    </h2>
                    <p className="text-sm text-[#44403C] max-w-md mx-auto leading-relaxed">
                      Your inquiry regarding <strong>{topic}</strong> has been prepared for our team. For immediate response, you may also send this directly via WhatsApp or email.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`https://wa.me/923249835152?text=${encodeURIComponent(
                          `Assalam-o-Alaikum Dr. Nasir Azam,\nName: ${name}\nOrganisation: ${
                            organisation || 'Individual'
                          }\nTopic: ${topic}\nMessage: ${message}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#4F6A44] text-white hover:bg-[#3F5636]"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage('');
                        }}
                        className="px-5 py-2.5 rounded-lg text-sm font-semibold border border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EDE6] cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                        Send an Inquiry
                      </h2>
                      <p className="mt-1 text-sm text-[#57534E]">
                        Reach out for school collaboration, teacher coaching, child support or donor coordination.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-medium text-[#44403C] mb-1.5"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-[#FAF8F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                      >
                        {INQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#44403C] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-xs font-medium text-[#44403C] mb-1.5"
                        >
                          School or Organisation
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={organisation}
                          onChange={(e) => setOrganisation(e.target.value)}
                          placeholder="Optional"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#44403C] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium text-[#44403C] mb-1.5"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#44403C] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us how your school or team would like to collaborate or contribute..."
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

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
