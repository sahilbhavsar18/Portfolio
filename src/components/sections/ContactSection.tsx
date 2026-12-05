import { ArrowUpRight, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CHANNELS, PORTFOLIO_OWNER } from '../../data/portfolio';
import { ScrollReveal } from '../ui/scroll-reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="rounded-[12px] border border-[#E5E5E5] bg-[#F5F5F5] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs text-[#737373]">
                  Contact · {PORTFOLIO_OWNER.availability}
                </p>
                <h2 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#171717]">
                  {PORTFOLIO_OWNER.contactHeadline}
                </h2>
                <p className="max-w-[54ch] text-sm leading-relaxed text-[#404040] sm:text-base">
                  {PORTFOLIO_OWNER.contactDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={PORTFOLIO_OWNER.resumePdfSrc}
                    download="Sahil_Bhavsar_Resume.pdf"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[#171717] bg-[#171717] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#2E2E2E]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </a>
                  <a
                    href={PORTFOLIO_OWNER.resumePdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[#E5E5E5] bg-[#FFFFFF] px-6 py-2.5 text-sm font-medium text-[#171717] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#EBEBEB]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon =
                    channel.id === 'github'
                      ? Github
                      : channel.id === 'linkedin'
                        ? Linkedin
                        : Mail;
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.isExternal ? '_blank' : undefined}
                      rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 rounded-[8px] border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3.5 transition-colors duration-150 hover:border-[#171717]/40"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#171717]">
                            {channel.label}
                          </p>
                          <p className="text-xs text-[#737373] truncate">
                            {channel.displayValue}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#737373] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171717]"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
