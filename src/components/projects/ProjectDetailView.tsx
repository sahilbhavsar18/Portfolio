import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { getAdjacentProjects } from '../../lib/portfolio';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

interface ProjectDetailViewProps {
  project: ProjectItem;
  onBackToProjects: () => void;
  onSelectProject: (slug: string) => void;
}

export function ProjectDetailView({
  project,
  onBackToProjects,
  onSelectProject,
}: ProjectDetailViewProps) {
  const { previous, next } = getAdjacentProjects(PROJECTS, project.slug);

  return (
    <article className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-8">
        <Button variant="outline" size="default" onClick={onBackToProjects}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono text-xs text-[#737373]">
            {project.categoryLabel} · {project.subtitle}
          </p>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#171717]">
            {project.title}
          </h1>
          <p className="max-w-[64ch] text-base leading-[1.65] text-[#404040] sm:text-[17px]">
            {project.overview}
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[12px] border border-[#E5E5E5] bg-[#F5F5F5] p-6 space-y-4">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#737373]">
              Project Metadata
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#737373]">Classification</dt>
                <dd className="mt-1 text-xs font-medium text-[#171717]">
                  {project.categoryLabel}
                </dd>
              </div>
              <Separator />
              <div>
                <dt className="text-xs text-[#737373]">Scope</dt>
                <dd className="mt-1 text-xs text-[#171717]">{project.subtitle}</dd>
              </div>
              <Separator />
              <div>
                <dt className="text-xs text-[#737373]">Status</dt>
                <dd className="mt-1 text-xs text-[#171717]">{project.deploymentStatus}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Problem Statement
            </h2>
            <p className="text-sm leading-relaxed text-[#404040]">
              {project.problemStatement}
            </p>
          </section>

          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Objectives
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#404040]">
              {project.objectives.map((item) => (
                <li key={item} className="flex items-start">
                  <span
                    aria-hidden="true"
                    className="mr-3 mt-2 h-1.5 w-1.5 rounded-full bg-[#737373] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Key Features
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#404040]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start">
                  <span
                    aria-hidden="true"
                    className="mr-3 mt-2 h-1.5 w-1.5 rounded-full bg-[#171717] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Architecture &amp; Design Decisions
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#404040]">
              {project.architectureNotes.map((note) => (
                <li key={note} className="flex items-start">
                  <span
                    aria-hidden="true"
                    className="mr-3 mt-2 h-1.5 w-1.5 rounded-full bg-[#171717] shrink-0"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Database &amp; Storage Design
            </h2>
            <p className="text-sm leading-relaxed text-[#404040]">
              {project.databaseDesign}
            </p>
          </section>

          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Engineering Challenges
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#404040]">
              {project.engineeringChallenges.map((challenge) => (
                <li key={challenge} className="flex items-start">
                  <span
                    aria-hidden="true"
                    className="mr-3 mt-2 h-1.5 w-1.5 rounded-full bg-[#737373] shrink-0"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[12px] border border-[#E5E5E5] bg-[#F5F5F5] p-6 space-y-3">
            <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
              Technology Stack
            </h2>
            <p className="font-mono text-xs leading-relaxed text-[#171717]">
              {project.stack.join(' · ')}
            </p>
          </section>
        </div>
      </div>

      <nav
        aria-label="Project pagination"
        className="mt-14 grid grid-cols-1 gap-3 border-t border-[#E5E5E5] pt-8 md:grid-cols-3 md:items-center"
      >
        <div className="flex md:justify-start">
          {previous ? (
            <Button
              variant="outline"
              size="default"
              className="w-full md:w-auto max-w-full"
              onClick={() => onSelectProject(previous.slug)}
              aria-label={`Previous project: ${previous.title}`}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{previous.title}</span>
            </Button>
          ) : (
            <span className="text-xs text-[#737373]">First project</span>
          )}
        </div>

        <div className="flex justify-center">
          <Button
            variant="default"
            size="default"
            className="w-full md:w-auto"
            onClick={onBackToProjects}
          >
            <span>Back to Projects</span>
          </Button>
        </div>

        <div className="flex md:justify-end">
          {next ? (
            <Button
              variant="outline"
              size="default"
              className="w-full md:w-auto max-w-full"
              onClick={() => onSelectProject(next.slug)}
              aria-label={`Next project: ${next.title}`}
            >
              <span className="truncate">{next.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          ) : (
            <span className="text-xs text-[#737373]">Last project</span>
          )}
        </div>
      </nav>
    </article>
  );
}
