// Free stock photos from Unsplash (Unsplash License). Transformation & Strength's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  hero: "1558611848-73f7eb4001a1",
  weights: "1584735935682-2f2b69dff9d2",
  kettlebell: "1599058945522-28d584b6f0ff",
  yoga: "1544367567-0f2fcb009e0b",
  boxing: "1549719386-74dfcbf7dbed",
  zumba: "1518611012118-696072aa579a",
  terrace: "1506126613408-eca07ce68773",
  trainer: "1571019613454-1cb2f99b2d8b",
  rack: "1605296867724-fa87a8ef53fd",
};
