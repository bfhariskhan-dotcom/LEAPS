import React, { useState } from 'react';
import {
  Briefcase,
  Check,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { LEAPS_CONTACT, VACANCIES, VacancyItem } from '../data/leapsData';
import { SlideIn, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const CATEGORIES: ('All' | VacancyItem['category'])[] = [
  'All',
  'Advisory Roster',
  'Programme Staff',
  'Internships',
];

export const WorkWithUsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | VacancyItem['category']>('All');
  const [selectedRole, setSelectedRole] = useState(VACANCIES[0].title);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [expertise, setExpertise] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const visibleVacancies =
    filter === 'All'
      ? VACANCIES
      : VACANCIES.filter((v) => v.category === filter);

  const handleApplyScroll = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setSubmitted(false);
    document.getElementById('vacancy-application-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please provide a valid phone or WhatsApp number.');
      return;
    }
    if (note.trim().length < 15) {
      setError('Please include a brief summary of your experience (at least 15 characters).');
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
              Work With Us &amp; Vacancies · {LEAPS_CONTACT.domain}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Join Our Consulting Roster &amp; Programme Teams
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#44403C] max-w-2xl leading-relaxed">
              LEAPS welcomes experienced education specialists, regulatory advisors, clinical psychologists, and emerging researchers committed to practical institutional impact in Pakistan.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Open Roles & Roster Calls */}
      <section className="py-14 lg:py-20 border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                Open Opportunities
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Current Vacancies &amp; Expert Calls
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#DEC6AE] rounded-lg self-start">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    filter === cat
                      ? 'bg-[#6F1D24] text-white'
                      : 'text-[#44403C] hover:bg-[#F7EFE6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleVacancies.map((vacancy, idx) => (
              <StaggerItem
                key={vacancy.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
              >
                <article className="h-full bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#4F6A44]">
                      <span>{vacancy.category}</span>
                      <span className="text-[#6F1D24]">{vacancy.engagementType}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917] leading-snug">
                      {vacancy.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#57534E] inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#6F1D24] shrink-0" />
                      <span>{vacancy.location}</span>
                    </p>

                    <p className="mt-3 text-sm sm:text-base text-[#44403C] leading-relaxed">
                      {vacancy.summary}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[#F2EDE6] space-y-2">
                      {vacancy.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#292524]"
                        >
                          <Check className="w-4 h-4 text-[#4F6A44] shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E5DFD5]">
                    <button
                      type="button"
                      onClick={() => handleApplyScroll(vacancy.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
                    >
                      <Briefcase className="w-4 h-4" />
                      <span>Apply for This Role</span>
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Application & Roster Submission Section */}
      <section
        id="vacancy-application-form"
        className="py-14 lg:py-20 bg-[#F7EFE6]/65"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-10">
            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#EFF4EC] text-[#4F6A44] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Application Profile Prepared
                </h2>
                <p className="text-sm sm:text-base text-[#44403C] max-w-lg mx-auto leading-relaxed">
                  Thank you, <strong>{fullName}</strong>. Please send your CV/resume directly by email or WhatsApp below with your profile summary for{' '}
                  <strong>{selectedRole}</strong>.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${LEAPS_CONTACT.emailOfficial}?subject=${encodeURIComponent(
                      `Vacancy Application: ${selectedRole} — ${fullName}`
                    )}&body=${encodeURIComponent(
                      `Full Name: ${fullName}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nRole: ${selectedRole}\nExpertise: ${expertise || 'Not specified'}\n\nSummary:\n${note}\n\n(Please attach your CV PDF before sending.)`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email CV to Secretariat</span>
                  </a>
                  <a
                    href={`https://wa.me/${LEAPS_CONTACT.leaders[1].phoneIntl}?text=${encodeURIComponent(
                      `Assalam-o-Alaikum, I am applying for "${selectedRole}" at LEAPS.\nName: ${fullName}\nEmail: ${email}\nExpertise: ${expertise || 'Consulting / Programme'}\nSummary: ${note}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#25D366] hover:bg-[#1EBE5B] text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-3 rounded-lg text-sm font-semibold border border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EDE6] cursor-pointer"
                  >
                    Edit Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24]">
                    Submit Interest &amp; CV
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                    Apply for a Vacancy or Consultant Roster
                  </h2>
                  <p className="mt-1 text-sm text-[#57534E]">
                    Equal-opportunity secretariat based in Hayatabad, Peshawar. Applications reviewed year-round.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="vacancy-role"
                    className="block text-xs font-semibold text-[#44403C] mb-1.5"
                  >
                    Position / Roster Track *
                  </label>
                  <select
                    id="vacancy-role"
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-[#FAF8F5] text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                  >
                    {VACANCIES.map((v) => (
                      <option key={v.id} value={v.title}>
                        {v.title} ({v.category})
                      </option>
                    ))}
                    <option value="Open Expression of Interest / General Roster">
                      Open Expression of Interest / General Roster
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="apply-email"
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
                      htmlFor="apply-phone"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="apply-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="apply-expertise"
                      className="block text-xs font-semibold text-[#44403C] mb-1.5"
                    >
                      Primary Qualification / Stream
                    </label>
                    <input
                      id="apply-expertise"
                      type="text"
                      value={expertise}
                      onChange={(e) => setExpertise(e.target.value)}
                      placeholder="e.g., Higher Ed Compliance, Speech Therapy, WASH"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-note"
                    className="block text-xs font-semibold text-[#44403C] mb-1.5"
                  >
                    Brief Summary of Experience *
                  </label>
                  <textarea
                    id="apply-note"
                    rows={4}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share your relevant background, institutions served, and availability..."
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
                  <span>Continue &amp; Send CV</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
