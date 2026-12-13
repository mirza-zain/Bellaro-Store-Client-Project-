import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, PackageCheck, RefreshCcw, Ruler, ShieldCheck } from "lucide-react";
import { STORE_PHONE_DISPLAY, STORE_PHONE_E164 } from "@/app/lib/store-contact";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Bellaro terms of sale: Cash on Delivery in Karachi, bank transfer nationwide, 24-hour replacement window for damaged items, and no refunds after purchase.",
  alternates: {
    canonical: "/terms",
  },
};

const LAST_UPDATED = "11 December 2026";

export default function TermsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-5 md:px-8 py-10 md:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Store</span>
      </Link>

      <header className="mt-6 pb-8 border-b border-neutral-200">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
          <ShieldCheck className="w-3.5 h-3.5" />
          Store Policy
        </span>
        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-neutral-900">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-neutral-500">
          These terms apply to every order placed with Bellaro. Please read them before completing your purchase.
        </p>
        <p className="mt-1 text-xs text-neutral-400">Last updated: {LAST_UPDATED}</p>
      </header>

      {/* Key policies — surfaced first so customers cannot miss them */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <AlertTriangle className="w-4 h-4" />
            <span>Damaged item? Report within 24 hours</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-amber-800">
            If your order arrives damaged or defective, you must contact us within{" "}
            <strong>24 hours of delivery</strong> to request a replacement. Claims made after
            24 hours cannot be accepted.
          </p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
          <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
            <Ruler className="w-4 h-4" />
            <span>Size doesn&apos;t fit? Contact within 24 hours</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-sky-800">
            Size exchanges must be requested within <strong>24 hours of delivery</strong>,
            subject to stock availability and the item being unworn. Requests made after 24
            hours cannot be accepted.
          </p>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
            <RefreshCcw className="w-4 h-4" />
            <span>No refunds after purchase</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-rose-800">
            All purchases are final. Bellaro does <strong>not offer refunds</strong> once an
            order has been placed and paid for, including change-of-mind purchases.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-neutral-700">
        <section>
          <h2 className="text-lg font-bold text-neutral-900">1. About these terms</h2>
          <p className="mt-2">
            These Terms &amp; Conditions (“Terms”) govern your use of the Bellaro website and
            the purchase of any footwear, perfume, or other product from Bellaro (“we”, “us”,
            “our”). By placing an order, you confirm that you have read, understood, and
            accepted these Terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">2. Orders and pricing</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>All prices are listed in Pakistani Rupees (PKR) and include applicable taxes unless stated otherwise.</li>
            <li>We may contact you by phone or WhatsApp to confirm your order, size, colour, and delivery address before dispatch.</li>
            <li>We reserve the right to refuse or cancel an order if the product is unavailable, the details are incomplete, or we suspect fraud.</li>
            <li>Product photos are representative. Slight variations in colour, leather grain, or finish may occur due to the handcrafted nature of our products.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">3. Payment methods</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>
              <strong>Cash on Delivery (COD):</strong> available for delivery addresses within{" "}
              <strong>Karachi only</strong>. You pay the courier in cash when your order arrives.
            </li>
            <li>
              <strong>Bank Transfer / EasyPaisa / JazzCash:</strong> required for all other
              cities in Pakistan and for international orders. Orders are dispatched after
              payment is verified.
            </li>
            <li>
              For bank transfers you must upload a clear screenshot or receipt of the payment.
              Orders without valid payment proof will not be dispatched.
            </li>
            <li>
              COD is not available outside Karachi and is not available for international
              shipments.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">4. Shipping and delivery</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>Orders are normally dispatched within 24 hours of confirmation.</li>
            <li>
              Delivery within Karachi usually takes 1–2 business days. Other cities in Pakistan
              usually take 2–4 business days. International delivery times vary by destination.
            </li>
            <li>
              Delivery estimates are not guaranteed. Courier delays, weather, public holidays,
              and incorrect addresses can extend delivery times.
            </li>
            <li>
              Please provide an accurate address and a reachable phone number. We are not
              responsible for failed deliveries caused by incorrect details or an unavailable
              recipient.
            </li>
          </ul>
        </section>

        <section id="damaged-items">
          <h2 className="text-lg font-bold text-neutral-900">
            5. Damaged, defective, or incorrect items
          </h2>
          <div className="mt-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
            <div className="flex items-start gap-2.5">
              <PackageCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-neutral-900">
                  Report within 24 hours of delivery
                </p>
                <p className="mt-1 text-xs sm:text-sm text-neutral-600">
                  If your item arrives damaged, defective, or is not the item you ordered, you
                  must contact us within <strong>24 hours of receiving the delivery</strong>.
                  Replacement requests made after this 24-hour window will not be accepted.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              How to report a damaged item
            </p>
            <ol className="mt-2 list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-600">
              <li>Contact us on WhatsApp or phone at <strong>{STORE_PHONE_DISPLAY}</strong> within 24 hours of delivery.</li>
              <li>Provide your order number or tracking code (for example, BAZ-1234).</li>
              <li>Send clear photos or a short video showing the damage, the packaging, and the product.</li>
              <li>Keep the item, packaging, and all accessories until our team has reviewed the claim.</li>
            </ol>

            <p className="mt-4 text-xs sm:text-sm text-neutral-600">
              Once we verify the claim, we will arrange a replacement of the same item where
              stock is available. If the exact item is unavailable, we may offer an alternative
              product of equal value or store credit, at our discretion. Replacement decisions
              are made after inspection of the evidence and, where necessary, the returned item.
            </p>
          </div>
        </section>

        <section id="no-refunds">
          <h2 className="text-lg font-bold text-neutral-900">6. No refund policy</h2>
          <p className="mt-2">
            <strong>All sales are final.</strong> Bellaro does not offer refunds after an order
            has been placed and paid for. This includes, but is not limited to:
          </p>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>Change of mind or no longer wanting the item.</li>
            <li>Ordering the wrong size, colour, or model.</li>
            <li>Normal wear and tear, or damage caused after delivery.</li>
            <li>Courier delays or delivery estimates that are not met.</li>
          </ul>
          <p className="mt-2">
            Where a size exchange is available, it is offered as an exchange only and is not a
            refund. Nothing in this section affects any non-waivable rights you may have under
            applicable Pakistani consumer protection law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">7. Size exchanges</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>Size exchanges must be requested within <strong>24 hours of delivery</strong>, subject to stock availability.</li>
            <li>Items must be unworn, unused, and returned with their original packaging and accessories.</li>
            <li>Exchanges are not available for perfumes or other hygiene-sensitive products once opened.</li>
            <li>We will coordinate an exchange courier where possible. Any courier charges will be communicated before the exchange is arranged.</li>
            <li>An exchange does not create a right to a refund.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">8. Product use and care</h2>
          <p className="mt-2">
            Our footwear is handcrafted from leather and suede. Colour, texture, and finish may
            vary slightly between pairs. Follow the care guidance supplied with your product.
            We are not responsible for damage caused by improper cleaning, exposure to water or
            chemicals, or misuse.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">9. Intellectual property</h2>
          <p className="mt-2">
            All Bellaro branding, product photography, text, and design on this website are our
            property or used with permission. You may not copy, reproduce, or use them for
            commercial purposes without our written consent.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">10. Contact us</h2>
          <p className="mt-2">
            For any question about these Terms, a damaged item, or an exchange, contact us:
          </p>
          <div className="mt-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-xs sm:text-sm text-neutral-600 space-y-1">
            <p className="font-semibold text-neutral-900">Bellaro — Karachi Flagship Store</p>
            <p>Phase 5, 4th Commercial Lane, Zamzama Commercial Area, DHA Phase 5, Karachi.</p>
            <p>
              WhatsApp / Phone:{" "}
              <a href={`tel:${STORE_PHONE_E164}`} className="font-mono font-semibold text-neutral-900 hover:underline">
                {STORE_PHONE_DISPLAY}
              </a>
            </p>
          </div>
        </section>
      </div>

      <div className="mt-10 flex flex-col sm:flex-row gap-3">
        <Link
          href="/privacy"
          className="inline-flex items-center justify-center rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 hover:bg-neutral-100 transition"
        >
          Read our Privacy Policy
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
