import SafeImage from "./SafeImage";
import Link from "next/link";
import { getStoreProducts } from "@/app/lib/actions/store";
import { getOptimizedImageUrl } from "@/app/lib/utils/image";

type Prop = {
  limit?: number;
  category?: string;
};

// Fallback curated Bellaro products shown when database is awaiting sync
const curatedBellaroProducts = [
  {
    id: 1,
    name: "Bellaro Monarch Horsebit Leather Loafers",
    description: "Signature handcrafted genuine leather horsebit loafers featuring polished gold metallic horsebit hardware, full leather lining, and durable lug soles.",
    category: "Footwear",
    subCategory: "Loafers",
    price: "5850",
    stock: "20",
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Bellaro Modena Tan Suede Driving Moccasins",
    description: "Handcrafted Italian-style slip-on driving moccasins in rich tan suede leather. Built with cushioned memory footbeds for daily walking comfort.",
    category: "Footwear",
    subCategory: "Moccasins",
    price: "4650",
    stock: "25",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Bellaro Royale Cross-Strap Leather Slides",
    description: "Designer crisscross slide sandals crafted with structured patterned straps, ergonomic contoured footbeds, and all-day casual ease.",
    category: "Footwear",
    subCategory: "Slides",
    price: "3250",
    stock: "30",
    image: "https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "Bellaro Velvet Amber Eau de Parfum (100ml)",
    description: "A commanding signature fragrance blending smoky amber, warm bergamot, creamy vanilla, and velvety cedarwood notes.",
    category: "Perfumes",
    subCategory: "EauDeParfum",
    price: "6800",
    stock: "35",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
  },
];

export default async function Products({ limit, category }: Prop) {
  const dbProducts = await getStoreProducts({ limit, category });
  const displayProducts = dbProducts.length > 0 ? dbProducts : curatedBellaroProducts;

  const filtered = category
    ? displayProducts.filter((p) => {
        const itemCat = p.category.toLowerCase();
        const target = category.toLowerCase();
        if (target === "footwear" || target === "shoes") {
          return itemCat === "footwear" || itemCat === "shoes";
        }
        return itemCat === target;
      })
    : displayProducts;

  const finalProducts = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
        {finalProducts.map((item, index) => {
          const rawImage =
            item.image &&
            !item.image.includes("/images/img1.jpg") &&
            !item.image.includes("/images/product1.jpg")
              ? item.image
              : item.category === "Perfumes"
              ? "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80"
              : "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80";

          const itemVariants: any[] = Array.isArray((item as any).variants)
            ? ((item as any).variants as any[])
            : [];
          const itemInStock =
            itemVariants.length > 0
              ? itemVariants.some((v) => Number(v.stock) > 0)
              : Number(item.stock) > 0;

          const sizeNumbers = itemVariants
            .map((v) => parseInt(String(v.label).replace(/\D/g, ""), 10))
            .filter((n) => !isNaN(n));
          const hasKids = sizeNumbers.some((n) => n >= 28 && n <= 38);
          const hasAdults = sizeNumbers.some((n) => n >= 39 && n <= 48);
          const audienceLabel =
            item.category?.toLowerCase() === "footwear" &&
            itemVariants.length > 0
              ? hasKids && hasAdults
                ? "Adults & Kids"
                : hasKids
                ? "Kids"
                : hasAdults
                ? "Adults"
                : ""
              : "";

          return (
            <Link
              href={`/products/${item.id}`}
              key={item.id}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-[#f4f0e8] border border-neutral-200/70">
                <SafeImage
                  src={getOptimizedImageUrl(rawImage, 900)}
                  alt={item.name}
                  fill
                  priority={index < 4}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {!itemInStock && (
                  <div className="absolute left-2.5 top-2.5 rounded-full border border-neutral-200 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-neutral-700 backdrop-blur sm:left-3 sm:top-3">
                    Out of stock
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 justify-center pb-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                  <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-900 shadow-sm backdrop-blur">
                    View product
                  </span>
                </div>
              </div>

              <div className="mt-2.5 sm:mt-3">
                <h3 className="line-clamp-2 text-[13px] sm:text-[15px] font-semibold leading-snug text-neutral-900 transition group-hover:text-neutral-600">
                  {item.name}
                </h3>
                <p className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-wide text-neutral-400">
                  {item.subCategory}
                  {audienceLabel ? ` · ${audienceLabel}` : ""}
                </p>
                <p className="mt-1.5 text-sm sm:text-[15px] font-bold text-neutral-950">
                  PKR {Number(item.price).toLocaleString()}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
