import { ArrowUpRight } from "lucide-react";
import { business } from "@/config/business";

const links = [
  { href: business.links.indiamart, label: "View Our IndiaMART Profile" },
  { href: business.links.justdial, label: "Find Us on Justdial" },
];

export function ProfileLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={className}>
      {links.map(({ href, label }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1.5 font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {label}
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
