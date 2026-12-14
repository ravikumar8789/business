import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "The Country Home Bakery · European bakery in Sussex Corner, NB (demo)" };

const config: DemoConfig = {
  slug: "country-home-bakery",
  name: "The Country Home Bakery",
  logo: "The Country Home *Bakery*",
  area: "Sussex Corner, New Brunswick",
  currency: "CAD",
  timeZone: "America/Moncton",
  theme: {
    bg: "#f7f1e6",
    surface: "#fffbf3",
    ink: "#2b2118",
    muted: "#6e6152",
    line: "#e3d7c3",
    accent: "#2f5d46",
    accentInk: "#fffbf3",
    accent2: "#b23a2e",
    band: "#2f5d46",
    bandInk: "#fffbf3",
    display: "'Fraunces', Georgia, serif",
    body: "'Karla', system-ui, sans-serif",
    radius: "14px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Karla:wght@400;500;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "European-style bakery · Sussex Corner",
    title: "Breads and sweets, *made from scratch* right here.",
    lead: "Crusty breads, pretzels, focaccia, croissants and Danishes baked fresh in Sussex Corner. Order your holiday rolls, yule logs and cheesecakes online.",
    photo: { id: "1509440159596-0249088772ff", alt: "Fresh bread loaves" },
    primary: "Holiday order",
    secondary: "Opening hours",
    sticker: "Holiday orders open",
  },
  facts: [
    { big: "100%", small: "recommend, from 11 Facebook reviews" },
    { big: "5.9K", small: "followers on Facebook" },
    { big: "Scratch", small: "every bread and sweet" },
    { big: "Gift cards", small: "for the holidays" },
  ],
  strip: ["Breads", "Pretzels", "Focaccia", "Croissants", "Danishes", "Yule logs", "Cheesecakes"],
  about: {
    kicker: "Our bakery",
    title: "A taste of *Europe* on Main Street",
    text: "The Country Home Bakery bakes European-style breads and sweets from scratch every day. Come by for a warm pretzel, take home a loaf, or let us bake your holiday table.",
    points: [
      "Everything made from scratch on site",
      "Holiday rolls, trays, yule logs and cheesecakes to order",
      "Gift cards for friends and family",
      "Holiday opening hours posted here",
    ],
    photo: { id: "1517433670267-08bbd4be890f", alt: "Bakery counter with fresh bakes" },
  },
  features: {
    kicker: "From our ovens",
    title: "Baked *fresh daily*",
    cards: [
      {
        title: "Breads and rolls",
        text: "Dinner rolls, sausage buns and focaccia with rosemary or black pepper.",
        photo: { id: "1509440159596-0249088772ff", alt: "Fresh bread" },
      },
      {
        title: "Pastries",
        text: "Buttery croissants, Danishes and pretzels, plain or with cheese.",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      },
      {
        title: "Holiday cakes",
        text: "Yule logs in four flavours and six-inch cheesecakes for the table.",
        photo: { id: "1578985545062-69928b1d9587", alt: "Chocolate cake on a stand" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Holiday order",
    kicker: "Holiday order",
    title: "Order for the *holidays*",
    lead: "Tap Add on what you'd like, add a pickup day in the note, and send your order. No more paper forms.",
    tabs: [
      {
        key: "breads",
        label: "Breads & rolls",
        photo: { id: "1509440159596-0249088772ff", alt: "Fresh bread" },
        items: [
          { name: "White dinner rolls", note: "Half dozen", price: 5.25 },
          { name: "Sausage buns", note: "Half dozen", price: 5.5 },
          { name: "Christmas tree", note: "15 dinner rolls shaped like a tree", price: 10.5 },
          { name: "Rosemary focaccia", note: "Each", price: 3.25 },
          { name: "Black pepper focaccia", note: "Each", price: 3.25 },
        ],
      },
      {
        key: "pastries",
        label: "Pretzels & pastries",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
        items: [
          { name: "Cheese pretzel", note: "Each", price: 4.25 },
          { name: "Pretzel", note: "Each", price: 2.5 },
          { name: "Butter croissant", note: "Each", price: 3.25 },
          { name: "Danish", note: "Each", price: 3.95 },
          { name: "Medium specialty tray", note: "Mixed sweets", price: 25 },
        ],
      },
      {
        key: "cakes",
        label: "Yule logs & cheesecakes",
        photo: { id: "1578985545062-69928b1d9587", alt: "Chocolate cake" },
        items: [
          { name: "Mocca yule log", note: "Serves the family", price: 39.95 },
          { name: "Chocolate yule log", note: "Serves the family", price: 39.95 },
          { name: "Spekulatius yule log", note: "Spiced cookie flavour", price: 39.95 },
          { name: "Banoffee Biscoff yule log", note: "Banana and caramel", price: 39.95 },
          { name: "6\" apple caramel cheesecake", note: "Six inch", price: 37.5 },
          { name: "6\" orange cheesecake", note: "Six inch", price: 37.5 },
          { name: "6\" chocolate cheesecake", note: "Six inch", price: 37.5 },
        ],
      },
    ],
    cta: "Send my order",
    emptyTitle: "Your order is empty",
    emptyText: "Tap Add to start your holiday order.",
    noteLabel: "Pickup day",
    notePlaceholder: "For example: Wednesday Dec 23, after 2 PM",
    footnote: "Prices from the bakery's holiday order form. The bakery's own photos go here.",
  },
  gallery: {
    kicker: "Fresh today",
    title: "From our *ovens*",
    photos: [
      { id: "1486427944299-d1955d23e34d", alt: "Assorted pastries" },
      { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      { id: "1509440159596-0249088772ff", alt: "Bread loaves" },
      { id: "1499636136210-6f4ee915583e", alt: "Fresh cookies" },
      { id: "1578985545062-69928b1d9587", alt: "Chocolate cake" },
    ],
  },
  reviews: {
    title: "Why Sussex *loves it*",
    themes: [
      { title: "Real European bread", text: "The kind of crust and crumb you can't find in a grocery store." },
      { title: "Holiday favourites", text: "Yule logs and dinner roll trees that make the table." },
      { title: "Warm welcome", text: "A friendly small-town bakery that remembers your order." },
    ],
    note: "Sample review themes for this demo. The bakery's real reviews go here.",
  },
  visit: {
    title: "Come in for *something fresh*",
    hours: "8 AM to 5 PM, Tuesday to Saturday (sample hours)",
    open: 480,
    close: 1020,
    closedDay: [0, 1],
    address: "1084 Main Street, Sussex Corner, NB",
    note: "Holiday hours are posted here. The opening hours shown are sample times for this demo.",
    buttons: ["Holiday order", "Email us", "Directions"],
  },
  bar: ["Order", "Hours", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
