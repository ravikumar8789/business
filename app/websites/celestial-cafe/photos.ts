// Free stock photos from Unsplash (Unsplash License). Celestial Cafe's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  interior: "1554118811-1e0d58224f24",
  night: "1445116572660-236099ec97a0",
  cosy: "1501339847302-ac426a4a7cbb",
  lights: "1453614512568-c4024d13c247",
  waffle: "1562376552-0d160a2f238d",
  mocktail: "1551024709-8f23befc6f87",
  mojito: "1568608275764-7a16d7fdfc56",
  coldCoffee: "1517487881594-2787fef5ebf7",
  latte: "1509042239860-f550ce710b93",
  friedChicken: "1626082927389-6cd097cdc6ec",
  tacos: "1565299585323-38d6b0865b47",
  fries: "1573080496219-bb080dd4f877",
  sandwich: "1528735602780-2552fd46c7af",
  dessert: "1551024506-0bccd828d307",
};
