import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import PageMotion from "@/components/PageMotion";
import { projects } from "@/data/content";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => projects.find((p) => String(p.id) === id);

/** Where each picture hangs, on a 12-column wall. */
const PLACE = {
  wide: "md:col-span-12",
  left: "md:col-span-8",
  right: "md:col-span-8 md:col-start-5",
  half: "md:col-span-6",
};

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).id);
  if (!project) return {};
  return pageMeta({
    title: project.title,
    description: `${project.summary} Designed by Roov Designs in Angamaly, Kerala.`,
    path: `/portfolio/${project.id}`,
    image: { url: `/share-${project.id}.jpg`, alt: project.wall[0].alt },
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = find((await params).id);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const cover = project.wall[0];

  return (
    // The key gives each project a fresh page, so its scroll animation starts over.
    <div key={project.id} className="bg-page text-ink">
      <main>
        {/* The picture you clicked fills the screen, then settles back into its frame as you scroll. */}
        <div data-step-back className="relative h-[62svh] w-full overflow-hidden md:h-[74svh]">
          <Image src={cover.src} alt={cover.alt} fill preload sizes="100vw" className="object-cover" />
        </div>

        <header className="flex flex-col gap-6 px-6 pb-20 pt-8 md:flex-row md:items-end md:justify-between md:px-12 md:pb-32">
          <div>
            <h1 className="text-balance font-display text-[clamp(3rem,7.4vw,8rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              {project.title}
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft md:text-xl">{project.summary}</p>
          </div>
          <Link href="/#portfolio" className="lit-link shrink-0 self-start font-display text-base font-medium md:self-auto md:pb-1">
            All projects
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-x-6 gap-y-14 px-6 md:grid-cols-12 md:gap-y-28 md:px-12">
          {project.tour.map(({ src, caption, ratio, place }) => (
            <figure key={src} className={PLACE[place]}>
              <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: ratio }}>
                <div data-drift className="absolute inset-x-0 -inset-y-[6%]">
                  <Image
                    src={src}
                    alt={caption}
                    fill
                    sizes={place === "wide" ? "100vw" : "(max-width: 767px) 100vw, 72vw"}
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-4 text-pretty text-base leading-relaxed text-ink-soft md:text-[17px]">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <section className="flex flex-col items-start gap-8 px-6 py-28 md:px-12 md:py-44">
          <h2
            data-rise
            className="max-w-[11em] text-balance font-display text-[clamp(2.5rem,5.4vw,5.75rem)] font-medium leading-none tracking-[-0.046em]"
          >
            Planning something like this?
          </h2>
          <Link href="/#contact" className="cta px-7 py-4 text-base">
            Start a project
          </Link>
        </section>

        <Link
          href={`/portfolio/${next.id}`}
          data-cursor-text="View project"
          className="next-project grid items-center gap-x-16 gap-y-8 overflow-hidden pb-24 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:pb-36"
        >
          <div className="px-6 md:pl-12 md:pr-0">
            <p className="font-display text-base font-medium text-ink-soft">Next project</p>
            <h2 className="mt-3 text-balance font-display text-[clamp(2.25rem,4.3vw,4.5rem)] font-medium leading-none tracking-[-0.044em]">
              {next.title}
            </h2>
            <span className="mt-6 inline-block font-display text-base font-medium text-accent">View project</span>
          </div>
          <div data-slide-in className="relative ml-6 aspect-[3/2] max-h-[72svh] overflow-hidden rounded-l-xl md:ml-0">
            <Image
              src={next.wall[0].src}
              alt={next.wall[0].alt}
              fill
              sizes="(max-width: 767px) 100vw, 66vw"
              className="next-photo object-cover"
            />
          </div>
        </Link>
      </main>
      <Footer />
      <PageMotion />
    </div>
  );
}
