// Free stock photos from Unsplash (Unsplash License). Double Daker's Lane's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  doubleBurger: "1572802419224-296b0aeee0d9",
  burger: "1568901346375-23c9450c58cd",
  sandwich: "1528735602780-2552fd46c7af",
  nachos: "1570466199120-80bba1eabad7",
  rolls: "1515022376298-7333f33e704b",
  brownie: "1780148686706-4af0349a6003",
  matcha: "1749280447307-31a68eb38673",
  hazelnut: "1461023058943-07fcbe16d735",
  cappuccino: "1544787219-7f47ccb76574",
  interior: "1712945083920-6264400faaaa",
  bulbs: "1736798839067-829d30868097",
  outdoor: "1791385167510-3fba85e5b682",
  canopy: "1769860953722-169aa67264b4",
  tray: "1591972619306-0a13c4ab5c1a",
  matchaTray: "1771002469947-794293ccc9e3",
  friends: "1466978913421-dad2ebd01d17",
};

export type Item = { name: string; text: string; price: number; id: string };

export const bites: Item[] = [
  { name: "Tandoori chicken sandwich", text: "Smoky, grilled, the house favourite", price: 170, id: P.sandwich },
  { name: "Chicken patty burger", text: "With a sunny side up egg", price: 190, id: P.burger },
  { name: "BBQ Mexican blast nachos", text: "Loaded and cheesy", price: 180, id: P.nachos },
  { name: "Vietnamese spring rolls", text: "Crisp and golden", price: 150, id: P.rolls },
  { name: "Brownie with ice cream", text: "Warm brownie, cold scoop", price: 140, id: P.brownie },
];

export const sips: Item[] = [
  { name: "Matcha green shake", text: "Creamy and bright", price: 160, id: P.matcha },
  { name: "Hazelnut coffee", text: "Hot or cold", price: 130, id: P.hazelnut },
  { name: "Cappuccino with cookies", text: "Coffee break done right", price: 120, id: P.cappuccino },
];
