import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import PageMotion from "@/components/PageMotion";
import ServiceStage from "@/components/ServiceStage";
import { SERVICE_ORDER, servicesList } from "@/data/content";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => servicesList.find((s) => String(s.id) === id);

export function generateStaticParams() {
  return servicesList.map(({ id }) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = find((await params).id);
  return service ? pageMeta({ title: service.title, description: `${service.summary} ${service.detail[0]}`, path: `/services/${service.id}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const service = find((await params).id);
  if (!service) notFound();
  const others = SERVICE_ORDER.filter((id) => id !== service.id).map((id) => servicesList.find((s) => s.id === id)!);

  return (
    // The key gives each service a fresh page, so its stage and scroll animation start over.
    <div key={service.id} className="bg-page text-ink">
      <main className="px-6 pt-28 md:px-12 md:pt-32">
        <header className="grid gap-x-16 gap-y-6 pb-10 md:pb-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end">
          <h1 className="text-balance font-display text-[clamp(2.75rem,7.4vw,8rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            {service.title}
          </h1>
          <p className="max-w-[34ch] text-pretty text-lg leading-relaxed text-ink-soft md:text-xl lg:pb-2">
            {service.summary}
          </p>
        </header>

        <ServiceStage id={service.id} />

        <section className="grid gap-x-16 gap-y-8 py-24 md:py-36 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <p
            data-rise
            className="max-w-[24em] text-pretty font-display text-[clamp(1.625rem,2.9vw,3rem)] font-medium leading-[1.16] tracking-[-0.032em]"
          >
            {service.detail[0]}
          </p>
          <div className="flex flex-col items-start gap-8 lg:pt-2">
            <p className="max-w-[38ch] text-pretty text-base leading-relaxed text-ink-soft md:text-[17px]">
              {service.detail[1]}
            </p>
            <Link href="/#contact" className="cta px-7 py-4 text-base">
              Start a project
            </Link>
          </div>
        </section>

        <nav aria-labelledby="other-services" className="pb-24 md:pb-36">
          <h2 id="other-services" className="font-display text-base font-medium text-ink-soft">
            Other services
          </h2>
          <ul className="lit-group mt-5 flex flex-col items-start gap-3 md:gap-4">
            {others.map(({ id, title }) => (
              <li key={id}>
                <Link
                  href={`/services/${id}`}
                  className="lit-link inline-block font-display text-[clamp(1.875rem,4.6vw,4.5rem)] font-medium leading-[1.12] tracking-[-0.042em]"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
      <PageMotion />
    </div>
  );
}
