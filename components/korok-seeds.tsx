import type { ReactNode } from "react";

type KorokSeedsProps = {
  /** Optional: path to your own image/gif in /public (e.g. "/korok.gif"). Falls back to the built-in SVG. */
  src?: string;
  children?: ReactNode;
};

export function Korok() {
  return (
    <svg viewBox="0 0 64 72" aria-hidden className="h-16 w-14 overflow-visible">
      <g className="korok-bob">
        {/* arms */}
        <path
          d="M22 46 L10 40 M42 46 L54 40"
          stroke="#7a5230"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* twig body */}
        <rect x="24" y="40" width="16" height="22" rx="7" fill="#8a5d34" />
        {/* legs */}
        <path
          d="M28 60 L26 68 M36 60 L38 68"
          stroke="#7a5230"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* leaf mask */}
        <path
          d="M32 4 C50 8 56 26 50 42 C38 46 22 44 14 36 C10 20 18 6 32 4Z"
          fill="#9bd36a"
        />
        <path
          d="M32 6 C30 18 30 30 32 42"
          stroke="#6fae45"
          strokeWidth="1.5"
          fill="none"
        />
        {/* face */}
        <circle cx="24" cy="26" r="3" fill="#2b2118" />
        <circle cx="40" cy="26" r="3" fill="#2b2118" />
        <ellipse cx="32" cy="34" rx="3" ry="3.6" fill="#2b2118" />
      </g>
    </svg>
  );
}

export function KorokSeeds({ src, children = "Korok seeds" }: KorokSeedsProps) {
  return (
    <span
      tabIndex={0}
      className="group relative inline-block cursor-help rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {/* Rainbow gradient text */}
      <span className="bg-[linear-gradient(90deg,#f87171,#fb923c_20%,#facc15_35%,#4ade80_55%,#38bdf8_75%,#a78bfa)] bg-clip-text text-transparent">
        {children}
      </span>

      {/* Popup (decorative) */}
      <span
        aria-hidden
        className={[
          "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 flex -translate-x-1/2 flex-col items-center",
          "origin-bottom translate-y-2 scale-75 opacity-0",
          "transition duration-300 ease-out motion-reduce:transition-none",
          "group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
          "group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100",
        ].join(" ")}
      >
        <span className="mb-1 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-800 shadow-lg">
          Yahaha! You found me!
        </span>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" className="h-16 w-auto" />
        ) : (
          <Korok />
        )}
      </span>
    </span>
  );
}
