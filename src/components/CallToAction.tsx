import Link from "next/link";
import { ProfileLinks } from "./ProfileLinks";

export function CallToAction() {
  return (
    <section className="bg-steel">
      <div className="shell flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div>
          <h2 className="title max-w-xl">
            Send us your list and we will quote for it
          </h2>
          <ProfileLinks className="mt-5 flex flex-wrap gap-x-8" />
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#enquiry" className="btn btn-solid">
            Send an enquiry
          </Link>
          <Link href="/products" className="btn btn-line">
            Explore products
          </Link>
        </div>
      </div>
    </section>
  );
}
