import { PORTFOLIO_OWNER } from '../../data/portfolio';
import { ScrollReveal } from '../ui/scroll-reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                About Me
              </h2>
              <p className="font-mono text-xs text-[#737373]">
                Backend Engineering &amp; Architecture
              </p>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-4 text-base leading-[1.7] text-[#171717]">
                {PORTFOLIO_OWNER.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[68ch] text-[#404040]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="grid grid-cols-1 gap-4 border-t border-[#E5E5E5] pt-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="font-mono text-xs text-[#737373]">Current Role</dt>
                  <dd className="mt-1 text-sm font-medium text-[#171717]">
                    {PORTFOLIO_OWNER.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-[#737373]">Specialization</dt>
                  <dd className="mt-1 text-sm font-medium text-[#171717]">
                    .NET Backend &amp; REST APIs
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-[#737373]">Location</dt>
                  <dd className="mt-1 text-sm font-medium text-[#171717]">
                    {PORTFOLIO_OWNER.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-[#737373]">Availability</dt>
                  <dd className="mt-1 text-sm font-medium text-[#171717]">
                    {PORTFOLIO_OWNER.availability}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
