// Free stock photos from Unsplash (Unsplash License). Rasona's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  hero: "1566963774769-fa0c6c858c2e",
  dusk: "1759866614095-d867221143f7",
  night: "1791912027031-5f0046457db3",
  momo: "1694923450868-b432a8ee52aa",
  fries: "1573080496219-bb080dd4f877",
  sandwich: "1528735602780-2552fd46c7af",
  pasta: "1781332147533-aefdfe14dc2c",
  chowmein: "1612929633738-8fe44f7ec841",
  shawarma: "1529006557810-274b9b2fc783",
  hummus: "1697126248475-a537cc5cce28",
  shake: "1572490122747-3968b75cc699",
  mojito: "1568608275764-7a16d7fdfc56",
};
