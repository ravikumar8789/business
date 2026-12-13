// Free stock photos from Unsplash (Unsplash License). Each business's own photos replace these.
export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const srcSet = (id: string) => [320, 480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ");

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const money = (n: number, currency: "INR" | "GBP" = "INR") =>
  currency === "GBP"
    ? `£${n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`
    : rupees(n);
