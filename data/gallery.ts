/** Photos de la galerie et de l’aperçu Instagram. Remplacez simplement le fichier image. */
export type GalleryItem = {
  id: string;
  title: string;
  image: string;
  alt: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "chocolat",
    title: "Gâteau chocolat",
    image: "/images/chocolate.jpg",
    alt: "Gâteau au chocolat, glaçage brillant et rosettes de crème",
  },
  {
    id: "cupcakes",
    title: "Cupcakes",
    image: "/images/cupcakes.jpg",
    alt: "Cupcake red velvet coiffé d’une crème et d’émietté cacao",
  },
  {
    id: "macarons",
    title: "Macarons",
    image: "/images/macarons.jpg",
    alt: "Assortiment de macarons aux tons pastel",
  },
  {
    id: "cookies",
    title: "Cookies",
    image: "/images/cookies-stack.jpg",
    alt: "Bol de cookies aux pépites de chocolat",
  },
  {
    id: "framboise",
    title: "Entremets framboise",
    image: "/images/strawberry-dessert.jpg",
    alt: "Part d’entremets à la framboise et à la crème",
  },
  {
    id: "tartelettes",
    title: "Tartelettes aux fruits",
    image: "/images/raspberry.jpg",
    alt: "Tartelettes à la crème rose garnies de fruits frais",
  },
  {
    id: "personnalise",
    title: "Gâteau personnalisé",
    image: "/images/custom-cake.jpg",
    alt: "Grand gâteau blanc et rose orné de fleurs",
  },
  {
    id: "fruits-rouges",
    title: "Douceur aux fruits rouges",
    image: "/images/fruit-tart.jpg",
    alt: "Tartes aux fruits rouges, fraises et mûres",
  },
];

export const instagramHighlights: GalleryItem[] = [
  {
    id: "rose",
    title: "Gâteau rose",
    image: "/images/drip.jpg",
    alt: "Gâteau rose aux macarons sur un présentoir blanc",
  },
  {
    id: "fraises",
    title: "Cupcakes fraise",
    image: "/images/cake-berry.jpg",
    alt: "Cupcakes roses à la fraise",
  },
  {
    id: "cookies",
    title: "Cookies",
    image: "/images/cookies.jpg",
    alt: "Cookies au chocolat fondant",
  },
  {
    id: "macarons",
    title: "Macarons",
    image: "/images/macarons.jpg",
    alt: "Macarons pastel",
  },
  {
    id: "verrine",
    title: "Verrines fraise",
    image: "/images/tiramisu.jpg",
    alt: "Verrines de crème et de fraises",
  },
  {
    id: "tarte",
    title: "Tartelettes",
    image: "/images/raspberry.jpg",
    alt: "Tartelettes fruitées à la crème rose",
  },
];
