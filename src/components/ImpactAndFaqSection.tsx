import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Quote } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/leapsData';
import { EASE_OUT_EXPO, SlideIn } from './MotionPrimitives';
import { SlideCarousel } from './SlideCarousel';

export const ImpactAndFaqSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Testimonials Carousel Section */}
      <section
        id="testimonials"
        className="py-20 lg:py-24 bg-white overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
            <SlideIn direction="left">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                  Testimonials
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                  Voices from Schools &amp; Families
                </h2>
              </div>
            </SlideIn>
            <SlideIn direction="right" delay={0.08}>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Swipe or tap through feedback from partner educators and parents.
              </p>
            </SlideIn>
          </div>

          <div className="mt-10">
            <SlideCarousel
              items={TESTIMONIALS}
              autoPlayMs={6000}
              arrowStyle="bottom"
              renderSlide={(item) => (
                <article className="p-6 sm:p-10 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD5]">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="text-xs sm:text-sm font-medium text-[#6F1D24]">
                      {item.focus}
                    </span>
                    <Quote
                      className="w-6 h-6 text-[#B69148] shrink-0"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="font-display italic text-xl sm:text-2xl text-[#1C1917] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#E5DFD5]">
                    <p className="font-display font-semibold text-lg text-[#1C1917]">
                      {item.name}
                    </p>
                    <p className="text-sm text-[#57534E] mt-0.5">
                      {item.role} · {item.organisation}
                    </p>
                  </div>
                </article>
              )}
            />
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section
        id="faqs"
        className="py-20 lg:py-24 bg-[#FAF8F5] border-t border-[#E5DFD5] overflow-x-clip"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="down">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                FAQs
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-base text-[#57534E]">
                Quick answers on donations, school programmes and care.
              </p>
            </div>
          </SlideIn>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <SlideIn
                  key={faq.question}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={idx * 0.04}
                >
                  <div className="bg-white border border-[#E5DFD5] rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#C7BBAE]">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#6F1D24]"
                    >
                      <span className="font-display font-semibold text-lg sm:text-xl text-[#1C1917] leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6F1D24] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-2 text-base text-[#44403C] leading-relaxed border-t border-[#F2EDE6]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </SlideIn>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
