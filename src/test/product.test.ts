import { describe, expect, it } from "vitest";

import { PACKAGES, SHIPPING_COST, getPackage, packageSavings } from "@/lib/product";

describe("Regras de preço da Bela Cosméticos", () => {
  it("cobra R$ 22,90 por uma unidade", () => {
    expect(getPackage("1").price).toBe(22.9);
    expect(getPackage("1").units).toBe(1);
  });

  it("cobra R$ 47,90 por três unidades", () => {
    expect(getPackage("3").price).toBe(47.9);
    expect(getPackage("3").units).toBe(3);
  });

  it("cobra R$ 73,90 por seis unidades", () => {
    expect(getPackage("6").price).toBe(73.9);
    expect(getPackage("6").units).toBe(6);
  });

  it("oferece frete grátis em todos os pacotes", () => {
    expect(SHIPPING_COST).toBe(0);
    for (const option of PACKAGES) {
      expect(option.price + SHIPPING_COST).toBe(option.price);
    }
  });

  it("calcula a economia dos pacotes a partir do preço unitário", () => {
    expect(packageSavings(getPackage("3"))).toBeCloseTo(20.8);
    expect(packageSavings(getPackage("6"))).toBeCloseTo(63.5);
  });
});
