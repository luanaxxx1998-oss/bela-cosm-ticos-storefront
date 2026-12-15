import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, CreditCard, Leaf, PackageCheck, ShieldCheck, ShoppingBag, Star, Store, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { BuySheet, CartSheet, Sheet, type CartItem } from "@/components/commerce-sheets";
import { ProductGallery } from "@/components/product-gallery";
import {
  PRODUCT_DESCRIPTION,
  PRODUCT_NAME,
  REVIEWS,
  STORE_NAME,
  formatBRL,
  getPackage,
  parsePackageId,
  parseQuantity,
  type PackageId,
} from "@/lib/product";

type ProductSearch = {
  pacote?: PackageId;
  quantidade?: number;
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => ({
    ...(search["pacote"] === undefined ? {} : { pacote: parsePackageId(search["pacote"]) }),
    ...(search["quantidade"] === undefined ? {} : { quantidade: parseQuantity(search["quantidade"]) }),
  }),
  head: () => ({
    meta: [
      { title: "Hidrabene FPS 70 | Bela Cosméticos" },
      {
        name: "description",
        content: "Protetor Solar Facial Hidrabene FPS 70 Uniformizador com frete grátis. Escolha 1, 3 ou 6 unidades na Bela Cosméticos.",
      },
      { property: "og:title", content: "Hidrabene FPS 70 | Bela Cosméticos" },
      {
        property: "og:description",
        content: "Proteção solar facial FPS 70 com toque seco e efeito matte. Frete grátis e pagamento com Pix.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/46a07adf58c8439dbb28c2e8694468c7~tplv-aphluv4xwc-resize-webp:630:630.webp?dr=15582&t=555f072d&ps=933b5bde&shp=7745054a&shcp=9b759fb9&idc=my3&from=2001012042",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/46a07adf58c8439dbb28c2e8694468c7~tplv-aphluv4xwc-resize-webp:630:630.webp?dr=15582&t=555f072d&ps=933b5bde&shp=7745054a&shcp=9b759fb9&idc=my3&from=2001012042",
      },
    ],
  }),
  component: ProductPage,
});

type ActiveSheet = "buy" | "cart" | "delivery" | null;
type ProductSection = "visao-geral" | "avaliacoes" | "descricao";

