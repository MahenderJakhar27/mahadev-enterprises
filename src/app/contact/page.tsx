import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { ProfileLinks } from "@/components/ProfileLinks";
import { business } from "@/config/business";
import { generalMessage, whatsappUrl } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/contact",
  "Contact Us",
  `Contact ${business.name} in ${business.locality}, ${business.city} for stainless steel railing fittings, pillars and pipes. Phone, WhatsApp, address and hours.`,
);

export default function ContactPage() {
  const whatsapp = whatsappUrl(generalMessage);
  const details = [
    {
      icon: MapPin,
      label: "Address",
      value: business.address ?? `${business.locality}, ${business.city}`,
      href: business.mapsUrl,
    },
    {
      icon: Phone,
      label: "Phone",
      value: business.phone,
      href: business.phone && `tel:${business.phone.replace(/[^\d+]/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: whatsapp && "Message us on WhatsApp",
      href: whatsapp,
    },
    {
      icon: Mail,
      label: "Email",
      value: business.email,
      href: business.email && `mailto:${business.email}`,
    },
    { icon: Clock, label: "Hours", value: business.hours?.label, href: null },
  ].filter((d) => d.value);

  return (
    <>
      <PageIntro title="Contact us">
        Call, message or visit the shop. Tell us the product, size and
        quantity, and we can give you a price.
      </PageIntro>
      <div className="section shell grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <section>
          <h2 className="text-2xl">{business.name}</h2>
          <ul className="mt-6 space-y-5">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden />
                <div>
                  <p className="text-slate">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http") && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="font-medium wrap-anywhere underline underline-offset-4"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <ProfileLinks className="mt-8 border-t border-line pt-5" />
        </section>
        <section id="enquiry" aria-labelledby="enquiry-title">
          <h2 id="enquiry-title" className="mb-6 text-2xl">
            Send an enquiry
          </h2>
          <Suspense
            fallback={<div className="min-h-[34rem]" aria-busy="true" />}
          >
            <ContactForm />
          </Suspense>
        </section>
      </div>
    </>
  );
}
