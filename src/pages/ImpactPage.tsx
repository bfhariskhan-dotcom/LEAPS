import React from 'react';
import { HeartHandshake, ArrowRight } from 'lucide-react';
import { FUTURE_PLANS, PageRoute } from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { GallerySection } from '../components/GallerySection';
import { ImpactAndFaqSection } from '../components/ImpactAndFaqSection';

interface ImpactPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCauseAndDonate: (causeId: string) => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({
  onNavigate,
  onSelectCauseAndDonate,
}) => {
  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#F7EFE6] via-[#FAF8F5] to-[#EDF4EA] border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              Impact &amp; Future Roadmap
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Building Lasting Change Across Pakistan
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed">
              See our work on the ground, upcoming initiatives, and community stories.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DFD5]">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Future Plans
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-[#1C1917] tracking-tight">
                  Initiatives Ready for Support
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Direct funding priorities for the year ahead.
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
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
                    <div className="p-6 sm:p-7">
                      <p className="text-xs font-medium text-[#4F6A44]">
                        {plan.timeline}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                        {plan.title}
                      </h3>
                      <p className="mt-3 text-base text-[#44403C] leading-relaxed">
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectCauseAndDonate(plan.causeId)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[#6F1D24] hover:bg-[#54141A] transition-colors duration-150 cursor-pointer"
                    >
                      <HeartHandshake className="w-4 h-4 shrink-0" />
                      <span>Support This Plan</span>
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Gallery */}
      <GallerySection />

      {/* Testimonials & FAQs */}
      <ImpactAndFaqSection />

      {/* Bottom CTA */}
      <section className="py-16 bg-white border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
              Ready to Partner With Us?
            </h2>
            <p className="mt-2 text-base text-[#57534E]">
              Connect with our Peshawar team or pledge your support today.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('donate')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold bg-[#6F1D24] text-white hover:bg-[#54141A] transition-colors cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Donate Now</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold border border-[#D8D0C3] text-[#1C1917] hover:bg-[#F2EDE6] transition-colors cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
