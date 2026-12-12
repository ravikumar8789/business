// Free stock photos from Unsplash (Unsplash License). Panna's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  hero: "1578985545062-69928b1d9587",
  strawberry: "1565958011703-44f9829ba187",
  chocolate: "1606313564200-e75d5e30476c",
  mango: "1488477181946-6428a0291777",
  forest: "1606890737304-57a1ca8a5b62",
  birthday: "1464349095431-e9a21285b5f3",
  bread: "1509440159596-0249088772ff",
  croissant: "1555507036-ab1f4038808a",
  cookies: "1499636136210-6f4ee915583e",
  counter: "1517433670267-08bbd4be890f",
  pastries: "1486427944299-d1955d23e34d",
  cupcakes: "1519869325930-281384150729",
};
