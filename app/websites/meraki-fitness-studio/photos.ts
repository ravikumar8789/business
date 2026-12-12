// Free stock photos from Unsplash (Unsplash License). Meraki's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const P = {
  hero: "1540497077202-7c8a3999166f",
  functional: "1517963879433-6ad2b056d712",
  strength: "1581009146145-b5ef050c2e1e",
  hiit: "1599058917212-d750089bc07e",
  coach: "1594737625785-a6cbdabd333c",
  dumbbells: "1605296867304-46d5465a13f1",
  floor: "1583454110551-21f2fa2afe61",
  rope: "1593079831268-3381b0db4a77",
  woman: "1517838277536-f5f99be501cd",
  kettle: "1574680178050-55c6a6a96e0a",
  dark: "1532029837206-abbe2b7620e3",
};
