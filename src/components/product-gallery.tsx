import { ArrowLeft, Share2, ShoppingBag } from "lucide-react";
import { useRef, useState, type UIEvent } from "react";

import { GALLERY } from "@/lib/product";

type ProductGalleryProps = {
  cartCount: number;
  onBack: () => void;
  onShare: () => void;
  onCart: () => void;
};

export function ProductGallery({ cartCount, onBack, onShare, onCart }: ProductGalleryProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    const nextIndex = Math.round(element.scrollLeft / element.clientWidth);
    setActiveIndex(Math.min(nextIndex, GALLERY.length - 1));
  }

  function goToSlide(index: number) {
    carouselRef.current?.scrollTo({
      left: index * carouselRef.current.clientWidth,
      behavior: "smooth",
    });
  }

  return (
    <section className="relative bg-background" aria-label="Galeria do produto">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <button
          type="button"
          onClick={onBack}
          className="pointer-events-auto flex size-9 items-center justify-center rounded-full bg-glass text-foreground shadow-floating backdrop-blur-sm"
          aria-label="Voltar"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div className="pointer-events-auto flex gap-2">
          <button
            type="button"
            onClick={onShare}
            className="flex size-9 items-center justify-center rounded-full bg-glass text-foreground shadow-floating backdrop-blur-sm"
            aria-label="Compartilhar produto"
          >
            <Share2 className="size-5" />
          </button>
          <button
            type="button"
            onClick={onCart}
            className="relative flex size-9 items-center justify-center rounded-full bg-glass text-foreground shadow-floating backdrop-blur-sm"
            aria-label={`Carrinho com ${cartCount} ${cartCount === 1 ? "item" : "itens"}`}
          >
            <ShoppingBag className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        onScroll={handleScroll}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        aria-live="polite"
      >
        {GALLERY.map((item, index) => (
          <div
            key={item.src}
            className="aspect-square w-full shrink-0 snap-start overflow-hidden bg-background"
            aria-label={`Mídia ${index + 1} de ${GALLERY.length}`}
          >
            {item.type === "image" ? (
              <img
                src={item.src}
                alt={item.alt}
                className="size-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            ) : (
              <video
                src={item.src}
                poster={item.poster}
                aria-label={item.alt}
                className="size-full bg-media object-contain"
                controls
                playsInline
                preload="none"
              />
            )}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
        {GALLERY.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => goToSlide(index)}
            className={`pointer-events-auto h-1.5 rounded-full transition-all ${
              index === activeIndex ? "w-4 bg-foreground" : "w-1.5 bg-muted-foreground/40"
            }`}
            aria-label={`Ver mídia ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>
      <span className="absolute bottom-4 right-3 rounded-full bg-overlay px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
        {activeIndex + 1}/{GALLERY.length}
      </span>
    </section>
  );
}
