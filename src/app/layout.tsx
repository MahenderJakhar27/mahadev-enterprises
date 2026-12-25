import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { business } from "@/config/business";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: business.name,
  applicationName: business.name,
};

export const viewport: Viewport = { themeColor: "#16232a" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "HardwareStore",
            "@id": `${business.siteUrl}/#business`,
            name: business.name,
            alternateName: business.alternateName,
            url: business.siteUrl,
            image: `${business.siteUrl}/opengraph-image.jpg`,
            telephone: business.phone ?? undefined,
            email: business.email ?? undefined,
            taxID: business.gstin ?? undefined,
            openingHoursSpecification: business.hours && {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: business.hours.days,
              opens: business.hours.opens,
              closes: business.hours.closes,
            },
            hasMap: business.mapsUrl ?? undefined,
            address: {
              "@type": "PostalAddress",
              streetAddress: business.address ?? undefined,
              addressLocality: `${business.locality}, ${business.city}`,
              postalCode: business.postalCode ?? undefined,
              addressCountry: "IN",
            },
            sameAs: [business.links.indiamart, business.links.justdial],
          }}
        />
      </body>
    </html>
  );
}
