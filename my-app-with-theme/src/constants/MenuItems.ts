export type MenuItem = {
  id: string;
  title: string;
  description: string;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "espresso",
    title: "Espresso",
    description: "A short, intense shot of coffee with a rich crema on top.",
  },
  {
    id: "americano",
    title: "Americano",
    description: "Espresso diluted with hot water for a smooth, lighter cup.",
  },
  {
    id: "cappuccino",
    title: "Cappuccino",
    description: "Equal parts espresso, steamed milk, and thick velvety foam.",
  },
  {
    id: "latte",
    title: "Latte",
    description:
      "Espresso with plenty of steamed milk and a thin layer of foam.",
  },
  {
    id: "mocha",
    title: "Mocha",
    description:
      "Espresso, chocolate, and steamed milk topped with whipped cream.",
  },
  {
    id: "flat-white",
    title: "Flat White",
    description: "A double shot of espresso with silky, microfoamed milk.",
  },
  {
    id: "macchiato",
    title: "Macchiato",
    description: "Espresso 'marked' with just a small spoonful of milk foam.",
  },
  {
    id: "cortado",
    title: "Cortado",
    description: "Equal parts espresso and warm milk, balanced and smooth.",
  },
  {
    id: "affogato",
    title: "Affogato",
    description: "A scoop of vanilla ice cream drowned in a hot espresso shot.",
  },
  {
    id: "iced-latte",
    title: "Iced Latte",
    description: "Chilled milk and espresso poured over ice, cool and creamy.",
  },
  {
    id: "cold-brew",
    title: "Cold Brew",
    description:
      "Coffee steeped slowly in cold water for a smooth, low-acid taste.",
  },
  {
    id: "caramel-macchiato",
    title: "Caramel Macchiato",
    description:
      "Vanilla, steamed milk, espresso, and a drizzle of caramel on top.",
  },
  {
    id: "irish-coffee",
    title: "Irish Coffee",
    description: "Hot coffee with a splash of whiskey, sugar, and cream.",
  },
  {
    id: "hot-chocolate",
    title: "Hot Chocolate",
    description: "Rich cocoa and steamed milk for a non-coffee treat.",
  },
  {
    id: "chai-latte",
    title: "Chai Latte",
    description: "Spiced black tea blended with steamed milk and honey.",
  },
  {
    id: "matcha-latte",
    title: "Matcha Latte",
    description:
      "Whisked green tea powder with steamed milk, earthy and sweet.",
  },
];
