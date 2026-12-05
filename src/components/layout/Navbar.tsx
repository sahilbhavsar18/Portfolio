import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { NAV_LINKS, PORTFOLIO_OWNER } from '../../data/portfolio';
import { Button } from '../ui/button';

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenResume: () => void;
}

export function Navbar({
  activeSection,
  onNavigateSection,
  onOpenResume,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleLinkClick('home');
          }}
          className="text-lg font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
          aria-label="Sahil Bhavsar Home"
        >
          {PORTFOLIO_OWNER.brandMark}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(item.sectionId);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 hover:text-[#171717] whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#171717]' : 'text-[#737373]'
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#171717]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Button
            size="sm"
            onClick={onOpenResume}
            className="hidden sm:inline-flex"
            aria-label="Open resume PDF preview and download"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] transition-colors hover:bg-[#F5F5F5] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-[#E5E5E5] bg-[#FFFFFF] px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(item.sectionId);
                  }}
                  className={`flex min-h-[44px] items-center rounded-[8px] px-3 text-sm transition-colors hover:bg-[#F5F5F5] ${
                    isActive
                      ? 'bg-[#F5F5F5] font-semibold text-[#171717]'
                      : 'font-medium text-[#404040]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E5E5E5]">
              <Button
                className="w-full min-h-[44px]"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
