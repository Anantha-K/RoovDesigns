"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Width of the painted record. It only holds soft shapes, so it can be small. */
const PAINT_WIDTH = 640;

/**
 * Holds the finished photo. CSS lights one part of it after the drawing; from
 * there the pointer paints in the rest, and what it has painted stays.
 */
export default function HeroLight({ children }: { children: ReactNode }) {
  const lightRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const light = lightRef.current;
    const canvas = canvasRef.current;
    const photo = light?.querySelector("img");
    const ctx = canvas?.getContext("2d");
    const paint = document.createElement("canvas");
    const paintCtx = paint.getContext("2d");
    if (!light || !canvas || !photo || !ctx || !paintCtx) return;

    const finePointer = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lit = reducedMotion.matches; // Has the opening light come on yet?
    let frame = 0;
    let last = 0;
    let pointer: { x: number; y: number } | null = null;
    // Kept as fractions of the photo, so the painting survives a resize.
    let brush: { x: number; y: number } | null = null;

    /** Where the photo sits in its box, matching object-fit: cover. */
    const cover = () => {
      const { width, height, left, top } = light.getBoundingClientRect();
      const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
      const w = photo.naturalWidth * scale;
      const h = photo.naturalHeight * scale;
      return { width, height, left, top, x: (width - w) / 2, y: (height - h) / 2, w, h, scale };
    };
    type Cover = ReturnType<typeof cover>;

    const dab = (x: number, y: number, r: number) => {
      const px = x * paint.width;
      const py = y * paint.height;
      const g = paintCtx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, "rgb(0 0 0 / 0.55)");
      g.addColorStop(0.45, "rgb(0 0 0 / 0.32)");
      g.addColorStop(0.75, "rgb(0 0 0 / 0.08)");
      g.addColorStop(1, "rgb(0 0 0 / 0)");
      paintCtx.fillStyle = g;
      paintCtx.fillRect(px - r, py - r, r * 2, r * 2);
    };

    const render = (c: Cover) => {
      const density = Math.min(window.devicePixelRatio, Math.max(1, 1 / c.scale));
      const w = Math.round(c.width * density);
      const h = Math.round(c.height * density);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.globalCompositeOperation = "copy";
      ctx.drawImage(photo, c.x, c.y, c.w, c.h);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(paint, c.x, c.y, c.w, c.h);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!pointer) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const c = cover();
      const to = {
        x: (pointer.x - c.left - c.x) / c.w,
        y: (pointer.y - c.top - c.y) / c.h,
      };
      // Start inside the opening light, so the colour spreads out of it.
      brush ??= { x: (c.width * 0.68 - c.x) / c.w, y: (c.height * 0.55 - c.y) / c.h };
      const from = { ...brush };
      const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-9 * dt);
      brush.x += (to.x - from.x) * ease;
      brush.y += (to.y - from.y) * ease;

      const radius = Math.min(Math.max(c.width * 0.15, 140), 300);
      const r = (radius / c.w) * paint.width;
      const moved = Math.hypot((brush.x - from.x) * c.w, (brush.y - from.y) * c.h);
      const dabs = Math.max(1, Math.ceil(moved / (radius * 0.2)));
      for (let i = 1; i <= dabs; i++) {
        const t = i / dabs;
        dab(from.x + (brush.x - from.x) * t, from.y + (brush.y - from.y) * t, r);
      }
      render(c);

      const left = Math.hypot((to.x - brush.x) * c.w, (to.y - brush.y) * c.h);
      if (left > 0.5) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (!lit || !finePointer.matches || e.pointerType === "touch" || !photo.naturalWidth) return;
      const box = light.getBoundingClientRect();
      if (e.clientY > box.bottom) return; // Past the hero.
      if (!paint.dataset.ready) {
        paint.width = PAINT_WIDTH;
        paint.height = Math.round((PAINT_WIDTH * photo.naturalHeight) / photo.naturalWidth);
        paint.dataset.ready = "true";
      }
      pointer = { x: e.clientX, y: e.clientY };
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const onLit = () => {
      lit = true;
    };
    const resize = new ResizeObserver(() => {
      if (brush) render(cover());
    });

    light.addEventListener("animationend", onLit);
    window.addEventListener("pointermove", onMove, { passive: true });
    resize.observe(light);
    return () => {
      light.removeEventListener("animationend", onLit);
      window.removeEventListener("pointermove", onMove);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full max-md:hidden" />
      <div ref={lightRef} className="house-light absolute inset-0">
        {children}
      </div>
    </>
  );
}
