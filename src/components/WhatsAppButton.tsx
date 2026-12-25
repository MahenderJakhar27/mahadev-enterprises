import { MessageCircle } from "lucide-react";
import { generalMessage, whatsappUrl } from "@/lib/enquiry";

/** Appears on every page once the WhatsApp number is configured. */
export function WhatsAppButton() {
  const href = whatsappUrl(generalMessage);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex h-14 items-center gap-2 rounded-full bg-[#0b6b3a] px-4 font-semibold text-white shadow-lg transition-colors hover:bg-[#084f2b] sm:px-5"
    >
      <MessageCircle aria-hidden />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
