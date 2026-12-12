// Free stock photos from Unsplash (Unsplash License). Cafelogy's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  interior: "1600093463592-8e36ae95ef56",
  plantsBar: "1551887196-72e32bfc7bf3",
  wicker: "1514053026555-49ce8886ae41",
  momo: "1694923450868-b432a8ee52aa",
  momo2: "1534422298391-e4f8c172dddb",
  noodles: "1585032226651-759b368d7246",
  pasta: "1612929633738-8fe44f7ec841",
  shake: "1579954115545-a95591f28bfc",
  frappe: "1572490122747-3968b75cc699",
  mojito: "1568608275764-7a16d7fdfc56",
  icecream: "1664138218128-2dcf791a9d27",
  friends: "1510972527921-ce03766a1cf1",
  group: "1710880694444-970aaf7e7f97",
  crowd: "1508424757105-b6d5ad9329d0",
};
