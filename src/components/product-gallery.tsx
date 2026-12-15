import { ArrowLeft, ArrowRight, Play, Share2 } from "lucide-react";
import { useRef, useState, type UIEvent } from "react";
import { GALLERY } from "@/lib/product";

type ProductGalleryProps = { cartCount: number; onBack: () => void; onShare: () => void; onCart: () => void };
const editorialGallery = [GALLERY[2]!, GALLERY[0]!, GALLERY[1]!, ...GALLERY.slice(3)];

export function ProductGallery({ onShare }: ProductGalleryProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    setActiveIndex(Math.min(Math.round(element.scrollLeft / element.clientWidth), editorialGallery.length - 1));
  }
  function goToSlide(index: number) {
    carouselRef.current?.scrollTo({ left: index * carouselRef.current.clientWidth, behavior: "smooth" });
  }
  return (
    <section className="premium-gallery" aria-label="Galeria do produto">
      <button type="button" onClick={onShare} className="gallery-share" aria-label="Compartilhar produto"><Share2 size={18} /></button>
      <div ref={carouselRef} onScroll={handleScroll} className="gallery-track no-scrollbar" aria-live="polite">
        {editorialGallery.map((item, index) => <div key={item.src} className="gallery-slide" aria-label={`Mídia ${index + 1} de ${editorialGallery.length}`}>
          {item.type === "image" ? <img src={item.src} alt={item.alt} width={900} height={1000} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "low"} /> : <video src={item.src} poster={item.poster} aria-label={item.alt} controls playsInline preload="none" />}
        </div>)}
      </div>
      <div className="gallery-controls"><button type="button" aria-label="Mídia anterior" onClick={() => goToSlide(Math.max(0, activeIndex - 1))} disabled={activeIndex === 0}><ArrowLeft size={17} /></button><span>{String(activeIndex + 1).padStart(2, "0")} <span>/ {String(editorialGallery.length).padStart(2, "0")}</span></span><button type="button" aria-label="Próxima mídia" onClick={() => goToSlide(Math.min(editorialGallery.length - 1, activeIndex + 1))} disabled={activeIndex === editorialGallery.length - 1}><ArrowRight size={17} /></button></div>
      <div className="gallery-thumbnails">{editorialGallery.map((item, index) => <button key={item.src} type="button" onClick={() => goToSlide(index)} aria-label={`Ver mídia ${index + 1}`} aria-current={index === activeIndex ? "true" : undefined}><img src={item.type === "image" ? item.src : item.poster} alt="" width={70} height={70} loading="lazy" />{item.type === "video" && <Play size={15} />}</button>)}</div>
    </section>
  );
}
