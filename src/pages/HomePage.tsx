import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  HeartHandshake,
  GraduationCap,
  Users,
  Check,
  BookOpen,
  Sprout,
  Scale,
  HeartPulse,
  Briefcase,
  Globe,
} from 'lucide-react';
import {
  CORE_VALUES,
  DIRECTORATES,
  FUTURE_PLANS,
  HERO_SLIDES,
  LEAPS_CONTACT,
  LEAPS_IMAGES,
  NAME_MEANINGS,
  OUR_TEAM,
  PROGRAMMATIC_SECTORS,
  PageRoute,
  SERVICE_AREAS,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { EASE_OUT_EXPO, SlideIn, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { SlideCarousel } from '../components/SlideCarousel';
import { GallerySection } from '../components/GallerySection';
import { ImpactAndFaqSection } from '../components/ImpactAndFaqSection';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectCauseAndDonate: (causeId: string) => void;
}

const STREAM_ICONS = [BookOpen, Globe, Briefcase, Sprout, Scale, HeartPulse];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectCauseAndDonate,
}) => {
  const [activeSectorId, setActiveSectorId] = useState(PROGRAMMATIC_SECTORS[0].id);
  const [activeServiceTab, setActiveServiceTab] = useState<'education' | 'community'>('education');

  const activeSector =
    PROGRAMMATIC_SECTORS.find((s) => s.id === activeSectorId) || PROGRAMMATIC_SECTORS[0];

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION with International Slider & Connected 5-Step Pathway */}
      <section className="relative bg-white border-b border-[#E5DFD5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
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
                  School &amp; educator support, global exchange, climate-resilient green schools, and child wellbeing.
                </p>

                <p className="mt-4 text-base italic font-display text-[#6F1D24]">
                  “{LEAPS_CONTACT.motto}”
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-3 sm:gap-4">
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
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#1C1917] bg-[#F7EFE6] hover:bg-[#EEDEC9] border border-[#DEC6AE] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Programmes</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#6F1D24]" />
                </button>
              </div>
            </motion.div>

            {/* Right International Hero Carousel Slider */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <SlideCarousel
                items={HERO_SLIDES}
                autoPlayMs={5000}
                arrowStyle="overlay"
                renderSlide={(slide) => (
                  <div className="relative h-[260px] sm:h-[360px] lg:h-[440px] rounded-2xl overflow-hidden border border-[#E5DFD5] bg-[#F2EDE6]">
                    <SmartImage
                      src={slide.image.src}
                      fallback={slide.image.fallback}
                      alt={slide.image.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-5 sm:p-7">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-[#E7D1BA] font-semibold">
                          {slide.tag}
                        </p>
                        <p className="mt-1 text-sm sm:text-base font-medium text-white/95">
                          {slide.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              />
            </motion.div>
          </div>

          {/* Connected 5-Step Box & Arrow Pathway (Skin + Maroon + Green Harmony) */}
          <div className="mt-12 pt-10 border-t border-[#E5DFD5]">
            <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3">
              {LEAPS_CONTACT.pillars.map((pillar, idx) => {
                const topAccent =
                  idx % 3 === 0
                    ? 'bg-[#6F1D24]'
                    : idx % 3 === 1
                    ? 'bg-[#4F6A44]'
                    : 'bg-[#C4976C]';
                const numColor =
                  idx % 3 === 0
                    ? 'text-[#6F1D24]'
                    : idx % 3 === 1
                    ? 'text-[#4F6A44]'
                    : 'text-[#9B6E43]';
                return (
                  <React.Fragment key={pillar.word}>
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                      className="flex-1 bg-[#F7EFE6] border border-[#DEC6AE] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-1 flex flex-col"
                    >
                      <div className={`h-1.5 w-full ${topAccent}`} />
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-mono tabular-nums text-xs font-bold ${numColor}`}>
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] uppercase tracking-wider text-[#57534E] font-medium">
                            Step {idx + 1}
                          </span>
                        </div>
                        <div className="mt-3">
                          <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                            {pillar.word}
                          </h2>
                          <p className="mt-1 text-xs sm:text-sm text-[#44403C]">
                            {pillar.note}
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    {idx < LEAPS_CONTACT.pillars.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center shrink-0 text-[#6F1D24]"
                      >
                        <div className="w-7 h-7 rounded-full bg-white border border-[#DEC6AE] flex items-center justify-center shadow-2xs">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL SIX CORE SERVICE STREAMS AT A GLANCE (Warm Skin Canvas) */}
      <section className="py-20 lg:py-24 bg-[#F7EFE6]/75 border-b border-[#DEC6AE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DEC6AE]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Six Core Service Streams
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  What LEAPS Delivers
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Six integrated pillars uniting education, skills, climate, policy and wellbeing.
              </p>
            </SlideIn>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMMATIC_SECTORS.map((stream, idx) => {
              const Icon = STREAM_ICONS[idx % STREAM_ICONS.length];
              const isSelected = stream.id === activeSectorId;
              const accentText =
                idx % 3 === 0
                  ? 'text-[#6F1D24]'
                  : idx % 3 === 1
                  ? 'text-[#4F6A44]'
                  : 'text-[#8C5E34]';
              return (
                <StaggerItem
                  key={stream.id}
                  direction={idx % 2 === 0 ? 'up' : 'down'}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSectorId(stream.id);
                      document.getElementById('sector-explorer')?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className={`w-full h-full text-left bg-white border rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#6F1D24] ring-1 ring-[#6F1D24]'
                        : 'border-[#DEC6AE] hover:border-[#6F1D24]/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className={`font-mono tabular-nums text-xs font-bold ${accentText}`}>
                          0{idx + 1}
                        </span>
                        <Icon className={`w-5 h-5 ${accentText}`} strokeWidth={1.7} />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                        {stream.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                        {stream.summary}
                      </p>
                    </div>
                    <p className={`mt-5 pt-4 border-t border-[#F2EDE6] text-xs font-semibold inline-flex items-center gap-1.5 ${accentText}`}>
                      <span>Inspect Stream Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. INTERACTIVE STREAM EXPLORER & SERVICES TRACKS */}
      <section id="sector-explorer" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                  Deep Dive
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Interactive Stream Explorer
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <button
                type="button"
                onClick={() => onNavigate('programmes')}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6F1D24] hover:text-[#54141A] transition-colors cursor-pointer shrink-0"
              >
                <span>View Full Programmes Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SlideIn>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {PROGRAMMATIC_SECTORS.map((sector) => {
              const isActive = sector.id === activeSectorId;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveSectorId(sector.id)}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#6F1D24] text-white shadow-xs'
                      : 'bg-[#F7EFE6] text-[#44403C] border border-[#DEC6AE] hover:border-[#6F1D24]/60'
                  }`}
                >
                  {sector.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                className="bg-[#FAF8F5] border border-[#E5DFD5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EBE6DF]">
                  <SmartImage
                    src={activeSector.image.src}
                    fallback={activeSector.image.fallback}
                    alt={activeSector.image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44]">
                      {activeSector.label}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                      {activeSector.title}
                    </h3>
                    <p className="mt-3 text-base text-[#44403C] leading-relaxed">
                      {activeSector.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {activeSector.subAreas.map((sub) => (
                        <div
                          key={sub.name}
                          className="bg-white border border-[#E5DFD5] rounded-xl p-4"
                        >
                          <p className="text-sm font-semibold text-[#1C1917] flex items-start gap-1.5">
                            <Check className="w-4 h-4 text-[#4F6A44] shrink-0 mt-0.5" />
                            <span>{sub.name}</span>
                          </p>
                          <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
                            {sub.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Our Services Switcher */}
          <SlideIn direction="up" delay={0.08}>
            <div className="mt-10 bg-[#EFF4EC]/75 border border-[#C9D8C2] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C9D8C2]">
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44]">
                    Our Services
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

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeServiceTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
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
                </motion.div>
              </AnimatePresence>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* 4. ABOUT LEAPS, VISION & MISSION */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <SlideIn direction="left" className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24]">
                About LEAPS
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance leading-[1.1]">
                Practical Learning for Every Child
              </h2>
              <p className="text-base sm:text-lg text-[#44403C] leading-relaxed">
                We connect schools, educators and communities so underserved learners—especially girls—can learn and lead.
              </p>

              <div className="pt-5 border-t border-[#E5DFD5] space-y-5">
                <div className="p-5 rounded-xl bg-[#F7EFE6] border border-[#DEC6AE]">
                  <h3 className="font-display text-xl font-semibold text-[#6F1D24]">
                    Our Vision
                  </h3>
                  <p className="mt-1.5 text-base text-[#1C1917] leading-relaxed">
                    An educated, confident and connected Pakistan where every child has the opportunity to learn, grow and lead.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#EFF4EC] border border-[#C9D8C2]">
                  <h3 className="font-display text-xl font-semibold text-[#4F6A44]">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-base text-[#1C1917] leading-relaxed">
                    Exchanging learning and building partnerships that strengthen teaching, schools and communities.
                  </p>
                </div>
              </div>
            </SlideIn>

            <div className="lg:col-span-7 space-y-6">
              <SlideIn direction="right" delay={0.08}>
                <div className="bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-widest font-semibold text-[#9B6E43] mb-5">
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
              </SlideIn>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CORE_VALUES.map((val, i) => (
                  <StaggerItem key={val.index} direction={i % 2 === 0 ? 'up' : 'down'}>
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

      {/* 5. MESSAGE FROM THE FOUNDER (Deep Maroon Theme) */}
      <section className="py-20 lg:py-24 bg-[#6F1D24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <SlideIn direction="left" className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-[#54141A]">
                <SmartImage
                  src={LEAPS_IMAGES.intlDirectorKeynote.src}
                  fallback={LEAPS_IMAGES.intlDirectorKeynote.fallback}
                  alt={LEAPS_IMAGES.intlDirectorKeynote.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.1} className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#E7D1BA] mb-4">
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
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#E7D1BA] hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 6. OUR TEAM & DIRECTORATES */}
      <section className="py-20 lg:py-24 bg-[#F7EFE6]/60 border-b border-[#DEC6AE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DEC6AE]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                  Our Team
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight">
                  Leadership &amp; Directorates
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Experienced education leaders and programme managers.
              </p>
            </SlideIn>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {OUR_TEAM.map((member, idx) => (
              <SlideIn key={member.name} direction={idx === 0 ? 'left' : 'right'}>
                <article className="bg-white border border-[#DEC6AE] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch h-full">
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
                      <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                        {member.portfolio}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#F2EDE6] text-xs font-mono tabular-nums text-[#4F6A44] font-semibold">
                      {member.contact}
                    </p>
                  </div>
                </article>
              </SlideIn>
            ))}
          </div>

          <StaggerContainer className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIRECTORATES.map((dir, i) => (
              <StaggerItem key={dir.index} direction={i % 2 === 0 ? 'up' : 'down'}>
                <div className="h-full bg-white border border-[#DEC6AE] rounded-xl p-5">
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
        </div>
      </section>

      {/* 7. FUTURE PLANS & DONATION SPOTLIGHT */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Future Plans
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Initiatives Ready for Support
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Fund scholarships, autism care and green school outreach.
              </p>
            </SlideIn>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {FUTURE_PLANS.map((plan, idx) => (
              <StaggerItem
                key={plan.id}
                direction={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
              >
                <article className="h-full bg-[#FAF8F5] border border-[#E5DFD5] rounded-2xl overflow-hidden flex flex-col justify-between">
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

      {/* 8. GALLERY CAROUSEL */}
      <GallerySection />

      {/* 9. TESTIMONIALS CAROUSEL & FAQS */}
      <ImpactAndFaqSection />

      {/* 10. CTA BANNER (Forest Green Theme) */}
      <section className="py-16 lg:py-20 bg-[#4F6A44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest font-semibold text-[#E7D1BA] mb-2">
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
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold bg-white text-[#1C1917] hover:bg-[#F7EFE6] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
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
          </SlideIn>
        </div>
      </section>
    </div>
  );
};
