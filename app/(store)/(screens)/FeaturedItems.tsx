import Link from "next/link";
import Products from "../(component)/Product";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";

export default function FeaturedItems() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow justify-center">Most loved</p>
        <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-neutral-950">
          Most popular
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 leading-relaxed">
          The pairs our customers keep coming back for — handcrafted comfort,
          quietly refined.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 mt-7">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="animate-pulse flex flex-col gap-2.5">
                <div className="w-full aspect-[4/5] bg-neutral-200 rounded-xl sm:rounded-2xl" />
                <div className="h-3.5 bg-neutral-200 rounded w-3/4" />
                <div className="h-3 bg-neutral-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        }
      >
        <div className="mt-7">
          <Products limit={8} category="Footwear" />
        </div>
      </Suspense>

      <div className="mt-7 flex justify-center">
        <Link
          href="/products?category=Footwear"
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-900/15 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-900 transition hover:border-neutral-900/40 hover:bg-neutral-50"
        >
          View all footwear
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
