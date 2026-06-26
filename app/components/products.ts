export interface Product {
  slug: string;
  name: string;
  material: string;
  price: string;
  image: string;
  alt: string;
  badge?: string;
}

export const products: Product[] = [
  {
    slug: "lucia-crossbody",
    name: "Lucia Crossbody",
    material: "Textured black leather",
    price: "$490",
    image: "/products/black-crossbody-front.jpeg",
    alt: "Lucia Crossbody — textured black leather bag, front view",
  },
  {
    slug: "arno-doctor",
    name: "Arno Doctor",
    material: "Full-grain cognac leather",
    price: "$680",
    image: "/products/brown-doctorbag-strap.jpeg",
    alt: "Arno Doctor bag — full-grain cognac leather with shoulder strap",
    badge: "New",
  },
  {
    slug: "bosque-clutch",
    name: "Bosque Clutch",
    material: "Smooth black leather",
    price: "$310",
    image: "/products/black-clutch-held.jpeg",
    alt: "Bosque Clutch — smooth black leather, held in hand",
  },
];
