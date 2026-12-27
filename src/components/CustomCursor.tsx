"use client";

import { useEffect, useRef } from "react";

/**
 * The lamp: a point of light with a faint pool drifting behind it.
 *
 * - Links and buttons: the point flattens into a line of light under the text.
 *   Mark a clickable non-link with `data-cursor-link`, and use `data-cursor-line`
 *   inside a large link to choose which text gets the line.
 * - `data-cursor-text="…"`: it opens into a label.
 * - Text fields: it steps aside for the browser's own text cursor.
 * - Navbar items, `.cta` buttons and `.lit-link`s: it goes out, because they have
 *   their own light. That light comes in from the side the pointer does.
 */
const INTERACTIVE = "a, button, [role='button'], [data-cursor-link]";
const FIELD = "input, textarea, select";
const DOT = 8;
const LABEL_HEIGHT = 34;

type Mode = "dot" | "line" | "label" | "off";

export default function CustomCursor() {
  const poolRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pool = poolRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!pool || !dot || !label) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    let mode: Mode = "dot";
    let host: Element | null = null;
    let textNodes: Text[] = [];
    const range = document.createRange();

    let seen = false; // Has the pointer been over the page yet?
    let pressed = false;
    let frame = 0;
    let last = 0;

    const mouse = { x: 0, y: 0 };
    const glow = { x: 0, y: 0, o: 0 };
    // `pull` runs from 0 (at the pointer) to 1 (resting under the link's text).
    const light = { w: DOT, h: DOT, o: 0, pull: 0, x: 0, y: 0, label: 0 };

    const collectText = (el: Element) => {
      const source = el.querySelector("[data-cursor-line]") ?? el;
      const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.data.trim()) nodes.push(node);
      }
      return nodes;
    };

    const measureText = () => {
      let left = Infinity;
      let right = -Infinity;
      let bottom = -Infinity;
      for (const node of textNodes) {
        range.selectNodeContents(node);
        const r = range.getBoundingClientRect();
        if (r.width < 2) continue; // Screen-reader-only text.
        left = Math.min(left, r.left);
        right = Math.max(right, r.right);
        bottom = Math.max(bottom, r.bottom);
      }
      return right > left ? { x: (left + right) / 2, y: bottom + 2, w: right - left } : null;
    };

    const aim = (target: Element | null) => {
      // Photos and the contact panel stay dark in the light theme; match whatever we're over.
      const theme = target?.closest<HTMLElement>("[data-theme]")?.dataset.theme;
      if (theme && dot.dataset.theme !== theme) dot.dataset.theme = pool.dataset.theme = theme;

      const labelled = target?.closest("[data-cursor-text]") ?? null;
      const link = target?.closest(INTERACTIVE) ?? null;

      if (target?.closest(FIELD) || target?.closest("header [data-item], .cta, .lit-link")) {
        mode = "off";
        host = null;
      } else if (labelled) {
        mode = "label";
        host = labelled;
        const text = labelled.getAttribute("data-cursor-text") ?? "";
        if (label.textContent !== text) label.textContent = text;
      } else if (link) {
        mode = "line";
        if (link !== host) textNodes = collectText(link);
        host = link;
      } else {
        mode = "dot";
        host = null;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const instant = reducedMotion.matches;
      const ease = (speed: number) => (instant ? 1 : 1 - Math.exp(-speed * dt));

      if (host && !host.isConnected) aim(document.elementFromPoint(mouse.x, mouse.y));

      const line = mode === "line" ? measureText() : null;
      let w = pressed ? DOT * 0.7 : DOT;
      let h = w;
      if (line) {
        // Match the text it underlines, which is readable on any button or photo.
        dot.style.backgroundColor = getComputedStyle(textNodes[0].parentElement!).color;
        w = pressed ? line.w * 0.92 : line.w;
        h = 1.5;
        // Arriving from the pointer: start at the text, or it would fly in from the last link.
        if (light.pull < 0.02) {
          light.x = line.x;
          light.y = line.y;
        }
        light.x += (line.x - light.x) * ease(22);
        light.y += (line.y - light.y) * ease(22);
      } else if (mode === "line") {
        w = h = DOT * 1.75; // Icon-only control: no text to underline, so just grow.
      } else if (mode === "label") {
        w = label.offsetWidth;
        h = LABEL_HEIGHT;
      }

      if (!line) dot.style.backgroundColor = "";

      const visible = seen && mode !== "off" ? 1 : 0;
      const glowTarget = !seen ? 0 : mode === "off" || mode === "label" ? 0.35 : 1;

      light.w += (w - light.w) * ease(16);
      light.h += (h - light.h) * ease(16);
      light.pull += ((line ? 1 : 0) - light.pull) * ease(16);
      light.o += (visible - light.o) * ease(20);
      light.label += ((mode === "label" ? 1 : 0) - light.label) * ease(mode === "label" ? 11 : 30);
      glow.x += (mouse.x - glow.x) * ease(7);
      glow.y += (mouse.y - glow.y) * ease(7);
      glow.o += (glowTarget - glow.o) * ease(8);

      const x = mouse.x + (light.x - mouse.x) * light.pull;
      const y = mouse.y + (light.y - mouse.y) * light.pull;
      dot.style.width = `${light.w}px`;
      dot.style.height = `${light.h}px`;
      dot.style.opacity = `${light.o}`;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      label.style.opacity = `${light.label}`;
      pool.style.opacity = `${glow.o}`;
      pool.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0)`;

      const settled =
        mode !== "line" && // Link text can still be moving, so keep following it.
        light.pull < 0.002 &&
        Math.abs(w - light.w) + Math.abs(h - light.h) < 0.1 &&
        Math.abs(visible - light.o) + Math.abs(glowTarget - glow.o) < 0.01 &&
        Math.abs((mode === "label" ? 1 : 0) - light.label) < 0.01 &&
        Math.abs(mouse.x - glow.x) + Math.abs(mouse.y - glow.y) < 0.2;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!seen) {
        seen = true;
        glow.x = mouse.x;
        glow.y = mouse.y;
      }
      aim(e.target instanceof Element ? e.target : null);
      wake();
    };
    // Scrolling slides new things under a pointer that hasn't moved.
    const onScroll = () => {
      if (!seen) return;
      aim(document.elementFromPoint(mouse.x, mouse.y));
      wake();
    };
    // Tell a button or link where the pointer crossed its edge.
    const onCross = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>(".cta, .lit-link") : null;
      if (!el || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${e.clientY - box.top}px`);
      el.style.setProperty("--side", x < box.width / 2 ? "left" : "right");
    };
    const onPress = (e: PointerEvent) => {
      pressed = e.type === "pointerdown";
      if (seen) wake();
    };
    const onLeave = () => {
      seen = false;
      pressed = false;
      wake();
    };

    const enable = () => {
      root.classList.add("lamp-on");
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointerover", onCross, { passive: true });
      window.addEventListener("pointerout", onCross, { passive: true });
      window.addEventListener("pointerdown", onPress, { passive: true });
      window.addEventListener("pointerup", onPress, { passive: true });
      window.addEventListener("pointercancel", onPress, { passive: true });
      root.addEventListener("mouseleave", onLeave);
    };
    const disable = () => {
      root.classList.remove("lamp-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerover", onCross);
      window.removeEventListener("pointerout", onCross);
      window.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onPress);
      window.removeEventListener("pointercancel", onPress);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      frame = 0;
      seen = false;
      light.o = 0;
      glow.o = 0;
      dot.style.opacity = "0";
      pool.style.opacity = "0";
    };
    const sync = () => {
      disable();
      if (finePointer.matches) enable();
    };

    sync();
    finePointer.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      disable();
    };
  }, []);

  return (
    <>
      <div
        ref={poolRef}
        aria-hidden
        className="lamp-pool fixed left-0 top-0 z-[9998] pointer-events-none"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className="lamp-dot fixed left-0 top-0 z-[10000] overflow-hidden rounded-full pointer-events-none"
        style={{ width: DOT, height: DOT, opacity: 0 }}
      >
        <span
          ref={labelRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-4 font-display text-[13px] font-medium"
          style={{ opacity: 0 }}
        />
      </div>
    </>
  );
}
