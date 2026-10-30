/**
 * Catalogue. Ajoutez, masquez ou modifiez un produit dans ce tableau.
 * priceFrom : prix de départ en euros. null = sur devis.
 * featured : affiché dans le carousel de l’accueil.
 * available : false retire le bouton de commande direct.
 */
export type Product = {
  id: string;
  name: string;
  description: string;
  priceFrom: number | null;
  image: string;
  alt: string;
  available: boolean;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "layer-cake",
    name: "Layer Cake",
    description: "Génoise moelleuse, crème légère et fruits frais",
    priceFrom: 35,
    image: "/images/hero.jpg",
    alt: "Gâteau à la crème recouvert de fraises, framboises et myrtilles",
    available: true,
    featured: true,
  },
  {
    id: "box-cupcakes",
    name: "Box Cupcakes",
    description: "Assortiment de saveurs gourmandes",
    priceFrom: 18,
    image: "/images/cake-berry.jpg",
    alt: "Cupcakes roses décorés d’une fraise et de chocolat blanc",
    available: true,
    featured: true,
  },
  {
    id: "cookies",
    name: "Cookies artisanaux",
    description: "Croustillants à l’extérieur, moelleux à l’intérieur",
    priceFrom: 12,
    image: "/images/cookies.jpg",
    alt: "Cookies aux gros éclats de chocolat, l’un coupé en deux",
    available: true,
    featured: true,
  },
  {
    id: "tiramisu-fraise",
    name: "Tiramisu fraise",
    description: "Une douceur fruitée et légère",
    priceFrom: 4.5,
    image: "/images/tiramisu.jpg",
    alt: "Verrines de crème onctueuse et de fraises fraîches",
    available: true,
    featured: true,
  },
  {
    id: "gateau-chocolat",
    name: "Gâteau chocolat",
    description: "Glaçage brillant, cœur tendre et notes de cacao",
    priceFrom: 40,
    image: "/images/chocolate.jpg",
    alt: "Gâteau au chocolat nappé d’un glaçage brillant et de rosettes",
    available: true,
    featured: false,
  },
  {
    id: "macarons",
    name: "Macarons",
    description: "Coques délicates et ganache fondante, en assortiment",
    priceFrom: 16,
    image: "/images/macarons.jpg",
    alt: "Macarons pastel rose, pêche, vanille et bleu poudré",
    available: true,
    featured: false,
  },
  {
    id: "gateau-personnalise",
    name: "Gâteau personnalisé",
    description:
      "Créé avec vous pour un anniversaire, un mariage, une fête ou toute autre occasion",
    priceFrom: null,
    image: "/images/custom-cake.jpg",
    alt: "Gâteau à étages blanc et rose, décoré de roses et de pivoines",
    available: true,
    featured: false,
  },
];

export const featuredProducts = products.filter(
  (product) => product.featured && product.available,
);

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
