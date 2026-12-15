import { Check, ChevronRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import {
  PACKAGES,
  PRODUCT_IMAGE,
  PRODUCT_NAME,
  formatBRL,
  getPackage,
  packageSavings,
  type PackageId,
} from "@/lib/product";

type SheetProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function Sheet({ title, onClose, children }: SheetProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" className="absolute inset-0 animate-fade-in bg-overlay" onClick={onClose} aria-label="Fechar janela" />
      <div className="relative max-h-[88dvh] w-full max-w-[480px] animate-sheet-up overflow-y-auto rounded-t-2xl bg-background pb-[max(1rem,env(safe-area-inset-bottom))] shadow-sheet">
        <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background px-4">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <button type="button" onClick={onClose} className="flex size-8 items-center justify-center rounded-full bg-secondary" aria-label="Fechar">
            <X className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

type BuySheetProps = {
  selected: PackageId;
  onSelect: (id: PackageId) => void;
  onClose: () => void;
  onAddToCart: () => void;
};

export function BuySheet({ selected, onSelect, onClose, onAddToCart }: BuySheetProps) {
  const option = getPackage(selected);

  return (
    <Sheet title="Escolha uma opção" onClose={onClose}>
      <div className="flex gap-3 p-4 pb-2">
        <img src={PRODUCT_IMAGE} alt="" className="size-24 rounded-lg border object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-2xl font-semibold text-primary">{formatBRL(option.price)}</p>
          <p className="mt-1 text-sm text-muted-foreground">{option.label} · Frete grátis</p>
          <p className="mt-2 line-clamp-2 text-xs leading-4 text-foreground">{PRODUCT_NAME}</p>
        </div>
      </div>
      <fieldset className="px-4 py-3">
        <legend className="mb-3 text-sm font-semibold">Quantidade</legend>
        <div className="space-y-2">
          {PACKAGES.map((item) => {
            const isSelected = item.id === selected;
            const savings = packageSavings(item);
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(item.id)}
                className={`flex w-full items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                  isSelected ? "border-primary bg-accent" : "border-border bg-background"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={`flex size-5 items-center justify-center rounded-full border ${isSelected ? "border-primary bg-primary text-primary-foreground" : "border-input"}`}>
                    {isSelected && <Check className="size-3.5" strokeWidth={3} />}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{item.label}</span>
                    {savings > 0 && <span className="mt-0.5 block text-xs text-success">Economize {formatBRL(savings)}</span>}
                  </span>
                </span>
                <span className="text-sm font-semibold">{formatBRL(item.price)}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="grid grid-cols-[1fr_1.5fr] gap-2 px-4 pt-3">
        <button type="button" onClick={onAddToCart} className="h-12 rounded-full border border-primary px-3 text-sm font-semibold text-primary">
          Adicionar ao carrinho
        </button>
        <Link
          to="/checkout"
          search={{ pacote: selected }}
          className="flex h-12 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground"
        >
          Comprar agora
        </Link>
      </div>
    </Sheet>
  );
}

type CartSheetProps = {
  cartPackage: PackageId | null;
  onClose: () => void;
  onChoose: () => void;
  onRemove: () => void;
};

export function CartSheet({ cartPackage, onClose, onChoose, onRemove }: CartSheetProps) {
  const option = cartPackage ? getPackage(cartPackage) : null;

  return (
    <Sheet title="Seu carrinho" onClose={onClose}>
      {option ? (
        <div className="p-4">
          <div className="flex gap-3 rounded-xl border p-3">
            <img src={PRODUCT_IMAGE} alt="" className="size-20 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-sm font-medium">{PRODUCT_NAME}</p>
              <p className="mt-1 text-xs text-muted-foreground">{option.label}</p>
              <p className="mt-2 text-lg font-semibold text-primary">{formatBRL(option.price)}</p>
            </div>
            <button type="button" onClick={onRemove} className="self-start p-1 text-muted-foreground" aria-label="Remover produto do carrinho">
              <Trash2 className="size-4" />
            </button>
          </div>
          <div className="my-4 flex items-center justify-between text-sm">
            <span>Frete</span>
            <span className="font-medium text-success">Grátis</span>
          </div>
          <Link to="/checkout" search={{ pacote: option.id }} className="flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            Finalizar compra · {formatBRL(option.price)}
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-center px-6 py-12 text-center">
          <ShoppingBag className="size-10 text-muted-foreground" />
          <p className="mt-4 font-medium">Seu carrinho está vazio</p>
          <p className="mt-1 text-sm text-muted-foreground">Escolha uma das opções disponíveis para este produto.</p>
          <button type="button" onClick={onChoose} className="mt-6 flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground">
            Escolher produto <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </Sheet>
  );
}
