import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface SlideCarouselProps<T> {
  items: T[];
  renderSlide: (item: T, index: number) => React.ReactNode;
  autoPlayMs?: number;
  className?: string;
  showArrows?: boolean;
  showDots?: boolean;
  arrowStyle?: 'overlay' | 'bottom';
}

export function SlideCarousel<T>({
  items,
  renderSlide,
  autoPlayMs = 5500,
  className = '',
  showArrows = true,
  showDots = true,
  arrowStyle = 'overlay',
}: SlideCarouselProps<T>) {
  const [[current, direction], setCurrent] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback(
    (delta: number) => {
      setCurrent(([prev]) => {
        const nextIndex = (prev + delta + items.length) % items.length;
        return [nextIndex, delta];
      });
    },
    [items.length]
  );

  const goTo = (index: number) => {
    setCurrent(([prev]) => [index, index >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (paused || items.length <= 1 || autoPlayMs <= 0) return;
    const timer = setInterval(() => paginate(1), autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, items.length, autoPlayMs, paginate]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
    }),
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50) paginate(1);
            else if (info.offset.x > 50) paginate(-1);
          }}
        >
          {renderSlide(items[current], current)}
        </motion.div>
      </AnimatePresence>

      {showArrows && items.length > 1 && arrowStyle === 'overlay' && (
        <>
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1C1917] shadow-md flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1C1917] shadow-md flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {(showDots || arrowStyle === 'bottom') && items.length > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          {showDots && (
            <div className="flex items-center gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    i === current
                      ? 'w-7 bg-[#6F1D24]'
                      : 'w-2 bg-[#D8D0C3] hover:bg-[#B69148]'
                  }`}
                />
              ))}
            </div>
          )}

          {arrowStyle === 'bottom' && (
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-lg border border-[#D8D0C3] bg-white hover:bg-[#F2EDE6] text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next slide"
                className="w-10 h-10 rounded-lg border border-[#D8D0C3] bg-white hover:bg-[#F2EDE6] text-[#1C1917] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
