import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { LEAPS_CONTACT, PageRoute } from '../data/leapsData';
import { Reveal } from '../components/MotionPrimitives';

interface LegalPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-14 lg:py-20 bg-[#FAF8F5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#6F1D24] hover:underline mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="pb-6 border-b border-[#E5DFD5]">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24]">
                Institutional Governance · {LEAPS_CONTACT.domain}
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Privacy Policy
              </h1>
              <p className="mt-2 text-xs text-[#57534E]">
                Effective Date: 2026 · {LEAPS_CONTACT.organisationName}
              </p>
            </div>

            <div className="space-y-6 text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  1. Commitment to Privacy &amp; Safeguarding
                </h2>
                <p>
                  {LEAPS_CONTACT.organisationName} respects the privacy and dignity of all donors, partner schools, educators, parents, and children who engage with our website ({LEAPS_CONTACT.domain}) or programmes. We adhere strictly to ethical confidentiality, particularly concerning minors and children receiving psychology, speech therapy, or CBT support.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  2. Information We Collect
                </h2>
                <p>
                  When you submit a donation pledge or partnership inquiry, we collect only the contact details you voluntarily provide—such as your full name, email address, phone/WhatsApp number, city, and programme preference—to issue official pledge acknowledgements and coordinate school or philanthropic support.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  3. Use &amp; Protection of Information
                </h2>
                <p>
                  LEAPS never sells, rents, or trades donor or school partner information to third parties. Pledge records generated through the browser are stored locally on your device for your convenience unless shared directly by you with our secretariat for official receipt verification.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  4. Child Safeguarding &amp; Photography
                </h2>
                <p>
                  Photographs featured on {LEAPS_CONTACT.domain} document community outreach, WASH projects, workshops, and educational activities conducted with institutional consent. We do not publish sensitive clinical, psychological, or personal student records.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  5. Contact for Privacy Requests
                </h2>
                <p>
                  To update or remove your contact details, please write to{' '}
                  <a
                    href={`mailto:${LEAPS_CONTACT.emailOfficial}`}
                    className="text-[#6F1D24] font-medium underline"
                  >
                    {LEAPS_CONTACT.emailOfficial}
                  </a>{' '}
                  or{' '}
                  <a
                    href={`mailto:${LEAPS_CONTACT.emailPrimary}`}
                    className="text-[#6F1D24] font-medium underline"
                  >
                    {LEAPS_CONTACT.emailPrimary}
                  </a>
                  , or reach our office at {LEAPS_CONTACT.address}.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export const TermsConditionsPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-14 lg:py-20 bg-[#FAF8F5]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#6F1D24] hover:underline mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="pb-6 border-b border-[#E5DFD5]">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24]">
                Institutional Governance · {LEAPS_CONTACT.domain}
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Terms &amp; Conditions
              </h1>
              <p className="mt-2 text-xs text-[#57534E]">
                Effective Date: 2026 · {LEAPS_CONTACT.organisationName}
              </p>
            </div>

            <div className="space-y-6 text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  1. Acceptance of Terms
                </h2>
                <p>
                  By accessing {LEAPS_CONTACT.domain}, submitting a donation pledge, or requesting school and community services from {LEAPS_CONTACT.organisationName}, you agree to these Terms &amp; Conditions.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  2. Donations, Pledges &amp; Fund Allocation
                </h2>
                <p>
                  All contributions pledged through our Donate portal are designated for the selected LEAPS initiative (Girls Scholarships, Centre for Children, Teacher Development, WASH Facilities, or Core Mission Fund). In circumstances where a specific initiative is fully funded, LEAPS reserves the discretion to direct surplus contributions toward urgent sister educational programmes in accordance with our mission.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  3. School Partnerships &amp; Coaching Services
                </h2>
                <p>
                  Teacher development, school evaluation, mentorship, and executive coaching engagements are governed by mutually agreed schedules and scopes established with partner schools and participants.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  4. Intellectual Property
                </h2>
                <p>
                  The LEAPS crest, name (“Learning Exchange &amp; Partners Services”), tagline (“Small Leaps in Learning, Giant Leaps in Life”), training materials, and website photography remain the property of LEAPS Pakistan and may not be reproduced commercially without written permission.
                </p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#1C1917] mb-2">
                  5. Official Correspondence
                </h2>
                <p>
                  Questions regarding these terms may be directed to {LEAPS_CONTACT.address}, via email at{' '}
                  <a
                    href={`mailto:${LEAPS_CONTACT.emailOfficial}`}
                    className="text-[#6F1D24] font-medium underline"
                  >
                    {LEAPS_CONTACT.emailOfficial}
                  </a>
                  , or by phone at 0324-9835152 / 0332-5521018.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
