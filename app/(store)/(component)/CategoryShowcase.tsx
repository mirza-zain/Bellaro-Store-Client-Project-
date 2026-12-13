import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getStoreProducts } from "@/app/lib/actions/store";
import { getOptimizedImageUrl } from "@/app/lib/utils/image";
import SafeImage from "./SafeImage";

type CategoryTile = {
  label: string;
  blurb: string;
  href: string;
  category: string;
  subCategory?: string;
  fallback: string;
};

const TILES: CategoryTile[] = [
  {
    label: "Loafers",
    blurb: "Horsebit & penny",
    href: "/products?category=Footwear&subCategory=Loafers",
    category: "Footwear",
    subCategory: "Loafers",
    fallback:
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Moccasins",
    blurb: "Suede driving soles",
    href: "/products?category=Footwear&subCategory=Moccasins",
    category: "Footwear",
    subCategory: "Moccasins",
    fallback:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Slides",
    blurb: "Cushioned comfort",
    href: "/products?category=Footwear&subCategory=Slides",
    category: "Footwear",
    subCategory: "Slides",
    fallback:
      "https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Parfums",
    blurb: "Signature scents",
    href: "/products?category=Perfumes",
    category: "Perfumes",
    fallback:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
  },
];

export default async function CategoryShowcase() {
  const products = await getStoreProducts();

  const tiles = TILES.map((tile) => {
    const match = products.find((product) => {
      if (product.category?.toLowerCase() !== tile.category.toLowerCase()) {
        return false;
      }
      if (!tile.subCategory) return true;
      return (
        product.subCategory?.toLowerCase() === tile.subCategory.toLowerCase()
      );
    });

    return {
      ...tile,
      image: match?.image || tile.fallback,
    };
  });

  return (
    <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4 mb-4 sm:mb-6">
        <div>
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a8844f]" />
            Explore the collection
          </p>
          <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">
            Shop by category
          </h2>
        </div>
        <Link
          href="/products"
          className="group inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-black underline underline-offset-4 shrink-0"
        >
          View all
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {tiles.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className="group relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-100 border border-neutral-200/70"
          >
            <SafeImage
              src={getOptimizedImageUrl(tile.image, 900)}
              alt={tile.label}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 text-white">
              <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                {tile.blurb}
              </p>
              <h3 className="mt-0.5 text-base sm:text-xl font-extrabold tracking-tight">
                {tile.label}
              </h3>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-white/85">
                Shop now
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
