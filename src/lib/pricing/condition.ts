/**
 * Wishlist sale prices only qualify for brand-new retail offers.
 * Used, open-box, and refurbished listings must never win "on sale" / preferred.
 */

const NON_NEW_BLOB =
  /\b(used|refurbished|refurb|renewed|open[\s-]?box|openbox|pre[\s-]?owned|preowned|second[\s-]?hand|certified[\s-]?refurbished|marketplace\s+used)\b/i;

export type OfferCondition = "new" | "used" | "refurbished" | "unknown";

export function normalizeOfferCondition(
  condition: string | null | undefined,
): OfferCondition {
  const value = (condition ?? "unknown").trim().toLowerCase();
  if (value === "new") return "new";
  if (value === "used") return "used";
  if (value === "refurbished" || value === "refurb" || value === "renewed") {
    return "refurbished";
  }
  return "unknown";
}

/** True when notes/URL clearly describe a non-new listing. */
export function mentionsNonNewCondition(
  notes?: string | null,
  url?: string | null,
): boolean {
  const blob = `${notes ?? ""} ${url ?? ""}`;
  return NON_NEW_BLOB.test(blob);
}

/**
 * Qualifying retail offer for wishlist pricing: brand-new only.
 * Unknown is allowed only when notes/URL do not imply used/open-box.
 */
export function isQualifyingNewOffer(offer: {
  condition?: string | null;
  notes?: string | null;
  url?: string | null;
}): boolean {
  if (mentionsNonNewCondition(offer.notes, offer.url)) return false;
  const condition = normalizeOfferCondition(offer.condition);
  return condition === "new" || condition === "unknown";
}

/** Infer condition from AI/Sovrn fields + listing text. */
export function inferOfferCondition(params: {
  condition?: string | null;
  notes?: string | null;
  url?: string | null;
}): OfferCondition {
  if (mentionsNonNewCondition(params.notes, params.url)) {
    const blob = `${params.notes ?? ""} ${params.url ?? ""}`.toLowerCase();
    if (/\b(refurbished|refurb|renewed|certified[\s-]?refurbished)\b/.test(blob)) {
      return "refurbished";
    }
    return "used";
  }
  return normalizeOfferCondition(params.condition);
}
