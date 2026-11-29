import { site, socials } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-32 h-64 bg-accent/10 blur-[100px]"
          />

          <p
            data-reveal
            className="relative text-xs font-semibold uppercase tracking-[0.24em] text-accent"
          >
            04 / Contact
          </p>
          <h2
            data-reveal="1"
            className="relative mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            {site.contact.heading}
          </h2>
          <p
            data-reveal="2"
            className="relative mx-auto mt-5 max-w-xl text-base leading-7 text-white/60"
          >
            {site.contact.description}
          </p>

          <a
            href={`mailto:${site.email}`}
            data-reveal="1"
            className="relative mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-[#080a0f] transition hover:brightness-110 active:scale-[0.98]"
          >
            {site.email} <span aria-hidden="true">↗</span>
          </a>

          <div
            data-reveal="2"
            className="relative mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3"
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
      </div>
    </section>
  );
}
