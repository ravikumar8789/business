import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Volk & Co · Coffee brew bar in Whakatāne (demo)" };

const config: DemoConfig = {
  slug: "volk-and-co-whakatane",
  name: "Volk & Co Coffee Brew Bar",
  logo: "Volk *&* Co",
  area: "Whakatāne, New Zealand",
  currency: "NZD",
  timeZone: "Pacific/Auckland",
  theme: {
    bg: "#f4f2ee",
    surface: "#ffffff",
    ink: "#141414",
    muted: "#5e5b56",
    line: "#e2ded7",
    accent: "#d0612f",
    accentInk: "#ffffff",
    accent2: "#2f6b5c",
    band: "#151515",
    bandInk: "#f4f2ee",
    display: "'Space Grotesk', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    radius: "4px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap",
    loud: true,
  },
  heroStyle: "split",
  hero: {
    kicker: "Coffee brew bar · 5 Boon Street, Whakatāne",
    title: "Espresso. Filter. *Cold.*",
    lead: "A brew bar for people who care how their coffee is made, with changing specialty drinks and sweet and savoury cabinet food.",
    photo: { id: "1758221052634-33f352d1318b", alt: "Hot water pouring into a pour-over coffee filter" },
    primary: "See the brew menu",
    secondary: "Order ahead",
    sticker: "Open 7 days",
  },
  facts: [
    { big: "7 AM", small: "opening on weekdays" },
    { big: "3 ways", small: "espresso, filter and cold" },
    { big: "5", small: "Boon Street, Whakatāne" },
    { big: "New", small: "specialty drinks that change" },
  ],
  strip: ["Espresso", "Filter", "Cold brew", "Specialty drinks", "Cabinet food", "Boon Street"],
  about: {
    kicker: "The brew bar",
    title: "Big-city coffee in a *small town*",
    text: "Volk & Co brews espresso, filter and cold coffee on Boon Street, with a menu of specialty drinks that keeps changing. This page puts this week's beans and specials where regulars can check them before they walk in.",
    points: [
      "Espresso, batch filter and pour-over",
      "Cold brew and iced specials",
      "Sweet and savoury cabinet food",
      "This week's beans and specials on one page",
    ],
    photo: { id: "1553329701-1abe5e1bf403", alt: "Espresso machine with a cup on top" },
  },
  features: {
    kicker: "On the bar",
    title: "Pick how you *brew*",
    cards: [
      {
        title: "Espresso",
        text: "Flat whites, long blacks and piccolos pulled with care.",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte art" },
      },
      {
        title: "Filter",
        text: "Pour-over and batch brew to taste each bean properly.",
        photo: { id: "1774296479035-4c6075e0c340", alt: "Pour-over brewer" },
      },
      {
        title: "Cold",
        text: "Cold brew and iced specials for warm Whakatāne days.",
        photo: { id: "1570438395701-aee966d0e8bc", alt: "Glass pitcher of cold coffee" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Brew menu",
    kicker: "Brew menu",
    title: "Order *ahead*",
    lead: "Tap Add, pick your milk and a pickup time, and skip the wait.",
    tabs: [
      {
        key: "espresso",
        label: "Espresso",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte" },
        items: [
          { name: "Flat white", note: "Any milk", price: 5.5 },
          { name: "Long black", note: "Regular", price: 5 },
          { name: "Piccolo", note: "Small and strong", price: 5 },
        ],
      },
      {
        key: "filter",
        label: "Filter & cold",
        photo: { id: "1771508706219-9781c79787e9", alt: "Pour-over coffee maker" },
        items: [
          { name: "Pour-over", note: "Bean of the week", price: 7 },
          { name: "Batch brew", note: "Ready now", price: 5 },
          { name: "Cold brew", note: "Over ice", price: 6.5 },
          { name: "Specialty drink", note: "Ask what's on", price: 7.5 },
        ],
      },
      {
        key: "cabinet",
        label: "Cabinet",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
        items: [
          { name: "Croissant", note: "Plain or filled", price: 6 },
          { name: "Savoury scone", note: "Warmed", price: 6.5 },
          { name: "Slice", note: "Changes daily", price: 6 },
        ],
      },
    ],
    cta: "Order for pickup",
    emptyTitle: "Nothing added yet",
    emptyText: "Tap Add to start your order.",
    noteLabel: "Pickup time and milk",
    notePlaceholder: "For example: 7:45 AM, oat milk",
    footnote: "Sample menu and prices for this demo. Volk & Co's own menu, beans and photos go here.",
  },
  gallery: {
    kicker: "On Boon Street",
    title: "Brewed *properly*",
    photos: [
      { id: "1758221052634-33f352d1318b", alt: "Pour-over" },
      { id: "1758221054731-744af4bf4d68", alt: "Coffee poured into a pink cup" },
      { id: "1751076605132-b4172bb8c6a4", alt: "Rustic cafe interior" },
      { id: "1553329701-1abe5e1bf403", alt: "Espresso machine" },
      { id: "1544787219-7f47ccb76574", alt: "Coffee with treats" },
    ],
  },
  reviews: {
    title: "Why Whakatāne *lines up*",
    themes: [
      { title: "Serious coffee", text: "Filter and espresso done with real care." },
      { title: "Always something new", text: "Specialty drinks worth coming back for." },
      { title: "Good cabinet", text: "Sweet and savoury bites to go with it." },
    ],
    note: "Sample review themes for this demo. Volk & Co's real reviews go here.",
  },
  visit: {
    title: "Find us on *Boon Street*",
    hours: "7 AM to 5 PM Monday to Friday, 7:30 AM to 5 PM Saturday and Sunday",
    open: 420,
    close: 1020,
    address: "5 Boon Street, Whakatāne",
    note: "Hours from the Whakatāne i-SITE listing. Weekends open at 7:30 AM.",
    buttons: ["Order ahead", "Email us", "Directions"],
  },
  bar: ["Hours", "Brew menu", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
