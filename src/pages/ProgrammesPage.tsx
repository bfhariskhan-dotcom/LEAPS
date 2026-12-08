import React from 'react';
import { ArrowRight, Check, HeartHandshake } from 'lucide-react';
import {
  FUTURE_PLANS,
  PROGRAMMES,
  PageRoute,
  SERVICE_AREAS,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { GallerySection } from '../components/GallerySection';

interface ProgrammesPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCauseAndDonate: (causeId: string) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({
  onNavigate,
  onSelectCauseAndDonate,
}) => {
  return (
    <div>
      {/* Header */}
      <section className="bg-white border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              LEAPS · Programmes
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Programmes and Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed">
              Practical school collaboration, teacher coaching and child support across Pakistan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4 Flagship Programmes */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {PROGRAMMES.map((prog, index) => (
            <Reveal key={prog.id} delay={index * 0.05}>
              <article className="bg-white border border-[#E5DFD5] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  className={`lg:col-span-5 bg-[#EBE6DF] aspect-[4/3] lg:aspect-auto ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SmartImage
                    src={prog.image.src}
                    fallback={prog.image.fallback}
                    alt={prog.image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono tabular-nums font-semibold text-[#6F1D24]">
                      {prog.index} · {prog.category}
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                      {prog.title}
                    </h2>
                    <p className="mt-4 text-base sm:text-lg text-[#44403C] leading-relaxed">
                      {prog.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {prog.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-[#292524]"
                        >
                          <Check className="w-4 h-4 text-[#4F6A44] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#F2EDE6]">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#6F1D24] hover:text-[#54141A] cursor-pointer"
                    >
                      <span>Partner on This Programme</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Complete Service Areas Matrix */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                Service Areas
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917] tracking-tight">
                Educational &amp; Community Support
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full bg-[#FAF8F5] border border-[#E5DFD5] rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#6F1D24] pb-4 border-b border-[#E5DFD5]">
                  Education and Leadership
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {SERVICE_AREAS.educationAndLeadership.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3 text-base text-[#1C1917]">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#6F1D24] mt-1.5">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full bg-[#FAF8F5] border border-[#E5DFD5] rounded-2xl p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#4F6A44] pb-4 border-b border-[#E5DFD5]">
                  Learners and Communities
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {SERVICE_AREAS.learnersAndCommunities.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3 text-base text-[#1C1917]">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#4F6A44] mt-1.5">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                Roadmap
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Future Plans and Partnerships
              </h2>
            </div>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FUTURE_PLANS.map((plan) => (
              <StaggerItem key={plan.id}>
                <div className="h-full bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#4F6A44]">{plan.timeline}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                      {plan.title}
                    </h3>
                    <p className="mt-3 text-base text-[#44403C] leading-relaxed">
                      {plan.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCauseAndDonate(plan.causeId)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-[#6F1D24] text-white hover:bg-[#54141A] transition-colors cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    <span>Fund This Plan</span>
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <GallerySection />
    </div>
  );
};
