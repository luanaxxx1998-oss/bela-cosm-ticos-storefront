import { describe, expect, it } from "vitest";

import { PACKAGES, SHIPPING_COST, getOrderTotal, getPackage, getTotalUnits, packageSavings, parsePackageId, parseQuantity } from "@/lib/product";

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

  it("multiplica o pacote de três unidades pela quantidade escolhida", () => {
    expect(getOrderTotal("3", 2)).toBeCloseTo(95.8);
    expect(getTotalUnits("3", 2)).toBe(6);
  });

  it("mantém o pacote escolhido em links com valores numéricos ou textuais", () => {
    expect(parsePackageId(3)).toBe("3");
    expect(parsePackageId("3")).toBe("3");
    expect(parsePackageId(6)).toBe("6");
    expect(parsePackageId("6")).toBe("6");
    expect(parsePackageId("inexistente")).toBe("1");
  });

  it("usa um pacote quando a quantidade informada é inválida", () => {
    expect(parseQuantity(0)).toBe(1);
    expect(parseQuantity("abc")).toBe(1);
    expect(parseQuantity(1.5)).toBe(1);
    expect(parseQuantity("3")).toBe(3);
  });
});
