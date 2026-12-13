// Free stock photos from Unsplash (Unsplash License). The Cake Factory's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  hero: "1606890737304-57a1ca8a5b62",
  blackForest: "1779282312464-d556d852daa4",
  pineapple: "1628505048571-327399c9324c",
  redVelvet: "1688153009623-0d9a3ba1b105",
  unicorn: "1553710120-23dd1551da41",
  gems: "1553803867-48ac36024cba",
  mango: "1633062781822-e32867fe7d4a",
  rasgulla: "1714799263412-2e0c1f875959",
  gulabJamun: "1593701461250-d7b22dfd3a77",
  sweets: "1758910536889-43ce7b3199fd",
  buns: "1700124164657-327fe4ce79c3",
  counter: "1583338917451-face2751d8d5",
};
