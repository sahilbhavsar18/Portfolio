import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS, type SkillCategoryId } from '../../data/portfolio';
import { filterSkillGroups } from '../../lib/portfolio';
import { ScrollReveal } from '../ui/scroll-reveal';

const SKILL_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'database', label: 'Database' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'additional', label: 'Additional' },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const shouldReduceMotion = useReducedMotion();
  const visibleGroups = filterSkillGroups(SKILL_GROUPS, activeCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 space-y-10">
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                Technical Skills
              </h2>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[#737373] sm:text-base">
                Prioritized around .NET backend engineering and software architecture,
                complemented by relational databases, frontend frameworks, and Python/ML tooling.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap items-center gap-1 rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F5] p-1 self-start lg:self-auto lg:flex-nowrap lg:shrink-0"
            >
              {SKILL_TABS.map((tab) => {
                const selected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-[7px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[#FFFFFF] text-[#171717] shadow-xs'
                        : 'text-[#737373] hover:text-[#171717]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, index) => {
            const isPrimary = group.priority === 'primary';
            const isArchitectureWide =
              activeCategory === 'all' && group.id === 'architecture';
            const isAdditionalWide =
              activeCategory === 'all' && group.id === 'additional';

            return (
              <motion.div
                key={`${activeCategory}-${group.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.42,
                        delay: index * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                className={`flex flex-col justify-between rounded-[12px] border p-6 transition-colors duration-150 ${
                  isPrimary
                    ? 'border-[#171717]/25 bg-[#F5F5F5]/65 hover:border-[#171717]/40'
                    : 'border-[#E5E5E5] bg-[#FFFFFF] hover:border-[#D4D4D4]'
                } ${
                  isArchitectureWide
                    ? 'md:col-span-2 lg:col-span-2'
                    : isAdditionalWide
                      ? 'md:col-span-2 lg:col-span-3'
                      : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-3">
                    <div className="space-y-1">
                      {isPrimary ? (
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                          Core Specialization
                        </p>
                      ) : null}
                      <h3 className="text-base font-semibold text-[#171717]">
                        {group.label}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#737373] tabular-nums">
                      {group.items.length}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#737373]">
                    {group.summary}
                  </p>

                  <ul
                    className={`mt-4 grid gap-x-6 gap-y-2.5 ${
                      isAdditionalWide
                        ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                        : isArchitectureWide
                          ? 'grid-cols-2 sm:grid-cols-3'
                          : 'grid-cols-1 sm:grid-cols-2'
                    }`}
                  >
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className={`text-sm ${
                          isPrimary ? 'font-medium text-[#171717]' : 'text-[#404040]'
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
