export type PackageId = "1" | "3" | "6";

export type PackageOption = {
  id: PackageId;
  units: number;
  label: string;
  price: number;
};

export const STORE_NAME = "Bela Cosméticos";
export const PRODUCT_NAME = "Hidrabene Protetor solar facial FPS 70 Uniformizador";
export const SHIPPING_COST = 0;

export const PACKAGES: PackageOption[] = [
  { id: "1", units: 1, label: "1 unidade", price: 22.9 },
  { id: "3", units: 3, label: "3 unidades", price: 47.9 },
  { id: "6", units: 6, label: "6 unidades", price: 73.9 },
];

export const PRODUCT_IMAGE =
  "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/46a07adf58c8439dbb28c2e8694468c7~tplv-aphluv4xwc-resize-webp:630:630.webp?dr=15582&t=555f072d&ps=933b5bde&shp=7745054a&shcp=9b759fb9&idc=my3&from=2001012042";

export type GalleryItem =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster: string; alt: string };

export const GALLERY: GalleryItem[] = [
  {
    type: "image",
    src: PRODUCT_IMAGE,
    alt: "Protetor Solar Facial Hidrabene FPS 70 Clareador com textura cremosa",
  },
  {
    type: "video",
    src: "https://hidrabene.com.br/cdn/shop/videos/c/vp/0b6ae7f07f3b43eeb66fdb57f9a6f46e/0b6ae7f07f3b43eeb66fdb57f9a6f46e.HD-720p-1.6Mbps-92810843.mp4?v=0",
    poster:
      "https://hidrabene.com.br/cdn/shop/files/preview_images/0b6ae7f07f3b43eeb66fdb57f9a6f46e.thumbnail.0000000000_600x.jpg?v=1787859070",
    alt: "Vídeo de aplicação do Protetor Solar Facial Hidrabene FPS 70",
  },
  {
    type: "image",
    src: "https://hidrabene.com.br/cdn/shop/files/hb-fps70-nova-packshot-rosa.jpg?v=1792524125",
    alt: "Bisnaga do Protetor Solar Hidrabene FPS 70 em fundo rosa",
  },
  {
    type: "image",
    src: "https://hidrabene.com.br/cdn/shop/files/Facial70Clareador-02.jpg?v=1774958417",
    alt: "Benefícios do Protetor Solar Facial Hidrabene FPS 70",
  },
  {
    type: "image",
    src: "https://hidrabene.com.br/cdn/shop/files/Facial70Clareador-03.jpg?v=1771959906",
    alt: "Aplicação do protetor solar Hidrabene no rosto",
  },
  {
    type: "image",
    src: "https://hidrabene.com.br/cdn/shop/files/Facial70Clareador-04.jpg?v=1771959906",
    alt: "Bisnaga do Protetor Solar Hidrabene FPS 70 em fundo azul",
  },
];

export const REVIEWS = [
  {
    name: "Neli",
    text: "Estou usando, só não vi clarear nada ainda, já faz 2 semanas.",
  },
  {
    name: "Gisele",
    text: "Comecei a usar faz pouco tempo então não posso falar q o produto é bom mais estou confiante q vai clarear minhas manchas.",
  },
  {
    name: "Kellys",
    text: "Boa qualidade.",
  },
] as const;

export const PRODUCT_DESCRIPTION =
  "O Protetor Solar Facial Clareador FPS 70 oferece proteção de amplo espectro contra UVA, UVB, luz visível, luz azul e infravermelho, enquanto auxilia no clareamento e prevenção de manchas. Com Niacinamida, Vitamina E, Argila e Aloe Vera, uniformiza o tom da pele, controla a oleosidade e proporciona acabamento matte. Oil free, não comedogênico e dermatologicamente testado.";

export function getPackage(id: PackageId): PackageOption {
  return PACKAGES.find((option) => option.id === id) ?? PACKAGES[0]!;
}

export function parsePackageId(value: unknown): PackageId {
  if (value === "3" || value === 3) return "3";
  if (value === "6" || value === 6) return "6";
  return "1";
}

export function parseQuantity(value: unknown): number {
  const parsed = typeof value === "number" || (typeof value === "string" && value.trim() !== "") ? Number(value) : NaN;
  return Number.isSafeInteger(parsed) && parsed >= 1 ? parsed : 1;
}

export function getOrderTotal(packageId: PackageId, quantity: unknown): number {
  return getPackage(packageId).price * parseQuantity(quantity);
}

export function getTotalUnits(packageId: PackageId, quantity: unknown): number {
  return getPackage(packageId).units * parseQuantity(quantity);
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function packageSavings(option: PackageOption): number {
  const singlePrice = PACKAGES[0]!.price;
  return option.units * singlePrice - option.price;
}
