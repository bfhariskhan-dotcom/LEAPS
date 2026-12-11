import React, { useState } from 'react';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import {
  CASE_STUDIES,
  FUTURE_PLANS,
  INSIGHTS_ARTICLES,
  InsightArticle,
  PageRoute,
} from '../data/leapsData';
import { SmartImage } from '../components/SmartImage';
import { SlideIn, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { GallerySection } from '../components/GallerySection';
import { ImpactAndFaqSection } from '../components/ImpactAndFaqSection';
import { InsightModal } from '../components/InsightModal';

interface InsightsPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCauseAndDonate: (causeId: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({
  onNavigate,
  onSelectCauseAndDonate,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  return (
    <div className="overflow-x-clip">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#F7EFE6] via-[#FAF8F5] to-[#EDF4EA] border-b border-[#E5DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="left">
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-3">
              Insights &amp; Selected Work
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Case Studies, Policy Briefs &amp; Field Impact
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-2xl leading-relaxed">
              How LEAPS helps schools, medical institutes, and partner programmes solve regulatory bottlenecks, retain faculty, and safeguard learners.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Selected Case Studies (3) */}
      <section id="case-studies" className="py-16 lg:py-20 bg-[#FAF8F5] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="down">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                Case Studies
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Measurable Client Outcomes
              </h2>
            </div>
          </SlideIn>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1917]">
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

      {/* Policy & Advisory Briefings */}
      <section id="articles" className="py-16 lg:py-20 bg-white border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="left">
            <div className="max-w-2xl mb-10">
              <p className="text-xs uppercase tracking-widest font-semibold text-[#4F6A44] mb-2">
                Advisory Notes
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                Briefings for Institutional Leaders
              </h2>
            </div>
          </SlideIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS_ARTICLES.map((article, idx) => (
              <StaggerItem
                key={article.id}
                direction={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
              >
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="w-full h-full text-left bg-[#FAF8F5] border border-[#DEC6AE] hover:border-[#6F1D24] rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group"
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
                  <p className="mt-6 pt-4 border-t border-[#E5DFD5] text-sm font-semibold text-[#6F1D24] inline-flex items-center gap-1.5">
                    <span>Read Full Briefing</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Gallery */}
      <GallerySection />

      {/* Social Impact Endowments & Future Plans */}
      <section className="py-16 lg:py-20 bg-[#F7EFE6]/65 border-b border-[#DEC6AE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SlideIn direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DEC6AE]">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
                  Social Endowments &amp; Roadmap
                </p>
                <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#1C1917]">
                  Philanthropic Initiatives Ready for Support
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#57534E] max-w-sm">
                Sponsor girls&apos; scholarships, autism &amp; CBT child care, or green campus WASH projects.
              </p>
            </div>
          </SlideIn>

          <StaggerContainer className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {FUTURE_PLANS.map((plan, idx) => (
              <StaggerItem
                key={plan.id}
                direction={idx === 0 ? 'left' : idx === 1 ? 'up' : 'right'}
              >
                <article className="h-full bg-white border border-[#DEC6AE] rounded-2xl overflow-hidden flex flex-col justify-between">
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
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[#6F1D24] hover:bg-[#54141A] transition-colors cursor-pointer"
                    >
                      <HeartHandshake className="w-4 h-4 shrink-0" />
                      <span>Support This Endowment</span>
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials & Consulting FAQs */}
      <ImpactAndFaqSection />

      <InsightModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onConsult={() => onNavigate('contact')}
      />
    </div>
  );
};
