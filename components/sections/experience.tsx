"use client";

import { useState, type KeyboardEvent } from "react";
import { experience } from "@/lib/content";

export function Experience() {
  const [active, setActive] = useState(0);
  const job = experience[active];

  if (!job) return null;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % experience.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + experience.length) % experience.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = experience.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActive(next);
    document.getElementById(`tab-${next}`)?.focus();
  }

  return (
    <section id="experience" className="scroll-mt-24 border-b border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div data-reveal className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            03 / Experience
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            Where I&apos;ve Worked
          </h2>
          <span className="ml-1 h-px flex-1 bg-white/10 sm:ml-4" aria-hidden />
        </div>

        <div className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-[minmax(0,210px)_1fr] sm:gap-12">
          <div
            data-reveal="1"
            role="tablist"
            aria-label="Work experience"
            className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-col sm:gap-1 sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {experience.map((item, index) => {
              const isActive = index === active;

              return (
                <button
                  key={item.company}
                  id={`tab-${index}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls="experience-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={[
                    "shrink-0 rounded-lg border-b-2 px-4 py-3 text-left font-mono text-xs transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.98] sm:w-full sm:border-b-0 sm:border-l-2 sm:px-5 sm:text-[13px]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
                    isActive
                      ? "border-accent bg-accent/[0.07] text-accent"
                      : "border-white/10 text-white/45 hover:bg-accent/[0.07] hover:text-accent",
                  ].join(" ")}
                >
                  {item.company}
                </button>
              );
            })}
          </div>

          <div
            key={active}
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            tabIndex={0}
            className="animate-panel-in min-w-0 focus-visible:outline-none sm:min-h-[320px]"
          >
            <h3 className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
              <span>{job.role}</span>
              <span className="text-accent">
                {" @ "}
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </span>
            </h3>

            <p className="mt-2 font-mono text-xs text-white/45 sm:text-[13px]">
              {job.period}
            </p>

            <div className="mt-5 h-px w-full bg-white/10" aria-hidden />

            <ul className="mt-5 space-y-4">
              {job.points.map((point) => (
                <li
                  key={point}
                  className="relative pl-6 text-[15px] leading-7 text-white/60 sm:text-base"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 10 12"
                    className="absolute left-0 top-[0.45em] size-3 fill-none stroke-accent"
                    strokeWidth="1.2"
                  >
                    <path d="M1 1l8 5-8 5z" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>

            {job.tools && job.tools.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                {job.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/55"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
