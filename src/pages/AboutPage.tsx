import React from 'react';
import { ArrowRight, HeartHandshake, Phone, Mail, MapPin } from 'lucide-react';
import {
  CORE_VALUES,
  DIRECTORATES,
  LEAPS_CONTACT,
  LEAPS_IMAGES,
  NAME_MEANINGS,
  OUR_TEAM,
  PageRoute,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { SlideIn, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="bg-white border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="left">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              Organisation Profile · {LEAPS_CONTACT.domain}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Learning Exchange &amp; Partners Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed">
              Small Leaps in Learning, Giant Leaps in Life.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Vision, Mission & Meaning */}
      <section className="py-16 lg:py-20 bg-[#F7EFE6]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <SlideIn direction="left" className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-8">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24]">
                Vision
              </p>
              <p className="mt-3 font-display text-2xl sm:text-[1.7rem] text-[#1C1917] leading-snug">
                An educated, confident and connected Pakistan where every child, especially girls in underserved areas, has the opportunity to learn, grow and lead.
              </p>
            </div>

            <div className="bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-8">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44]">
                Mission
              </p>
              <p className="mt-3 font-display text-2xl sm:text-[1.7rem] text-[#1C1917] leading-snug">
                To exchange learning and build partnerships that improve teaching, strengthen schools, support learners and bring positive change to communities.
              </p>
            </div>
          </SlideIn>

          <SlideIn direction="right" delay={0.08} className="lg:col-span-6">
            <div className="h-full bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#9B6E43] mb-4">
                  What Our Name Means
                </p>
                <div className="divide-y divide-[#F2EDE6]">
                  {NAME_MEANINGS.map((item) => (
                    <div key={item.term} className="py-4 first:pt-0 last:pb-0">
                      <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                        {item.term}
                      </h2>
                      <p className="mt-1.5 text-base text-[#44403C] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5DFD5] flex flex-wrap items-center gap-4 text-sm font-semibold text-[#6F1D24]">
                {LEAPS_CONTACT.pillars.map((pillar, i) => (
                  <React.Fragment key={pillar.word}>
                    <span>{pillar.word}</span>
                    {i < LEAPS_CONTACT.pillars.length - 1 && (
                      <span aria-hidden="true" className="text-[#C4976C]">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <SlideIn direction="left" className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DFD5]">
              <SmartImage
                src={LEAPS_IMAGES.intlDirectorKeynote.src}
                fallback={LEAPS_IMAGES.intlDirectorKeynote.fallback}
                alt={LEAPS_IMAGES.intlDirectorKeynote.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </SlideIn>
          <SlideIn direction="right" delay={0.08} className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              Message from the Founder
            </p>
            <blockquote className="py-5 border-y border-[#E5DFD5]">
              <p className="font-display italic text-xl sm:text-2xl lg:text-[1.7rem] text-[#1C1917] leading-relaxed">
                “I have seen how one teacher, one opportunity, one moment of learning can change the direction of a child’s life. That is why LEAPS exists — to exchange learning and develop partnerships, so that no learner is left behind because of where they were born or what resources they had.”
              </p>
            </blockquote>
            <p className="mt-5 font-display text-xl font-semibold text-[#1C1917]">
              Dr. Nasir Azam
            </p>
            <p className="text-sm text-[#57534E]">Founding &amp; Managing Director</p>
          </SlideIn>
        </div>
      </section>

      {/* Our Team & Directorates */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="down">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                Our Team &amp; Governance
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Organisation Structure
              </h2>
              <p className="mt-2 text-base text-[#57534E]">
                Overseeing programmes, operations and partnerships across Pakistan.
              </p>
            </div>
          </SlideIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {OUR_TEAM.map((member, idx) => (
              <SlideIn key={member.name} direction={idx === 0 ? 'left' : 'right'}>
                <article className="bg-white border border-[#E5DFD5] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch h-full">
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#EBE6DF]">
                    <SmartImage
                      src={member.image.src}
                      fallback={member.image.fallback}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24]">
                        {member.role}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1917]">
                        {member.name}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#44403C] leading-relaxed">
                        {member.portfolio}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#F2EDE6] text-xs font-mono tabular-nums text-[#4F6A44] font-semibold flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{member.contact}</span>
                    </p>
                  </div>
                </article>
              </SlideIn>
            ))}
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIRECTORATES.map((dir, i) => (
              <StaggerItem key={dir.index} direction={i % 2 === 0 ? 'up' : 'down'}>
                <div className="h-full bg-white border border-[#E5DFD5] rounded-xl p-5">
                  <span className="font-mono tabular-nums text-xs font-bold text-[#6F1D24]">
                    Directorate {dir.index}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#1C1917]">
                    {dir.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {dir.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-14 pt-12 border-t border-[#E5DFD5]">
            <h2 className="text-3xl font-display font-semibold text-[#1C1917] mb-6">
              Our Core Values
            </h2>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_VALUES.map((val, idx) => (
                <StaggerItem
                  key={val.index}
                  direction={idx % 2 === 0 ? 'up' : 'down'}
                >
                  <div className="h-full bg-white border border-[#E5DFD5] rounded-xl p-5">
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#6F1D24]">
                      {val.index}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#1C1917]">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <SlideIn direction="up" delay={0.1}>
            <div className="mt-12 bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#6F1D24] font-semibold">
                  Peshawar Secretariat
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-[#44403C]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#6F1D24]" />
                    {LEAPS_CONTACT.address}
                  </span>
                  <span className="inline-flex items-center gap-2 break-all">
                    <Mail className="w-4 h-4 text-[#6F1D24] shrink-0" />
                    {LEAPS_CONTACT.emailOfficial} · {LEAPS_CONTACT.emailPrimary}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('donate')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Donate Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-[#D8D0C3] hover:bg-[#F2EDE6] text-[#1C1917] transition-colors cursor-pointer"
                >
                  <span>Contact Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
