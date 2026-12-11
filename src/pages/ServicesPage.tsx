import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  AlertTriangle,
  Compass,
  FileCheck2,
} from 'lucide-react';
import {
  CONSULTING_SERVICES,
  HOW_WE_WORK,
  PageRoute,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { EASE_OUT_EXPO, SlideIn } from '../components/MotionPrimitives';

interface ServicesPageProps {
  initialServiceId?: string;
  onNavigate: (page: PageRoute) => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialServiceId,
  onNavigate,
  onBookService,
}) => {
  const [activeServiceId, setActiveServiceId] = useState(
    initialServiceId || CONSULTING_SERVICES[0].id
  );

  useEffect(() => {
    if (initialServiceId) {
      setActiveServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const activeService =
    CONSULTING_SERVICES.find((s) => s.id === activeServiceId) ||
    CONSULTING_SERVICES[0];

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#F7EFE6] via-[#FAF8F5] to-[#EDF4EA] border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="left">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              LEAPS Consulting Practice
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Focused Advisory &amp; Institutional Delivery
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-2xl leading-relaxed">
              Select a core service stream below to inspect the institutional problem we solve, our methodology, concrete deliverables, and typical engagement timeline.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Interactive 1-Service-Per-View Consulting Sheet */}
      <section className="py-14 lg:py-20 bg-[#F7EFE6]/60 border-b border-[#DEC6AE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {CONSULTING_SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#6F1D24] text-white shadow-xs'
                      : 'bg-white text-[#44403C] border border-[#DEC6AE] hover:border-[#6F1D24]/60'
                  }`}
                >
                  {service.index} · {service.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeService.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="bg-white border border-[#DEC6AE] rounded-2xl overflow-hidden"
            >
              {/* Top Hero Strip of Selected Service */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-[#E5DFD5]">
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EBE6DF]">
                  <SmartImage
                    src={activeService.image.src}
                    fallback={activeService.image.fallback}
                    alt={activeService.image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono tabular-nums font-semibold text-[#4F6A44]">
                      Practice Stream {activeService.index} · {activeService.label}
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                      {activeService.title}
                    </h2>
                    <p className="mt-3 text-base sm:text-lg text-[#44403C] leading-relaxed">
                      {activeService.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#F2EDE6] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#6F1D24]">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>Timeline: {activeService.timeline}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onBookService(activeService.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Structured Consulting Breakdown: Problem, Our Approach, Deliverables */}
              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6 space-y-6">
                  <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5]">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24] flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>The Institutional Problem</span>
                    </p>
                    <p className="mt-2.5 text-sm sm:text-base text-[#292524] leading-relaxed">
                      {activeService.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-[#EFF4EC]/75 border border-[#C9D8C2]">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#4F6A44] flex items-center gap-2">
                      <Compass className="w-4 h-4 shrink-0" />
                      <span>Our Approach</span>
                    </p>
                    <p className="mt-2.5 text-sm sm:text-base text-[#292524] leading-relaxed">
                      {activeService.approach}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div className="p-5 sm:p-6 rounded-xl bg-[#F7EFE6] border border-[#DEC6AE] h-full flex flex-col justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24] flex items-center gap-2">
                        <FileCheck2 className="w-4 h-4 shrink-0" />
                        <span>Tangible Deliverables</span>
                      </p>
                      <ul className="mt-4 space-y-3">
                        {activeService.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-[#1C1917]"
                          >
                            <Check className="w-4 h-4 text-[#4F6A44] shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#DEC6AE] grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeService.subAreas.map((sub) => (
                        <div key={sub.name} className="bg-white/85 rounded-lg p-3 border border-[#E5DFD5]">
                          <p className="text-xs font-semibold text-[#1C1917]">
                            {sub.name}
                          </p>
                          <p className="mt-1 text-[11px] text-[#57534E] leading-snug">
                            {sub.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      {/* Compact 4-Step Engagement Summary */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                  Engagement Flow
                </p>
                <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                  From Audit to Implementation
                </h2>
              </div>
            </SlideIn>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#6F1D24] hover:text-[#54141A] cursor-pointer"
            >
              <span>Schedule a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_WE_WORK.map((step, i) => (
              <SlideIn key={step.step} direction="up" delay={i * 0.05}>
                <div className="h-full bg-[#FAF8F5] border border-[#E5DFD5] rounded-xl p-5">
                  <span className="font-mono tabular-nums text-xs font-bold text-[#6F1D24]">
                    {step.step} · {step.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1C1917]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
