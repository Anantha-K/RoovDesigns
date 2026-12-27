"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { FloorPlan, FrontElevation } from "@/components/ServiceDrawings";
import { SERVICE_ORDER, servicesList } from "@/data/content";

/** In the order the picture shows them: plan, approval, elevation, render, interior. */
const services = SERVICE_ORDER.map((id) => servicesList.find((s) => s.id === id)!);

const SIZES = "(max-width: 1023px) 100vw, 56vw";
/** The front door in P3.jpg, which is where the interior opens from. */
const DOOR = "inset(68% 47.5% 13.7% 47.8%)";

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        reduced: "(prefers-reduced-motion: reduce)",
        full: "(prefers-reduced-motion: no-preference)",
        stacked: "(max-width: 1023px)",
      },
      ({ conditions }) => {
        const reduced = !!conditions?.reduced;

        // The plan is drawn on the way in, so it's there when the first service is.
        const plan = gsap
          .timeline({ paused: true, defaults: { ease: "none" } })
          .fromTo(".sheet-plan [data-line]", { strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 0.6, stagger: { amount: 0.4 } })
          .fromTo("[data-rooms]", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.8);
        if (reduced) plan.progress(1);
        else ScrollTrigger.create({ animation: plan, trigger: sectionRef.current, start: "top 75%", end: "top 5%", scrub: true });

        // One unit of time per service.
        const build = gsap
          .timeline({ paused: true, defaults: { ease: "none" } })
          .fromTo(".sheet-stamp", { autoAlpha: 0, scale: 1.7 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: "power2.in" }, 1)
          .to([".sheet-plan", ".sheet-stamp"], { autoAlpha: 0, duration: 0.2 }, 2)
          .fromTo(".sheet-elevation [data-line]", { strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 0.35, stagger: { amount: 0.3 } }, 2.1)
          .fromTo(".sheet-render", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 }, 3)
          .to(".sheet-render-photo", { scale: 1.8, duration: 0.7, ease: "power1.in" }, 4)
          .fromTo(".sheet-interior", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 4)
          .fromTo(".sheet-interior", { clipPath: DOOR }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65, ease: "power2.inOut" }, 4.05)
          .to({}, { duration: 0.3 }, 4.7);

        // Stacked, the picture covers the top of the screen, so each change has to finish sooner.
        const line = conditions?.stacked ? "85%" : "65%";
        ScrollTrigger.create({
          trigger: listRef.current,
          start: `top ${line}`,
          end: `bottom ${line}`,
          onUpdate: ({ progress }) => {
            const at = progress * services.length;
            const index = Math.min(services.length - 1, Math.floor(at));
            setActive(index);
            build.time(reduced ? index + 0.99 : at);
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 w-full bg-page pt-24 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16 lg:pt-0"
    >
      <h2
        data-rise
        className="max-w-[11em] text-balance px-6 pb-12 font-display text-[clamp(2.5rem,4.3vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.042em] text-ink md:px-12 lg:col-start-2 lg:row-start-1 lg:px-0 lg:pb-[14svh] lg:pr-12 lg:pt-[16svh]"
      >
        From first plan to finished room.
      </h2>

      {/* The picture holds still while the services scroll past it. */}
      <div aria-hidden className="sticky top-0 z-10 lg:static lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center">
          <div className="relative h-[min(45svh,68.4vw)] w-full overflow-hidden bg-brand lg:aspect-[1600/1095] lg:h-auto lg:max-h-[84svh] lg:rounded-r-[20px]">
            <div className="sheet-plan absolute inset-0">
              <FloorPlan />
            </div>
            <div className="sheet-stamp invisible absolute bottom-[9%] right-[7%] flex -rotate-6 items-center gap-2 rounded-full bg-lavender px-5 py-2.5 font-display text-base font-medium text-brand md:text-xl">
              <Check className="size-5" strokeWidth={2.5} />
              Approved
            </div>
            <div className="sheet-elevation absolute inset-0">
              <FrontElevation />
            </div>
            <div className="sheet-render absolute inset-0 [clip-path:inset(100%_0_0_0)]">
              <Image src="/P3.jpg" alt="" fill sizes={SIZES} className="sheet-render-photo origin-[50%_77%] object-cover" />
            </div>
            <div className="sheet-interior invisible absolute inset-0">
              <Image src="/P22.jpg" alt="" fill sizes={SIZES} className="object-cover" />
            </div>
          </div>
        </div>
      </div>

      <ol ref={listRef} className="grid auto-rows-fr px-6 pt-10 md:px-12 lg:col-start-2 lg:row-start-2 lg:px-0 lg:pr-12 lg:pt-0">
        {services.map((service, i) => (
          <li key={service.id} className="min-h-[56svh] lg:min-h-[72svh]">
            <Link
              href={`/services/${service.id}`}
              className={`block rounded-sm transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent ${
                active === i ? "text-ink" : "text-faint"
              }`}
            >
              <h3 data-cursor-line className="text-balance font-display text-[clamp(2rem,3.4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                {service.title}
              </h3>
              <p className="mt-5 max-w-[34ch] text-pretty text-base leading-relaxed md:text-[17px]">{service.summary}</p>
              <span className={`mt-5 inline-block font-display text-base font-medium transition-colors duration-500 ${active === i ? "text-accent" : ""}`}>
                Read more
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
