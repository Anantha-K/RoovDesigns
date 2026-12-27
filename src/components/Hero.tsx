import Image from "next/image";
import Link from "next/link";
import HeroLight from "@/components/HeroLight";
import HouseDrawing from "@/components/HouseDrawing";

export default function Hero() {
  return (
    <section id="home" className="relative h-svh min-h-[380px] w-full overflow-hidden bg-page">
      {/* The drawing and the photo must fill the same box to stay lined up. */}
      <div className="absolute inset-x-0 top-0 h-[70%] md:h-full">
        <HouseDrawing />
        <HeroLight>
          <Image
            src="/P1.jpg"
            alt="Finished render of a house with steep tiled roofs and a lit entrance"
            fill
            preload
            sizes="(max-width: 767px) 105svh, max(100vw, 149svh)"
            className="object-cover"
          />
        </HeroLight>
      </div>
      <div aria-hidden className="hero-shade pointer-events-none absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-10 md:px-12 md:pb-14">
        <h1 className="max-w-[9.5em] text-balance font-display text-[clamp(2.75rem,5.6vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
          Let’s build your <span className="text-accent">dream</span> together.
        </h1>
        <p className="mt-5 max-w-md text-base md:max-w-none leading-relaxed text-ink-soft">
          Interiors, planning and 3D elevations, from Angamaly, Kerala.
        </p>
        <div className="mt-7 flex items-center gap-7 font-display text-[15px] font-medium">
          <Link
            href="/#contact"
            className="cta px-7 py-4 text-base"
          >
            Start a project
          </Link>
          <Link
            href="/#portfolio"
            className="lit-link text-ink"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
