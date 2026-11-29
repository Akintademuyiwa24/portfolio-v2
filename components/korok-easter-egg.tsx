"use client";

import { useEffect, useRef, useState } from "react";
import { Korok } from "@/components/korok-seeds";

type DroppedSeed = {
  id: number;
  x: number;
  y: number;
  rotate: number;
};

/** Press K anywhere to drop a little Korok into the viewport. */
export function KorokEasterEgg() {
  const [seeds, setSeeds] = useState<DroppedSeed[]>([]);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const activeTimers = timers.current;

    const onKey = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== "k" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }

      const id = Date.now() + Math.random();
      setSeeds((current) => [
        ...current,
        {
          id,
          x: 12 + Math.random() * 76,
          y: 18 + Math.random() * 64,
          rotate: -25 + Math.random() * 50,
        },
      ]);

      const timer = setTimeout(() => {
        setSeeds((current) => current.filter((seed) => seed.id !== id));
        activeTimers.delete(timer);
      }, 2600);
      activeTimers.add(timer);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      activeTimers.forEach(clearTimeout);
      activeTimers.clear();
    };
  }, []);

  return (
    <>
      <span className="sr-only" role="status">
        {seeds.length > 0 ? "Yahaha! You found a Korok!" : ""}
      </span>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      >
        {seeds.map((seed) => (
          <span
            key={seed.id}
            className="korok-drop absolute"
            style={{
              left: `${seed.x}%`,
              top: `${seed.y}%`,
              ["--korok-rotate" as string]: `${seed.rotate}deg`,
            }}
          >
            <Korok />
          </span>
        ))}
      </div>
    </>
  );
}
