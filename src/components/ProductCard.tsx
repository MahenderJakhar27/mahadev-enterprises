import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { productMessage, whatsappUrl } from "@/lib/enquiry";

const site = { indiamart: "IndiaMART", justdial: "Justdial" };

export function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  /** Load the photo at once. Use for cards visible without scrolling. */
  eager?: boolean;
}) {
  const whatsapp = whatsappUrl(productMessage(product.name));
  const enquiryClass =
    "inline-flex min-h-11 items-center self-start text-[0.95rem] font-medium text-slate underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink";

  return (
    <article className="card-in flex h-full flex-col">
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-1 flex-col overflow-hidden rounded border border-line bg-white transition duration-300 ease-out hover:border-teal hover:shadow-[0_14px_30px_-16px_rgb(22_35_42/0.45)]"
      >
        <div className="relative aspect-4/5 overflow-hidden border-b border-line bg-white">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              loading={eager ? "eager" : "lazy"}
              sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <span className="grid h-full place-items-center bg-mist p-4 text-center text-slate">
              Photo on request
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-3.5 sm:p-5">
          <p className="hidden text-sm text-slate sm:block">
            {product.category}
          </p>
          <h3 className="text-base leading-snug sm:mt-1 sm:text-lg">
            {product.name}
          </h3>
          <p className="mt-1.5 mb-4 text-[0.9375rem] leading-normal text-slate">
            {product.description}
          </p>
          <span className="mt-auto flex items-center justify-between gap-2 text-[0.9375rem] font-semibold text-teal">
            View on {site[product.source]}
            <ArrowUpRight
              className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
            <span className="sr-only">(opens in a new tab)</span>
          </span>
        </div>
      </a>
      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={enquiryClass}
        >
          Ask on WhatsApp
          <span className="sr-only"> about {product.name}</span>
        </a>
      ) : (
        <Link
          href={`/contact?product=${product.id}#enquiry`}
          className={enquiryClass}
        >
          Ask about this
          <span className="sr-only"> product: {product.name}</span>
        </Link>
      )}
    </article>
  );
}
