import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Check, Clock3, Info, QrCode, Store } from "lucide-react";

import { PRODUCT_NAME, STORE_NAME, formatBRL, getOrderTotal, getPackage, getTotalUnits, parsePackageId, parseQuantity } from "@/lib/product";

export const Route = createFileRoute("/pagamento")({
  validateSearch: (search: Record<string, unknown>) => ({
    pacote: parsePackageId(search["pacote"]),
    quantidade: parseQuantity(search["quantidade"]),
  }),
  head: () => ({
    meta: [
      { title: "Pagamento Pix demonstrativo | Bela Cosméticos" },
      { name: "description", content: "Tela demonstrativa de pagamento Pix da Bela Cosméticos, sem realização de cobrança." },
      { property: "og:title", content: "Pagamento Pix demonstrativo | Bela Cosméticos" },
      { property: "og:description", content: "Visualização do futuro pagamento Pix, sem cobrança real." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PaymentPage,
});

function PaymentPage() {
  const { pacote, quantidade } = Route.useSearch();
  const option = getPackage(pacote);
  const total = getOrderTotal(pacote, quantidade);

  return (
    <div className="mx-auto min-h-screen max-w-[480px] bg-background shadow-page">
      <header className="flex h-14 items-center border-b px-2 pt-[env(safe-area-inset-top)]">
        <Link to="/checkout" search={{ pacote, quantidade }} className="flex size-10 items-center justify-center" aria-label="Voltar para o checkout"><ArrowLeft className="size-5" /></Link>
        <h1 className="flex-1 text-center text-base font-semibold">Pagamento Pix</h1>
        <span className="size-10" />
      </header>

      <main className="px-5 pb-10 pt-5">
        <div className="flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground" aria-label="Etapas do checkout">
          <span className="flex items-center gap-1 text-success"><span className="flex size-5 items-center justify-center rounded-full bg-success text-primary-foreground"><Check className="size-3" /></span>Pedido</span>
          <span className="h-px w-7 bg-border" />
          <span className="flex items-center gap-1 font-semibold text-primary"><span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">2</span>Pix</span>
          <span className="h-px w-7 bg-border" />
          <span className="flex items-center gap-1"><span className="flex size-5 items-center justify-center rounded-full bg-secondary">3</span>Confirmação</span>
        </div>

        <section className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">Total do pedido</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">{formatBRL(total)}</p>
          <p className="mt-1 text-xs text-muted-foreground">{getTotalUnits(pacote, quantidade)} unidades · Frete grátis</p>
        </section>

        <div className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-primary">
          <Info className="size-3.5" />AMBIENTE DEMONSTRATIVO
        </div>

        <section className="mt-5 rounded-2xl border p-5 text-center" aria-label="Integração Pix pendente">
          <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <QrCode className="size-8" strokeWidth={1.5} aria-hidden="true" />
            <Clock3 className="absolute -bottom-1 -right-1 size-6 rounded-full bg-background p-0.5 text-primary" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-semibold">Pagamento Pix ainda não integrado</h2>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-5 text-muted-foreground">O QR Code e o código copia e cola ficarão disponíveis somente após a integração da API Pix.</p>
        </section>

        <div className="mt-5 rounded-xl bg-secondary p-4">
          <p className="line-clamp-2 text-sm font-medium">{PRODUCT_NAME}</p>
          <p className="mt-1 text-xs text-muted-foreground">{option.label} · {quantidade} {quantidade === 1 ? "pacote" : "pacotes"}</p>
          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground"><span>Vendido por {STORE_NAME}</span><span className="shrink-0">{formatBRL(total)}</span></div>
        </div>

        <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">Nenhuma cobrança foi criada, nenhum pedido foi concluído e nenhum pagamento será confirmado nesta demonstração.</p>

        <Link to="/" className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"><Store className="size-4" />Voltar para a loja</Link>
        <Link to="/checkout" search={{ pacote, quantidade }} className="mt-2 flex h-11 items-center justify-center text-sm font-medium text-foreground">Alterar dados do pedido</Link>
      </main>
    </div>
  );
}
