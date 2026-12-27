import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import RouteLine from "@/components/RouteLine";
import { pageMeta, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// The font files live in the project, so a build never depends on reaching Google Fonts.
const inter = localFont({
  variable: "--font-inter",
  src: "../fonts/inter.woff2",
  weight: "100 900",
});

const poppins = localFont({
  variable: "--font-poppins",
  src: [
    { path: "../fonts/poppins-400.woff2", weight: "400" },
    { path: "../fonts/poppins-500.woff2", weight: "500" },
    { path: "../fonts/poppins-600.woff2", weight: "600" },
  ],
});

const TITLE = "Roov Designs | Architecture and interior design in Angamaly, Kerala";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({ title: TITLE, description: SITE_DESCRIPTION, path: "/" }),
  title: { default: TITLE, template: "%s | Roov Designs" },
};

/** Tells search engines who the studio is, where, and when it's open. */
const studio = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#studio`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/share.jpg`,
  email: "roov.designs26@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Angamaly",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "10:00",
    closes: "18:00",
  },
  sameAs: ["https://www.instagram.com/roov.designs/", "https://www.facebook.com/roovdesigns26/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page text-ink font-sans selection:bg-lavender selection:text-brand">
        {/* Runs before the first paint, so a saved light theme never flashes dark. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Loader />
        <RouteLine />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studio).replace(/</g, "\\u003c") }} />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
