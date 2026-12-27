"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/*
 * room-panels.jpg and room-marble.jpg are P32 and P33, scaled and cropped so that
 * only the back wall differs. Replace them as a pair.
 */
const SIZES = "(max-width: 1023px) 100vw, 66vw";

/** Wall panels, cut along the brass lines: left and right edge in %, and install order. */
const PANELS = [
  { left: 25.6, right: 36.3, order: 3 },
  { left: 36.3, right: 40.6, order: 1 },
  { left: 40.6, right: 50.3, order: 0 },
  { left: 50.3, right: 60.1, order: 0 },
  { left: 60.1, right: 65.7, order: 1 },
  { left: 65.7, right: 79, order: 3 },
];

const WALLS = [
  { id: "panels", name: "Fluted panels" },
  { id: "marble", name: "Marble and brass" },
] as const;

type Wall = (typeof WALLS)[number]["id"];

export default function About() {
  const roomRef = useRef<HTMLDivElement>(null);
  const chosen = useRef(false); // Once someone picks a wall, leave it alone.
  const [wall, setWall] = useState<Wall>("panels");

  // Change the wall once when the room comes into view, to show that it can change.
  useEffect(() => {
    const room = roomRef.current;
    if (!room || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (!entry.isIntersecting) return;
        timer = window.setTimeout(async () => {
          observer.disconnect();
          await room.querySelector<HTMLImageElement>("[data-panel] img")?.decode().catch(() => {});
          if (!chosen.current) setWall("marble");
        }, 700);
      },
      { threshold: 0.7 }
    );
    observer.observe(room);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="about"
      className="relative z-10 flex min-h-svh w-full flex-col-reverse justify-center gap-10 overflow-hidden bg-page py-24 lg:grid lg:py-18 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-14 lg:pl-12"
    >
      <div className="px-6 md:px-12 lg:px-0">
        <h2 data-rise className="max-w-[9em] text-balance font-display text-[clamp(2.5rem,4.3vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.042em] text-ink">
          We design the room around you.
        </h2>
        <p className="mt-6 max-w-[38ch] text-pretty text-base leading-relaxed text-ink-soft md:text-[17px]">
          This is one bedroom, drawn two ways. You see your options in 3D and choose before anything gets built.
        </p>
        <div role="group" aria-label="Wall finish" className="mt-7 flex gap-8 font-display text-base font-medium">
          {WALLS.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={wall === id}
              onClick={() => {
                chosen.current = true;
                setWall(id);
              }}
              className="relative rounded-sm py-3 text-muted transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-ink aria-pressed:text-ink aria-pressed:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:after:transition-none"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={roomRef}
        data-slide-in
        role="img"
        aria-label={`Render of a bright bedroom. The wall behind the bed is ${
          wall === "marble" ? "marble with brass inlay" : "fluted panelling with two framed prints"
        }.`}
        className="relative aspect-[1450/1089] w-full overflow-hidden lg:max-h-[84svh] lg:rounded-l-[20px]"
      >
        <Image src="/room-panels.jpg" alt="" fill sizes={SIZES} className="object-cover" />
        {PANELS.map(({ left, right, order }) => (
          <div
            key={left}
            data-panel
            className="absolute inset-0 transition-[clip-path] duration-[1100ms] ease-[cubic-bezier(0.65,0,0.15,1)] motion-reduce:transition-none"
            style={{
              // The hair of overlap hides seams between panels.
              clipPath: `inset(0 ${100 - right - 0.05}% ${wall === "marble" ? 0 : 100}% ${left}%)`,
              transitionDelay: `${order * 130}ms`,
            }}
          >
            <Image src="/room-marble.jpg" alt="" fill sizes={SIZES} className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
