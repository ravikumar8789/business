import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Walnut World Bakery · Bakery in Hazratganj, Lucknow (demo)" };

const config: DemoConfig = {
  slug: "walnut-world-bakery-lucknow",
  name: "Walnut World Bakery",
  logo: "Walnut *World*",
  area: "Hazratganj, Lucknow",
  theme: {
    bg: "#fbf6ee",
    surface: "#ffffff",
    ink: "#3b2516",
    muted: "#7a6252",
    line: "#ead9c4",
    accent: "#7b4a2a",
    accentInk: "#fff8ef",
    accent2: "#c9dba8",
    band: "#3b2516",
    bandInk: "#fbf1e3",
    display: "'Fraunces', Georgia, serif",
    body: "'DM Sans', system-ui, sans-serif",
    radius: "10px",
    fontsHref:
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=DM+Sans:wght@400;500;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Bakery · Park Road, Hazratganj",
    title: "Fresh cakes, *warm donuts* and slow mornings",
    lead: "Celebration cakes, breads, pies and cookies baked through the day, with a cosy corner for brunch in the heart of Hazratganj.",
    photo: { id: "1578985545062-69928b1d9587", alt: "Chocolate cake on a stand" },
    primary: "Order a cake",
    secondary: "Find us",
    sticker: "Open daily 9 to 10",
  },
  facts: [
    { big: "4.9★", small: "rated by Lucknow regulars" },
    { big: "₹625+", small: "celebration cakes" },
    { big: "9 AM–10 PM", small: "open every day" },
    { big: "Daily", small: "fresh breads and pies" },
  ],
  strip: ["Red velvet", "Black forest", "Tiramisu", "Kunafa cake", "Fresh donuts", "Pies", "Breads"],
  about: {
    kicker: "Our bakery",
    title: "A little bakery that *Hazratganj* comes back to",
    text: "From a quick donut on the way home to a birthday cake ordered a day ahead, Walnut World keeps it simple: good bakes, polite service and a friendly place to sit.",
    points: [
      "Cakes from classic pineapple to rocher hazelnut and kunafa",
      "Gluten-free millet chocolate cake on request",
      "Breads, pies and cookies baked fresh",
      "Brunch-friendly: pasta, shakes and coffee",
    ],
    photo: { id: "1517433670267-08bbd4be890f", alt: "Bakery counter with fresh bakes" },
  },
  features: {
    kicker: "What we bake",
    title: "Something for *every* sweet tooth",
    cards: [
      {
        title: "Celebration cakes",
        text: "Half-kilo and one-kilo cakes with your message piped on top. Order a day ahead for designs.",
        photo: { id: "1606890737304-57a1ca8a5b62", alt: "Black forest cake" },
      },
      {
        title: "Donuts and pastries",
        text: "Glazed donuts, pastries and cupcakes for an evening treat or an office box.",
        photo: { id: "1551024601-bec78aea704b", alt: "Donuts with sprinkles and chocolate" },
      },
      {
        title: "Breads and pies",
        text: "Soft breads, pies and cookies baked through the day for home and tea time.",
        photo: { id: "1509440159596-0249088772ff", alt: "Fresh bread loaves" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Order ahead",
    title: "Pick a cake, *add a message*",
    lead: "Tap Add to build your order, write the message for the cake, then send it to the bakery in one go.",
    tabs: [
      {
        key: "cakes",
        label: "Cakes",
        photo: { id: "1688153009623-0d9a3ba1b105", alt: "Red velvet cake slice" },
        items: [
          { name: "Pineapple cake", note: "Half kg, fresh cream", price: 625 },
          { name: "Black forest", note: "Half kg, cherries and chocolate", price: 675 },
          { name: "Red velvet", note: "Half kg, cream cheese frosting", price: 825 },
          { name: "Tiramisu cake", note: "Half kg, coffee and mascarpone", price: 925 },
          { name: "Rocher hazelnut", note: "Half kg, crunchy hazelnut", price: 975 },
          { name: "Kunafa cake", note: "Half kg, house favourite", price: 975 },
        ],
      },
      {
        key: "donuts",
        label: "Donuts & pastries",
        photo: { id: "1527515545081-5db817172677", alt: "Box of donuts" },
        items: [
          { name: "Glazed donut", note: "Classic sugar glaze", price: 70 },
          { name: "Chocolate donut", note: "Dark chocolate dip", price: 90 },
          { name: "Pastry slice", note: "Ask for today's flavours", price: 90 },
          { name: "Cupcake", note: "Vanilla or chocolate", price: 60 },
        ],
      },
      {
        key: "bakes",
        label: "Breads & pies",
        photo: { id: "1499636136210-6f4ee915583e", alt: "Fresh cookies" },
        items: [
          { name: "Fresh bread loaf", note: "Baked daily", price: 60 },
          { name: "Apple pie slice", note: "Warm with cinnamon", price: 120 },
          { name: "Cookie box", note: "Assorted, 250 g", price: 220 },
        ],
      },
      {
        key: "cafe",
        label: "Cafe",
        photo: { id: "1572490122747-3968b75cc699", alt: "Chocolate milkshake" },
        items: [
          { name: "White sauce pasta", note: "Creamy and cheesy", price: 220 },
          { name: "Oreo shake", note: "Thick and chilled", price: 160 },
          { name: "Cold coffee", note: "With ice cream", price: 140 },
        ],
      },
    ],
    cta: "Send order on WhatsApp",
    noteLabel: "Message on the cake",
    notePlaceholder: "Happy Birthday Riya!",
    footnote: "Sample menu and prices for this demo. The real menu, prices and photos go here.",
  },
  gallery: {
    kicker: "From the counter",
    title: "Baked *today*",
    photos: [
      { id: "1565958011703-44f9829ba187", alt: "Decorated cake with fruit" },
      { id: "1486427944299-d1955d23e34d", alt: "Assorted pastries" },
      { id: "1519869325930-281384150729", alt: "Cupcakes" },
      { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      { id: "1628505048571-327399c9324c", alt: "Pineapple cake" },
    ],
  },
  reviews: {
    title: "Why people *keep coming back*",
    themes: [
      { title: "The donuts and pies", text: "Regulars single out the donuts, breads and pies as the reason to stop by." },
      { title: "Polite, quick staff", text: "People mention friendly, patient service, even when the shop is busy." },
      { title: "A nice place for brunch", text: "Many like sitting in for pasta, a shake and something sweet." },
    ],
  },
  visit: {
    title: "Come say *hello*",
    hours: "9 AM to 10 PM, every day",
    open: 540,
    close: 1320,
    address: "A-2, 3 Park Road, Tarikhana, Hazratganj, Lucknow",
    note: "Walk in for something fresh, or order a cake a day ahead and pick it up on your way.",
  },
  bar: ["Call", "Menu", "Order"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
