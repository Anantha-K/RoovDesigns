import Image from "next/image";
import { Check } from "lucide-react";
import Compare from "@/components/Compare";
import HouseDrawing from "@/components/HouseDrawing";
import { FloorPlan, FrontElevation } from "@/components/ServiceDrawings";

const SIZES = "(max-width: 767px) 100vw, 92vw";

const photo = (src: string, alt: string) => (
  <Image src={src} alt={alt} fill preload sizes={SIZES} className="object-cover" />
);

/** Each service shows its own work: the plan draws itself, the drawing becomes the render, and so on. */
const STAGES: Record<number, { ratio: number; caption?: string; stage: React.ReactNode }> = {
  1: {
    ratio: 1450 / 1089,
    caption: "One bedroom, two walls. Drag to compare them.",
    stage: (
      <Compare
        label="Compare the two bedroom walls"
        left={photo("/room-panels.jpg", "Bedroom with a fluted panel wall")}
        right={photo("/room-marble.jpg", "The same bedroom with a marble and brass wall")}
        leftName="Fluted panels"
        rightName="Marble and brass"
      />
    ),
  },
  2: {
    ratio: 1600 / 1095,
    stage: (
      <div className="stage-draw absolute inset-0">
        <FloorPlan lights />
      </div>
    ),
  },
  3: {
    ratio: 1600 / 1095,
    caption: "The front of a house, drawn and then built in 3D. Drag to compare.",
    stage: (
      <Compare
        label="Compare the drawing with the 3D elevation"
        left={
          <div className="absolute inset-0 bg-brand">
            <FrontElevation />
          </div>
        }
        right={photo("/P3.jpg", "3D elevation of the front of a house")}
        leftName="Drawing"
        rightName="3D elevation"
      />
    ),
  },
  4: {
    ratio: 1600 / 1077,
    caption: "The same view as a drawing and as a finished render. Drag to compare.",
    stage: (
      <Compare
        label="Compare the drawing with the render"
        left={
          <div className="absolute inset-0 bg-brand">
            <HouseDrawing />
          </div>
        }
        right={photo("/P1.jpg", "Finished render of a house with steep tiled roofs")}
        leftName="Drawing"
        rightName="Render"
      />
    ),
  },
  5: {
    ratio: 1600 / 1095,
    caption: "A sample floor plan, drawn up and approved.",
    stage: (
      <div className="stage-draw absolute inset-0">
        <FloorPlan />
        <div className="stage-stamp absolute bottom-[9%] right-[7%] flex items-center gap-2 rounded-full bg-lavender px-5 py-2.5 font-display text-base font-medium text-brand md:gap-3 md:px-8 md:py-4 md:text-3xl">
          <Check className="size-5 md:size-8" strokeWidth={2.5} />
          Approved
        </div>
      </div>
    ),
  },
};

export default function ServiceStage({ id }: { id: number }) {
  const { ratio, caption, stage } = STAGES[id];
  return (
    <figure>
      <div
        data-theme="dark"
        className="relative max-h-[84svh] w-full overflow-hidden rounded-xl bg-brand"
        style={{ aspectRatio: ratio }}
      >
        {stage}
      </div>
      {caption && (
        <figcaption className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-soft">{caption}</figcaption>
      )}
    </figure>
  );
}
