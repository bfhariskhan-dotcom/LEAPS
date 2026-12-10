import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { WORK_GALLERY } from '../data/leapsData';
import { SmartImage } from './SmartImage';
import { EASE_OUT_EXPO, SlideIn } from './MotionPrimitives';
import { SlideCarousel } from './SlideCarousel';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setActiveIndex(index);
  const closeLightbox = () => setActiveIndex(null);

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + WORK_GALLERY.length) % WORK_GALLERY.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % WORK_GALLERY.length);
  };

  // Pair items for crisp 2-up slides on desktop while sliding 1-up smoothly on mobile
  const pairedSlides = Array.from(
    { length: Math.ceil(WORK_GALLERY.length / 2) },
    (_, i) => WORK_GALLERY.slice(i * 2, i * 2 + 2)
  );

  return (
    <section
      id="gallery"
      className="py-20 lg:py-24 bg-[#F2EDE6]/60 border-y border-[#E5DFD5] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#D8D0C3]">
          <SlideIn direction="left">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                Field Work
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight text-balance">
                Our Work in Pictures
              </h2>
            </div>
          </SlideIn>
          <SlideIn direction="right" delay={0.08}>
            <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
              Swipe or click through classrooms, WASH facilities and camps.
            </p>
          </SlideIn>
        </div>

        {/* Interactive Horizontal Slide Carousel */}
        <div className="mt-10">
          <SlideCarousel
            items={pairedSlides}
            autoPlayMs={5500}
            arrowStyle="bottom"
            renderSlide={(pair, slideIdx) => (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pair.map((item, innerIdx) => {
                  const globalIndex = slideIdx * 2 + innerIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openLightbox(globalIndex)}
                      className="group w-full text-left bg-white border border-[#E5DFD5] rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6F1D24]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EBE6DF]">
                        <SmartImage
                          src={item.image.src}
                          fallback={item.image.fallback}
                          alt={item.image.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                          <span className="text-xs font-medium text-white">
                            Open Full Photograph
                          </span>
                          <Maximize2 className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div className="p-5 space-y-1">
                        <p className="text-xs uppercase tracking-wider text-[#6F1D24] font-semibold">
                          0{globalIndex + 1} · {item.context}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#1C1917] leading-snug">
                          {item.caption}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          />
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={WORK_GALLERY[activeIndex].caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E5DFD5]"
            >
              <button
                type="button"
                onClick={closeLightbox}
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close photograph viewer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-[#1C1917] max-h-[68vh] flex items-center justify-center overflow-hidden">
                <SmartImage
                  src={WORK_GALLERY[activeIndex].image.src}
                  fallback={WORK_GALLERY[activeIndex].image.fallback}
                  alt={WORK_GALLERY[activeIndex].image.alt}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div>
                  <p className="text-xs text-[#6F1D24] font-semibold uppercase tracking-wider">
                    0{activeIndex + 1} · {WORK_GALLERY[activeIndex].context}
                  </p>
                  <p className="text-xl font-display font-semibold text-[#1C1917] mt-1">
                    {WORK_GALLERY[activeIndex].caption}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="w-10 h-10 rounded-lg border border-[#E5DFD5] hover:bg-[#F2EDE6] flex items-center justify-center text-[#1C1917] transition-colors cursor-pointer"
                    aria-label="Previous photograph"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="w-10 h-10 rounded-lg border border-[#E5DFD5] hover:bg-[#F2EDE6] flex items-center justify-center text-[#1C1917] transition-colors cursor-pointer"
                    aria-label="Next photograph"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
