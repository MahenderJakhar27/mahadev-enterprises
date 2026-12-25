import { CallToAction } from "@/components/CallToAction";
import { PageIntro } from "@/components/PageIntro";
import { Reasons } from "@/components/Reasons";
import { business } from "@/config/business";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/why-choose-us",
  "Why Choose Us",
  `Why buyers choose ${business.name}: a full range of railing fittings, SS 202 and SS 304, and a shop you can visit in Ajmeri Gate.`,
);

const steps = [
  ["Pick your products", "Browse the product page, or tell us what the railing is for."],
  [
    "Send your list",
    "Share the size, grade and quantity by phone or WhatsApp.",
  ],
  [
    "Confirm the details",
    "Agree on finish, price and delivery with us before you order.",
  ],
];

export default function WhyChooseUsPage() {
  return (
    <>
      <PageIntro title="Why choose us">
        A railing is on show every day and has to stand firm. Here is what you
        can expect when you buy the parts from us.
      </PageIntro>
      <section className="section shell" aria-label="Reasons to choose us">
        <Reasons />
      </section>
      <section className="section bg-mist">
        <div className="shell">
          <h2 className="title">How an order starts</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="text-4xl font-semibold text-teal">{i + 1}</span>
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 max-w-sm text-slate">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
