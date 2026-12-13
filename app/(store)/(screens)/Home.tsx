import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Check,
  MapPin,
  RotateCcw,
  Truck,
} from "lucide-react";
import FeaturedItems from "./FeaturedItems";
import Reviews from "./Reviews";
import CategoryShowcase from "../(component)/CategoryShowcase";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col gap-9 sm:gap-14">
      {/* 1. Editorial split hero */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-1 sm:pt-4">
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] border border-[#e6dfd2] bg-[#f5f1e8]">
          <div className="grid md:grid-cols-2 md:min-h-[470px]">
            {/* Copy */}
            <div className="order-2 md:order-1 flex flex-col justify-center px-5 py-7 sm:px-9 sm:py-11 lg:px-12">
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a8844f]" />
                Handcrafted in Karachi
              </p>

              <h1 className="mt-3.5 text-[2.1rem] leading-[1.03] sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-[-0.035em] text-neutral-950 text-balance">
                Leather that moves with you.
              </h1>

              <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-neutral-600">
                Quietly luxurious loafers, moccasins and slides — hand-finished
                in small batches with full-grain leather and cushioned comfort.
                Signature parfums to complete the ritual.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/products?category=Footwear"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-neutral-800"
                >
                  Shop Footwear
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products?category=Perfumes"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-900/20 bg-white/50 px-5 py-3 text-xs sm:text-sm font-bold text-neutral-900 transition hover:bg-white"
                >
                  Explore Parfums
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] sm:text-[11px] font-medium text-neutral-500">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-neutral-700" />
                  Free delivery over PKR 8,000
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-neutral-700" />
                  24-hour exchanges
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Banknote className="w-3.5 h-3.5 text-neutral-700" />
                  COD inside Karachi
                </span>
              </div>
            </div>

            {/* Visual */}
            <div className="relative order-1 md:order-2 h-60 sm:h-80 md:h-auto overflow-hidden">
              <Image
                src="/images/hero-banner.jpg"
                alt="Bellaro handcrafted leather footwear"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              <div className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border border-white/25" />
              <div className="pointer-events-none absolute -right-4 -bottom-20 h-56 w-56 rounded-full border border-white/15" />
              <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-900 shadow-sm backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  New season 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category tiles */}
      <CategoryShowcase />

      {/* 3. Most popular products */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <FeaturedItems />
      </section>

      {/* 4. Brand standard */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 overflow-hidden rounded-[26px] sm:rounded-[34px] border border-neutral-200/80 bg-white">
          <div className="relative min-h-[260px] sm:min-h-[340px] md:min-h-[400px] bg-[#f5f1e8]">
            <Image
              src="/images/product1.jpg"
              alt="Bellaro leather loafer detail"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <p className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a8844f]" />
              The Bellaro standard
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.03em] text-neutral-950">
              Made by hand. Worn for years.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-neutral-600">
              Every pair begins with full-grain leather, a breathable lining and
              a cushioned memory footbed. The result is quiet, everyday luxury
              that feels broken-in from the first step.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
              {[
                "Genuine full-grain leather upper",
                "Memory-foam comfort footbed",
                "Hand-finished in Karachi",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-950 text-white">
                    <Check className="w-3 h-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/products"
              className="group mt-6 inline-flex w-fit items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 underline underline-offset-4"
            >
              Explore the collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Customer stories */}
      <Reviews />

      {/* 6. Service promise */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5 rounded-2xl sm:rounded-3xl border border-neutral-200/80 bg-white p-4 sm:p-6">
          {[
            {
              icon: Truck,
              title: "Free express delivery",
              text: "On orders over PKR 8,000",
            },
            {
              icon: Banknote,
              title: "Cash on delivery",
              text: "Inside Karachi only",
            },
            {
              icon: RotateCcw,
              title: "24-hour exchanges",
              text: "Size fit, contact within 24 hours",
            },
            {
              icon: MapPin,
              title: "Visit the store",
              text: "Zamzama, DHA Phase 5",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f5f1e8] text-neutral-900">
                <item.icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-neutral-900 leading-tight">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[10px] sm:text-[11px] leading-snug text-neutral-500">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
