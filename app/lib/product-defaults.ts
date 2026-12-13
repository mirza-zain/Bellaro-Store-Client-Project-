/**
 * Shared product copy.
 *
 * Bellaro shoes all share the same construction story, so the admin can insert
 * this description with one click instead of writing it from scratch. Perfumes
 * never use it.
 */

export const MISSING_DESCRIPTION = "No description provided.";

export const DEFAULT_FOOTWEAR_DESCRIPTION = `Handcrafted in Karachi by master shoemakers, every Bellaro pair is built for effortless all-day wear and enduring refinement. Each silhouette is hand-cut from selected, supple materials — ranging from velvety Italian-style suedes to full-grain and high-gloss leathers — and finished with precision welt stitching, clean hand-burnished edges, and polished hardware accents.

Inside, a contoured, breathable lining and cushioned memory-foam footbed absorb impact and mold to your stride, minimizing break-in friction from the very first wear. Paired with a flexible, high-grip sole engineered for stability and durability, this piece transitions seamlessly from formal occasions and smart-casual tailoring to everyday wear.

• Construction: Hand-lasted and hand-finished in Karachi
• Comfort: Contoured memory-foam cushioned footbed with breathable inner lining
• Packaging & Care: Delivered in a signature Bellaro presentation box with protective dust bag(s)
• Fit & Exchanges: True to European sizing (WhatsApp sizing assistance available prior to dispatch, backed by our 24-hour exchange policy).`;

export function isFootwearCategory(category: string | null | undefined): boolean {
  const value = (category || "").trim().toLowerCase();
  return value === "footwear" || value === "shoes";
}

/**
 * Returns the description that should be shown/stored for a product.
 * Footwear with no description falls back to the shared default; everything
 * else keeps the generic placeholder so perfume copy is never faked.
 */
export function resolveProductDescription(
  description: string | null | undefined,
  category: string | null | undefined
): string {
  const trimmed = (description || "").trim();
  const isBlank =
    !trimmed || trimmed.toLowerCase() === MISSING_DESCRIPTION.toLowerCase();

  if (!isBlank) return trimmed;

  return isFootwearCategory(category)
    ? DEFAULT_FOOTWEAR_DESCRIPTION
    : MISSING_DESCRIPTION;
}
