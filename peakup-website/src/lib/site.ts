// Brand and product facts, taken from the Peak up packaging and poster.
export const WHATSAPP_NUMBER = "96176529050";
export const WHATSAPP_DISPLAY = "+961 76 529 050";
export const INSTAGRAM_HANDLE = "peakup_lb";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

export const PRICE_LL = 500_000;
export const MAX_PACKS = 50;
export const PACK_PROTEIN_G = 40;
export const PACK_CALORIES = 390;
export const PACK_WEIGHT_G = 170;

// The bite game: one pack is 4 pancakes, 5 bites each.
export const BITES_PER_PANCAKE = 5;
export const PANCAKES_PER_PACK = 4;
export const BITES_PER_PACK = BITES_PER_PANCAKE * PANCAKES_PER_PACK;

// The toppings a pack comes with; the customer picks one per order.
export const FLAVORS = [
  { id: "honey", name: "Honey", note: "The original. Golden and sticky." },
  { id: "white-chocolate", name: "White chocolate", note: "Creamy and sweet." },
  { id: "chocolate", name: "Chocolate", note: "Dark and rich." },
] as const;

export type FlavorId = (typeof FLAVORS)[number]["id"];
export const DEFAULT_FLAVOR: FlavorId = "honey";

export function flavorName(id: FlavorId): string {
  return FLAVORS.find((flavor) => flavor.id === id)?.name ?? "Honey";
}

export function orderTotal(quantity: number): number {
  return quantity * PRICE_LL;
}

export function formatLL(amount: number): string {
  return `${amount.toLocaleString("en-US")} L.L`;
}

export function proteinForBites(bites: number): number {
  return Math.round((Math.min(bites, BITES_PER_PACK) * PACK_PROTEIN_G) / BITES_PER_PACK);
}

export function caloriesForBites(bites: number): number {
  return Math.round((Math.min(bites, BITES_PER_PACK) * PACK_CALORIES) / BITES_PER_PACK);
}

export function whatsappOrderUrl(quantity: number, flavor?: FlavorId): string {
  const packs = quantity === 1 ? "1 pack" : `${quantity} packs`;
  const topping = flavor ? ` with ${flavorName(flavor)} topping` : "";
  const text = `Hi Peak up! I'd like to order ${packs} of Pancake Bites${topping} (${formatLL(orderTotal(quantity))}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
