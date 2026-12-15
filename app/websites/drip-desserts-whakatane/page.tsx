import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Drip Desserts · Dessert shop in Whakatāne (demo)" };

const config: DemoConfig = {
  slug: "drip-desserts-whakatane",
  name: "Drip Desserts",
  logo: "Drip *Desserts*",
  area: "Whakatāne, New Zealand",
  currency: "NZD",
  timeZone: "Pacific/Auckland",
  theme: {
    bg: "#fff6f3",
    surface: "#ffffff",
    ink: "#2b1712",
    muted: "#7a5c55",
    line: "#f1dcd5",
    accent: "#5a2a1c",
    accentInk: "#fff6f3",
    accent2: "#e2557b",
    band: "#2b1712",
    bandInk: "#fff1ec",
    display: "'Fredoka', system-ui, sans-serif",
    body: "'Nunito', system-ui, sans-serif",
    radius: "18px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap",
  },
  heroStyle: "full",
  hero: {
    kicker: "Dessert shop · 17B Commerce Street",
    title: "Filled, stuffed and *dripping* with chocolate.",
    lead: "Stuffed cookies, cinnabuns, specialty shakes and grazing tables, made by a whānau-owned team in Whakatāne.",
    photo: { id: "1551024601-bec78aea704b", alt: "Donuts with chocolate and sprinkles" },
    primary: "Order treats",
    secondary: "Opening hours",
    sticker: "Takeaway · Delivery",
  },
  facts: [
    { big: "28K", small: "followers on Facebook" },
    { big: "100%", small: "recommend on Facebook" },
    { big: "Whānau", small: "owned and run" },
    { big: "Grazing", small: "tables for parties and events" },
  ],
  strip: ["Stuffed cookies", "Cinnabuns", "Specialty shakes", "Grazing tables", "Coffee", "New drops weekly"],
  about: {
    kicker: "Our story",
    title: "A whānau kitchen with a *sweet tooth*",
    text: "Drip started with cookies and grew into a dessert shop Whakatāne queues for. Every week brings a new flavour drop, and the hours and specials live right here instead of in a pinned post.",
    points: [
      "Chocolate-filled cookies and desserts",
      "Cinnabuns and specialty shakes",
      "Grazing tables for birthdays and events",
      "This week's flavours and hours on one page",
    ],
    photo: { id: "1499636136210-6f4ee915583e", alt: "Fresh cookies on a tray" },
  },
  features: {
    kicker: "This week's drop",
    title: "Something new to *try*",
    cards: [
      {
        title: "Stuffed cookies",
        text: "Thick cookies with a melting centre. Red velvet pistachio is the new one.",
        photo: { id: "1499636136210-6f4ee915583e", alt: "Cookies" },
      },
      {
        title: "Specialty shakes",
        text: "Loaded shakes topped with the good stuff.",
        photo: { id: "1572490122747-3968b75cc699", alt: "Chocolate milkshake" },
      },
      {
        title: "Grazing tables",
        text: "Dessert tables for birthdays, baby showers and work do's.",
        photo: { id: "1519869325930-281384150729", alt: "Cupcakes with frosting" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Pick your *treats*",
    lead: "Tap Add, tell us when you're coming, and your order will be packed and waiting.",
    tabs: [
      {
        key: "cookies",
        label: "Cookies",
        photo: { id: "1499636136210-6f4ee915583e", alt: "Cookies" },
        items: [
          { name: "Red velvet pistachio", note: "This week's drop", price: 7 },
          { name: "Chocolate stuffed", note: "Molten centre", price: 6.5 },
          { name: "Box of four", note: "Mix and match", price: 24 },
        ],
      },
      {
        key: "sweet",
        label: "Cinnabuns & more",
        photo: { id: "1551024601-bec78aea704b", alt: "Donuts" },
        items: [
          { name: "Cinnabun", note: "Cream cheese icing", price: 7.5 },
          { name: "Chocolate dessert cup", note: "Layered", price: 9 },
          { name: "Red velvet slice", note: "While it lasts", price: 8.5 },
        ],
      },
      {
        key: "drinks",
        label: "Shakes & coffee",
        photo: { id: "1572490122747-3968b75cc699", alt: "Milkshake" },
        items: [
          { name: "Specialty shake", note: "Loaded toppings", price: 12 },
          { name: "Iced coffee", note: "With cream", price: 8 },
          { name: "Flat white", note: "Regular", price: 5.5 },
        ],
      },
    ],
    cta: "Send order",
    emptyTitle: "Nothing in the box yet",
    emptyText: "Tap Add to start your order.",
    noteLabel: "Pickup time or delivery address",
    notePlaceholder: "For example: Friday 3 PM pickup",
    footnote: "Sample menu and prices for this demo. Drip's own flavours, prices and photos go here.",
  },
  gallery: {
    kicker: "Fresh from the kitchen",
    title: "Made to be *shared*",
    photos: [
      { id: "1551024601-bec78aea704b", alt: "Donuts" },
      { id: "1499636136210-6f4ee915583e", alt: "Cookies" },
      { id: "1688153009623-0d9a3ba1b105", alt: "Red velvet cake slice" },
      { id: "1578985545062-69928b1d9587", alt: "Chocolate cake" },
      { id: "1572490122747-3968b75cc699", alt: "Chocolate milkshake" },
    ],
  },
  reviews: {
    title: "Why the *queue* is worth it",
    themes: [
      { title: "Gooey centres", text: "Cookies that are soft, thick and full." },
      { title: "Always something new", text: "A fresh flavour drop to look forward to." },
      { title: "Lovely people", text: "A whānau team that makes you feel welcome." },
    ],
    note: "Sample review themes for this demo. Drip's real reviews go here.",
  },
  visit: {
    title: "Come see us on *Commerce Street*",
    hours: "Mon to Tue 11 AM to 2 PM, Wed to Thu 10 AM to 4 PM, Fri 10 AM to 6 PM, Sat to Sun 10 AM to 4 PM (winter hours)",
    open: 600,
    close: 960,
    address: "17B Commerce Street, Whakatāne",
    note: "Hours shown are the winter hours from the Whakatāne i-SITE listing. Your current hours go here, so nobody has to look for a pinned post.",
    buttons: ["Order now", "Email us", "Directions"],
  },
  bar: ["Hours", "Menu", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
