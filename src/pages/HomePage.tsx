import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  HeartHandshake,
  GraduationCap,
  Users,
  Compass,
  HeartPulse,
  Building2,
  BookOpenCheck,
} from 'lucide-react';
import {
  CORE_VALUES,
  FUTURE_PLANS,
  LEAPS_CONTACT,
  LEAPS_IMAGES,
  NAME_MEANINGS,
  PROGRAMMES,
  PageRoute,
  SERVICE_AREAS,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { EASE_OUT_EXPO, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { GallerySection } from '../components/GallerySection';
import { ImpactAndFaqSection } from '../components/ImpactAndFaqSection';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectCauseAndDonate: (causeId: string) => void;
}

const PROGRAMME_ICONS = [Building2, BookOpenCheck, Compass, HeartPulse];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectCauseAndDonate,
}) => {
  const [activeServiceTab, setActiveServiceTab] = useState<'education' | 'community'>('education');

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-white border-b border-[#E5DFD5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 flex flex-col justify-between py-2"
            >
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-4">
                  LEAPS · Peshawar, Pakistan
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-display font-semibold text-[#1C1917] leading-[1.06] tracking-tight text-balance">
                  Small Leaps in Learning, Giant Leaps in Life
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#44403C] leading-relaxed max-w-lg">
                  Accessible schooling, teacher coaching and child support across Pakistan.
                </p>

                <p className="mt-4 text-base italic font-display text-[#6F1D24]">
                  “{LEAPS_CONTACT.motto}”
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('donate')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#6F1D24] hover:bg-[#54141A] active:scale-[0.99] rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1D24]"
                >
                  <HeartHandshake className="w-4 h-4 shrink-0" />
                  <span>Donate to LEAPS</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('programmes')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#1C1917] bg-[#FAF8F5] hover:bg-[#F2EDE6] border border-[#D8D0C3] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Programmes</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#6F1D24]" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E5DFD5] bg-[#F2EDE6]">
                <SmartImage
                  src={LEAPS_IMAGES.heroClassroom.src}
                  fallback={LEAPS_IMAGES.heroClassroom.fallback}
                  alt={LEAPS_IMAGES.heroClassroom.alt}
                  loading="eager"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end p-5 sm:p-7">
                  <p className="text-xs sm:text-sm uppercase tracking-widest text-[#E9D5A1] font-semibold">
                    Learn · Evolve · Achieve · Perform · Succeed
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 5-Pillar Strip */}
          <div className="mt-10 pt-8 border-t border-[#E5DFD5] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {LEAPS_CONTACT.pillars.map((word, idx) => (
              <div key={word} className="space-y-1">
                <p className="text-xs font-mono tabular-nums text-[#6F1D24] font-semibold">
                  0{idx + 1}
                </p>
                <p className="font-display text-xl font-semibold text-[#1C1917]">
                  {word}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT LEAPS, VISION & MISSION */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24]">
                About LEAPS
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance leading-[1.1]">
                Practical Learning for Every Child
              </h2>
              <p className="text-base sm:text-lg text-[#44403C] leading-relaxed">
                We connect schools, teachers and communities so underserved children—especially girls—can learn and lead.
              </p>

              <div className="pt-5 border-t border-[#E5DFD5] space-y-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#6F1D24]">
                    Our Vision
                  </h3>
                  <p className="mt-1.5 text-base text-[#44403C] leading-relaxed">
                    An educated, confident and connected Pakistan where every child has the opportunity to learn, grow and lead.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#4F6A44]">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-base text-[#44403C] leading-relaxed">
                    Exchanging learning and building partnerships that strengthen teaching, schools and communities.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-6">
              <Reveal delay={0.08}>
                <div className="bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#B69148] mb-5">
                    What Our Name Means
                  </p>
                  <div className="divide-y divide-[#F2EDE6]">
                    {NAME_MEANINGS.map((item) => (
                      <div
                        key={item.term}
                        className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                      >
                        <h3 className="sm:col-span-4 font-display text-xl font-semibold text-[#1C1917]">
                          {item.term}
                        </h3>
                        <p className="sm:col-span-8 text-base text-[#44403C] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CORE_VALUES.map((val) => (
                  <StaggerItem key={val.index}>
                    <div className="h-full bg-white border border-[#E5DFD5] rounded-xl p-6">
                      <span className="text-xs font-mono tabular-nums font-semibold text-[#6F1D24]">
                        {val.index}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#1C1917]">
                        {val.title}
                      </h3>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MESSAGE FROM THE FOUNDER */}
      <section className="py-20 lg:py-24 bg-[#6F1D24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-[#54141A]">
                <SmartImage
                  src={LEAPS_IMAGES.founder.src}
                  fallback={LEAPS_IMAGES.founder.fallback}
                  alt={LEAPS_IMAGES.founder.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#E9D5A1] mb-4">
                Message from the Founder
              </p>

              <blockquote className="py-6 border-y border-white/20">
                <p className="font-display italic text-2xl sm:text-3xl leading-relaxed text-white">
                  “One teacher, one opportunity, one moment of learning can change the direction of a child’s life.”
                </p>
              </blockquote>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-semibold text-white">
                    Dr. Nasir Azam
                  </p>
                  <p className="text-sm text-white/80">
                    Founding &amp; Managing Director · 0324-9835152
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#E9D5A1] hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. PROGRAMMES & SERVICE AREAS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD5]">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Core Work
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Programmes and Services
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('programmes')}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6F1D24] hover:text-[#54141A] transition-colors cursor-pointer shrink-0"
              >
                <span>All Programmes</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PROGRAMMES.map((prog, index) => {
              const Icon = PROGRAMME_ICONS[index % PROGRAMME_ICONS.length];
              return (
                <StaggerItem key={prog.id}>
                  <article className="h-full bg-[#FAF8F5] border border-[#E5DFD5] rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#6F1D24]/40">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="text-xs font-mono tabular-nums font-semibold text-[#6F1D24]">
                          {prog.index} · {prog.category}
                        </span>
                        <Icon className="w-5 h-5 text-[#4F6A44]" strokeWidth={1.7} />
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                        {prog.title}
                      </h3>

                      <p className="mt-3 text-base text-[#44403C] leading-relaxed">
                        {prog.outcomes[0]}. {prog.outcomes[1]}.
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Interactive Service Areas Switcher */}
          <Reveal delay={0.1}>
            <div className="mt-12 bg-[#F2EDE6]/70 border border-[#E5DFD5] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D8D0C3]">
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44]">
                    Service Areas
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1">
                    Focused Support Tracks
                  </h3>
                </div>

                <div className="inline-flex items-center p-1 bg-white border border-[#E5DFD5] rounded-lg self-start">
                  <button
                    type="button"
                    onClick={() => setActiveServiceTab('education')}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      activeServiceTab === 'education'
                        ? 'bg-[#6F1D24] text-white'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>Education &amp; Leadership</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveServiceTab('community')}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      activeServiceTab === 'community'
                        ? 'bg-[#4F6A44] text-white'
                        : 'text-[#44403C] hover:text-[#1C1917]'
                    }`}
                  >
                    <Users className="w-4 h-4 shrink-0" />
                    <span>Learners &amp; Communities</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(activeServiceTab === 'education'
                  ? SERVICE_AREAS.educationAndLeadership
                  : SERVICE_AREAS.learnersAndCommunities
                ).map((item, i) => (
                  <div
                    key={item}
                    className="bg-white border border-[#E5DFD5] rounded-xl p-4 sm:p-5 flex items-start gap-3"
                  >
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#6F1D24] mt-1">
                      0{i + 1}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1C1917] leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. FUTURE PLANS & DONATION SPOTLIGHT */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Future Plans
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Initiatives Ready for Support
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Fund scholarships, autism care and school outreach.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {FUTURE_PLANS.map((plan) => (
              <StaggerItem key={plan.id}>
                <article className="h-full bg-white border border-[#E5DFD5] rounded-2xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/3] bg-[#EBE6DF] overflow-hidden">
                      <SmartImage
                        src={plan.image.src}
                        fallback={plan.image.fallback}
                        alt={plan.image.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-medium text-[#4F6A44]">
                        {plan.timeline}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                        {plan.title}
                      </h3>
                      <p className="mt-2.5 text-base text-[#44403C] leading-relaxed">
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectCauseAndDonate(plan.causeId)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-[#6F1D24] bg-[#F7ECEE] hover:bg-[#6F1D24] hover:text-white transition-colors duration-150 cursor-pointer"
                    >
                      <HeartHandshake className="w-4 h-4 shrink-0" />
                      <span>Support This Initiative</span>
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. GALLERY */}
      <GallerySection />

      {/* 7. TESTIMONIALS & FAQS */}
      <ImpactAndFaqSection />

      {/* 8. CTA BANNER */}
      <section className="py-16 lg:py-20 bg-[#4F6A44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest font-semibold text-[#E9D5A1] mb-2">
                  Partner with LEAPS
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-balance">
                  Help Every Child Learn and Lead
                </h2>
                <p className="mt-3 text-base text-white/90">
                  Donate or partner with our team in Peshawar today.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('donate')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold bg-white text-[#1C1917] hover:bg-[#FAF8F5] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <HeartHandshake className="w-4 h-4 text-[#6F1D24]" />
                  <span>Make a Donation</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold border border-white/40 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
