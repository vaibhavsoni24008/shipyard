export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  details: string[];
  accent: string;
  icon: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "harbor-tote",
    name: "Harbor Tote",
    category: "Carry",
    price: 48,
    description: "A structured everyday tote made for commutes, market trips, and long weekends.",
    details: ["Heavyweight recycled canvas", "Interior zip pocket", "Fits a 16-inch laptop"],
    accent: "#dbe8d2",
    icon: "HT",
    image: "/shipyard/products/harbor-tote.svg",
  },
  {
    id: "deck-lamp",
    name: "Deck Lamp",
    category: "Home",
    price: 86,
    description: "A warm, dimmable lamp with an adjustable shade for desks and bedside tables.",
    details: ["Powder-coated aluminum", "Three brightness levels", "USB-C powered"],
    accent: "#f4dfb9",
    icon: "DL",
    image: "/shipyard/products/deck-lamp.svg",
  },
  {
    id: "tideline-watch",
    name: "Tideline Watch",
    category: "Accessories",
    price: 124,
    description: "A precise everyday watch with a clean dial and comfortable recycled strap.",
    details: ["Japanese quartz movement", "Sapphire-coated crystal", "5 ATM water resistance"],
    accent: "#bdd9df",
    icon: "TW",
    image: "/shipyard/products/tideline-watch.svg",
  },
  {
    id: "captains-mug",
    name: "Captain's Mug",
    category: "Kitchen",
    price: 24,
    description: "A generous ceramic mug glazed by hand for slow mornings and evening tea.",
    details: ["14-ounce capacity", "Hand-applied glaze", "Dishwasher safe"],
    accent: "#d8c9ef",
    icon: "CM",
    image: "/shipyard/products/captains-mug.svg",
  },
  {
    id: "pilot-notebook",
    name: "Pilot Notebook",
    category: "Stationery",
    price: 18,
    description: "Lay-flat ruled pages in a compact cloth-bound notebook for ideas on the move.",
    details: ["192 recycled pages", "Lay-flat binding", "Ribbon bookmark"],
    accent: "#ebc2b7",
    icon: "PN",
    image: "/shipyard/products/pilot-notebook.svg",
  },
  {
    id: "shoreline-throw",
    name: "Shoreline Throw",
    category: "Home",
    price: 72,
    description: "A breathable, soft throw woven for cool evenings indoors and out.",
    details: ["Organic cotton blend", "Fringed edge", "Machine washable"],
    accent: "#bfcfe8",
    icon: "ST",
    image: "/shipyard/products/shoreline-throw.svg",
  },
  {
    id: "dock-bottle",
    name: "Dock Bottle",
    category: "Drinkware",
    price: 32,
    description: "Double-wall insulation keeps water cold and coffee warm wherever the day leads.",
    details: ["20-ounce capacity", "Leakproof loop lid", "BPA-free stainless steel"],
    accent: "#cfdfca",
    icon: "DB",
    image: "/shipyard/products/dock-bottle.svg",
  },
  {
    id: "signal-bag",
    name: "Signal Day Bag",
    category: "Carry",
    price: 96,
    description: "A streamlined day bag with considered pockets and an all-day comfortable fit.",
    details: ["Weather-resistant shell", "Padded tablet sleeve", "Magnetic key clip"],
    accent: "#e1d4bd",
    icon: "SB",
    image: "/shipyard/products/signal-bag.svg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
