import Image from "next/image";
import { BusinessFacts } from "@/components/BusinessFacts";
import { CallToAction } from "@/components/CallToAction";
import { PageIntro } from "@/components/PageIntro";
import { business } from "@/config/business";
import { categories, products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/about",
  "About Us",
  `${business.name} is a stockist of stainless steel pipes, pipe fittings and railing fittings in ${business.locality}, ${business.city}.`,
);

const topics = [
  {
    title: "What we deal in",
    text: `Our range covers ${products.length} products in ${categories.length} categories: master pillars, balusters, glass spigots, brackets, railing balls, base plates, pipes, bends, and hardware for gates and doors.`,
  },
  {
    title: "How we work",
    text: "We are a trading and wholesale business. Tell us the product, size and quantity, by phone, on WhatsApp or at the counter, and we will quote for it.",
  },
  {
    title: "Quality",
    text: "Steel grade, finish and thickness decide how a railing looks and lasts. We deal in SS 202 and SS 304. Ask us the grade of any piece before you buy.",
  },
  {
    title: "Our customers",
    text: "We welcome fabricators, contractors, shops and homeowners, for a single staircase or for regular supply.",
  },
  {
    title: "What we value",
    text: "Clear prices, honest answers about grade and finish, and being easy to reach.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro title={`About ${business.name}`}>
        We are a stockist of stainless steel pipes, pipe fittings and railing
        fittings in {business.locality}, {business.city}.
      </PageIntro>
      <div className="section shell grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Image
            src="/shop/shop-sign.webp"
            alt="Our signboard: Mahadev Enterprises, stockist of all types of SS pipe, pipe fittings and railing fittings in grade 202 and 304"
            width={1240}
            height={568}
            sizes="(min-width: 1024px) 660px, 100vw"
            loading="eager"
            className="mb-14 w-full rounded"
          />
          <div className="space-y-12">
            {topics.map(({ title, text }) => (
              <section key={title} className="reveal">
                <h2 className="text-2xl">{title}</h2>
                <p className="mt-3 max-w-xl text-lg text-slate">{text}</p>
              </section>
            ))}
          </div>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="mb-5 text-2xl">Business details</h2>
          <BusinessFacts />
        </aside>
      </div>
      <CallToAction />
    </>
  );
}
