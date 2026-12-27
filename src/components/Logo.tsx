import Mark from "@/components/Mark";

export default function Logo() {
  return (
    <span className="flex select-none items-center gap-3 text-ink">
      <Mark className="h-7 w-auto md:h-6" />
      <span className="sr-only font-display text-[15px] font-medium tracking-[-0.01em] md:not-sr-only">
        Roov Designs
      </span>
    </span>
  );
}
