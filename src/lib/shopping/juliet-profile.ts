/**
 * Shared shopper profile for Juliet — used by Discovery + product search
 * so shopping results match age/size/occasion.
 */
export const JULIET_SHOPPING_PROFILE = {
  ageMin: 8,
  ageMax: 9,
  genderPreference: "girl" as const,
  occasion: "Christmas",
  clothingSize: "7/8",
  shoeSize: "1Y",
  country: "US",
  minBudget: 5,
  maxBudget: 60,
  preferredRetailers: ["Target", "Macy's", "Walmart", "Amazon", "The Children's Place"],
};
