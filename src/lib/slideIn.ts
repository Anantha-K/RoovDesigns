/**
 * Touch screens scroll on their own thread, so anything a script moves in step with the
 * scroll trails behind it and judders. There, photos slide in once, by themselves.
 */
export const TOUCH = "(prefers-reduced-motion: no-preference) and (hover: none), (prefers-reduced-motion: no-preference) and (max-width: 767px)";
export const POINTER = "(prefers-reduced-motion: no-preference) and (hover: hover) and (min-width: 768px)";

/** Slides each photo in from the right the first time it comes into view. */
export function slideInOnce(photos: HTMLElement[], from: string) {
  const start = `translate3d(${from}, 0, 0)`;
  // Leave alone whatever is already on screen, or above it.
  const waiting = new Set(photos.filter((photo) => photo.getBoundingClientRect().top > window.innerHeight));
  const running: Animation[] = [];
  let stopped = false;

  const rest = (photo: HTMLElement) => {
    photo.style.transform = "";
    photo.style.willChange = "";
  };

  const slide = async (photo: HTMLElement, delay: number) => {
    // Unpacking a big photo halfway through would drop frames, so do it first.
    const ready = photo.querySelector("img")?.decode().catch(() => {});
    await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 500))]);
    if (stopped) return;
    const animation = photo.animate([{ transform: start }, { transform: "translate3d(0, 0, 0)" }], {
      duration: 1000,
      delay,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both",
    });
    running.push(animation);
    animation.onfinish = () => {
      rest(photo);
      animation.cancel();
    };
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          slide(target as HTMLElement, i * 90);
        });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  waiting.forEach((photo) => {
    photo.style.transform = start;
    photo.style.willChange = "transform";
    observer.observe(photo);
  });

  return () => {
    stopped = true;
    observer.disconnect();
    running.forEach((animation) => animation.cancel());
    waiting.forEach(rest);
  };
}
