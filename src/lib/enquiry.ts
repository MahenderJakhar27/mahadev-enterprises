import { business } from "@/config/business";

export const productMessage = (productName: string) =>
  `Hello, I visited the ${business.name} website and am interested in ${productName}. Please share more details and pricing.`;

export const generalMessage = `Hello, I visited the ${business.name} website and would like to know more about your products.`;

/** Returns null if no WhatsApp number is set in src/config/business.ts. */
export function whatsappUrl(message: string): string | null {
  const digits = business.whatsapp?.replace(/\D/g, "");
  return digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : null;
}
