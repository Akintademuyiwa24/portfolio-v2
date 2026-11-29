import Image from "next/image";
import { site, socials } from "@/lib/content";

export function Hero() {
  const { hero } = site;

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/5">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-32">
        <div>
          <div
            style={{ animationDelay: "40ms" }}
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-4 py-1.5 text-xs font-medium text-accent"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {site.availability}
          </div>

          <h1
            style={{ animationDelay: "120ms" }}
            className="animate-rise mt-8 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="block">{hero.lineOne}</span>
            <span className="block bg-gradient-to-r from-accent via-emerald-200 to-sky-300 bg-clip-text text-transparent">
              {hero.lineTwo}
            </span>
            <span className="block">{hero.lineThree}</span>
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="animate-rise mt-6 max-w-xl text-lg leading-8 text-white/60"
          >
            {hero.summary}
          </p>

          <div
            style={{ animationDelay: "280ms" }}
            className="animate-rise mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-[#080a0f] transition hover:brightness-110 active:scale-[0.98]"
            >
              View projects <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-accent/50 hover:text-accent active:scale-[0.98]"
            >
              Get in touch
            </a>
          </div>

          <div
            style={{ animationDelay: "360ms" }}
            className="animate-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <ProfileCard />
      </div>
    </section>
  );
}

function ProfileCard() {
  return (
    <div
      style={{ animationDelay: "240ms" }}
      className="animate-rise relative mx-auto w-full max-w-sm"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/15 via-transparent to-sky-400/10 blur-2xl"
      />
      <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4 text-[0.65rem] uppercase tracking-[0.18em] text-white/40">
          <span>Profile</span>
          <span>{site.location}</span>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <Image
            src="/profile.jpg"
            alt={site.name}
            width={64}
            height={64}
            priority
            className="size-16 shrink-0 rounded-2xl object-cover ring-2 ring-accent/30 grayscale transition duration-500 hover:grayscale-0"
          />
          <div>
            <p className="text-lg font-semibold text-white">{site.name}</p>
            <p className="text-sm text-white/50">{site.role}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <InfoTile label="Currently" value={site.hero.card.currently} />
          <InfoTile label="Focus" value={site.hero.card.focus} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {site.hero.card.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 font-mono text-xs text-white/60"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
      <p className="text-[0.65rem] uppercase tracking-[0.16em] text-white/35">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
    </div>
  );
}
