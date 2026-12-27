/**
 * The site's public address. When it gets its own domain, set NEXT_PUBLIC_SITE_URL
 * where it is hosted (for example https://example.com).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://roovdesigns.vercel.app").replace(/\/+$/, "");

export const SITE_NAME = "Roov Designs";

export const SITE_DESCRIPTION =
  "Architecture and interior design studio in Angamaly, Kerala. Interiors, house plans, 3D elevations, rendering and help with plan approval.";

/** Search and sharing details for one page. */
export function pageMeta({ title, description, path, image }: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}) {
  const images = [{ width: 1200, height: 630, ...(image ?? { url: "/share.jpg", alt: "A house with steep tiled roofs, beside the Roov Designs logo" }) }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website" as const, siteName: SITE_NAME, locale: "en_IN", url: path, title, description, images },
    twitter: { card: "summary_large_image" as const, title, description, images },
  };
}
