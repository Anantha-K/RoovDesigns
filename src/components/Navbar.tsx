"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import Logo from "./Logo";
import ThemeSwitch, { ThemeChoice } from "./ThemeSwitch";

const links = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Portfolio", id: "portfolio" },
];
const cta = { label: "Start a project", id: "contact" };

const SECTION_IDS = ["home", "about", "services", "portfolio", "contact"];
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-page rounded-[2px]";

// The light is drawn 100px wide and scaled to its target, so it only ever animates transform.
const LIGHT_WIDTH = 100;

export default function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // The menu is on screen, including while it rolls away.
  const [covered, setCovered] = useState(false);
  const [section, setSection] = useState("home");
  const [hovered, setHovered] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const navigating = useRef(false);

  const active =
    pathname === "/"
      ? section
      : pathname.startsWith("/portfolio")
        ? "portfolio"
        : pathname.startsWith("/services")
          ? "services"
          : "home";
  const lit = hovered ?? active;

  // Project pages open on a full-screen photo, so the bar stays in the dark theme until it goes solid.
  const overPhoto = pathname.startsWith("/portfolio") && !scrolled && !menuOpen && !covered;

  // Solid once scrolled; out of the way going down, back as soon as you scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 120 || navigating.current) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY);
        lastY = y;
      }
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [pathname]);

  // Track the section crossing the middle of the screen.
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  const placeLight = useCallback(() => {
    const light = lightRef.current;
    const bar = barRef.current;
    if (!light || !bar) return;

    const target = bar.querySelector<HTMLElement>(`[data-item="${lit}"]`);
    // The button is lit already, so the strip switches off there.
    if (!target || target.offsetWidth === 0 || lit === cta.id) {
      light.style.opacity = "0";
      return;
    }

    const { left, width } = target.getBoundingClientRect();
    const x = left - bar.getBoundingClientRect().left;
    const transform = `translateX(${x}px) scaleX(${width / LIGHT_WIDTH})`;

    if (light.style.opacity !== "1") {
      // Switching on: fade up in place instead of sliding in from the last spot.
      light.style.transitionProperty = "opacity";
      light.style.transform = transform;
      void light.offsetWidth;
      light.style.transitionProperty = "";
    }
    light.style.transform = transform;
    light.style.opacity = "1";
  }, [lit]);

  useEffect(() => {
    placeLight();
    const observer = new ResizeObserver(placeLight);
    if (barRef.current) {
      observer.observe(barRef.current);
      barRef.current.querySelectorAll("[data-item]").forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, [placeLight]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onFocusIn = (e: FocusEvent) => {
      const node = e.target as Node;
      if (!headerRef.current?.contains(node) && !menuRef.current?.contains(node)) {
        setMenuOpen(false);
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => {
      setMenuOpen(false);
      setCovered(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen, lenis]);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    setMenuOpen(false);
    if (pathname !== "/") return; // Let the link load the home page at /#id.

    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!lenis) {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      return;
    }

    lenis.start();
    navigating.current = true;
    const release = () => {
      navigating.current = false;
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
    // Taking over the scroll by hand cancels the jump, so stop pinning the bar too.
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    lenis.scrollTo(target, {
      immediate: reduced,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      onComplete: release,
    });
  };

  const itemProps = (id: string) => ({
    href: `/#${id}`,
    "data-item": id,
    "aria-current": active === id ? ("location" as const) : undefined,
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered(null),
    onFocus: () => setHovered(id),
    onBlur: () => setHovered(null),
  });

  return (
    <>
      <header
        ref={headerRef}
        data-theme={overPhoto ? "dark" : undefined}
        onFocus={() => setHidden(false)}
        className={`
          fixed inset-x-0 top-0 z-[9000] font-display
          transition-transform duration-[600ms] ${EASE} motion-reduce:transition-none
          ${hidden && !menuOpen ? "-translate-y-[calc(100%+2.5rem)]" : "translate-y-0"}
        `}
      >
        <div
          aria-hidden
          className={`
            absolute inset-x-0 top-0 h-28 pointer-events-none
            bg-gradient-to-b from-page/80 to-transparent
            transition-opacity duration-500 ${scrolled || menuOpen ? "opacity-0" : "opacity-100"}
          `}
        />
        <div
          aria-hidden
          className={`
            absolute inset-0 bg-page
            transition-opacity duration-500 ${scrolled && !menuOpen ? "opacity-100" : "opacity-0"}
          `}
        />

        <div
          ref={barRef}
          className={`
            relative mx-6 md:mx-12 flex items-center justify-between
            transition-[height] duration-[600ms] ${EASE} motion-reduce:transition-none
            ${scrolled ? "h-[52px]" : "h-[68px]"}
          `}
        >
          <Link
            href="/#home"
            aria-label="Roov Designs, home"
            onClick={(e) => goTo(e, "home")}
            className={`py-2 ${FOCUS}`}
          >
            <Logo />
          </Link>

          <div className="flex h-full items-center gap-6 md:gap-10">
            <nav aria-label="Main" className="hidden md:flex h-full items-center gap-10">
              {links.map(({ label, id }) => (
                <Link
                  key={id}
                  {...itemProps(id)}
                  onClick={(e) => goTo(e, id)}
                  className={`
                    flex h-full items-center text-sm tracking-[-0.005em]
                    transition-colors duration-300 ${FOCUS}
                    ${lit === id ? "text-ink" : "text-ink/80"}
                  `}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <Link
              {...itemProps(cta.id)}
              onClick={(e) => goTo(e, cta.id)}
              className="cta px-5 py-2 text-sm max-md:hidden"
            >
              {cta.label}
            </Link>

            <ThemeSwitch className={`-mx-3 max-md:hidden ${FOCUS}`} />

            <button
              ref={toggleRef}
              type="button"
              onClick={() => {
                setMenuOpen(!menuOpen);
                setCovered(true);
              }}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`md:hidden relative -mr-2.5 h-11 w-11 ${FOCUS}`}
            >
              {["-translate-y-[3.5px]", "translate-y-[3.5px]"].map((rest, i) => (
                <span
                  key={rest}
                  className={`
                    absolute left-2.5 top-1/2 h-px w-6 bg-ink
                    transition-transform duration-500 ${EASE} motion-reduce:transition-none
                    ${menuOpen ? (i === 0 ? "rotate-45" : "-rotate-45") : rest}
                  `}
                />
              ))}
            </button>
          </div>

          <div
            ref={lightRef}
            aria-hidden
            style={{ width: LIGHT_WIDTH, opacity: 0 }}
            className={`
              cove-light absolute left-0 top-[calc(50%+14px)] origin-left pointer-events-none
              transition-[transform,opacity] duration-[600ms] ${EASE} motion-reduce:transition-none
              ${menuOpen ? "invisible" : ""}
            `}
          />
        </div>
      </header>

      <div
        ref={menuRef}
        id="site-menu"
        inert={!menuOpen}
        data-open={menuOpen || undefined}
        data-lenis-prevent
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && !menuOpen) setCovered(false);
        }}
        className="menu fixed inset-0 z-[8990] overflow-y-auto overscroll-contain bg-page font-display md:hidden"
      >
        <div className="menu-sheet flex min-h-full flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24">
          <nav aria-label="Menu" className="mt-auto flex flex-col items-start gap-[clamp(0.25rem,1.6svh,1rem)]">
            {links.map(({ label, id }, i) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={(e) => goTo(e, id)}
                style={{ "--i": i } as React.CSSProperties}
                className={`menu-link ${active === id ? "text-accent" : "text-ink"} ${FOCUS}`}
              >
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          <div className="menu-foot mt-[clamp(1.75rem,6svh,3.5rem)]">
            <Link
              href={`/#${cta.id}`}
              onClick={(e) => goTo(e, cta.id)}
              className="cta flex w-full items-center justify-center px-8 py-[1.125rem] text-lg"
            >
              {cta.label}
            </Link>
            <div className="mt-5 flex items-center justify-between gap-4">
              <ThemeChoice />
              <a
                href="https://www.instagram.com/roov.designs/"
                target="_blank"
                rel="noopener noreferrer"
                className={`py-3 text-sm text-ink ${FOCUS}`}
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
