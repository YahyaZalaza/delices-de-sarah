import { socialLinks } from "@/data/socialLinks";
import { formatDateFr } from "@/lib/format";

export type OrderDraft = {
  product: string;
  servings: string;
  flavor: string;
  date: string;
  occasion: string;
  fulfillment: string;
  address: string;
  message: string;
  extra: string;
};

export const emptyOrder: OrderDraft = {
  product: "",
  servings: "",
  flavor: "",
  date: "",
  occasion: "",
  fulfillment: "",
  address: "",
  message: "",
  extra: "",
};

/** Message court des boutons permanents, prêt à compléter dans WhatsApp. */
export function quickOrderMessage(product = "") {
  return [
    "Bonjour, je souhaite commander :",
    `Produit : ${product}`,
    "Nombre de personnes : ",
    "Parfum : ",
    "Date : ",
    "Retrait ou livraison : ",
    "Adresse si livraison : ",
    "Message / demande particulière : ",
  ].join("\n");
}

export function buildOrderMessage(order: OrderDraft) {
  const fulfillment = order.fulfillment;
  const address =
    fulfillment.toLowerCase() === "livraison" ? order.address : "";

  return [
    "Bonjour, je souhaite commander :",
    `Produit : ${order.product}`,
    `Nombre de personnes : ${order.servings}`,
    `Parfum : ${order.flavor}`,
    `Date : ${formatDateFr(order.date)}`,
    `Occasion : ${order.occasion}`,
    `Retrait ou livraison : ${fulfillment}`,
    `Adresse si livraison : ${address}`,
    `Message / demande particulière : ${order.message}`,
    `Informations supplémentaires : ${order.extra}`,
  ].join("\n");
}

export function whatsappHref(text: string) {
  const digits = socialLinks.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
