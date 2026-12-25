import Link from "next/link";
import { business } from "@/config/business";

/** Vector redraw of the ME monogram on the shop signboard. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden>
        <rect
          width="48"
          height="48"
          rx="8"
          fill={light ? "#22343d" : "#16232a"}
        />
        <g fill="none" stroke="#d9a13c" strokeWidth="3">
          <circle cx="24" cy="24" r="18" />
          <path d="M13 32V17l6 8 6-8v24" strokeLinejoin="round" />
          <path d="M37 17h-7v14h7M30 24h6" />
        </g>
      </svg>
      <span className="text-lg font-semibold leading-tight tracking-tight [font-stretch:112%]">
        {business.name}
      </span>
    </Link>
  );
}
