import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Studio Yarmouth Coffee Shop · Cafe in Yarmouth, NS (demo)" };

const config: DemoConfig = {
  slug: "studio-yarmouth-coffee",
  name: "Studio Yarmouth Coffee Shop",
  logo: "Studio *Yarmouth*",
  area: "Yarmouth, Nova Scotia",
  currency: "CAD",
  timeZone: "America/Halifax",
  theme: {
    bg: "#faf7f2",
    surface: "#ffffff",
    ink: "#221d19",
    muted: "#6b625a",
    line: "#e7dfd4",
    accent: "#2a2420",
    accentInk: "#faf7f2",
    accent2: "#b8893f",
    band: "#2a2420",
    bandInk: "#faf7f2",
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Work Sans', system-ui, sans-serif",
    radius: "8px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Work+Sans:wght@400;500;600&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Coffee shop · 255 Main Street, Yarmouth",
    title: "Great coffee. *Good company.*",
    lead: "Espresso, pour-overs, teas and fresh bakes on Main Street, with room to sit, meet friends and stay a while.",
    photo: { id: "1501339847302-ac426a4a7cbb", alt: "Cosy cafe with warm lighting" },
    primary: "See the menu",
    secondary: "Order ahead",
    sticker: "Takeout · Dine-in · Patio",
  },
  facts: [
    { big: "7:30", small: "AM opening, Monday to Friday" },
    { big: "100%", small: "recommend on Facebook" },
    { big: "2.4K", small: "followers on Facebook" },
    { big: "Patio", small: "takeout, dine-in and outdoor seats" },
  ],
  strip: ["Espresso", "Pour-over", "Lattes", "Loose-leaf tea", "Fresh bakes", "Community"],
  about: {
    kicker: "Our place",
    title: "Passionate about coffee and *community*",
    text: "Studio Yarmouth is a Main Street coffee shop for slow mornings, quick takeaways and catching up with neighbours. Good beans, warm drinks and a table waiting for you.",
    points: [
      "Espresso drinks, pour-overs and teas",
      "New items added through the season",
      "Takeout, dine-in and outdoor seating",
      "Room for small groups and meetups",
    ],
    photo: { id: "1554118811-1e0d58224f24", alt: "Cafe seating" },
  },
  features: {
    kicker: "Come for",
    title: "Something *good* in your cup",
    cards: [
      {
        title: "Espresso bar",
        text: "Lattes, cappuccinos, cortados and mochas with your choice of milk.",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte art" },
      },
      {
        title: "Fresh bakes",
        text: "Croissants, cookies and treats to go with your coffee.",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      },
      {
        title: "Stay a while",
        text: "Comfortable seats, good light and a friendly welcome.",
        photo: { id: "1551887196-72e32bfc7bf3", alt: "Counter with plants" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Menu",
    kicker: "Menu",
    title: "Order *ahead*",
    lead: "Tap Add on your drinks and treats, pick a pickup time, and skip the line.",
    tabs: [
      {
        key: "espresso",
        label: "Espresso",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte" },
        items: [
          { name: "Americano", note: "Regular", price: 3.25 },
          { name: "Latte", note: "Any milk", price: 4.75 },
          { name: "Cappuccino", note: "Regular", price: 4.5 },
          { name: "Mocha", note: "With real chocolate", price: 5.25 },
        ],
      },
      {
        key: "tea",
        label: "Tea & more",
        photo: { id: "1461023058943-07fcbe16d735", alt: "Hot drink" },
        items: [
          { name: "Pour-over coffee", note: "Brewed to order", price: 3.75 },
          { name: "Loose-leaf tea", note: "Black, green or herbal", price: 3.25 },
          { name: "Chai latte", note: "Any milk", price: 4.75 },
        ],
      },
      {
        key: "bakes",
        label: "Bakes",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
        items: [
          { name: "Butter croissant", note: "Baked fresh", price: 3.5 },
          { name: "Cookie", note: "Ask for today's", price: 2.75 },
          { name: "Slice of cake", note: "Changes daily", price: 5.5 },
        ],
      },
    ],
    cta: "Order for pickup",
    emptyTitle: "Nothing added yet",
    emptyText: "Tap Add to start your order.",
    noteLabel: "Pickup time",
    notePlaceholder: "For example: 8:15 AM, oat milk please",
    footnote: "Sample prices for this demo. The cafe's own menu and photos go here.",
  },
  gallery: {
    kicker: "On Main Street",
    title: "Coffee and *conversation*",
    photos: [
      { id: "1501339847302-ac426a4a7cbb", alt: "Cosy cafe" },
      { id: "1509042239860-f550ce710b93", alt: "Latte art" },
      { id: "1544787219-7f47ccb76574", alt: "Coffee with cookies" },
      { id: "1486427944299-d1955d23e34d", alt: "Pastries" },
      { id: "1554118811-1e0d58224f24", alt: "Cafe seating" },
    ],
  },
  reviews: {
    title: "Why Yarmouth *stops in*",
    themes: [
      { title: "Really good coffee", text: "Carefully made drinks worth the walk." },
      { title: "Warm space", text: "A calm place to work, read or catch up." },
      { title: "Friendly faces", text: "A welcome that makes you a regular." },
    ],
    note: "Sample review themes for this demo. The cafe's real reviews go here.",
  },
  visit: {
    title: "See you on *Main Street*",
    hours: "7:30 AM to 4 PM Monday to Friday, 9 AM to 3 PM Saturday, closed Sunday",
    open: 450,
    close: 960,
    closedDay: 0,
    address: "255 Main Street, Yarmouth, NS",
    note: "Takeout, dine-in and outdoor seating.",
    buttons: ["Order ahead", "Email us", "Directions"],
  },
  bar: ["Menu", "Order", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