function ProductPage() {
  const search = Route.useSearch();
  const [selected, setSelected] = useState<PackageId>(search.pacote ?? "1");
  const [quantity, setQuantity] = useState(search.quantidade ?? 1);
  const [cartItem, setCartItem] = useState<CartItem | null>(null);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [activeSection, setActiveSection] = useState<ProductSection>("visao-geral");
  const option = getPackage(selected);
  const cartCount = cartItem?.quantity ?? 0;

  function handleBack() {
    if (window.history.length > 1) window.history.back();
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleShare() {
    try {
      if (navigator.share) {
        await navigator.share({ title: PRODUCT_NAME, text: `${PRODUCT_NAME} na ${STORE_NAME}`, url: window.location.href });
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link do produto copiado");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      toast.error("Não foi possível compartilhar agora");
    }
  }

  function addToCart() {
    setCartItem({ packageId: selected, quantity });
    setActiveSheet(null);
    toast.success(`${option.label} adicionada${option.units > 1 ? "s" : ""} ao carrinho`);
  }

  function scrollToSection(id: ProductSection) {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="mx-auto min-h-screen max-w-[480px] bg-page-shell pb-24 shadow-page">
      <main>
        <ProductGallery cartCount={cartCount} onBack={handleBack} onShare={handleShare} onCart={() => setActiveSheet("cart")} />

        <nav className="sticky top-0 z-20 grid h-12 grid-cols-3 border-b bg-background" aria-label="Seções do produto">
          {([
            ["visao-geral", "Visão geral"],
            ["avaliacoes", "Avaliações"],
            ["descricao", "Descrição"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className={`relative text-sm ${activeSection === id ? "font-semibold text-foreground after:absolute after:inset-x-7 after:bottom-0 after:h-0.5 after:bg-foreground" : "font-medium text-muted-foreground"}`}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </button>
          ))}
        </nav>

        <section id="visao-geral" className="scroll-mt-14 bg-background px-4 pb-4 pt-3">
          <div className="flex flex-wrap items-end gap-x-2 gap-y-1">
            <p className="text-[28px] font-semibold leading-8 tracking-tight text-primary">{formatBRL(option.price)}</p>
            {option.units > 1 && <span className="pb-0.5 text-xs text-muted-foreground">{option.label}</span>}
          </div>
          <h1 className="mt-2 text-[16px] font-medium leading-[22px] text-foreground">{PRODUCT_NAME}</h1>
          <button
            type="button"
            onClick={() => document.getElementById("avaliacoes")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"
            aria-label="Ir para avaliações do produto"
          >
            <span className="font-semibold text-foreground">4,8</span>
            <span className="flex items-center gap-0.5 text-star" aria-label="4,8 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="size-3.5 fill-star" />
              ))}
            </span>
            <span>1.035 avaliações</span>
            <ChevronRight className="size-3.5" />
          </button>
        </section>

        <section className="mt-2 bg-background px-4 py-3">
          <button type="button" onClick={() => setActiveSheet("delivery")} className="flex w-full items-center gap-3 text-left">
            <Truck className="size-5 shrink-0 text-success" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-success">Frete grátis</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">Entrega para todo o Brasil</span>
            </span>
            <ChevronRight className="size-4 text-muted-foreground" />
          </button>
          <div className="my-3 h-px bg-border" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><PackageCheck className="size-4 text-foreground" />Envio pela {STORE_NAME}</span>
            <span className="flex items-center gap-1.5"><CreditCard className="size-4 text-foreground" />Pix</span>
          </div>
        </section>

        <section id="loja" className="mt-2 scroll-mt-4 bg-background px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent font-serif text-2xl font-semibold text-primary" aria-hidden="true">B</div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-[15px] font-semibold">{STORE_NAME}</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">Cosméticos e cuidados com a pele</p>
            </div>
            <button type="button" onClick={() => toast.info(`${STORE_NAME}: este é o produto disponível na loja.`)} className="rounded-full border px-4 py-1.5 text-xs font-semibold text-foreground">
              Ver loja
            </button>
          </div>
        </section>

        <section id="avaliacoes" className="mt-2 scroll-mt-14 bg-background px-4 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Avaliações dos clientes</h2>
            <span className="flex items-center gap-1 text-sm font-semibold"><Star className="size-4 fill-star text-star" />4,8</span>
          </div>
          <div className="mt-4 divide-y divide-border">
            {REVIEWS.slice(0, showAllReviews ? REVIEWS.length : 2).map((review) => (
              <article key={review.name} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">{review.name.charAt(0)}</span>
                  <div>
                    <h3 className="text-sm font-medium">{review.name}</h3>
                    <p className="text-[11px] text-muted-foreground">Avaliação do produto</p>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-5 text-foreground">{review.text}</p>
              </article>
            ))}
          </div>
          <button type="button" onClick={() => setShowAllReviews((value) => !value)} className="mt-4 flex w-full items-center justify-center gap-1 border-t pt-3 text-sm font-medium text-foreground">
            {showAllReviews ? "Mostrar menos" : "Ver todas as avaliações"}
            <ChevronRight className={`size-4 transition-transform ${showAllReviews ? "-rotate-90" : "rotate-90"}`} />
          </button>
        </section>

        <section id="descricao" className="mt-2 scroll-mt-14 bg-background px-4 py-4">
          <h2 className="text-base font-semibold">Descrição do produto</h2>
          <p className={`mt-3 text-sm leading-6 text-foreground ${showFullDescription ? "" : "line-clamp-4"}`}>{PRODUCT_DESCRIPTION}</p>
          {showFullDescription && (
            <ul className="mt-4 space-y-3 text-sm leading-5">
              <li className="flex gap-2.5"><Leaf className="mt-0.5 size-4 shrink-0 text-success" /><span><strong>Niacinamida:</strong> hidrata, regenera e auxilia no clareamento de manchas.</span></li>
              <li className="flex gap-2.5"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" /><span><strong>Vitamina E:</strong> ação antioxidante que ajuda a prevenir o envelhecimento precoce.</span></li>
              <li className="flex gap-2.5"><PackageCheck className="mt-0.5 size-4 shrink-0 text-success" /><span><strong>Toque seco e matte:</strong> rápida absorção, sem cor e sem obstruir os poros.</span></li>
            </ul>
          )}
          <button type="button" onClick={() => setShowFullDescription((value) => !value)} className="mt-3 flex items-center gap-1 text-sm font-semibold text-primary">
            {showFullDescription ? "Ver menos" : "Ver mais"}
            <ChevronRight className={`size-4 transition-transform ${showFullDescription ? "-rotate-90" : "rotate-90"}`} />
          </button>
          <img src="https://hidrabene.com.br/cdn/shop/files/Facial70Clareador-05.jpg?v=1771959906" alt="Protetor Solar Facial Hidrabene FPS 70" className="mt-4 w-full rounded-lg object-cover" loading="lazy" />
        </section>

        <section className="mt-2 bg-background px-4 py-4">
          <h2 className="mb-2 text-base font-semibold">Informações do produto</h2>
          <dl className="divide-y divide-border text-sm">
            {[
              ["Marca", "Hidrabene"],
              ["Fator de proteção solar", "FPS 70"],
              ["Peso líquido", "50 g"],
              ["Formato", "Creme"],
              ["Tipo de pele", "Todos os tipos"],
              ["Acabamento", "Toque seco e matte"],
            ].map(([term, detail]) => (
              <div key={term} className="grid grid-cols-[45%_55%] gap-3 py-3">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="font-medium text-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer className="px-4 py-8 text-center">
          <p className="font-serif text-lg font-semibold text-foreground">{STORE_NAME}</p>
          <p className="mt-1 text-xs text-muted-foreground">© 2026 {STORE_NAME}</p>
        </footer>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] border-t bg-background safe-bottom" aria-label="Ações de compra">
        <div className="flex h-16 items-center gap-2 px-3">
          <button type="button" onClick={() => document.getElementById("loja")?.scrollIntoView({ behavior: "smooth" })} className="flex w-11 shrink-0 flex-col items-center gap-1 text-[10px] text-foreground">
            <Store className="size-5" /><span>Loja</span>
          </button>
          <button type="button" onClick={() => setActiveSheet("cart")} className="relative flex w-11 shrink-0 flex-col items-center gap-1 text-[10px] text-foreground">
            <ShoppingBag className="size-5" /><span>Carrinho</span>
            {cartItem && <span className="absolute right-0 top-0 flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-4 text-primary-foreground">{cartCount}</span>}
          </button>
          <button type="button" onClick={addToCart} className="ml-auto h-11 min-w-0 flex-1 rounded-full border border-primary px-2 text-xs font-semibold text-primary">
            Adicionar
          </button>
          <button type="button" onClick={() => setActiveSheet("buy")} className="h-11 min-w-0 flex-[1.35] rounded-full bg-primary px-3 text-xs font-semibold text-primary-foreground">
            Comprar agora
          </button>
        </div>
      </nav>

      {activeSheet === "buy" && (
        <BuySheet
          selected={selected}
          quantity={quantity}
          onSelect={setSelected}
          onQuantityChange={setQuantity}
          onClose={() => setActiveSheet(null)}
          onAddToCart={addToCart}
        />
      )}
      {activeSheet === "cart" && (
        <CartSheet
          cartItem={cartItem}
          onClose={() => setActiveSheet(null)}
          onChoose={() => setActiveSheet("buy")}
          onQuantityChange={(nextQuantity) => setCartItem((current) => current ? { ...current, quantity: nextQuantity } : current)}
          onRemove={() => {
            setCartItem(null);
            toast.success("Produto removido do carrinho");
          }}
        />
      )}
      {activeSheet === "delivery" && (
        <Sheet title="Entrega e pagamento" onClose={() => setActiveSheet(null)}>
          <div className="space-y-5 p-4">
            <div className="flex gap-3"><Truck className="size-5 shrink-0 text-success" /><div><h3 className="text-sm font-semibold">Frete grátis</h3><p className="mt-1 text-sm leading-5 text-muted-foreground">O frete é grátis para todo o Brasil em qualquer uma das opções deste produto.</p></div></div>
            <div className="flex gap-3"><CreditCard className="size-5 shrink-0 text-foreground" /><div><h3 className="text-sm font-semibold">Pagamento somente com Pix</h3><p className="mt-1 text-sm leading-5 text-muted-foreground">No momento, o checkout funciona em modo demonstrativo e não realiza cobranças.</p></div></div>
          </div>
        </Sheet>
      )}
    </div>
  );
}
