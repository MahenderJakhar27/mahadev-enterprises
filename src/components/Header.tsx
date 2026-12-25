"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/config/business";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) setOpen(false);
      }}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="border-b-2 border-transparent py-2 font-medium text-slate transition-colors hover:text-ink aria-[current=page]:border-teal aria-[current=page]:text-ink"
            >
              {label}
            </Link>
          ))}
          <Link href="/contact#enquiry" className="btn btn-solid">
            Send an enquiry
          </Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-12 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full grid overflow-hidden bg-white shadow-lg transition-[grid-template-rows,visibility] duration-300 ease-out lg:hidden ${
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <ul className="shell pt-2 pb-6">
            {navigation.map(({ href, label }) => (
              <li key={href} className="border-b border-line">
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="block py-4 text-lg font-medium aria-[current=page]:text-teal"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <Link href="/contact#enquiry" className="btn btn-solid w-full">
                Send an enquiry
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
