import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "L'Atelier Whakatāne · French pastry shop in Whakatāne (demo)" };

const config: DemoConfig = {
  slug: "latelier-whakatane",
  name: "L'Atelier Whakatāne",
  logo: "L'Atelier *Whakatāne*",
  area: "Whakatāne, New Zealand",
  currency: "NZD",
  timeZone: "Pacific/Auckland",
  theme: {
    bg: "#f8f4ec",
    surface: "#ffffff",
    ink: "#1d2433",
    muted: "#5f6676",
    line: "#e6dfd2",
    accent: "#1f3a68",
    accentInk: "#fdfaf3",
    accent2: "#c8963e",
    band: "#1b2540",
    bandInk: "#f8f4ec",
    display: "'Playfair Display', Georgia, serif",
    body: "'Lato', system-ui, sans-serif",
    radius: "6px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Lato:wght@400;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "French pastry shop · 126 Commerce Street",
    title: "Hundreds of *buttery layers*, baked here.",
    lead: "French pastries, cheese croissants and Dream Bean coffee in the middle of Whakatāne. Pre-order your box and pick it up warm.",
    photo: { id: "1555507036-ab1f4038808a", alt: "Golden croissants" },
    primary: "Pre-order pastries",
    secondary: "Find us",
    sticker: "Takeaway · Dine-in",
  },
  facts: [
    { big: "1.5K", small: "followers on Facebook" },
    { big: "100%", small: "recommend on Facebook" },
    { big: "126", small: "Commerce Street, Whakatāne" },
    { big: "Pre-order", small: "boxes ready for pickup" },
  ],
  strip: ["Croissants", "Cheese croissants", "Pain au chocolat", "Tarts", "Dream Bean coffee", "Pre-orders"],
  about: {
    kicker: "The atelier",
    title: "A little piece of *France* on Commerce Street",
    text: "L'Atelier bakes French pastry the slow way: butter, flour and many folds. Come in for a coffee and something flaky, or pre-order a box for the office, a birthday or the weekend.",
    points: [
      "Croissants laminated and baked in house",
      "Cheese croissants with melted, golden tops",
      "Dream Bean coffee to go with them",
      "Pre-order online instead of a form",
    ],
    photo: { id: "1517433670267-08bbd4be890f", alt: "Bakery counter with fresh bakes" },
  },
  features: {
    kicker: "From the oven",
    title: "Made for *slow mornings*",
    cards: [
      {
        title: "Croissants",
        text: "Plain, almond, chocolate and the cheese croissant everyone asks about.",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      },
      {
        title: "Pâtisserie",
        text: "Tarts, éclairs and small treats that change through the week.",
        photo: { id: "1486427944299-d1955d23e34d", alt: "Assorted pastries" },
      },
      {
        title: "Dream Bean coffee",
        text: "Flat whites, lattes and long blacks made to order.",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte art" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Pre-order",
    kicker: "Pre-order",
    title: "Build your *box*",
    lead: "Tap Add on your pastries, choose a pickup time, and they will be ready at the counter.",
    tabs: [
      {
        key: "croissants",
        label: "Croissants",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
        items: [
          { name: "Butter croissant", note: "Classic", price: 5 },
          { name: "Cheese croissant", note: "Melted cheese on top", price: 6.5 },
          { name: "Pain au chocolat", note: "Dark chocolate", price: 6 },
          { name: "Almond croissant", note: "Twice baked", price: 7 },
        ],
      },
      {
        key: "patisserie",
        label: "Pâtisserie",
        photo: { id: "1486427944299-d1955d23e34d", alt: "Pastries" },
        items: [
          { name: "Fruit tart", note: "Seasonal fruit", price: 8 },
          { name: "Éclair", note: "Chocolate or coffee", price: 7.5 },
          { name: "Box of six", note: "Baker's choice", price: 32 },
        ],
      },
      {
        key: "coffee",
        label: "Coffee",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte" },
        items: [
          { name: "Flat white", note: "Dream Bean", price: 5.5 },
          { name: "Latte", note: "Any milk", price: 5.5 },
          { name: "Long black", note: "Regular", price: 5 },
        ],
      },
    ],
    cta: "Send pre-order",
    emptyTitle: "Your box is empty",
    emptyText: "Tap Add to start a pre-order.",
    noteLabel: "Pickup day and time",
    notePlaceholder: "For example: Saturday 9 AM, box for 6 people",
    footnote: "Sample menu and prices for this demo. L'Atelier's own menu and photos go here.",
  },
  gallery: {
    kicker: "In the shop",
    title: "Butter, flour and *patience*",
    photos: [
      { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      { id: "1517433670267-08bbd4be890f", alt: "Bakery counter" },
      { id: "1544787219-7f47ccb76574", alt: "Coffee with sweet treats" },
      { id: "1509440159596-0249088772ff", alt: "Fresh bread" },
      { id: "1501339847302-ac426a4a7cbb", alt: "Cosy cafe corner" },
    ],
  },
  reviews: {
    title: "Why Whakatāne *comes back*",
    themes: [
      { title: "Real French pastry", text: "Flaky layers you can hear when you bite in." },
      { title: "The cheese croissant", text: "The one people order two of." },
      { title: "Friendly counter", text: "A warm hello and good coffee." },
    ],
    note: "Sample review themes for this demo. L'Atelier's real reviews go here.",
  },
  visit: {
    title: "Find us on *Commerce Street*",
    hours: "7:30 AM to 2:30 PM, Tuesday to Saturday (sample hours)",
    open: 450,
    close: 870,
    closedDay: [0, 1],
    address: "126 Commerce Street, Whakatāne",
    note: "The opening hours shown are sample times for this demo. Your real hours go here.",
    buttons: ["Pre-order", "Email us", "Directions"],
  },
  bar: ["Hours", "Pre-order", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
