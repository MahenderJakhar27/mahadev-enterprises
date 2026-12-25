"use client";

import { Search, X } from "lucide-react";
import { useDeferredValue, useRef, useState } from "react";
import { business } from "@/config/business";
import { categories, categorySlug, products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const words = useDeferredValue(query).toLowerCase().split(/\s+/).filter(Boolean);
  const results = products.filter(
    (p) =>
      (!category || p.category === category) &&
      words.every((w) => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(w)),
  );
  const groups = categories
    .map((c) => ({ name: c, items: results.filter((p) => p.category === c) }))
    .filter((g) => g.items.length > 0);

  const reset = () => {
    setQuery("");
    setCategory(null);
    input.current?.focus();
  };

  return (
    <>
      <div className="flex flex-col gap-5">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate"
            aria-hidden
          />
          <input
            ref={input}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products by name"
            placeholder="Search products by name"
            className="field px-11!"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute top-0 right-0 grid size-12 place-items-center"
            >
              <X className="size-5" aria-hidden />
            </button>
          )}
        </div>
        {categories.length > 1 && (
          <div
            role="group"
            aria-label="Filter by category"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0"
          >
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className="min-h-11 shrink-0 rounded border border-line px-4 font-medium transition-colors hover:border-teal aria-pressed:border-teal aria-pressed:bg-teal aria-pressed:text-white"
              >
                {c ?? "All products"}
              </button>
            ))}
          </div>
        )}
      </div>

      <p role="status" className="mt-6 text-slate">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>

      {groups.map((group) => (
        <section
          key={group.name}
          id={categorySlug(group.name)}
          aria-labelledby={`${categorySlug(group.name)}-title`}
          className="mt-8 mb-14"
        >
          <h2
            id={`${categorySlug(group.name)}-title`}
            className="mb-6 text-2xl"
          >
            {group.name}
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
            {group.items.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                eager={results.indexOf(p) < 4}
              />
            ))}
          </div>
        </section>
      ))}

      {results.length === 0 && (
        <div className="mt-8 mb-14 rounded bg-mist px-6 py-14 text-center">
          <h2 className="text-2xl">No products match your search</h2>
          <p className="mx-auto mt-3 max-w-md text-slate">
            Try a shorter name such as “spigot”, or look through our full
            listing on IndiaMART.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="btn btn-solid">
              Show all products
            </button>
            <a
              href={business.links.indiamart}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              Open IndiaMART
            </a>
          </div>
        </div>
      )}
    </>
  );
}
