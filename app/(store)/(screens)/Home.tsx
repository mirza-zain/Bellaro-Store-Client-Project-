import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Products from "../(component)/Product";

const CATEGORY_LINKS = [
  { label: "All products", href: "/products" },
  { label: "Loafers", href: "/products?category=Footwear&subCategory=Loafers" },
  {
    label: "Moccasins",
    href: "/products?category=Footwear&subCategory=Moccasins",
  },
  { label: "Slides", href: "/products?category=Footwear&subCategory=Slides" },
  { label: "Perfumes", href: "/products?category=Perfumes" },
];

export default function HomePage() {
  return (
    <div className="w-full flex flex-col gap-6 sm:gap-8">
      {/* Compact hero */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-1 sm:pt-3">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] border border-[#e4dccd] bg-[#f4efe6]">
          <div className="grid md:grid-cols-2 md:min-h-[380px]">
            <div className="relative order-1 md:order-2 h-52 sm:h-64 md:h-auto overflow-hidden">
              <Image
                src="/images/hero-banner.jpg"
                alt="Bellaro handcrafted leather footwear"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            <div className="order-2 md:order-1 flex flex-col justify-center px-5 py-7 sm:px-9 sm:py-9 lg:px-11">
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a8844f]" />
                Handcrafted in Karachi
              </p>

              <h1 className="mt-2.5 text-[2rem] leading-[1.02] sm:text-[2.6rem] lg:text-[3.1rem] font-extrabold tracking-[-0.04em] text-neutral-950 text-balance">
                Leather that moves with you.
              </h1>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
                Loafers, moccasins and slides in full-grain leather — softly
                cushioned, quietly refined.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-xs sm:text-sm font-bold text-white transition hover:bg-neutral-800"
                >
                  Shop now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products?category=Perfumes"
                  className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 underline underline-offset-4 transition hover:text-black"
                >
                  Perfumes
                </Link>
              </div>

              <p className="mt-5 text-[10px] sm:text-[11px] leading-relaxed text-neutral-500">
                Free delivery over PKR 8,000 · COD in Karachi · 24-hour size
                exchange
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick category links */}
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="shrink-0 pr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
            Shop
          </span>
          {CATEGORY_LINKS.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition ${
                index === 0
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 hover:text-neutral-950"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Best sellers — the main focus */}
      <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-neutral-950">
              Best sellers
            </h2>
            <p className="mt-1 text-[11px] sm:text-xs text-neutral-500">
              Most-ordered pairs, ready to ship.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 underline underline-offset-4 transition hover:text-black"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-5">
          <Products limit={8} />
        </div>
      </section>
    </div>
  );
}
