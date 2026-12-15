import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, CreditCard, Leaf, Minus, Plus, ShieldCheck, ShoppingBag, Star, Sun, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { BuySheet, CartSheet, Sheet, type CartItem } from "@/components/commerce-sheets";
import { ProductGallery } from "@/components/product-gallery";
import {
  PACKAGES,
  getOrderTotal,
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
    <div className="beauty-store">
      <div className="announcement"><Truck size={14} /><span>Frete grátis para todo o Brasil</span><span className="announcement-detail">Cuidado com a pele, em cada detalhe.</span></div>
      <header className="brand-header">
        <a href="#visao-geral" className="brand-wordmark" aria-label="Bela Cosméticos — início">bela<span>COSMÉTICOS</span></a>
        <nav aria-label="Navegação da loja" className="desktop-nav"><a href="#visao-geral">Proteção solar</a><a href="#descricao">Conheça a fórmula</a><a href="#avaliacoes">Avaliações</a></nav>
        <button type="button" className="header-cart" onClick={() => setActiveSheet("cart")} aria-label={`Carrinho com ${cartCount} ${cartCount === 1 ? "item" : "itens"}`}><ShoppingBag size={20} /><span className="desktop-cart-label">Sua sacola</span><span className="cart-count">{cartCount}</span></button>
      </header>
      <main>
        <div className="product-breadcrumb">Bela Cosméticos <ChevronRight size={12} /> Cuidado facial <ChevronRight size={12} /><span>Proteção solar</span></div>
        <section id="visao-geral" className="product-hero">
          <div className="hero-visual">
            <div className="visual-heading"><span>O cuidado começa aqui.</span><span>HIDRABENE / FPS 70</span></div>
            <ProductGallery cartCount={cartCount} onBack={handleBack} onShare={handleShare} onCart={() => setActiveSheet("cart")} />
            <div className="visual-caption"><span>Proteção para a sua rotina.</span><span>50 g · Sem cor</span></div>
          </div>
          <div className="product-story">
            <p className="eyebrow">HIDRABENE · CUIDADO FACIAL</p>
            <h1>Seu ritual de cuidado.<br /><em>Sua proteção diária.</em></h1>
            <p className="product-full-name">{PRODUCT_NAME}</p>
            <button type="button" className="rating-link" onClick={() => scrollToSection("avaliacoes")} aria-label="Ir para avaliações do produto"><Star size={14} className="fill-star text-star" /><strong>4,8</strong><span>1.035 avaliações do produto</span><ArrowRight size={14} /></button>
            <p className="hero-intro">Proteção de amplo espectro, toque seco e acabamento matte. Uma fórmula com Niacinamida e Vitamina E que auxilia na uniformização do tom da pele.</p>
            <div className="benefit-line"><span><Sun size={17} />FPS 70</span><span><Leaf size={17} />Oil free</span><span><ShieldCheck size={17} />Toque seco</span></div>
            <div className="price-row"><p>{formatBRL(option.price)}</p><span>{option.label}<br />Pagamento com Pix</span></div>
            <fieldset className="hero-kits"><legend>Escolha o seu kit <span>01 / SELEÇÃO</span></legend><div className="kit-grid" role="radiogroup" aria-label="Opções de pacote">
              {PACKAGES.map((item) => <button key={item.id} type="button" role="radio" aria-checked={selected === item.id} onClick={() => setSelected(item.id)} className={`kit-option ${selected === item.id ? "selected" : ""}`}><span className="kit-number">{item.units.toString().padStart(2, "0")}<span className="kit-radio" /></span><span className="kit-name">{item.label}</span><strong>{formatBRL(item.price)}</strong><span className="kit-unit-price">{formatBRL(item.price / item.units)} / un.</span></button>)}
            </div></fieldset>
            <div className="hero-quantity"><span>Quantidade de pacotes</span><div className="quantity-control"><button type="button" aria-label="Diminuir quantidade" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}><Minus size={15} /></button><output aria-label="Quantidade de pacotes" aria-live="polite">{quantity}</output><button type="button" aria-label="Aumentar quantidade" onClick={() => setQuantity(quantity + 1)}><Plus size={15} /></button></div></div>
            <div className="hero-actions"><button type="button" className="beauty-button primary-button" onClick={() => setActiveSheet("buy")}>Comprar agora <ArrowRight size={18} /></button><button type="button" className="beauty-button secondary-button" onClick={addToCart}><ShoppingBag size={17} />Adicionar ao carrinho</button></div>
            <button type="button" className="delivery-note" onClick={() => setActiveSheet("delivery")}><Truck size={18} /><span><strong>Frete grátis</strong> · Envio pela Bela Cosméticos</span><ChevronRight size={15} /></button>
            <p className="demo-note">Pix demonstrativo. Nenhuma cobrança será realizada.</p>
          </div>
        </section>
        <nav className="editorial-nav" aria-label="Seções do produto">{([["visao-geral", "Visão geral"], ["descricao", "Descrição"], ["avaliacoes", "Avaliações"]] as const).map(([id, label]) => <button key={id} type="button" onClick={() => scrollToSection(id)} className={activeSection === id ? "active" : ""} aria-current={activeSection === id ? "location" : undefined}>{label}</button>)}<span>BELEZA EM CADA DETALHE</span></nav>
        <section id="descricao" className="editorial-section">
          <div className="editorial-image"><img src="https://hidrabene.com.br/cdn/shop/files/Facial70Clareador-05.jpg?v=1771959906" alt="Protetor Solar Facial Hidrabene FPS 70 sob o céu azul" width={800} height={1000} loading="lazy" /><span>UM ESSENCIAL DO SEU DIA.</span></div>
          <div className="editorial-copy"><p className="eyebrow">ALÉM DA PROTEÇÃO</p><h2>Cuidado que faz parte<br /><em>da sua rotina.</em></h2><p>{PRODUCT_DESCRIPTION}</p><div className="ingredient-list"><div><span>01</span><div><h3>Niacinamida + Vitamina E</h3><p>Uma fórmula que auxilia na uniformização do tom da pele.</p></div></div><div><span>02</span><div><h3>Proteção de amplo espectro</h3><p>Contra UVA, UVB, luz visível, luz azul e infravermelho.</p></div></div><div><span>03</span><div><h3>Acabamento leve, toque seco</h3><p>Oil free, não comedogênico e com acabamento matte.</p></div></div></div></div>
        </section>
        <section className="product-details"><div><p className="eyebrow">CONHEÇA SEU PRODUTO</p><h2>Os detalhes<br /><em>importam.</em></h2></div><dl>{[["Marca", "Hidrabene"], ["Proteção solar", "FPS 70"], ["Conteúdo", "50 g"], ["Formato", "Creme sem cor"], ["Tipo de pele", "Todos os tipos"], ["Acabamento", "Toque seco e matte"]].map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl></section>
        <section id="avaliacoes" className="reviews-section"><div className="reviews-heading"><div><p className="eyebrow">EXPERIÊNCIAS REAIS</p><h2>Quem usa,<br /><em>conta.</em></h2></div><div className="review-score"><strong>4,8<span>/ 5</span></strong><div aria-label="4,8 de 5 estrelas">{[0,1,2,3,4].map(i => <Star key={i} size={15} className="fill-star text-star" />)}</div><p>1.035 avaliações do produto</p></div></div><div className="review-grid">{REVIEWS.slice(0, showAllReviews ? REVIEWS.length : 2).map(review => <article key={review.name}><span className="quote-mark" aria-hidden="true">“</span><p>{review.text}</p><div className="review-author"><span>{review.name.charAt(0)}</span><div><h3>{review.name}</h3><p>Avaliação do produto</p></div></div></article>)}</div><button type="button" className="text-link" onClick={() => setShowAllReviews(value => !value)}>{showAllReviews ? "Mostrar menos" : "Ver todas as avaliações"}<ArrowRight size={16} /></button></section>
        <section id="loja" className="brand-story"><p className="eyebrow">BELA COSMÉTICOS</p><h2>A beleza está<br /><em>no cuidado.</em></h2><p>Cosméticos e cuidados com a pele.<br />Conheça o Hidrabene FPS 70 e escolha o kit para a sua rotina.</p><button type="button" className="text-link" onClick={() => scrollToSection("visao-geral")}>Escolher meu kit<ArrowRight size={17} /></button></section>
        <footer className="beauty-footer"><p className="footer-wordmark">bela<span>COSMÉTICOS</span></p><p>© 2026 {STORE_NAME}</p><span>Frete grátis · Pix demonstrativo</span></footer>
      </main>
      <nav className="mobile-buy-bar safe-bottom" aria-label="Ações de compra"><button type="button" className="mobile-bag" onClick={() => setActiveSheet("cart")} aria-label="Abrir carrinho"><ShoppingBag size={21} />{cartCount > 0 && <span>{cartCount}</span>}</button><div className="mobile-total"><span>{quantity > 1 ? `${quantity} pacotes` : option.label}</span><strong>{formatBRL(getOrderTotal(selected, quantity))}</strong></div><button type="button" className="beauty-button primary-button" onClick={() => setActiveSheet("buy")}>Comprar<ArrowRight size={17} /></button></nav>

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
