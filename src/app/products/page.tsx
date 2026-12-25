import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { business } from "@/config/business";
import { categories, products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/products",
  "SS Railing Fittings, Pillars, Spigots and Pipes",
  `${products.length} stainless steel products from ${business.name}, ${business.city}: ${categories.slice(0, 5).join(", ").toLowerCase()} and more.`,
);

export default function ProductsPage() {
  return (
    <>
      <PageIntro title="Our products">
        {products.length} products in {categories.length} categories. Select any
        product to open its listing, or ask us about it on WhatsApp.
      </PageIntro>
      <div className="shell pt-10 pb-8 lg:pt-14">
        <ProductCatalogue />
      </div>
      <CallToAction />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${business.name} products`,
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Product",
              name: p.name,
              description: p.description,
              category: p.category,
              url: p.url,
              image: p.image ? `${business.siteUrl}${p.image}` : undefined,
            },
          })),
        }}
      />
    </>
  );
}
