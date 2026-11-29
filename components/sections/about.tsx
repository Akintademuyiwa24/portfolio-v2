import { KorokSeeds } from "@/components/korok-seeds";
import { site } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div data-reveal className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            01 / About
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
            A bit about me.
          </h2>
          <span className="ml-1 h-px flex-1 bg-white/10 sm:ml-4" aria-hidden />
        </div>

        <div
          data-reveal="1"
          className="relative mt-12 max-w-3xl pl-6 sm:pl-8 lg:mt-14"
        >
          <span
            aria-hidden
            className="about-line absolute left-0 top-1 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-accent/70 via-accent/20 to-transparent"
          />
          <span
            aria-hidden
            className="about-float absolute -left-[3px] top-1 size-1.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(199,242,90,0.45)]"
          />

          <div className="space-y-6">
            {site.about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 40)}
                className={
                  index === 0
                    ? "text-xl leading-relaxed text-white/75 sm:text-2xl"
                    : "text-base leading-8 text-white/55 sm:text-lg sm:leading-9"
                }
              >
                {paragraph}
              </p>
            ))}

            <p className="text-base leading-8 text-white/55 sm:text-lg sm:leading-9">
              {site.about.spareTime.lead}
              <KorokSeeds>{site.about.spareTime.seeds}</KorokSeeds>.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2 pl-6 sm:pl-8">
          {site.about.principles.map((principle, index) => (
            <span
              key={principle.title}
              data-reveal={String((index % 3) + 1)}
              className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-white/50 transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {principle.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
