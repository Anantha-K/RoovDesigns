import type { MetadataRoute } from "next";
import { projects, SERVICE_ORDER } from "@/data/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...SERVICE_ORDER.map((id) => ({ url: `${SITE_URL}/services/${id}` })),
    ...projects.map(({ id, tour }) => ({
      url: `${SITE_URL}/portfolio/${id}`,
      images: tour.map(({ src }) => SITE_URL + src),
    })),
  ];
}
