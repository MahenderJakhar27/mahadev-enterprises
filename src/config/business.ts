/**
 * Every business detail on the website comes from this file.
 *
 * Set a value to null to hide it from the site.
 */
export type Business = {
  name: string;
  alternateName: string;
  locality: string;
  city: string;
  siteUrl: string;
  /** Digits only, with country code and no plus sign, e.g. 91 then 10 digits. */
  whatsapp: string | null;
  /** As it should be read by people, e.g. "+91 00000 00000". */
  phone: string | null;
  /** Second number, shown with the first in "Business details". */
  secondPhone: string | null;
  email: string | null;
  /** Full shop address, one line. */
  address: string | null;
  postalCode: string | null;
  /** The "Share" link of your shop on Google Maps. */
  mapsUrl: string | null;
  hours: {
    label: string;
    opens: string;
    closes: string;
    days: string[];
  } | null;
  gstin: string | null;
  authorisedDealer: string | null;
  links: { indiamart: string; justdial: string };
};

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const business: Business = {
  name: "Mahadev Enterprises",
  // Other spelling, given to search engines only.
  alternateName: "Maha Dev Enterprises",
  locality: "Ajmeri Gate",
  city: "Delhi",

  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
  ).replace(/\/$/, ""),

  // The number on the shop signboard.
  whatsapp: "919971712922",
  phone: "+91 99717 12922",
  secondPhone: "+91 80947 70669",
  email: "mahadeventerprises1210@gmail.com",
  address: "63-C, Raghushree Market (Basement), Ajmeri Gate, Delhi 110006",
  postalCode: "110006",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mahadev+Enterprises+Raghushree+Market+Ajmeri+Gate+Delhi+110006",
  hours: {
    label: "Monday to Saturday, 10:45 am to 7:15 pm",
    opens: "10:45",
    closes: "19:15",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
  gstin: "07BFDPJ5834G1ZI",
  authorisedDealer: "ARCHi steel india",

  links: {
    indiamart: "https://www.indiamart.com/mahadeventerprises-225889607/",
    justdial:
      "https://www.justdial.com/Delhi/Mahadev-Enterprises-Ajmeri-Gate/011PXX11-XX11-231209134046-E2L7_BZDET",
  },
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/contact", label: "Contact Us" },
] as const;
