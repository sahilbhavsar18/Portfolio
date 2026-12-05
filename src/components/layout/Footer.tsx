import { ArrowUp } from 'lucide-react';
import { CONTACT_CHANNELS, PORTFOLIO_OWNER } from '../../data/portfolio';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E5E5] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#171717]">{PORTFOLIO_OWNER.name}.</p>
          <p className="text-xs text-[#737373] tabular-nums">
            © {currentYear} {PORTFOLIO_OWNER.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#737373]">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target={channel.isExternal ? '_blank' : undefined}
              rel={channel.isExternal ? 'noopener noreferrer' : undefined}
              className="whitespace-nowrap transition-colors hover:text-[#171717] hover:underline underline-offset-4"
            >
              {channel.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 font-medium text-[#171717] transition-colors hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
