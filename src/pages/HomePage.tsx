import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  BookOpen,
  Scale,
  Globe,
  Briefcase,
  Sprout,
  HeartPulse,
  Phone,
  Mail,
  MessageCircle,
  Quote,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_SECTORS,
  CONSULTING_SERVICES,
  HERO_SLIDES,
  HOW_WE_WORK,
  INSIGHTS_ARTICLES,
  InsightArticle,
  LEAPS_CONTACT,
  LEAPS_IMAGES,
  PageRoute,
  TESTIMONIALS,
  TRUST_METRICS,
  WHY_LEAPS,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { EASE_OUT_EXPO, SlideIn, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { SlideCarousel } from '../components/SlideCarousel';
import { InsightModal } from '../components/InsightModal';
import { CommitteesSection } from '../components/CommitteesSection';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectService: (serviceId: string) => void;
}

const STREAM_ICONS = [BookOpen, Scale, Globe, Briefcase, Sprout, HeartPulse];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectService,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION — Outcome-focused consulting proposition + 5-Step Connected Pathway */}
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
                  Institutional Advisory · Peshawar &amp; Across Pakistan
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-display font-semibold text-[#1C1917] leading-[1.06] tracking-tight text-balance">
                  We help institutions grow, comply, and deliver.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#44403C] leading-relaxed max-w-lg">
                  Practical consulting for schools, colleges, hospital groups, and public-private partners—turning strategy and regulatory requirements into daily operational results.
                </p>

                <p className="mt-4 text-sm font-medium text-[#4F6A44]">
                  {LEAPS_CONTACT.tagline} · “{LEAPS_CONTACT.motto}”
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#6F1D24] hover:bg-[#54141A] active:scale-[0.99] rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1D24]"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>Book a Consultation</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#1C1917] bg-[#F7EFE6] hover:bg-[#EEDEC9] border border-[#DEC6AE] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#6F1D24]" />
                </button>
              </div>
            </motion.div>

            {/* Right Executive & Team Consulting Carousel */}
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
                  <div className="relative h-[260px] sm:h-[360px] lg:h-[430px] rounded-2xl overflow-hidden border border-[#E5DFD5] bg-[#F2EDE6]">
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
                            Stage {idx + 1}
                          </span>
                        </div>
                        <div className="mt-2.5">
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

      {/* 2. TRUST BAR — Experience Metrics + Partner Sectors */}
      <section className="bg-[#F7EFE6] border-b border-[#DEC6AE] py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_METRICS.map((metric, idx) => (
              <SlideIn key={metric.label} direction="up" delay={idx * 0.05}>
                <div className="bg-white/80 border border-[#DEC6AE] rounded-xl p-5 text-center sm:text-left">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#6F1D24] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#44403C]">
                    {metric.label}
                  </p>
                </div>
              </SlideIn>
            ))}
          </div>

          <div className="pt-6 border-t border-[#DEC6AE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] shrink-0">
              Trusted Across Sectors
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#292524]">
              {CLIENT_SECTORS.map((sector) => (
                <span key={sector} className="inline-flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#6F1D24] shrink-0" />
                  <span>{sector}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CONSULTING SERVICES — 6 Concise Cards (2 lines + Learn More) */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Practice Areas
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Six Core Consulting Services
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6F1D24] hover:text-[#54141A] cursor-pointer shrink-0"
              >
                <span>View Service Deliverables</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SlideIn>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONSULTING_SERVICES.map((service, idx) => {
              const Icon = STREAM_ICONS[idx % STREAM_ICONS.length];
              const accentText =
                idx % 3 === 0
                  ? 'text-[#6F1D24]'
                  : idx % 3 === 1
                  ? 'text-[#4F6A44]'
                  : 'text-[#8C5E34]';
              return (
                <StaggerItem
                  key={service.id}
                  direction={idx % 2 === 0 ? 'up' : 'down'}
                >
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="w-full h-full text-left bg-white border border-[#DEC6AE] hover:border-[#6F1D24] rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className={`font-mono tabular-nums text-xs font-bold ${accentText}`}>
                          {service.index} · {service.label}
                        </span>
                        <Icon className={`w-5 h-5 ${accentText}`} strokeWidth={1.7} />
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed line-clamp-2">
                        {service.shortSummary}
                      </p>
                    </div>
                    <p className={`mt-5 pt-4 border-t border-[#F2EDE6] text-sm font-semibold inline-flex items-center gap-1.5 ${accentText}`}>
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. HOW WE WORK — 4 Clear Steps (Listen -> Diagnose -> Design -> Deliver) */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                  Consulting Methodology
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  How We Work
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                A structured four-step engagement from initial audit to measurable campus or organisational delivery.
              </p>
            </SlideIn>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_WE_WORK.map((item, idx) => (
              <SlideIn
                key={item.step}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 0.06}
              >
                <div className="h-full bg-[#F7EFE6]/85 border border-[#DEC6AE] rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono tabular-nums text-xs font-bold text-[#6F1D24]">
                        STEP {item.step}
                      </span>
                      <span className="text-xs font-semibold text-[#4F6A44]">
                        {item.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK / CASE STUDIES — 3 Only (Problem -> Action -> Result) */}
      <section className="py-20 lg:py-24 bg-[#F7EFE6]/65 border-b border-[#DEC6AE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DEC6AE]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Selected Work
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Proven Institutional Results
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <button
                type="button"
                onClick={() => onNavigate('insights', 'case-studies')}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6F1D24] hover:text-[#54141A] cursor-pointer shrink-0"
              >
                <span>Explore Full Portfolio &amp; Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SlideIn>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs, idx) => (
              <StaggerItem
                key={cs.id}
                direction={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
              >
                <article className="h-full bg-white border border-[#DEC6AE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#4F6A44]">
                      {cs.sector}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
                      {cs.clientLabel}
                    </h3>

                    <div className="mt-5 space-y-4 text-sm text-[#44403C]">
                      <div>
                        <p className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24]">
                          Client Problem
                        </p>
                        <p className="mt-1 leading-relaxed">{cs.problem}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-semibold text-[#9B6E43]">
                          What LEAPS Did
                        </p>
                        <p className="mt-1 leading-relaxed">{cs.action}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5DFD5]">
                    <p className="font-mono tabular-nums text-sm font-bold text-[#4F6A44]">
                      Result · {cs.metricHighlight}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1C1917]">
                      {cs.result}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. WHY LEAPS — 3 Clear Differentiators + Authentic Leadership Portrait */}
      <section className="py-20 lg:py-24 bg-[#6F1D24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <SlideIn direction="left" className="lg:col-span-5 space-y-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 bg-[#54141A]">
                <SmartImage
                  src={LEAPS_IMAGES.intlDirectorKeynote.src}
                  fallback={LEAPS_IMAGES.intlDirectorKeynote.fallback}
                  alt={LEAPS_IMAGES.intlDirectorKeynote.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    Dr. Nasir Azam
                  </p>
                  <p className="text-xs sm:text-sm text-[#E7D1BA]">
                    Founding &amp; Managing Director · Peshawar
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-xs sm:text-sm font-semibold text-white underline decoration-[#E7D1BA] hover:text-[#E7D1BA] cursor-pointer"
                >
                  Meet Leadership
                </button>
              </div>
            </SlideIn>

            <SlideIn direction="right" delay={0.1} className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#E7D1BA] mb-2">
                  Why Institutions Choose LEAPS
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-balance">
                  Built on Trust, Field Rigor, and Measurable Follow-Through
                </h2>
              </div>

              <div className="space-y-4">
                {WHY_LEAPS.map((point) => (
                  <div
                    key={point.index}
                    className="p-5 rounded-xl bg-white/10 border border-white/15 flex items-start gap-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#E7D1BA] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-white/85 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 6B. GOVERNANCE BODIES — Advisory (7) & Technical (3) Committees */}
      <CommitteesSection />

      {/* 7. TESTIMONIALS — Real Endorsements (Afridi Group, BRSP & School Network) */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                  Client &amp; Partner Endorsements
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight">
                  What Institutional Leaders Say
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Endorsements from CEOs and educational directors across hospitals, development programmes, and schools.
              </p>
            </SlideIn>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <StaggerItem
                key={item.name}
                direction={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
              >
                <article className="h-full bg-[#FAF8F5] border border-[#E5DFD5] rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-semibold text-[#6F1D24]">
                        {item.focus}
                      </span>
                      <Quote className="w-5 h-5 text-[#B69148] shrink-0" />
                    </div>
                    <p className="font-display italic text-base sm:text-[17px] text-[#1C1917] leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E5DFD5]">
                    <p className="font-display font-semibold text-base text-[#1C1917]">
                      {item.name}
                    </p>
                    <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">
                      {item.role}, {item.organisation}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. INSIGHTS SECTION — 3 Latest Articles / Regulatory Briefings */}
      <section className="py-20 lg:py-24 bg-[#FAF8F5] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Insights &amp; Policy Briefs
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight">
                  Latest Regulatory &amp; Sector Perspectives
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <button
                type="button"
                onClick={() => onNavigate('insights', 'articles')}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6F1D24] hover:text-[#54141A] cursor-pointer shrink-0"
              >
                <span>All Insights &amp; Field Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SlideIn>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS_ARTICLES.map((article, idx) => (
              <StaggerItem
                key={article.id}
                direction={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
              >
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="w-full h-full text-left bg-white border border-[#DEC6AE] hover:border-[#6F1D24] rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#4F6A44]">
                      {article.category} · {article.date} · {article.readTime}
                    </p>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#44403C] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <p className="mt-6 pt-4 border-t border-[#F2EDE6] text-sm font-semibold text-[#6F1D24] inline-flex items-center gap-1.5">
                    <span>Read Briefing</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. CALL TO ACTION — Direct WhatsApp + Email + Phone Consulting Box */}
      <section className="py-16 lg:py-20 bg-[#4F6A44] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-widest font-semibold text-[#E7D1BA] mb-2">
                  Start a Conversation
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-balance">
                  Have a project in mind? Let&apos;s talk.
                </h2>
                <p className="mt-3 text-base text-white/90">
                  Speak directly with Dr. Nasir Azam or Operations Manager Atal Rehman Sahibzada on WhatsApp, by phone, or via email.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={`https://wa.me/${LEAPS_CONTACT.leaders[0].phoneIntl}?text=${encodeURIComponent(
                    'Assalam-o-Alaikum Dr. Nasir Azam, we have an institutional project/consulting inquiry for LEAPS.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#25D366] hover:bg-[#1EBE5B] text-white rounded-lg transition-colors whitespace-nowrap shadow-sm"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  <span>WhatsApp Us Directly</span>
                </a>
                <a
                  href={`mailto:${LEAPS_CONTACT.emailOfficial}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold bg-white text-[#1C1917] hover:bg-[#F7EFE6] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#6F1D24]" />
                  <span>{LEAPS_CONTACT.emailOfficial}</span>
                </a>
                <a
                  href={`tel:${LEAPS_CONTACT.leaders[0].tel}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold border border-white/40 text-white hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{LEAPS_CONTACT.leaders[0].phoneDisplay}</span>
                </a>
              </div>
            </div>
          </SlideIn>
        </div>
      </section>

      <InsightModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onConsult={() => onNavigate('contact')}
      />
    </div>
  );
};
