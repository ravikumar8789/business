// Free stock photos from Unsplash (Unsplash License). Ya Burger Cafe's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  hero: "1550547660-d9450f859349",
  burgerFries: "1571091718767-18b5b1457add",
  burgerDark: "1586190848861-99aa4a171e90",
  burgerStack: "1553979459-d2229ba7433b",
  fishChips: "1579208575657-c595a05383b7",
  pasta: "1621996346565-e3dbc646d9a9",
  platter: "1544025162-d76694265947",
  noodles: "1569058242253-92a9c755a0ec",
  neon: "1514933651103-005eec06c04b",
  interior: "1559339352-11d035aa65de",
};
