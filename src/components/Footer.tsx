"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";

const PAGES = [
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Portfolio", id: "portfolio" },
  { name: "Contact", id: "contact" },
];

const SOCIAL = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/roov.designs/",
    icon: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17.2 6.8h.01",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/roovdesigns26/",
    icon: "M17.5 3h-2.8A4.2 4.2 0 0 0 10.5 7.2V10H7.5v3.8h3V21h3.8v-7.2h2.9l.8-3.8h-3.7V7.5a.9.9 0 0 1 .9-.9h2.8Z",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: "M3.5 9.5h3.5V20.5H3.5ZM5.25 3.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10.5 9.5H14V11.2A4.2 4.2 0 0 1 20.5 14.7V20.5H17V15a1.75 1.75 0 0 0-3.5 0V20.5H10.5Z",
  },
];

const NAME = ["Roov", "Designs"];

export default function Footer() {
  const signRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const sign = signRef.current!;
    // The letters rise once, then stay.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        sign.dataset.up = "";
        seen.disconnect();
      },
      { threshold: 0.35 }
    );
    seen.observe(sign);

    // Colour pours into a letter from where the pointer enters it, and stays.
    const onOver = (e: PointerEvent) => {
      const letter = e.target instanceof Element ? e.target.closest<HTMLElement>(".sign-letter") : null;
      if (!letter || "lit" in letter.dataset) return;
      const box = letter.getBoundingClientRect();
      letter.style.setProperty("--x", `${e.clientX - box.left}px`);
      letter.style.setProperty("--y", `${e.clientY - box.top}px`);
      letter.dataset.lit = "";
    };
    sign.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      seen.disconnect();
      sign.removeEventListener("pointerover", onOver);
    };
  }, []);

  const glide = (target: HTMLElement) => {
    const immediate = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      lenis.scrollTo(target, {
        immediate,
        duration: 1.6,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else target.scrollIntoView();
  };

  // On the home page, glide to the section. Elsewhere, let the link load it.
  const goTo = (e: MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    glide(target);
  };

  return (
    <footer
      data-theme="dark"
      className="relative overflow-hidden bg-brand px-6 pt-16 text-ink-soft md:px-12 md:pt-24"
    >
      {/* On phones: pages with social icons beside them, then the email and the name, both margin to margin. */}
      <div className="grid grid-cols-[1fr_auto] md:flex md:items-end md:justify-between">
        <nav aria-label="Footer">
          <ul className="lit-group flex flex-col items-start md:gap-3">
            {PAGES.map(({ name, id }) => (
              <li key={name}>
                <Link
                  href={`/#${id}`}
                  onClick={(e) => goTo(e, id)}
                  className="lit-link inline-block font-display text-[clamp(2.25rem,3.9vw,4.25rem)] font-medium leading-12 md:leading-[1.12] tracking-[-0.042em] text-ink"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="contents md:flex md:flex-col md:items-start md:pb-2">
          <a
            href="mailto:roov.designs26@gmail.com"
            className="lit-link col-span-2 mt-12 justify-self-start font-display text-[min(calc((100vw-3rem)*0.078),2.25rem)] md:mt-0 md:text-[clamp(1.25rem,1.9vw,1.875rem)] font-medium leading-tight tracking-[-0.028em] text-ink"
          >
            roov.designs26@gmail.com
          </a>
          <p className="col-span-2 mt-3 md:mt-4">Angamaly, Ernakulam, Kerala</p>
          <ul aria-label="Social media" className="lit-group col-start-2 row-start-1 -mr-3 flex flex-col md:mr-0 md:mt-10 md:flex-row md:flex-wrap md:gap-x-7 md:gap-y-4">
            {SOCIAL.map(({ name, href, icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="lit-link grid size-12 place-items-center font-display font-medium max-md:text-ink max-md:before:hidden max-md:after:hidden md:block md:size-auto"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="size-6 fill-none stroke-current md:hidden"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={icon} />
                  </svg>
                  <span className="max-md:hidden">{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sign-box mt-14 md:mt-24">
        <div ref={signRef} aria-hidden className="sign">
          {NAME.map((word, w) => (
            <span key={word} className="sign-word">
              {[...word].map((letter, i) => (
                <span key={i} className="sign-letter" data-letter={letter} style={{ "--i": w * 4 + i } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 pb-5 pt-5 text-[15px] md:pb-10 md:pt-8">
        <p>&copy; {new Date().getFullYear()} Roov Designs</p>
        <button type="button" onClick={() => glide(document.body)} className="lit-link py-3 font-display font-medium md:py-0">
          Back to top
        </button>
      </div>
    </footer>
  );
}
