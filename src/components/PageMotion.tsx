"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { POINTER, slideInOnce, TOUCH } from "@/lib/slideIn";

/**
 * Scroll animation shared across the site. Mark elements up with:
 * - data-rise: a headline that rises into place, line by line, once.
 * - data-slide-in: a picture that travels in from the right, with the scroll or, on touch screens, once.
 * - data-step-back: a full-width picture that settles into a frame as you scroll. Not on touch screens.
 * - data-drift: a photo that lags a little inside its frame. Not on touch screens.
 * None of that runs for people who ask for reduced motion.
 * Photos still on their way show a lavender block, then fade in over it.
 */
export default function PageMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();

    mm.add(TOUCH, () => slideInOnce(gsap.utils.toArray<HTMLElement>("[data-slide-in]"), "22vw"));

    // These follow the scroll, so they are for a mouse or trackpad only.
    mm.add(POINTER, () => {
      gsap.utils.toArray<HTMLElement>("[data-slide-in]").forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: 22 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top 90%", end: "top 8%", scrub: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-step-back]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0px 0px 0px 0px round 0px)" },
          {
            clipPath: "inset(0px 48px 0px 48px round 12px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom 45%", scrub: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const splits = gsap.utils.toArray<HTMLElement>("[data-rise]").map((el) =>
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "rise-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            }),
        })
      );
      return () => splits.forEach((split) => split.revert());
    });

    const waiting = new AbortController();
    document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((img) => {
      if (img.complete) return;
      const frame = img.parentElement!;
      frame.classList.add("photo-wait");
      const show = () => {
        frame.classList.remove("photo-wait");
        img.animate({ opacity: [0, 1] }, { duration: 700, easing: "ease-out" });
      };
      img.addEventListener("load", show, { once: true, signal: waiting.signal });
      img.addEventListener("error", show, { once: true, signal: waiting.signal });
    });

    return () => {
      waiting.abort();
      mm.revert();
    };
  }, []);

  return null;
}
