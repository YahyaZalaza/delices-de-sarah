/**
 * Retrait et livraison.
 * Ne jamais mettre ici l’adresse privée complète : elle est envoyée seulement après confirmation.
 */
export const deliverySettings = {
  title: "À Médine et aux alentours",
  intro: "Commandez vos pâtisseries à Médine et dans les environs.",
  cta: "Commander",
  pickup: {
    title: "Retrait",
    text: "Vous venez récupérer votre commande au point de retrait communiqué après confirmation. L’adresse exacte n’est pas affichée sur le site : elle est envoyée uniquement une fois la commande confirmée.",
  },
  delivery: {
    title: "Livraison",
    text: "Indiquez votre adresse lors de la commande. La pâtissière vous confirme ensuite la possibilité de livraison, la zone, le coût et un horaire approximatif.",
    zones: ["Médine", "Environs de Médine"],
  },
};
