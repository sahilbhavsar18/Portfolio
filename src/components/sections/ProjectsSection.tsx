import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECTS, type ProjectCategory } from '../../data/portfolio';
import { filterProjectsByCategory } from '../../lib/portfolio';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { ScrollReveal } from '../ui/scroll-reveal';

interface ProjectsSectionProps {
  onSelectProject: (slug: string) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Professional',
  'Personal',
  'Academic',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const shouldReduceMotion = useReducedMotion();
  const visibleProjects = filterProjectsByCategory(PROJECTS, category);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#E5E5E5] bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 space-y-10">
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-[#171717] sm:text-3xl">
                Featured Projects
              </h2>
              <p className="max-w-[56ch] text-sm leading-relaxed text-[#737373] sm:text-base">
                Enterprise modules, .NET software builds, and academic projects across
                backend engineering, Django, and machine learning.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by classification"
              className="flex flex-wrap items-center gap-1 rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F5] p-1 self-start lg:self-auto lg:flex-nowrap lg:shrink-0"
            >
              {PROJECT_CATEGORIES.map((tab) => {
                const selected = category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(tab)}
                    className={`rounded-[7px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[#FFFFFF] text-[#171717] shadow-xs'
                        : 'text-[#737373] hover:text-[#171717]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const isProfessional = project.category === 'Professional';
            const isPersonal = project.category === 'Personal';

            return (
              <motion.div
                key={`${category}-${project.slug}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.44,
                        delay: index * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                className="flex"
              >
                <Card
                  className={`flex w-full flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717]/40 hover:bg-[#FAFAFA] ${
                    isProfessional ? 'border-[#171717]/25' : ''
                  }`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span
                        className={
                          isProfessional
                            ? 'font-medium text-[#171717]'
                            : isPersonal
                              ? 'text-[#404040]'
                              : 'text-[#737373]'
                        }
                      >
                        {project.categoryLabel}
                      </span>
                    </div>
                    <CardTitle className="pt-1 text-xl">{project.title}</CardTitle>
                    <p className="text-xs text-[#737373]">{project.subtitle}</p>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <p className="text-sm leading-relaxed text-[#404040]">
                        {project.shortDescription}
                      </p>

                      <ul className="space-y-1.5 text-xs text-[#737373]">
                        {project.highlights.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start">
                            <span
                              aria-hidden="true"
                              className="mr-2 mt-1.5 h-1 w-1 rounded-full bg-[#171717] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="border-t border-[#E5E5E5] pt-3 font-mono text-xs leading-relaxed text-[#737373] md:min-h-[3.25rem]">
                      {project.stack.join(' · ')}
                    </p>
                  </CardContent>

                  <CardFooter className="mt-auto flex items-center justify-between gap-3 border-t border-[#E5E5E5] pt-4 pb-6">
                    <Button
                      size="sm"
                      onClick={() => onSelectProject(project.slug)}
                      aria-label={`View details for ${project.title}`}
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>

                    <span className="font-mono text-[11px] text-[#737373] truncate">
                      {project.deploymentStatus.includes('Internal')
                        ? 'Internal module'
                        : project.category}
                    </span>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
