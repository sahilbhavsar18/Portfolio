import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EXPERIENCES, LEADERSHIP_HIGHLIGHTS } from '../../data/portfolio';
import { resolveActiveTimelineIndex } from '../../lib/portfolio';
import { ScrollReveal } from '../ui/scroll-reveal';

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const ratiosRef = useRef<number[]>(EXPERIENCES.map(() => 0));
  const activeIndexRef = useRef<number>(-1);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const elements = itemRefs.current;
    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const indexAttr = entry.target.getAttribute('data-exp-index');
          if (indexAttr === null) continue;
          const idx = Number(indexAttr);
          if (!Number.isNaN(idx)) {
            ratiosRef.current[idx] = entry.isIntersecting ? entry.intersectionRatio : 0;
          }
        }

        const nextActive = resolveActiveTimelineIndex(
          ratiosRef.current,
          activeIndexRef.current
        );

        if (nextActive !== activeIndexRef.current) {
          activeIndexRef.current = nextActive;
          setActiveIndex(nextActive);
        }
      },
      {
        rootMargin: '-32% 0px -42% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                Experience
              </h2>
              <p className="text-sm text-[#737373]">
                Software engineering experience at AllianceTek Inc. and verified internship
                contributions.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <ol className="relative space-y-6">
                {EXPERIENCES.map((exp, index) => {
                  const isActive = activeIndex === index;
                  const isCompleted = activeIndex > index;
                  const hasNext = index < EXPERIENCES.length - 1;

                  return (
                    <li
                      key={exp.id}
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      data-exp-index={index}
                      data-timeline-active={isActive ? 'true' : 'false'}
                      aria-current={isActive ? 'step' : undefined}
                      className="relative pl-8 sm:pl-10"
                    >
                      {hasNext ? (
                        <div
                          aria-hidden="true"
                          className="absolute left-[5px] top-4 -bottom-6 w-[1.5px] bg-[#E5E5E5] overflow-hidden"
                        >
                          <motion.div
                            className="h-full w-full origin-top bg-[#171717]"
                            initial={false}
                            animate={{ scaleY: isCompleted ? 1 : 0 }}
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { duration: 0.42, ease: [0.16, 1, 0.3, 1] }
                            }
                          />
                        </div>
                      ) : null}

                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          scale: isActive && !shouldReduceMotion ? 1.25 : 1,
                          backgroundColor: isActive || isCompleted ? '#171717' : '#FFFFFF',
                          borderColor: isActive || isCompleted ? '#171717' : '#D4D4D4',
                          boxShadow: isActive
                            ? '0 0 0 4px rgba(23, 23, 23, 0.1)'
                            : '0 0 0 0px rgba(23, 23, 23, 0)',
                        }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
                        }
                        className="absolute left-0 top-1.5 z-10 flex h-3 w-3 items-center justify-center rounded-full border-[1.5px]"
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            opacity: isActive ? 1 : 0,
                            scale: isActive ? 1 : 0.4,
                          }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                          }
                          className="h-1 w-1 rounded-full bg-[#FFFFFF]"
                        />
                      </motion.span>

                      <div
                        className={`rounded-[12px] border p-6 transition-colors duration-200 ${
                          isActive
                            ? 'border-[#171717]/35 bg-[#FFFFFF]'
                            : 'border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#D4D4D4]'
                        }`}
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <div>
                            <h3 className="text-lg font-semibold tracking-tight text-[#171717]">
                              {exp.position}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-[#404040]">
                              {exp.company} · {exp.location}
                            </p>
                          </div>
                          <span className="font-mono text-xs text-[#737373] tabular-nums sm:whitespace-nowrap">
                            {exp.duration}
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#404040] sm:text-[15px]">
                          {exp.description}
                        </p>

                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#404040]">
                          {exp.responsibilities.map((item) => (
                            <li key={item} className="flex items-start">
                              <span
                                aria-hidden="true"
                                className="mr-3 mt-2 h-1 w-1 rounded-full bg-[#171717] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <p className="mt-4 border-t border-[#E5E5E5] pt-3 font-mono text-xs leading-relaxed text-[#737373]">
                          {exp.technologies.join(' · ')}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="rounded-[12px] border border-[#E5E5E5] bg-[#F5F5F5] p-6 space-y-3">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#737373]">
                  Leadership &amp; Team Collaboration
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-[#404040]">
                  {LEADERSHIP_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start">
                      <span
                        aria-hidden="true"
                        className="mr-3 mt-2 h-1 w-1 rounded-full bg-[#171717] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
