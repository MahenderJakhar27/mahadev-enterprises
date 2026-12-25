import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BusinessFacts } from "@/components/BusinessFacts";
import { CallToAction } from "@/components/CallToAction";
import { ProductCard } from "@/components/ProductCard";
import { Reasons } from "@/components/Reasons";
import { business } from "@/config/business";
import {
  categories,
  categorySlug,
  featuredProducts,
  products,
} from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  `${business.name} | SS Railing Fittings, Pillars and Pipes in Delhi`,
  `Stockist of stainless steel railing fittings, master pillars, glass spigots, balusters and pipes in ${business.locality}, ${business.city}. SS 202 and SS 304. Call ${business.phone}.`,
);

const heroPhotos = [
  { src: "/shop/pillars-wood.webp", alt: "Stainless steel and carved wood master pillars" },
  { src: "/shop/pillars-gold.webp", alt: "Gold PVD coated railing pillars" },
  { src: "/shop/pillars-etched.webp", alt: "Laser etched square master pillars" },
];

const linkClass =
  "inline-flex items-center gap-2 py-2 font-semibold text-teal hover:text-teal-dark";

export default function HomePage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="shell grid gap-10 py-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:py-14">
          <div>
            <p className="font-semibold text-gold">
              {business.name}, {business.locality}, {business.city}
            </p>
            <h1 className="display mt-4">
              Stainless steel railing fittings, pillars and pipes
            </h1>
            <p className="mt-6 max-w-lg text-lg text-steel">
              We stock what a staircase or balcony railing needs, from master
              pillars and glass spigots to pipes, bends and base plates, in SS
              202 and SS 304.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="btn bg-gold text-ink hover:bg-white"
              >
                Explore products
              </Link>
              <Link
                href="/contact"
                className="btn border border-white hover:bg-white hover:text-ink"
              >
                Contact us
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {heroPhotos.map(({ src, alt }) => (
              <div
                key={src}
                className="relative aspect-[16/25] overflow-hidden rounded bg-slate"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 200px, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="title">Product categories</h2>
          <Link href="/products" className={linkClass}>
            See all {products.length} products
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {categories.map((c) => {
            const items = products.filter((p) => p.category === c);
            const cover = items.find((p) => p.featured) ?? items[0];
            return (
              <li key={c}>
                <Link href={`/products#${categorySlug(c)}`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded border border-line bg-white">
                    {cover.image && (
                      <Image
                        src={cover.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 290px, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 text-lg leading-snug group-hover:text-teal">
                    {c}
                  </h3>
                  <p className="text-slate">{items.length} products</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section bg-mist">
        <div className="shell">
          <h2 className="title mb-10">Featured products</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section shell grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Image
          src="/shop/shop-entrance.webp"
          alt="Our shop at Raghushree Market, with master pillars on display beside the entrance"
          width={765}
          height={1020}
          sizes="(min-width: 1024px) 580px, 100vw"
          className="h-auto w-full rounded"
        />
        <div>
          <h2 className="title">Our shop in Ajmeri Gate</h2>
          <p className="mt-5 mb-8 max-w-lg text-lg text-slate">
            We supply fabricators, contractors, shops and homeowners. Come in
            to see the fittings, or send your list on WhatsApp.
          </p>
          <BusinessFacts />
          <Link href="/about" className={`mt-5 ${linkClass}`}>
            More about us <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="shell grid gap-10 pb-18 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pb-28">
        <h2 className="title">Why choose us</h2>
        <Reasons limit={4} />
      </section>

      <CallToAction />
    </>
  );
}
