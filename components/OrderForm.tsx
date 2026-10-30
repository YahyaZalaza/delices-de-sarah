"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getProductById, products } from "@/data/products";
import { buildOrderMessage, whatsappHref, type OrderDraft } from "@/lib/whatsapp";

export function OrderForm() {
  const params = useSearchParams();
  const requested = params.get("produit") ?? "";

  return <OrderFormFields key={requested} productId={requested} />;
}

function OrderFormFields({ productId }: { productId: string }) {
  const preset = getProductById(productId);

  const [order, setOrder] = useState<OrderDraft>({
    product: preset?.name ?? "",
    servings: "",
    flavor: "",
    date: "",
    occasion: "",
    fulfillment: "",
    address: "",
    message: "",
    extra: "",
  });

  const preview = useMemo(() => buildOrderMessage(order), [order]);

  function update(field: keyof OrderDraft, value: string) {
    setOrder((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappHref(preview), "_blank", "noopener,noreferrer");
  }

  const delivery = order.fulfillment === "Livraison";

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid gap-4 rounded-[1.7rem] bg-foam p-4 shadow-[0_16px_40px_rgba(140,70,85,0.06)] sm:p-6">
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          Produit
          <select
            className="field"
            value={order.product}
            onChange={(event) => update("product", event.target.value)}
          >
            <option value="">Choisir une création</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          Quantité ou nombre de personnes
          <input
            className="field"
            value={order.servings}
            onChange={(event) => update("servings", event.target.value)}
            placeholder="Ex. 12 personnes"
            autoComplete="off"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          Parfum
          <input
            className="field"
            value={order.flavor}
            onChange={(event) => update("flavor", event.target.value)}
            placeholder="Fraise, vanille, chocolat…"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Date souhaitée
            <input
              className="field"
              type="date"
              value={order.date}
              onChange={(event) => update("date", event.target.value)}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Occasion
            <input
              className="field"
              value={order.occasion}
              onChange={(event) => update("occasion", event.target.value)}
              placeholder="Anniversaire, mariage, Eid…"
            />
          </label>
        </div>
        <fieldset className="grid gap-2">
          <legend className="text-sm font-medium text-ink">Retrait ou livraison</legend>
          <div className="grid grid-cols-2 gap-2">
            {["Retrait", "Livraison"].map((choice) => (
              <label
                key={choice}
                className={`flex min-h-12 cursor-pointer items-center justify-center rounded-2xl border text-sm ${
                  order.fulfillment === choice
                    ? "border-berry bg-blush text-berry-deep"
                    : "border-blush bg-white text-ink"
                }`}
              >
                <input
                  type="radio"
                  name="fulfillment"
                  value={choice}
                  checked={order.fulfillment === choice}
                  onChange={() => update("fulfillment", choice)}
                  className="sr-only"
                />
                {choice}
              </label>
            ))}
          </div>
        </fieldset>
        {delivery && (
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Adresse si livraison
            <input
              className="field"
              value={order.address}
              onChange={(event) => update("address", event.target.value)}
              placeholder="Quartier, rue, point de repère à Médine"
              autoComplete="street-address"
            />
          </label>
        )}
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          Message personnalisé
          <textarea
            className="field"
            value={order.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder="Couleurs, inscription, allergies, heure souhaitée…"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-ink">
          Informations supplémentaires
          <textarea
            className="field"
            value={order.extra}
            onChange={(event) => update("extra", event.target.value)}
            placeholder="Tout ce qui peut aider à préparer la commande"
          />
        </label>
        <button type="submit" className="btn-berry w-full">
          Envoyer ma demande sur WhatsApp
        </button>
        <p className="text-center text-xs leading-relaxed text-ink-soft">
          Pas de paiement en ligne. Sarah confirme la disponibilité, le prix et le retrait ou la livraison directement sur WhatsApp.
        </p>
      </div>
      <aside className="h-fit rounded-[1.7rem] bg-blush/70 p-5 sm:p-6">
        <p className="font-display text-2xl text-ink">Votre message</p>
        <p className="mt-1 text-sm text-ink-soft">Il sera envoyé tel quel dans WhatsApp.</p>
        <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink">{preview}</pre>
      </aside>
    </form>
  );
}
