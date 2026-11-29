"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { KorokSeeds } from "@/components/korok-seeds";
import { site } from "@/lib/content";

type PastSite = {
  label: string;
  href: string;
  image?: string;
  note?: string;
};

const pastSites: PastSite[] = [
  {
    label: "Portfolio v1",
    href: "https://olumuyiwaakintade.netlify.app",
    image: "/versions/v1.png",
    note: "React + Tailwind",
  },
  {
    label: "First portfolio",
    href: "https://portf-app.netlify.app",
    image: "/versions/first-portfolio.png",
    note: "My very first site",
  },
];

function Tardis({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 64" aria-hidden className={className}>
      {/* lamp */}
      <rect x="18" y="1" width="4" height="5" rx="1" fill="#7cc4ff" />
      {/* roof */}
      <rect x="9" y="6" width="22" height="4" fill="#0b3d78" />
      <rect x="7" y="10" width="26" height="4" fill="#0f4c93" />
      {/* sign */}
      <rect x="9" y="15" width="22" height="5" fill="#0b3d78" />
      {/* body */}
      <rect x="8" y="20" width="24" height="42" fill="#12599f" />
      {/* windows */}
      {[11, 21].map((x) =>
        [24, 31].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="8"
            height="5"
            fill="#cfe9ff"
            opacity="0.9"
          />
        )),
      )}
      {/* lower panels */}
      <rect x="11" y="40" width="8" height="18" fill="#0f4c93" />
      <rect x="21" y="40" width="8" height="18" fill="#0f4c93" />
      {/* base */}
      <rect x="6" y="62" width="28" height="2" fill="#0b3d78" />
    </svg>
  );
}

export function TimeMachine() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Escape to close, lock page scroll, keep focus inside while open.
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      {/* Trigger sits inside the relative footer wrapper. */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={() => {
          document.body.dataset.cursor = "tardis";
        }}
        onPointerLeave={() => {
          delete document.body.dataset.cursor;
        }}
        onFocus={() => {
          document.body.dataset.cursor = "tardis";
        }}
        onBlur={() => {
          delete document.body.dataset.cursor;
        }}
        aria-label="Looking for a different site? Go back in time"
        aria-controls="site-time-machine"
        aria-expanded={open}
        tabIndex={open ? -1 : 0}
        className="tardis-trigger absolute bottom-6 right-6 opacity-60 transition duration-300 hover:-translate-y-1 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <Tardis className="tardis-spin h-14 w-9 drop-shadow-[0_0_8px_rgba(56,140,255,0.45)]" />
      </button>

      {/* Overlay */}
      <div
        ref={dialogRef}
        id="site-time-machine"
        role="dialog"
        aria-modal="true"
        aria-label="Previous versions of this site"
        aria-hidden={!open}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        className={[
          "fixed inset-0 z-50 flex items-center justify-center bg-[#0a192f]/70 backdrop-blur-md",
          "transition-[opacity,visibility] duration-500",
          open ? "visible opacity-100" : "invisible opacity-0",
        ].join(" ")}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          tabIndex={open ? 0 : -1}
          className="absolute right-6 top-6 rounded-full p-2 text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-7 fill-none stroke-current"
            strokeWidth="1.5"
          >
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>

        {/* Orb */}
        <div
          className={[
            "relative grid aspect-square w-[min(92vw,86vh,760px)] place-items-center",
            "transition-transform duration-700 ease-out motion-reduce:transition-none",
            open ? "scale-100" : "scale-75",
          ].join(" ")}
        >
          {/* Swirling shells: irregular blobs rotating at different speeds */}
          <span
            aria-hidden
            className="absolute inset-0 rounded-[48%_52%_46%_54%] bg-[linear-gradient(135deg,#a855f7,#6366f1_35%,#22d3ee_75%,#fff)] opacity-90 blur-[2px] animate-[spin_38s_linear_infinite] motion-reduce:animate-none"
          />
          <span
            aria-hidden
            className="absolute inset-[3%] rounded-[53%_47%_55%_45%] bg-[linear-gradient(200deg,#c4b5fd,#60a5fa_40%,#67e8f9_80%,#fff)] opacity-80 animate-[spin_26s_linear_infinite] [animation-direction:reverse] motion-reduce:animate-none"
          />
          <span
            aria-hidden
            className="absolute inset-[6%] rounded-[46%_54%_50%_50%] bg-[linear-gradient(60deg,#818cf8,#38bdf8_45%,#a5f3fc_85%,#fff)] opacity-80 animate-[spin_32s_linear_infinite] motion-reduce:animate-none"
          />
          <span
            aria-hidden
            className="absolute inset-[9%] rounded-[50%_50%_52%_48%] bg-[linear-gradient(300deg,#93c5fd,#22d3ee_55%,#fff)] opacity-70 animate-[spin_22s_linear_infinite] [animation-direction:reverse] motion-reduce:animate-none"
          />
          {/* Bright core + soft outer glow */}
          <span
            aria-hidden
            className="absolute inset-[13%] rounded-full bg-[radial-gradient(circle,#fff_35%,#d9f6ff_60%,#7be7ff_100%)] shadow-[0_0_80px_30px_rgba(255,255,255,0.55)]"
          />

          {/* Content */}
          <div className="relative z-10 flex w-[72%] flex-col items-center text-center">
            <h2 className="text-[clamp(1.25rem,3.4vw,2rem)] font-extrabold italic leading-tight text-slate-800">
              Looking for a different site? Go back in time…
            </h2>

            <ul className="mt-8 flex w-full flex-wrap justify-center gap-5">
              {pastSites.map((version) => (
                <li key={version.label} className="w-40 sm:w-52">
                  <a
                    href={version.href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={open ? 0 : -1}
                    className="group block overflow-hidden rounded-md border-2 border-slate-300/80 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-200 to-slate-400">
                      {version.image ? (
                        <Image
                          src={version.image}
                          alt={`Screenshot of ${version.label}`}
                          fill
                          sizes="(max-width: 640px) 160px, 208px"
                          className="object-cover object-top transition duration-500 group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      ) : (
                        <span className="grid h-full place-items-center px-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-600">
                          {version.note ?? "Preview soon"}
                        </span>
                      )}
                    </span>
                    <span className="flex items-center justify-between gap-2 px-3 py-2 text-xs font-semibold text-slate-700">
                      {version.label}
                      <svg
                        aria-hidden
                        viewBox="0 0 16 16"
                        className="size-3 fill-none stroke-current transition-transform group-hover:translate-x-0.5"
                        strokeWidth="1.5"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

// A stable server snapshot keeps prerendered HTML deterministic; the real
// year is read in the browser after hydration.
const subscribeToYear = () => () => {};
const getServerYear = () => 2026;
const getClientYear = () => new Date().getFullYear();

export function SiteFooter() {
  const year = useSyncExternalStore(
    subscribeToYear,
    getClientYear,
    getServerYear,
  );

  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 pr-20 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pr-28">
        <p>
          © {year} {site.name}. Built with Next.js.{" "}
          <span aria-hidden>·</span>{" "}
          <KorokSeeds>Korok seeds</KorokSeeds>
        </p>
        <a href="#top" className="transition-colors hover:text-white">
          Back to top ↑
        </a>
      </div>
      <TimeMachine />
    </footer>
  );
}
