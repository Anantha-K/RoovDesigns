"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Most pages are fetched ahead of the click. The line is for the ones that weren't. */
const WAIT = 300;
const GIVE_UP = 12000;

/** A thin line across the top while a slow page is on its way. */
export default function RouteLine() {
  const pathname = usePathname();
  const lineRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // The new page is here: run to the end, then fade.
  useEffect(() => {
    timers.current.forEach(clearTimeout);
    const line = lineRef.current!;
    if (line.dataset.state !== "going") return;
    line.dataset.state = "done";
    timers.current = [setTimeout(() => delete line.dataset.state, 700)];
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || link.target || link.origin !== location.origin || link.pathname === location.pathname) return;
      const line = lineRef.current!;
      timers.current.forEach(clearTimeout);
      delete line.dataset.state;
      timers.current = [
        setTimeout(() => (line.dataset.state = "going"), WAIT),
        setTimeout(() => delete line.dataset.state, GIVE_UP),
      ];
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  return <div ref={lineRef} aria-hidden className="route-line" />;
}
