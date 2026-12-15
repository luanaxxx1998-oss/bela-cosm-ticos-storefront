import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Check, Info, LockKeyhole, QrCode, Truck } from "lucide-react";

import { CheckoutForm } from "@/components/checkout-form";
import { PRODUCT_IMAGE, PRODUCT_NAME, STORE_NAME, formatBRL, getOrderTotal, getPackage, getTotalUnits, parsePackageId, parseQuantity } from "@/lib/product";

export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>) => ({
    pacote: parsePackageId(search["pacote"]),
    quantidade: parseQuantity(search["quantidade"]),
  }),
  head: () => ({
    meta: [
      { title: "Finalizar compra | Bela Cosméticos" },
      { name: "description", content: "Revise seu pedido, informe o endereço de entrega e siga para o pagamento Pix demonstrativo." },
      { property: "og:title", content: "Finalizar compra | Bela Cosméticos" },
      { property: "og:description", content: "Checkout da Bela Cosméticos com frete grátis e opção de pagamento Pix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { pacote, quantidade } = Route.useSearch();
  const option = getPackage(pacote);
  const total = getOrderTotal(pacote, quantidade);

  return (
    <div className="checkout-shell mx-auto min-h-screen bg-page-shell pb-28 shadow-page">
      <header className="checkout-header sticky top-0 z-30 flex h-14 items-center border-b bg-background px-2 pt-[env(safe-area-inset-top)]">
        <Link to="/" search={{ pacote, quantidade }} className="flex size-10 items-center justify-center" aria-label="Voltar para o produto"><ArrowLeft className="size-5" /></Link>
        <h1 className="flex-1 text-center text-base font-semibold">Finalizar compra</h1>
        <span className="flex size-10 items-center justify-center text-success" aria-label="Ambiente seguro"><LockKeyhole className="size-4" /></span>
      </header>

      <main className="checkout-layout">
        <section className="rounded-xl bg-background p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold">Resumo do pedido</h2>
            <Link to="/" search={{ pacote, quantidade }} className="text-xs font-medium text-primary">Alterar</Link>
          </div>
          <div className="flex gap-3">
            <img src={PRODUCT_IMAGE} alt="" className="size-20 rounded-lg border object-cover" />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-sm font-medium leading-5">{PRODUCT_NAME}</p>
              <p className="mt-1 text-xs text-muted-foreground">{option.label} · {quantidade} {quantidade === 1 ? "pacote" : "pacotes"}</p>
              <div className="mt-2 flex items-center justify-between gap-2"><span className="text-xs text-muted-foreground">Vendido por {STORE_NAME}</span><span className="shrink-0 text-sm font-semibold">{formatBRL(total)}</span></div>
            </div>
          </div>
          <div className="mt-4 space-y-2 border-t pt-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal · {getTotalUnits(pacote, quantidade)} unidades</span><span>{formatBRL(total)}</span></div>
            <div className="flex justify-between"><span className="flex items-center gap-1.5 text-muted-foreground"><Truck className="size-4" />Entrega</span><span className="font-medium text-success">Grátis</span></div>
            <div className="flex justify-between border-t pt-3 text-base font-semibold"><span>Total</span><span>{formatBRL(total)}</span></div>
          </div>
        </section>

        <CheckoutForm packageId={pacote} quantity={quantidade} />

        <section className="rounded-xl bg-background p-4">
          <h2 className="text-base font-semibold">Forma de pagamento</h2>
          <div className="mt-3 flex items-center gap-3 rounded-lg border border-primary bg-accent p-3" role="radio" aria-checked="true">
            <span className="flex size-10 items-center justify-center rounded-lg bg-background text-primary"><QrCode className="size-6" /></span>
            <div className="flex-1"><p className="text-sm font-semibold">Pix</p><p className="mt-0.5 text-xs text-muted-foreground">Pagamento à vista</p></div>
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="size-3.5" strokeWidth={3} /></span>
          </div>
          <div className="mt-3 flex gap-2 rounded-lg bg-secondary p-3 text-xs leading-5 text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0" />
            <p><strong className="text-foreground">Checkout demonstrativo:</strong> nenhuma cobrança será realizada antes da integração da API Pix.</p>
          </div>
        </section>
      </main>

      <div className="checkout-continue fixed inset-x-0 bottom-0 z-30 mx-auto border-t bg-background px-4 pt-3 safe-bottom">
        <button type="submit" form="checkout-form" className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-primary-foreground">
          Continuar para o Pix · {formatBRL(total)}
        </button>
      </div>
    </div>
  );
}
