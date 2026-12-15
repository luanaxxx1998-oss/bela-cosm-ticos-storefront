import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";

import type { PackageId } from "@/lib/product";

const checkoutSchema = z.object({
  name: z.string().trim().min(3, "Digite seu nome completo."),
  cpf: z.string().refine((value) => value.replace(/\D/g, "").length === 11, "Digite um CPF com 11 números."),
  phone: z.string().refine((value) => [10, 11].includes(value.replace(/\D/g, "").length), "Digite um telefone válido com DDD."),
  cep: z.string().refine((value) => value.replace(/\D/g, "").length === 8, "Digite um CEP com 8 números."),
  address: z.string().trim().min(3, "Digite o endereço."),
  number: z.string().trim().min(1, "Digite o número."),
  complement: z.string(),
  district: z.string().trim().min(2, "Digite o bairro."),
  city: z.string().trim().min(2, "Digite a cidade."),
  state: z.string().trim().length(2, "Use a sigla do estado."),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export function CheckoutForm({ packageId, quantity }: { packageId: PackageId; quantity: number }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      cpf: "",
      phone: "",
      cep: "",
      address: "",
      number: "",
      complement: "",
      district: "",
      city: "",
      state: "",
    },
  });

  function onSubmit(values: CheckoutValues) {
    sessionStorage.setItem("bela-checkout-demo", JSON.stringify({ ...values, packageId, quantity }));
    void navigate({ to: "/pagamento", search: { pacote: packageId, quantidade: quantity } });
  }

  const inputClass = "mt-1.5 h-12 w-full rounded-lg border border-input bg-background px-3 text-[16px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:ring-2 focus:ring-ring/20";
  const errorClass = "mt-1 block text-xs text-destructive";

  return (
    <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <section className="rounded-xl bg-background p-4">
        <h2 className="text-base font-semibold">Dados de contato</h2>
        <div className="mt-4 space-y-4">
          <label className="block text-sm font-medium">
            Nome completo
            <input {...register("name")} className={inputClass} autoComplete="name" placeholder="Seu nome completo" aria-invalid={Boolean(errors.name)} />
            {errors.name && <span className={errorClass}>{errors.name.message}</span>}
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium">
              CPF
              <input {...register("cpf")} className={inputClass} inputMode="numeric" autoComplete="off" placeholder="000.000.000-00" maxLength={14} aria-invalid={Boolean(errors.cpf)} />
              {errors.cpf && <span className={errorClass}>{errors.cpf.message}</span>}
            </label>
            <label className="block text-sm font-medium">
              Celular
              <input {...register("phone")} className={inputClass} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" maxLength={16} aria-invalid={Boolean(errors.phone)} />
              {errors.phone && <span className={errorClass}>{errors.phone.message}</span>}
            </label>
          </div>
        </div>
      </section>

      <section className="rounded-xl bg-background p-4">
        <h2 className="text-base font-semibold">Endereço de entrega</h2>
        <div className="mt-4 space-y-4">
          <label className="block text-sm font-medium">
            CEP
            <input {...register("cep")} className={inputClass} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" maxLength={9} aria-invalid={Boolean(errors.cep)} />
            {errors.cep && <span className={errorClass}>{errors.cep.message}</span>}
          </label>
          <label className="block text-sm font-medium">
            Rua ou avenida
            <input {...register("address")} className={inputClass} autoComplete="address-line1" placeholder="Nome da rua ou avenida" aria-invalid={Boolean(errors.address)} />
            {errors.address && <span className={errorClass}>{errors.address.message}</span>}
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium">
              Número
              <input {...register("number")} className={inputClass} placeholder="Número" aria-invalid={Boolean(errors.number)} />
              {errors.number && <span className={errorClass}>{errors.number.message}</span>}
            </label>
            <label className="block text-sm font-medium">
              Complemento <span className="font-normal text-muted-foreground">(opcional)</span>
              <input {...register("complement")} className={inputClass} autoComplete="address-line2" placeholder="Apto, bloco..." />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Bairro
            <input {...register("district")} className={inputClass} autoComplete="address-level3" placeholder="Seu bairro" aria-invalid={Boolean(errors.district)} />
            {errors.district && <span className={errorClass}>{errors.district.message}</span>}
          </label>
          <div className="grid grid-cols-[1fr_92px] gap-3">
            <label className="block text-sm font-medium">
              Cidade
              <input {...register("city")} className={inputClass} autoComplete="address-level2" placeholder="Sua cidade" aria-invalid={Boolean(errors.city)} />
              {errors.city && <span className={errorClass}>{errors.city.message}</span>}
            </label>
            <label className="block text-sm font-medium">
              UF
              <input {...register("state")} className={`${inputClass} uppercase`} autoComplete="address-level1" placeholder="UF" maxLength={2} aria-invalid={Boolean(errors.state)} />
              {errors.state && <span className={errorClass}>{errors.state.message}</span>}
            </label>
          </div>
        </div>
      </section>
    </form>
  );
}
