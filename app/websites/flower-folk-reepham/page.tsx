import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Flower Folk · Florist in Reepham, Norfolk (demo)" };

const config: DemoConfig = {
  slug: "flower-folk-reepham",
  name: "Flower Folk",
  logo: "Flower *Folk*",
  area: "Reepham, Norfolk",
  currency: "GBP",
  timeZone: "Europe/London",
  theme: {
    bg: "#fbf5f2",
    surface: "#ffffff",
    ink: "#3a2c2f",
    muted: "#77666a",
    line: "#ecdfdb",
    accent: "#b85c75",
    accentInk: "#ffffff",
    accent2: "#7d9a7e",
    band: "#e9efe6",
    bandInk: "#2f3a30",
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Karla', system-ui, sans-serif",
    radius: "24px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Karla:wght@400;500;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Florist · Market Place, Reepham",
    title: "Flowers, plants and *little joys*",
    lead: "Hand-tied bouquets, houseplants and unique gifts from our shop on Reepham's Market Place, with friendly service and local delivery.",
    photo: { id: "1589244159943-460088ed5c92", alt: "Buckets of fresh flowers in front of a shop window" },
    primary: "Choose a bouquet",
    secondary: "Visit the shop",
  },
  facts: [
    { big: "100%", small: "recommend us on Facebook" },
    { big: "Delivery", small: "bouquets to your door" },
    { big: "Seasonal", small: "flowers every week" },
    { big: "Gifts", small: "plants, candles and cards" },
  ],
  strip: ["Hand-tied bouquets", "Birthdays", "Sympathy flowers", "Houseplants", "Unique gifts", "Local delivery"],
  about: {
    kicker: "The shop",
    title: "A little *flower shop* with a big heart",
    text: "Flower Folk is an independent shop in the middle of Reepham. Pop in to choose your own stems, pick up a plant, or ask us to put something special together.",
    points: [
      "Fresh, seasonal flowers arranged by hand",
      "Bouquets for birthdays, thank yous and sympathy",
      "Houseplants and unique gifts",
      "Friendly service and bouquet delivery",
    ],
    photo: { id: "1531058240690-006c446962d8", alt: "Florist working at the counter among plants" },
  },
  features: {
    kicker: "Made for every moment",
    title: "What we *make*",
    cards: [
      {
        title: "Hand-tied bouquets",
        text: "Seasonal stems wrapped and tied, ready to give.",
        photo: { id: "1619707046314-e76ae25d5ab3", alt: "Mixed bouquet" },
      },
      {
        title: "Simple wraps",
        text: "A bright bunch in kraft paper for an everyday smile.",
        photo: { id: "1660738822933-5878261b6707", alt: "Daisies wrapped in kraft paper" },
      },
      {
        title: "Plants and gifts",
        text: "Easy houseplants and little gifts to go with your flowers.",
        photo: { id: "1592150621744-aca64f48394a", alt: "Potted houseplants on a shelf" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Bouquets",
    kicker: "Order",
    title: "Build your *gift*",
    lead: "Pick a bouquet, add a plant or a gift, write your card message, and we'll do the rest.",
    tabs: [
      {
        key: "bouquets",
        label: "Bouquets",
        photo: { id: "1619707046314-e76ae25d5ab3", alt: "Mixed bouquet" },
        items: [
          { name: "Seasonal hand-tied", note: "The best of this week's flowers", price: 30 },
          { name: "Florist's choice", note: "Bigger and fuller, our pick for you", price: 40 },
          { name: "Luxe bouquet", note: "Roses and premium stems", price: 60 },
          { name: "Simple wrap", note: "A bright bunch in kraft paper", price: 18 },
        ],
      },
      {
        key: "plants",
        label: "Plants",
        photo: { id: "1592150621744-aca64f48394a", alt: "Houseplants" },
        items: [
          { name: "Small houseplant", note: "Easy care, in a pot", price: 12 },
          { name: "Large houseplant", note: "A statement plant for the home", price: 28 },
        ],
      },
      {
        key: "gifts",
        label: "Gifts & extras",
        photo: { id: "1589243853654-393fcf7c870b", alt: "Pink roses and peony buds" },
        items: [
          { name: "Scented candle", note: "A lovely add-on", price: 16 },
          { name: "Greeting card", note: "Handwritten with your message", price: 3.5 },
          { name: "Local delivery", note: "Reepham and nearby villages", price: 6 },
        ],
      },
    ],
    cta: "Send my order",
    noteLabel: "Card message",
    notePlaceholder: "Happy birthday, love from us all",
    emptyTitle: "Nothing chosen yet",
    emptyText: "Tap Add on a bouquet, plant or gift.",
    footnote: "Sample bouquets and prices for this demo. The shop's real flowers, prices and photos go here.",
  },
  gallery: {
    kicker: "In the shop",
    title: "Fresh in *this week*",
    photos: [
      { id: "1589243853654-393fcf7c870b", alt: "Pink roses and peony buds" },
      { id: "1660738822933-5878261b6707", alt: "Wrapped daisies" },
      { id: "1589244159943-460088ed5c92", alt: "Flower buckets outside the shop" },
      { id: "1531058240690-006c446962d8", alt: "Florist at work" },
      { id: "1619707046314-e76ae25d5ab3", alt: "Bouquet" },
    ],
  },
  reviews: {
    title: "Why Reepham *loves us*",
    themes: [
      { title: "Beautiful bouquets", text: "Flowers that look even better than people hoped." },
      { title: "Friendly service", text: "Help choosing the right thing for the right moment." },
      { title: "Lovely little shop", text: "A shop worth a browse for plants and gifts." },
    ],
    note: "Sample review themes for this demo. The shop's real reviews go here.",
  },
  visit: {
    title: "Come and *smell the flowers*",
    hours: "9 AM to 5 PM, Tuesday to Saturday",
    open: 540,
    close: 1020,
    closedDay: [0, 1],
    address: "Ivy House, Market Place, Reepham, Norfolk",
    note: "Find us on the Market Place. The opening hours shown are sample times for this demo.",
    buttons: ["Order flowers", "Email us", "Directions"],
  },
  bar: ["Order", "Bouquets", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
