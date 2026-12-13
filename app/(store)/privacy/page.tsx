import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck, Truck } from "lucide-react";
import { STORE_PHONE_DISPLAY, STORE_PHONE_E164 } from "@/app/lib/store-contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Bellaro collects, uses, stores, and protects your personal information when you browse the store or place an order.",
  alternates: {
    canonical: "/privacy",
  },
};

const LAST_UPDATED = "11 December 2026";

export default function PrivacyPage() {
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
          Your Data
        </span>
        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-neutral-900">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-neutral-500">
          We only collect the information needed to process and deliver your order. We do not
          sell your personal data.
        </p>
        <p className="mt-1 text-xs text-neutral-400">Last updated: {LAST_UPDATED}</p>
      </header>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
          <Lock className="w-5 h-5 text-emerald-600" />
          <p className="mt-2 text-xs font-bold text-neutral-900">Secure storage</p>
          <p className="mt-1 text-[11px] text-neutral-500">
            Order and payment details are handled through trusted, encrypted services.
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
          <Truck className="w-5 h-5 text-emerald-600" />
          <p className="mt-2 text-xs font-bold text-neutral-900">Shared only for delivery</p>
          <p className="mt-1 text-[11px] text-neutral-500">
            Courier partners receive only the details required to deliver your parcel.
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <p className="mt-2 text-xs font-bold text-neutral-900">No data selling</p>
          <p className="mt-1 text-[11px] text-neutral-500">
            We never sell, rent, or trade your personal information.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-neutral-700">
        <section>
          <h2 className="text-lg font-bold text-neutral-900">1. Who we are</h2>
          <p className="mt-2">
            Bellaro (“we”, “us”, “our”) operates this store from our Karachi flagship location
            at Phase 5, 4th Commercial Lane, Zamzama Commercial Area, DHA Phase 5, Karachi,
            Pakistan. This policy explains how we handle personal information when you browse
            our website, contact us, or place an order.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">2. Information we collect</h2>
          <p className="mt-2">When you place an order or contact us, we may collect:</p>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>Your name and delivery address.</li>
            <li>Your phone number, including the country code for international orders.</li>
            <li>Your email address, if you choose to provide it (it is optional at checkout).</li>
            <li>Order details such as products, sizes, colours, quantity, and order value.</li>
            <li>
              Payment information: the payment method you select, and for bank transfers, the
              payment receipt or screenshot you upload. We do not collect or store your bank
              account numbers, card numbers, or wallet passwords.
            </li>
            <li>
              Technical information such as your browser type, device type, and pages visited,
              collected through analytics and cookies where enabled.
            </li>
            <li>Any messages or photos you send us when reporting a damaged item or requesting support.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">3. How we use your information</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>To confirm, process, pack, and deliver your order.</li>
            <li>To contact you by phone or WhatsApp about your order, delivery, or a damaged-item claim.</li>
            <li>To verify bank-transfer payments using the receipt you upload.</li>
            <li>To provide customer support, process size exchanges, and handle replacement claims.</li>
            <li>To prevent fraud, misuse, and unauthorised transactions.</li>
            <li>To understand how our website is used so we can improve the shopping experience.</li>
            <li>To send order updates, and — only if you opt in — occasional store news or offers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">4. Payment screenshots</h2>
          <p className="mt-2">
            If you pay by bank transfer, EasyPaisa, or JazzCash, you may be asked to upload a
            screenshot or photo of your payment receipt. These files are stored securely and are
            used only to verify your payment and match it to your order. They are not published
            and are not shared with other customers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">5. When we share information</h2>
          <p className="mt-2">
            We do not sell or rent your personal information. We may share limited information
            with:
          </p>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>
              <strong>Courier partners</strong> — your name, phone number, and delivery address
              so your parcel can be delivered.
            </li>
            <li>
              <strong>Payment and banking providers</strong> — where necessary to verify a
              transfer or process a payment.
            </li>
            <li>
              <strong>Service providers</strong> — trusted providers who host our website, store
              images, send notifications, or provide analytics, under appropriate confidentiality
              obligations.
            </li>
            <li>
              <strong>Legal authorities</strong> — where required by law, a valid legal request,
              or to protect our rights and customers.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">6. Cookies and local storage</h2>
          <p className="mt-2">
            We use cookies and browser local storage to keep your shopping bag, remember your
            preferences, and understand site usage. The cart is stored in your browser so it
            remains available if you return to the store. You can clear cookies and local storage
            through your browser settings, although this may reset your cart or preferences.
          </p>
          <p className="mt-2">
            Where analytics tools are enabled, they may collect aggregated usage information.
            These tools do not give us access to your bank or payment credentials.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">7. How long we keep information</h2>
          <p className="mt-2">
            We keep order records for as long as needed to fulfil your order, handle exchanges or
            replacement claims, meet accounting and legal requirements, and resolve disputes.
            Payment screenshots are retained only for as long as necessary for verification and
            record-keeping. When information is no longer needed, we delete or anonymise it.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">8. How we protect your information</h2>
          <p className="mt-2">
            We use reasonable technical and organisational measures to protect your information,
            including encrypted connections, access controls, and trusted service providers.
            No method of transmission or storage is completely secure, so we cannot guarantee
            absolute security. Please avoid sending sensitive banking passwords or card details
            through WhatsApp, email, or the website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">9. Your choices and rights</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1.5">
            <li>You may ask us what personal information we hold about you.</li>
            <li>You may ask us to correct inaccurate information.</li>
            <li>You may ask us to delete information that we are not required to keep.</li>
            <li>You may opt out of marketing messages at any time.</li>
            <li>You may withdraw consent for optional processing, where consent is the basis for processing.</li>
          </ul>
          <p className="mt-2">
            To make a request, contact us at the details below. We may need to verify your
            identity before responding.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">10. Children</h2>
          <p className="mt-2">
            Our website is intended for adults. We do not knowingly collect personal information
            from children. If you believe a child has provided information to us, please contact
            us and we will delete it.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">11. Changes to this policy</h2>
          <p className="mt-2">
            We may update this Privacy Policy from time to time. The revised version will be
            published on this page with a new “last updated” date. Please review it periodically.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-neutral-900">12. Contact us</h2>
          <p className="mt-2">
            If you have a privacy question, a data request, or a concern about how your
            information has been handled, contact us:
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
          href="/terms"
          className="inline-flex items-center justify-center rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 hover:bg-neutral-100 transition"
        >
          Read our Terms &amp; Conditions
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
