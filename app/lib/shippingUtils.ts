import { ShippingRule } from "@/app/db/schema";

export type ShippingCalculation = {
  fee: number;
  isFree: boolean;
  isFreeShippingActive: boolean;
  freeThreshold: number;
  remainingForFree: number;
  rateType: "default" | "city" | "free";
  matchedCity?: string;
};

/**
 * Pure calculation logic for delivery fee based on rules, subtotal, and destination city.
 * Callable on both client and server safely.
 */
export function computeShippingFee(
  subtotal: number,
  city?: string,
  rules: ShippingRule[] = []
): ShippingCalculation {
  // Find the default rule (fallback)
  const defaultRule = rules.find(
    (r) => r.isDefault || r.city.trim().toUpperCase() === "DEFAULT"
  ) || {
    id: 0,
    city: "DEFAULT",
    charge: "350",
    freeShippingThreshold: "0",
    isDefault: true,
    isActive: false,
    createdAt: null,
  };

  const defaultFee = Number(defaultRule.charge) || 350;

  // Bellaro does not offer free delivery. A delivery fee is always charged,
  // either the city-specific rate or the default fallback rate.
  const freeThreshold = 0;
  const isFreeActive = false;
  const remainingForFree = 0;

  // If a city is provided, look for a matching city-specific rate (case-insensitive)
  if (city && city.trim()) {
    const cleanCity = city.trim().toLowerCase();
    const cityRule = rules.find((r) => {
      if (r.isDefault || r.city.trim().toUpperCase() === "DEFAULT") return false;
      const ruleCity = r.city.trim().toLowerCase();
      return ruleCity === cleanCity || cleanCity.includes(ruleCity) || ruleCity.includes(cleanCity);
    });

    if (cityRule) {
      return {
        fee: Number(cityRule.charge) || 0,
        isFree: false,
        isFreeShippingActive: isFreeActive,
        freeThreshold,
        remainingForFree,
        rateType: "city",
        matchedCity: cityRule.city,
      };
    }
  }

  // Fallback to default delivery fee
  return {
    fee: defaultFee,
    isFree: false,
    isFreeShippingActive: isFreeActive,
    freeThreshold,
    remainingForFree,
    rateType: "default",
  };
}
