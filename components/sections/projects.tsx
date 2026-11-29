import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-b border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="02 / Work"
            title="Selected projects."
            description="A few things I've designed and built recently."
          />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              data-reveal={String((index % 3) + 1)}
              className="h-full"
            >
              <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.04]">
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-white/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {project.year && (
                  <span className="text-xs text-white/35">{project.year}</span>
                )}
              </div>

              <h3 className="mt-8 text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-white/55">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-5 border-t border-white/5 pt-5 text-sm">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-white/70 transition-colors hover:text-accent"
                  >
                    Live <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-white/70 transition-colors hover:text-accent"
                  >
                    Source <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
