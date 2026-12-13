import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Cuku Cafe · Cafe in Barhi Toli, Ranchi (demo)" };

const config: DemoConfig = {
  slug: "cuku-cafe-ranchi",
  name: "Cuku Cafe",
  logo: "Cuku *Cafe*",
  area: "New Barhi Toli, Ranchi",
  theme: {
    bg: "#f4f1e8",
    surface: "#fffdf7",
    ink: "#2c3328",
    muted: "#68705f",
    line: "#ddd8c6",
    accent: "#c0603a",
    accentInk: "#fffaf3",
    accent2: "#b8c9a3",
    band: "#55654b",
    bandInk: "#f7f4ea",
    display: "'Young Serif', Georgia, serif",
    body: "'Nunito Sans', system-ui, sans-serif",
    radius: "14px",
    fontsHref:
      "https://fonts.googleapis.com/css2?family=Young+Serif&family=Nunito+Sans:wght@400;600;700;800&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Coffee & bakes · New Barhi Toli",
    title: "Your cosy *coffee corner* in Ranchi",
    lead: "Freshly made coffee, warm bakes and a quiet, cosy room upstairs. Good cups at fair prices, from morning till night.",
    photo: { id: "1501339847302-ac426a4a7cbb", alt: "Cosy cafe with warm lights" },
    primary: "See the menu",
    secondary: "Find us",
    sticker: "Cappuccino from ₹60",
  },
  facts: [
    { big: "4.9★", small: "rated by Ranchi regulars" },
    { big: "₹60", small: "coffee starts at" },
    { big: "10–9:30", small: "open every day" },
    { big: "Upstairs", small: "above Bakers Fresh" },
  ],
  strip: ["Cappuccino", "Cortado", "Americano", "Hot chocolate", "Croissant kunafa", "Masala chai"],
  about: {
    kicker: "Our cafe",
    title: "Small cafe, *big on care*",
    text: "Cuku Cafe is a calm place to sit with a good coffee, catch up with a friend or get some work done. Everything is made to order and priced so you can come back often.",
    points: [
      "Espresso drinks made fresh, from ₹60",
      "Teas and hot chocolate for non-coffee days",
      "Bakes like the croissant kunafa",
      "Cosy decor and attentive service",
    ],
    photo: { id: "1544787219-7f47ccb76574", alt: "Coffee with cookies" },
  },
  features: {
    kicker: "Made for you",
    title: "Coffee, tea and *something sweet*",
    cards: [
      {
        title: "Espresso bar",
        text: "Cappuccino, latte, cortado and americano, pulled fresh for every cup.",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte art" },
      },
      {
        title: "Teas",
        text: "Masala chai and other teas for slow afternoons.",
        photo: { id: "1761483281417-778013dc0177", alt: "Chai in clay cups" },
      },
      {
        title: "Fresh bakes",
        text: "Croissant kunafa and other bakes to go with your cup.",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Pick your *cup*",
    lead: "Tap Add to put together your order and see the total, then send it ahead or show it at the counter.",
    tabs: [
      {
        key: "coffee",
        label: "Coffee",
        photo: { id: "1544787219-7f47ccb76574", alt: "Coffee with cookies" },
        items: [
          { name: "Cappuccino", note: "Milky and smooth", price: 60 },
          { name: "Latte", note: "Light and creamy", price: 70 },
          { name: "Espresso", note: "Short and strong", price: 70 },
          { name: "Black coffee", note: "Simple and bold", price: 80 },
          { name: "Americano", note: "Espresso and hot water", price: 85 },
          { name: "Cortado", note: "Espresso with a little milk", price: 90 },
        ],
      },
      {
        key: "tea",
        label: "Tea & chocolate",
        photo: { id: "1761483281417-778013dc0177", alt: "Chai in clay cups" },
        items: [
          { name: "Masala chai", note: "Brewed with spices", price: 30 },
          { name: "Lemon tea", note: "Light and fresh", price: 40 },
          { name: "Chocolate coffee", note: "Coffee meets cocoa", price: 70 },
          { name: "Hot chocolate", note: "Rich and warm", price: 70 },
        ],
      },
      {
        key: "bakes",
        label: "Bakes",
        photo: { id: "1555507036-ab1f4038808a", alt: "Croissants" },
        items: [
          { name: "Croissant kunafa", note: "Flaky and crunchy", price: 120 },
          { name: "Butter croissant", note: "Baked fresh", price: 80 },
          { name: "Chocolate muffin", note: "Soft and gooey", price: 70 },
        ],
      },
    ],
    cta: "Send order on WhatsApp",
    footnote: "Sample menu for this demo, based on prices seen online. The cafe's real menu and photos go here.",
  },
  gallery: {
    kicker: "Inside Cuku",
    title: "Slow down, *stay a while*",
    photos: [
      { id: "1554118811-1e0d58224f24", alt: "Cafe seating" },
      { id: "1509042239860-f550ce710b93", alt: "Latte" },
      { id: "1551887196-72e32bfc7bf3", alt: "Cafe counter with plants" },
      { id: "1461023058943-07fcbe16d735", alt: "Hot drink" },
      { id: "1486427944299-d1955d23e34d", alt: "Pastries" },
    ],
  },
  reviews: {
    title: "What guests *notice*",
    themes: [
      { title: "Cosy, pretty space", text: "People often mention the warm decor and calm mood." },
      { title: "Really good coffee", text: "Guests praise the coffee and say prices are fair." },
      { title: "Attentive staff", text: "Many mention quick, caring service." },
    ],
  },
  visit: {
    title: "Find us *upstairs*",
    hours: "10 AM to 9:30 PM, every day",
    open: 600,
    close: 1290,
    address: "Bimal Complex, above Bakers Fresh, New Barhi Toli, Ranchi",
    note: "Take the stairs up from Bakers Fresh. Come for a quick cup or stay the afternoon.",
  },
  bar: ["Call", "Menu", "Order"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
