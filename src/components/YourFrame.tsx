import Link from "next/link";

/** One unbroken line: along the ground, over the roofs, and out the other side. */
const SILHOUETTE = "M-700 500H10V384H-20V368H245V330H215L370 110L426 190H750L800 330H772V500H1400";

const DETAIL = [
  "M10 384H245",
  "M22 384V500",
  "M215 330H800",
  "M426 190L525 330",
  "M245 368V500",
  "M495 330V500",
];

const TILES = ["M443 213H758", "M459 236H766", "M476 260H775", "M492 283H783", "M508 306H791"];

/** Panes of glass, in the order they light up. */
const WINDOWS = [
  "M316 346H370V500H316Z",
  "M370 346H424V500H370Z",
  "M262 346H316V500H262Z",
  "M424 346H478V500H424Z",
  "M560 384H740V436H560Z",
  "M262 318L370 165L478 318Z",
];

const line = { pathLength: 1, strokeDasharray: "1 2", vectorEffect: "non-scaling-stroke" } as const;

/** The last frame on the wall. Portfolio.tsx draws the house and turns its lights on. */
export default function YourFrame() {
  return (
    <div
      data-theme="dark"
      data-your-frame
      className="relative flex min-h-[128vw] flex-col items-start gap-7 overflow-hidden rounded-xl bg-brand p-7 md:min-h-[min(60vw,64svh)] md:justify-between md:p-10 md:pb-20 wall:h-(--wall) wall:min-h-0 wall:w-[calc(var(--wall)*1.6)]"
    >
      <p className="relative z-10 max-w-[8em] text-balance font-display text-[clamp(2.25rem,3.8vw,4rem)] font-medium leading-[1.02] tracking-[-0.042em] text-ink">
        This frame is for your home.
      </p>
      <Link href="/#contact" className="cta z-10 px-7 py-4 text-base">
        Start a project
      </Link>

      <svg
        aria-hidden
        viewBox="0 0 800 560"
        className="pointer-events-none absolute bottom-0 left-[2%] w-[96%] overflow-visible fill-none stroke-lavender md:left-auto md:right-[2%] md:w-[56%] md:max-w-[84svh] lg:w-[64%]"
      >
        <defs>
          <radialGradient id="home-glow">
            <stop offset="0" stopColor="#ae8cf4" stopOpacity="0.3" />
            <stop offset="1" stopColor="#ae8cf4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="home-lamp" gradientUnits="userSpaceOnUse" x1="0" y1="165" x2="0" y2="500">
            <stop offset="0" stopColor="#ae8cf4" />
            <stop offset="0.75" stopColor="#f3edff" />
            <stop offset="1" stopColor="#d9c8fb" />
          </linearGradient>
          <linearGradient id="home-spill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ae8cf4" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ae8cf4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g data-home-glow className="stroke-none">
          <ellipse cx="390" cy="410" rx="480" ry="260" fill="url(#home-glow)" />
          <path d="M262 500H478L540 580H200Z" fill="url(#home-spill)" />
        </g>
        <g strokeWidth={0.8} opacity={0.4}>
          {TILES.map((d) => (
            <path key={d} data-home-detail d={d} {...line} />
          ))}
        </g>
        <g strokeWidth={1.2}>
          {[...DETAIL, ...WINDOWS].map((d) => (
            <path key={d} data-home-detail d={d} {...line} />
          ))}
        </g>
        <g fill="url(#home-lamp)" className="stroke-none">
          {WINDOWS.map((d) => (
            <path key={d} data-home-light d={d} />
          ))}
        </g>
        {/* Window bars, and a table under a pendant lamp, seen against the light. */}
        <g className="stroke-brand" strokeWidth={3}>
          <path d="M316 346V500M370 346V500M424 346V500M370 165V318M316 241V318M424 241V318M620 384V436M680 384V436" />
          <path d="M343 346V392M322 462H418M334 462V500M406 462V500" strokeWidth={2} />
          <path d="M331 402L337 392H349L355 402Z" className="fill-brand" strokeWidth={1} />
        </g>
        <path data-home-line d={SILHOUETTE} strokeWidth={2} {...line} />
      </svg>
    </div>
  );
}
