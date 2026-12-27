"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { getServerTheme, getTheme, onThemeChange, setTheme, type Theme } from "@/lib/theme";

const useTheme = () => useSyncExternalStore(onThemeChange, getTheme, getServerTheme);

/** The new theme opens out in a circle from the button that was pressed. */
function changeTheme(next: Theme, from: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    setTheme(next);
    return;
  }

  const { left, top, width, height } = from.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = document.startViewTransition(() => setTheme(next));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 750,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // The browser skipped the animation (hidden tab, quick double click). The theme is already set.
    });
}

/** One icon, for the desktop bar. */
export default function ThemeSwitch({ className = "" }: { className?: string }) {
  const next = useTheme() === "dark" ? "light" : "dark";
  const Icon = next === "light" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={(e) => changeTheme(next, e.currentTarget)}
      aria-label={`Switch to ${next} theme`}
      className={`grid h-11 w-11 place-items-center text-ink ${className}`}
    >
      <Icon aria-hidden className="h-[17px] w-[17px]" strokeWidth={1.5} />
    </button>
  );
}

const CHOICES = [
  { theme: "light", label: "Light", Icon: Sun },
  { theme: "dark", label: "Dark", Icon: Moon },
] as const;

/** Both themes side by side, for the phone menu. */
export function ThemeChoice() {
  const current = useTheme();

  return (
    <div role="group" aria-label="Theme" className="relative grid grid-cols-2 rounded-full bg-ink/[0.08] p-1">
      <span
        aria-hidden
        className={`
          absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink
          transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none
          ${current === "dark" ? "translate-x-full" : ""}
        `}
      />
      {CHOICES.map(({ theme, label, Icon }) => (
        <button
          key={theme}
          type="button"
          aria-pressed={current === theme}
          onClick={(e) => current !== theme && changeTheme(theme, e.currentTarget)}
          className={`
            relative flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm
            outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-accent
            ${current === theme ? "text-page" : "text-ink"}
          `}
        >
          <Icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
          {label}
        </button>
      ))}
    </div>
  );
}
