import { describe, expect, it } from "vitest";

import {
  BITES_PER_PACK,
  FLAVORS,
  caloriesForBites,
  formatLL,
  orderTotal,
  proteinForBites,
  whatsappOrderUrl,
} from "@/lib/site";

describe("order pricing", () => {
  it("charges 500,000 L.L per pack", () => {
    expect(orderTotal(1)).toBe(500_000);
    expect(formatLL(orderTotal(3))).toBe("1,500,000 L.L");
  });
});

describe("WhatsApp order", () => {
  it("opens a chat with +961 76 529 050 with the packs and total already written", () => {
    const url = new URL(whatsappOrderUrl(2));
    expect(url.origin + url.pathname).toBe("https://wa.me/96176529050");
    const text = url.searchParams.get("text") ?? "";
    expect(text).toContain("2 packs");
    expect(text).toContain("1,000,000 L.L");
  });

  it("offers honey, white chocolate and chocolate, and writes the chosen one in the message", () => {
    expect(FLAVORS.map((flavor) => flavor.name)).toEqual(["Honey", "White chocolate", "Chocolate"]);
    const text = new URL(whatsappOrderUrl(1, "white-chocolate")).searchParams.get("text") ?? "";
    expect(text).toContain("1 pack of Pancake Bites with White chocolate topping");
    expect(new URL(whatsappOrderUrl(3, "chocolate")).searchParams.get("text")).toContain(
      "with Chocolate topping",
    );
  });
});

describe("bite game", () => {
  it("a finished pack adds up to 40g protein and 390 calories", () => {
    expect(proteinForBites(BITES_PER_PACK)).toBe(40);
    expect(caloriesForBites(BITES_PER_PACK)).toBe(390);
    expect(proteinForBites(0)).toBe(0);
  });
});
