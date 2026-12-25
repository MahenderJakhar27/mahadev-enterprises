import Link from "next/link";
import { business, navigation } from "@/config/business";
import { categories, categorySlug } from "@/data/products";
import { generalMessage, whatsappUrl } from "@/lib/enquiry";
import { Logo } from "./Logo";
import { ProfileLinks } from "./ProfileLinks";

const linkClass = "inline-block py-1.5 text-steel hover:text-white";

export function Footer() {
  const whatsapp = whatsappUrl(generalMessage);
  return (
    <footer className="bg-ink pt-16 pb-28 text-white">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.5fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-steel">
            Stockist of stainless steel pipes, pipe fittings and railing
            fittings in {business.locality}, {business.city}.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-base">Pages</h2>
          <ul>
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base">Products</h2>
          <ul>
            {categories.map((c) => (
              <li key={c}>
                <Link
                  href={`/products#${categorySlug(c)}`}
                  className={linkClass}
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-base">Contact</h2>
          <ul>
            <li className="py-1.5 text-steel">
              {business.address ?? `${business.locality}, ${business.city}`}
            </li>
            {business.hours && (
              <li className="py-1.5 text-steel">{business.hours.label}</li>
            )}
            {business.phone && (
              <li>
                <a
                  className={linkClass}
                  href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}
                >
                  {business.phone}
                </a>
              </li>
            )}
            {whatsapp && (
              <li>
                <a
                  className={linkClass}
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message us on WhatsApp
                </a>
              </li>
            )}
            {business.email && (
              <li>
                <a
                  className={`${linkClass} wrap-anywhere`}
                  href={`mailto:${business.email}`}
                >
                  {business.email}
                </a>
              </li>
            )}
          </ul>
          <ProfileLinks className="mt-2" />
        </div>
      </div>
    </footer>
  );
}
