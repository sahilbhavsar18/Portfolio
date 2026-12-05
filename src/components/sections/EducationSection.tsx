import { EDUCATION } from '../../data/portfolio';
import { ScrollReveal } from '../ui/scroll-reveal';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                Education
              </h2>
              <p className="text-sm text-[#737373]">
                Academic background in computer applications, software engineering, and machine
                learning coursework.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative border-l border-[#E5E5E5] pl-6 sm:pl-8 space-y-6">
                {EDUCATION.map((edu, index) => (
                  <li key={`${edu.degree}-${edu.institution}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] sm:-left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#171717] bg-[#FFFFFF]"
                    />

                    <ScrollReveal delay={index * 0.08} yOffset={12}>
                      <div className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h3 className="text-base font-semibold text-[#171717] sm:text-lg">
                              {edu.degree}
                            </h3>
                            <p className="mt-0.5 text-sm text-[#737373]">{edu.institution}</p>
                          </div>
                          <span className="font-mono text-xs text-[#737373] tabular-nums sm:whitespace-nowrap">
                            {edu.duration}
                          </span>
                        </div>
                        {edu.details ? (
                          <p className="mt-3 border-t border-[#E5E5E5] pt-3 text-xs leading-relaxed text-[#404040]">
                            {edu.details}
                          </p>
                        ) : null}
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
