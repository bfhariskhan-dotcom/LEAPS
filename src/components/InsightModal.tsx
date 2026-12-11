import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, CalendarCheck } from 'lucide-react';
import { InsightArticle } from '../data/leapsData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface InsightModalProps {
  article: InsightArticle | null;
  onClose: () => void;
  onConsult: () => void;
}

export const InsightModal: React.FC<InsightModalProps> = ({
  article,
  onClose,
  onConsult,
}) => {
  return (
    <AnimatePresence>
      {article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-white border border-[#DEC6AE] rounded-2xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
          >
            <div className="px-6 py-5 bg-[#F7EFE6] border-b border-[#DEC6AE] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#6F1D24]">
                  {article.category} · {article.date} · {article.readTime}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-snug">
                  {article.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-lg bg-white border border-[#DEC6AE] text-[#1C1917] hover:bg-[#FAF8F5] flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close briefing"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              {article.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-[#292524] leading-relaxed">
                  {p}
                </p>
              ))}

              <div className="p-5 rounded-xl bg-[#EFF4EC] border border-[#C9D8C2]">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#4F6A44] mb-3">
                  Practical Action Checklist
                </p>
                <ul className="space-y-2.5">
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#1C1917]"
                    >
                      <Check className="w-4 h-4 text-[#4F6A44] shrink-0 mt-1" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E5DFD5] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#57534E]">
                Need advisory support on this topic?
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onConsult();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Consultation</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
