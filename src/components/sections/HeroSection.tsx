import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CHANNELS, PORTFOLIO_OWNER } from '../../data/portfolio';
import { Button } from '../ui/button';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
}

export function HeroSection({ onExploreProjects, onGetInTouch }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      className="mx-auto max-w-[1160px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono text-xs tracking-wide text-[#737373]">
            {PORTFOLIO_OWNER.statusText}
          </p>

          <div className="space-y-3">
            <p className="text-base font-medium text-[#171717] sm:text-lg">
              {PORTFOLIO_OWNER.heroHeading}
            </p>
            <h1 className="max-w-[20ch] text-[clamp(2.15rem,4.1vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#171717]">
              {PORTFOLIO_OWNER.heroHeadline}
            </h1>
          </div>

          <p className="max-w-[58ch] text-base leading-[1.65] text-[#737373] sm:text-[17px]">
            {PORTFOLIO_OWNER.heroDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" className="px-4 sm:px-6" onClick={onExploreProjects}>
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline" className="px-4 sm:px-6" onClick={onGetInTouch}>
              <span>Get in Touch</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div
            aria-label="Social and contact links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs font-medium text-[#737373]"
          >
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
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#737373] transition-colors duration-150 hover:text-[#171717] hover:underline underline-offset-4"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{channel.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="mx-auto w-full max-w-[380px] lg:ml-auto lg:mr-0">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-[#E5E5E5] bg-[#F5F5F5]">
              {!imageFailed ? (
                <img
                  src={PORTFOLIO_OWNER.portraitSrc}
                  alt="Sahil Bhavsar — Junior Software Engineer portrait"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="text-lg font-semibold text-[#171717]">
                    {PORTFOLIO_OWNER.name}
                  </span>
                  <span className="mt-1 font-mono text-xs text-[#737373]">
                    {PORTFOLIO_OWNER.role}
                  </span>
                </div>
              )}
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
