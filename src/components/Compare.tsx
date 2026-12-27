"use client";

import { useRef, type ReactNode } from "react";

/** Two pictures in one frame, with a line of light to drag between them. */
export default function Compare({
  label,
  left,
  right,
  leftName,
  rightName,
}: {
  label: string;
  left: ReactNode;
  right: ReactNode;
  leftName: string;
  rightName: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (value: string) => {
    const el = ref.current!;
    el.dataset.held = "";
    el.style.setProperty("--split", `${value}%`);
  };

  return (
    <div ref={ref} className="compare absolute inset-0">
      <div className="absolute inset-0">{right}</div>
      <div className="compare-left absolute inset-0">{left}</div>
      <span className="compare-name left-4 md:left-6">{leftName}</span>
      <span className="compare-name right-4 md:right-6">{rightName}</span>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        defaultValue={50}
        aria-label={label}
        onChange={(e) => move(e.target.value)}
        className="compare-range"
      />
      <div aria-hidden className="compare-light">
        <span />
      </div>
    </div>
  );
}
