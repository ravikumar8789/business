import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "The Quay Cafe · Seaside cafe in Ōhope (demo)" };

const config: DemoConfig = {
  slug: "quay-cafe-ohope",
  name: "The Quay Cafe",
  logo: "The *Quay* Cafe",
  area: "Ōhope, New Zealand",
  currency: "NZD",
  timeZone: "Pacific/Auckland",
  theme: {
    bg: "#f5f8f8",
    surface: "#ffffff",
    ink: "#13262e",
    muted: "#55686f",
    line: "#dbe5e6",
    accent: "#0f6b78",
    accentInk: "#f5fbfb",
    accent2: "#e8a94b",
    band: "#0f2f37",
    bandInk: "#eef6f6",
    display: "'DM Serif Display', Georgia, serif",
    body: "'DM Sans', system-ui, sans-serif",
    radius: "10px",
    fontsHref: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Seaside cafe · 22 Pohutukawa Avenue, Ōhope",
    title: "Relaxed seaside dining, *all day*.",
    lead: "Breakfast and lunch served all day, good coffee and ice cream, with a patio looking across the park to Ōhope Beach.",
    photo: { id: "1772080107300-44263713863b", alt: "People relaxing on a deck overlooking the beach" },
    primary: "See the menu",
    secondary: "Book a table",
    sticker: "Patio · Licensed",
  },
  facts: [
    { big: "7 AM", small: "opening, seven days" },
    { big: "All day", small: "breakfast and lunch" },
    { big: "Patio", small: "view across the park to the beach" },
    { big: "Licensed", small: "a glass with lunch" },
  ],
  strip: ["All-day breakfast", "Lunch", "Coffee", "Ice cream", "Patio", "Ōhope Beach"],
  about: {
    kicker: "By the beach",
    title: "Quality food, *good service*, sea air",
    text: "The Quay is a relaxed cafe a short walk from Ōhope Beach. Come for a big breakfast after a swim, a long lunch on the patio or an ice cream on the way back to the sand.",
    points: [
      "Breakfast and lunch served all day",
      "Outdoor patio looking towards the beach",
      "Coffee, cabinet food and ice cream",
      "Open seven days from 7 AM",
    ],
    photo: { id: "1764350751063-13a1d1a1542d", alt: "Outdoor tables near the ocean" },
  },
  features: {
    kicker: "Come for",
    title: "Something for every *beach day*",
    cards: [
      {
        title: "Big breakfasts",
        text: "Eggs your way, bacon, hash browns and toast, any time of day.",
        photo: { id: "1529411081224-84ac0d0bf6ab", alt: "Breakfast plate with eggs and bacon" },
      },
      {
        title: "Lunch on the patio",
        text: "Toasted sandwiches, salads and specials in the sun.",
        photo: { id: "1528735602780-2552fd46c7af", alt: "Toasted sandwich" },
      },
      {
        title: "Coffee and ice cream",
        text: "A flat white to start, a cone for the walk back.",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte art" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Order for *pickup*",
    lead: "Tap Add, pick a time, and grab it on your way to the beach.",
    tabs: [
      {
        key: "breakfast",
        label: "Breakfast",
        photo: { id: "1528207776546-365bb710ee93", alt: "Stack of pancakes" },
        items: [
          { name: "Big breakfast", note: "Eggs, bacon, hash brown, toast", price: 26 },
          { name: "Pancake stack", note: "Berries and maple", price: 22 },
          { name: "Eggs benedict", note: "Bacon or salmon", price: 24 },
        ],
      },
      {
        key: "lunch",
        label: "Lunch",
        photo: { id: "1528735602780-2552fd46c7af", alt: "Toasted sandwich" },
        items: [
          { name: "Toasted sandwich", note: "Ham, cheese and tomato", price: 14 },
          { name: "Fish and salad", note: "Catch of the day", price: 28 },
          { name: "Fries", note: "With aioli", price: 9 },
        ],
      },
      {
        key: "drinks",
        label: "Coffee & ice cream",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte" },
        items: [
          { name: "Flat white", note: "Regular", price: 5.5 },
          { name: "Iced chocolate", note: "With ice cream", price: 8 },
          { name: "Ice cream cone", note: "Single scoop", price: 5 },
        ],
      },
    ],
    cta: "Order for pickup",
    emptyTitle: "Nothing added yet",
    emptyText: "Tap Add to start your order.",
    noteLabel: "Pickup time",
    notePlaceholder: "For example: 12:30 PM, no tomato please",
    footnote: "Sample menu and prices for this demo. The Quay's own menu and photos go here.",
  },
  gallery: {
    kicker: "On Pohutukawa Avenue",
    title: "Sun, sea and *a good feed*",
    photos: [
      { id: "1772080107300-44263713863b", alt: "Deck overlooking the beach" },
      { id: "1710533788728-800be38530a8", alt: "Eggs, bacon, potatoes and toast" },
      { id: "1740403060407-93b5a8f70b9a", alt: "Table near the ocean" },
      { id: "1612182062633-9ff3b3598e96", alt: "Pancakes with berries" },
      { id: "1555992643-0c053cbd87e1", alt: "Ice cream" },
    ],
  },
  reviews: {
    title: "Why Ōhope *keeps coming*",
    themes: [
      { title: "Generous plates", text: "Breakfasts that set you up for the day." },
      { title: "That patio", text: "Sun, fresh air and a view of the park." },
      { title: "Friendly service", text: "Relaxed and welcoming, kids and dogs included." },
    ],
    note: "Sample review themes for this demo. The Quay's real reviews go here.",
  },
  visit: {
    title: "See you by the *beach*",
    hours: "7 AM to 3:30 PM Monday to Friday, 7 AM to 4 PM Saturday and Sunday",
    open: 420,
    close: 930,
    address: "22 Pohutukawa Avenue, Ōhope",
    note: "Hours from the Whakatāne i-SITE listing. Weekends stay open until 4 PM.",
    buttons: ["Book a table", "Email us", "Directions"],
  },
  bar: ["Hours", "Menu", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
