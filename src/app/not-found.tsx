import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell section">
      <h1 className="display">Page not found</h1>
      <p className="mt-5 max-w-md text-lg text-slate">
        This page does not exist. Our products are a good place to restart.
      </p>
      <Link href="/products" className="btn btn-solid mt-8">
        Explore products
      </Link>
    </section>
  );
}
