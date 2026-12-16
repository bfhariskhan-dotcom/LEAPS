import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { ADVISORY_COMMITTEE, TECHNICAL_COMMITTEE } from '../data/leapsData';
import { SlideIn } from './MotionPrimitives';

interface CommitteesSectionProps {
  compactHeading?: boolean;
}

export const CommitteesSection: React.FC<CommitteesSectionProps> = ({
  compactHeading = false,
}) => {
  return (
    <section className="py-16 lg:py-20 bg-[#F7EFE6]/70 border-y border-[#DEC6AE] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DEC6AE]">
          <SlideIn direction="left">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                Governance &amp; Oversight
              </p>
              <h2
                className={`${
                  compactHeading
                    ? 'text-3xl sm:text-4xl'
                    : 'text-3xl sm:text-4xl lg:text-5xl'
                } font-display font-semibold text-[#1C1917] tracking-tight text-balance`}
              >
                Advisory &amp; Technical Committees
              </h2>
            </div>
          </SlideIn>
          <SlideIn direction="right" delay={0.08}>
            <p className="text-sm sm:text-base text-[#57534E] max-w-md">
              Senior academics, healthcare specialists, and policy leaders guiding LEAPS quality standards across Pakistan.
            </p>
          </SlideIn>
        </div>

        {/* Two Distinct Governance Body Boxes */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Box 1: Advisory Committee (7 Members) */}
          <SlideIn direction="left" className="lg:col-span-7">
            <div className="h-full bg-white border border-[#DEC6AE] rounded-2xl overflow-hidden flex flex-col">
              <div className="h-1.5 w-full bg-[#6F1D24]" />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F2EDE6]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#F7ECEE] text-[#6F1D24] flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24]">
                          Governance Body 01
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                          Advisory Committee
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#6F1D24]">
                      07 Members
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {ADVISORY_COMMITTEE.map((member) => (
                      <div
                        key={member.index + member.name}
                        className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] flex items-start gap-3"
                      >
                        <span className="font-mono tabular-nums text-xs font-bold text-[#6F1D24] mt-0.5 shrink-0">
                          {member.index}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-base font-semibold text-[#1C1917] leading-snug">
                            {member.name}
                          </p>
                          <p className="text-xs text-[#57534E] mt-0.5">
                            {member.roleNote}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 pt-4 border-t border-[#F2EDE6] text-xs text-[#57534E]">
                  Provides strategic direction, institutional oversight, and policy alignment across partner programmes.
                </p>
              </div>
            </div>
          </SlideIn>

          {/* Box 2: Technical Committee (3 Members) */}
          <SlideIn direction="right" delay={0.08} className="lg:col-span-5">
            <div className="h-full bg-white border border-[#C9D8C2] rounded-2xl overflow-hidden flex flex-col">
              <div className="h-1.5 w-full bg-[#4F6A44]" />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F2EDE6]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#EFF4EC] text-[#4F6A44] flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-semibold text-[#4F6A44]">
                          Governance Body 02
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                          Technical Committee
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#4F6A44]">
                      03 Members
                    </span>
                  </div>

                  <div className="mt-5 space-y-3.5">
                    {TECHNICAL_COMMITTEE.map((member) => (
                      <div
                        key={member.index + member.name}
                        className="p-4 rounded-xl bg-[#EFF4EC]/55 border border-[#C9D8C2] flex items-start gap-3"
                      >
                        <span className="font-mono tabular-nums text-xs font-bold text-[#4F6A44] mt-0.5 shrink-0">
                          {member.index}
                        </span>
                        <div>
                          <p className="font-display text-lg font-semibold text-[#1C1917] leading-snug">
                            {member.name}
                          </p>
                          <p className="text-xs text-[#57534E] mt-0.5">
                            {member.roleNote}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 pt-4 border-t border-[#F2EDE6] text-xs text-[#57534E]">
                  Reviews research frameworks, accreditation audits, curriculum design, and technical quality assurance.
                </p>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
};
