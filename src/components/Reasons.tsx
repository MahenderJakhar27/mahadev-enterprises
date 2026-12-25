import { business } from "@/config/business";
import { categories, products } from "@/data/products";

const reasons = [
  {
    title: "Everything for one railing",
    text: `Pillars, balusters, spigots, brackets, pipes, bends and base plates. ${products.length} products in ${categories.length} categories, from one shop.`,
  },
  {
    title: "SS 202 and SS 304",
    text: "We stock railing and pipe fittings in both grades. Tell us where the railing will stand and ask which grade suits it.",
  },
  {
    title: `Authorised dealer for ${business.authorisedDealer}`,
    text: "Ask us about ARCHi glass spigots and railing fittings.",
  },
  {
    title: "Finishes to match",
    text: "Mirror, satin and matt steel, along with gold, rose gold and black PVD coating on selected products.",
  },
  {
    title: "A shop you can visit",
    text: "See and handle the fittings before you buy, at Raghushree Market in Ajmeri Gate.",
  },
  {
    title: "Listings you can check",
    text: "Every product card opens its own listing on IndiaMART or Justdial.",
  },
];

export function Reasons({ limit }: { limit?: number }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {reasons.slice(0, limit).map(({ title, text }) => (
        <li key={title} className="reveal border-t-2 border-gold pt-5">
          <h3 className="text-xl">{title}</h3>
          <p className="mt-2 max-w-md text-slate">{text}</p>
        </li>
      ))}
    </ul>
  );
}
