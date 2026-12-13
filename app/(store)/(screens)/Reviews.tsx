import React from "react";
import { Star, CheckCircle2, MapPin } from "lucide-react";

interface ReviewItem {
  id: number;
  rating: number;
  title: string;
  quote: string;
  author: string;
  city: string;
  product: string;
  shoeSize: string;
  fit: string;
  date: string;
  verified: boolean;
}

const FOOTWEAR_REVIEWS: ReviewItem[] = [
  {
    id: 1,
    rating: 5,
    title: "Zero heel blisters or break-in pain right out of the box",
    quote:
      "Wore these brand new to a 6-hour wedding reception in Karachi. The inner memory insole is noticeably softer than standard formal shoes, and the calfskin leather didn't bite my ankles once. The gold horsebit finish looks exceptionally premium in person.",
    author: "Muhammad Bilal T.",
    city: "Clifton, Karachi",
    product: "Monarch Horsebit Leather Loafers",
    shoeSize: "EU 42 / UK 8",
    fit: "True to size",
    date: "3 days ago",
    verified: true,
  },
  {
    id: 2,
    rating: 5,
    title: "Immaculate shine and welting — mall brands don't compare",
    quote:
      "The patent leather gloss and clean welt stitching are extraordinary. Styled them with both dark trousers and an embroidered kurta for Jummah and evening dinners. Arrived securely packed in a branded box with individual dust bags.",
    author: "Hamza Tariq",
    city: "DHA Phase 6, Lahore",
    product: "Patent Partywear Loafers",
    shoeSize: "EU 43 / UK 9",
    fit: "True to size",
    date: "1 week ago",
    verified: true,
  },
  {
    id: 3,
    rating: 5,
    title: "Pebble sole protects the suede while driving — lightweight & snug",
    quote:
      "The studded rubber sole wraps around the heel so the suede doesn't get scuffed on car pedals. Wore them for a full day of meetings and hospital rounds. Sizing consultation on WhatsApp gave me the exact right fit before dispatch.",
    author: "Dr. Daniyal Ahmed",
    city: "F-7, Islamabad",
    product: "Modena Suede Driving Moccasins",
    shoeSize: "EU 41 / UK 7",
    fit: "True to size",
    date: "2 weeks ago",
    verified: true,
  },
  {
    id: 4,
    rating: 5,
    title: "Real arch support and thick cushioning, not flat cardboard",
    quote:
      "Most designer slides feel like flat plastic after 20 minutes of walking. Bellaro's footbed has genuine memory cushion and arch contour. The leather cross-straps are soft against bare skin. Worth every rupee.",
    author: "Usman Sheikh",
    city: "Rawalpindi",
    product: "Classic Check Cross-Strap Slides",
    shoeSize: "EU 42 / UK 8",
    fit: "True to size",
    date: "3 weeks ago",
    verified: true,
  },
];

export default function Reviews() {
  return (
    <section className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow justify-center">Customer stories</p>
        <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-neutral-950">
          Loved on real feet
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-500">
          Verified feedback from customers wearing Bellaro across Pakistan.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5">
          <span className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </span>
          <span className="text-[10px] font-bold text-neutral-900">4.9 / 5</span>
          <span className="text-[10px] text-neutral-500">· 1,200+ orders</span>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Featured quote */}
        {(() => {
          const review = FOOTWEAR_REVIEWS[0];
          return (
            <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e4dccd] bg-[#f4efe6] p-6 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-white/70 px-2.5 py-1 text-[9px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    Verified purchase
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-[26px] font-extrabold leading-[1.2] tracking-[-0.02em] text-neutral-950">
                  &ldquo;{review.title}&rdquo;
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
                  {review.quote}
                </p>
              </div>

              <div className="mt-6 border-t border-neutral-900/10 pt-4">
                <p className="text-sm font-bold text-neutral-900">{review.author}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-neutral-500">
                  <MapPin className="h-3 w-3" />
                  {review.city}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-white/70 px-2 py-0.5 text-[9px] font-semibold text-neutral-800">
                    {review.product}
                  </span>
                  <span className="rounded-md border border-neutral-900/10 px-1.5 py-0.5 text-[9px] font-medium text-neutral-500">
                    {review.shoeSize} · {review.fit}
                  </span>
                </div>
              </div>
            </article>
          );
        })()}

        {/* Two supporting cards */}
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {FOOTWEAR_REVIEWS.slice(1, 3).map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-5 transition hover:border-neutral-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    Verified
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold leading-snug text-neutral-900">
                  &ldquo;{review.title}&rdquo;
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-neutral-600 lg:line-clamp-4">
                  {review.quote}
                </p>
              </div>

              <div>
                <div className="mt-4 flex items-end justify-between gap-2 border-t border-neutral-100 pt-3">
                  <div>
                    <p className="text-xs font-bold leading-tight text-neutral-900">
                      {review.author}
                    </p>
                    <p className="mt-0.5 flex items-center gap-0.5 text-[10px] text-neutral-400">
                      <MapPin className="h-3 w-3" />
                      {review.city}
                    </p>
                  </div>
                  <span className="text-[10px] text-neutral-400">{review.date}</span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="max-w-full truncate rounded-md bg-neutral-100 px-2 py-0.5 text-[9px] font-semibold text-neutral-800">
                    {review.product}
                  </span>
                  <span className="rounded-md border border-neutral-200/70 bg-neutral-50 px-1.5 py-0.5 text-[9px] font-medium text-neutral-500">
                    {review.shoeSize} · {review.fit}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
