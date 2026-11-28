/**
 * Textes et réglages généraux.
 * À modifier ici, sans toucher aux composants.
 * Une interface d’administration ou Supabase pourra remplacer ce fichier plus tard.
 */
export const siteSettings = {
  brand: "Les Délices de Sarah",
  tagline: "Pâtisseries maison",
  city: "Médine",
  country: "Arabie Saoudite",
  description:
    "Pâtisseries maison à Médine : gâteaux, cupcakes, cookies et créations personnalisées pour les anniversaires, les fêtes et les envies sucrées.",
  /** Adresse publique du site, une fois en ligne. */
  siteUrl: "https://lesdelicesdesarah.com",
  /** Laisser vide tant que l’adresse e-mail n’est pas choisie. */
  email: "",
  quote: "Des douceurs d’aujourd’hui pour de beaux souvenirs demain…",
  hero: {
    eyebrow: "Des gâteaux · Des sourires · Des moments inoubliables",
    titleLine1: "Pâtisseries maison",
    titleLine2: "faites avec amour",
    subtitle:
      "Des gâteaux, pâtisseries et douceurs faits maison pour vos anniversaires, vos événements et tous vos moments gourmands.",
    script: "Le bonheur en dessert",
    creationsLabel: "Voir nos créations",
    whatsappLabel: "Commander sur WhatsApp",
  },
  creations: {
    title: "Nos créations",
    subtitle:
      "Découvrez une sélection de nos gourmandises, toutes faites maison avec amour.",
    seeAll: "Voir toutes nos créations",
  },
  custom: {
    title: "Gâteaux personnalisés",
    lead: "Un gâteau unique pour vos moments uniques.",
    text: "Anniversaires, mariages, fêtes religieuses ou tout autre événement, nous créons avec vous le gâteau de vos rêves selon vos goûts et vos envies.",
    cta: "Demander un devis",
    script: "Vos rêves en gâteaux",
  },
  gallery: {
    title: "Galerie",
    subtitle: "Un aperçu de nos créations. Laissez-vous tenter !",
    instagram: "Voir plus sur Instagram",
  },
  order: {
    title: "Comment commander ?",
    subtitle: "C’est simple et rapide.",
  },
  instagram: {
    title: "Suivez nos créations",
    text: "Découvrez les dernières douceurs, les coulisses et les gâteaux du moment.",
    cta: "Voir notre Instagram",
  },
  contactBand: {
    script: "Une envie sucrée ? On en parle !",
    thanks: "Merci pour votre confiance",
    instagramTitle: "Suivez-moi sur Instagram",
    instagramText: "Découvrez mes dernières créations",
    whatsappTitle: "Commandez sur WhatsApp",
    whatsappText: "Une question ? Une commande ? Je vous réponds rapidement",
  },
  perks: [
    { title: "Fait maison\navec passion", icon: "home" as const },
    { title: "Des ingrédients\nde qualité", icon: "leaf" as const },
    { title: "Médine\net alentours", icon: "truck" as const },
    { title: "Le goût\ndu partage", icon: "heart" as const },
  ],
  steps: [
    {
      title: "Choisissez votre gourmandise",
      text: "Parcourez les créations ou décrivez le gâteau que vous imaginez.",
      image: "/images/cake-berry.jpg",
      alt: "Cupcakes roses à la fraise",
    },
    {
      title: "Indiquez la date, le nombre de personnes et vos envies",
      text: "Parfum, occasion, quantité : quelques détails suffisent.",
      image: "/images/cookies.jpg",
      alt: "Cookies aux pépites de chocolat",
    },
    {
      title: "Nous confirmons votre commande",
      text: "Vous recevez une confirmation avec le prix et les modalités.",
      image: "/images/drip.jpg",
      alt: "Gâteau rose aux macarons",
    },
    {
      title: "Retrait ou livraison",
      text: "Vous récupérez la commande, ou elle est livrée selon la zone confirmée.",
      image: "/images/raspberry.jpg",
      alt: "Tartelettes aux fruits frais",
    },
  ],
  navigation: [
    { href: "/#accueil", label: "Accueil" },
    { href: "/#creations", label: "Nos créations" },
    { href: "/#personnalises", label: "Gâteaux personnalisés" },
    { href: "/#galerie", label: "Galerie" },
    { href: "/commander", label: "Commander" },
    { href: "/#contact", label: "Contact" },
  ],
};
