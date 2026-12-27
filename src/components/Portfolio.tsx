"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import YourFrame from "@/components/YourFrame";
import { projects } from "@/data/content";

/** Must match the `wall` variant in globals.css. */
const WALL = "(min-width: 768px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)";

const ROWS = "(max-width: 767px) and (prefers-reduced-motion: no-preference), (max-height: 499px) and (prefers-reduced-motion: no-preference)";

/** Draws the house in the last frame, then turns its lights on one by one. */
function drawHome(scrollTrigger: ScrollTrigger.Vars) {
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-your-frame]", scrub: true, ...scrollTrigger } })
    .fromTo("[data-home-line]", { strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 0.6 }, 0)
    .fromTo("[data-home-detail]", { strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 0.2, stagger: { amount: 0.25 } }, 0.25)
    .fromTo("[data-home-light]", { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: 0.05 }, 0.7)
    .fromTo("[data-home-glow]", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7);
}

/**
 * The projects hang along one wall, and scrolling walks you past them.
 * On phones, and for reduced motion, every photo hangs in view and nothing needs a swipe.
 */
export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      WALL,
      () => {
        const section = sectionRef.current!;
        const track = trackRef.current!;
        const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
        const setLength = () => {
          section.style.height = `calc(100svh + ${distance()}px)`;
        };
        setLength();
        ScrollTrigger.addEventListener("refreshInit", setLength);

        const walk = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
        });

        // Each photo sits a little behind its frame, so it shifts as you pass.
        gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((photo) => {
          gsap.fromTo(
            photo,
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: photo.parentElement,
                containerAnimation: walk,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });

        // A project's name stays with you until its last picture has passed.
        gsap.utils.toArray<HTMLElement>("[data-caption]").forEach((caption) => {
          const project = caption.parentElement!;
          const room = () => project.offsetWidth - caption.offsetWidth;
          gsap.to(caption, {
            x: room,
            ease: "none",
            scrollTrigger: {
              trigger: project,
              containerAnimation: walk,
              start: "left 48px",
              end: () => `left+=${room()} 48px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });

        // Finishes a little before the wall does, so the lit house gets a moment.
        drawHome({ containerAnimation: walk, start: "left 88%", end: "right right+=80" });

        // Tabbing to something further along walks the wall to it.
        const onFocus = (e: FocusEvent) => {
          const el = e.target as HTMLElement;
          const trigger = walk.scrollTrigger;
          if (!trigger || !el.matches(":focus-visible")) return;
          const x = el.getBoundingClientRect().left - track.getBoundingClientRect().left;
          window.scrollTo(0, trigger.start + Math.min(Math.max(0, x - 48), distance()));
        };
        track.addEventListener("focusin", onFocus);

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", setLength);
          track.removeEventListener("focusin", onFocus);
          section.style.height = "";
        };
      },
      sectionRef
    );

    mm.add(
      ROWS,
      () => {
        drawHome({ start: "top 70%", end: "bottom bottom" });

        // The photos after the first come along the wall into place.
        gsap.utils.toArray<HTMLElement>("[data-hung] + [data-hung]").forEach((frame) => {
          gsap.from(frame, {
            x: () => window.innerWidth * 0.24,
            ease: "none",
            scrollTrigger: {
              // The frame itself moves sideways only, so its top is safe to measure.
              trigger: frame,
              start: "top bottom",
              end: "top 62%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-page [--wall:min(60svh,50vw)] wall:overflow-visible"
    >
      <div className="py-24 wall:sticky wall:top-0 wall:flex wall:h-svh wall:items-center wall:overflow-clip wall:py-0">
        <div
          ref={trackRef}
          className="flex flex-col gap-20 px-6 md:px-12 wall:w-max wall:flex-row wall:items-start wall:gap-[14vw] wall:pt-8 wall:will-change-transform"
        >
          <h2
            data-rise
            className="font-display text-[clamp(3rem,8.5vw,9rem)] font-medium leading-[0.95] tracking-[-0.05em] text-ink wall:flex wall:h-(--wall) wall:w-[4.4em] wall:flex-col wall:justify-end"
          >
            Selected works
          </h2>

          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.id}`}
              data-cursor-text="View project"
              className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent"
            >
              <div className="flex flex-wrap gap-2 sm:grid sm:grid-cols-2 sm:gap-3 wall:flex wall:h-(--wall) wall:flex-nowrap wall:items-end wall:gap-6">
                {project.wall.map(({ src, alt, ratio, size, paired }) => (
                  <div
                    key={src}
                    data-hung
                    className={`
                      relative aspect-(--ratio) overflow-hidden rounded-xl sm:aspect-3/2
                      wall:aspect-(--ratio) wall:h-[calc(var(--wall)*var(--size))] wall:w-auto wall:flex-none
                      ${paired ? "grow-(--ratio) basis-0" : "w-full"}
                    `}
                    style={{ "--ratio": ratio, "--size": size } as React.CSSProperties}
                  >
                    <div data-photo className="absolute inset-0 wall:-inset-x-[6%]">
                      <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes={`(max-width: 639px) ${paired ? "50vw" : "90vw"}, min(105svh, 85vw)`}
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div data-caption className="mt-6 wall:w-max">
                <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.75rem)] font-medium leading-tight tracking-[-0.035em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-pretty text-base leading-relaxed text-ink-soft md:text-[17px]">
                  {project.summary}
                </p>
                <span className="mt-2 inline-block font-display text-base font-medium text-accent">View project</span>
              </div>
            </Link>
          ))}

          <YourFrame />
        </div>
      </div>
    </section>
  );
}
