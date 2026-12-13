import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Bruks Cafe · Independent cafe on Peter Lane, York (demo)" };

const config: DemoConfig = {
  slug: "bruks-cafe-york",
  name: "Bruks Cafe",
  logo: "Bruks *Cafe*",
  area: "Peter Lane, York",
  currency: "GBP",
  timeZone: "Europe/London",
  theme: {
    bg: "#f7f1e6",
    surface: "#fffaf2",
    ink: "#23302a",
    muted: "#5f6a62",
    line: "#e4dccd",
    accent: "#2f5d46",
    accentInk: "#fffaf2",
    accent2: "#d9a23b",
    band: "#2f5d46",
    bandInk: "#fbf6ec",
    display: "'Fraunces', Georgia, serif",
    body: "'Nunito Sans', system-ui, sans-serif",
    radius: "18px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito+Sans:wght@400;600;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Independent cafe · York city centre",
    title: "Tasty treats and *lovely lunches*",
    lead: "A cosy little cafe tucked down Peter Lane, serving good coffee, homemade bakes and fresh lunches in the middle of York.",
    photo: { id: "1501339847302-ac426a4a7cbb", alt: "Cosy cafe with warm lighting" },
    primary: "See the menu",
    secondary: "Find us",
  },
  facts: [
    { big: "100%", small: "recommend us on Facebook" },
    { big: "Indie", small: "and proudly local" },
    { big: "Central", small: "on Peter Lane, York" },
    { big: "£3.40", small: "flat whites from" },
  ],
  strip: ["Flat whites", "Hot chocolate", "Toasties", "Soup of the day", "Scones", "Homemade cake"],
  about: {
    kicker: "The cafe",
    title: "A *quiet corner* in busy York",
    text: "Step off the busy streets for a proper cup of coffee and something good to eat. Bruks is small, friendly and the kind of place you come back to.",
    points: [
      "Coffee, tea and hot chocolate made with care",
      "Toasties, soup and fresh lunches",
      "Cakes and bakes for an afternoon treat",
      "Right in the city centre, an easy stop between the sights",
    ],
    photo: { id: "1554118811-1e0d58224f24", alt: "Cafe seating" },
  },
  features: {
    kicker: "Favourites",
    title: "What to *try first*",
    cards: [
      {
        title: "Good coffee",
        text: "Smooth flat whites, lattes and cappuccinos to sit in or take away.",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte" },
      },
      {
        title: "Lovely lunches",
        text: "Golden toasties and warming soup, made fresh each day.",
        photo: { id: "1528735602780-2552fd46c7af", alt: "Toasted sandwich" },
      },
      {
        title: "Tasty treats",
        text: "Scones, brownies and a slice of cake with your cuppa.",
        photo: { id: "1486427944299-d1955d23e34d", alt: "Pastries" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Order for *collection*",
    lead: "Tap Add on what you fancy, see the total, and we'll have it ready when you arrive.",
    tabs: [
      {
        key: "drinks",
        label: "Hot drinks",
        photo: { id: "1509042239860-f550ce710b93", alt: "Latte art" },
        items: [
          { name: "Flat white", note: "Double shot, silky milk", price: 3.4 },
          { name: "Cappuccino", note: "Classic and frothy", price: 3.5 },
          { name: "Latte", note: "Add a syrup for 40p", price: 3.6 },
          { name: "Hot chocolate", note: "With cream and marshmallows", price: 3.8 },
          { name: "Pot of tea", note: "English breakfast or herbal", price: 2.6 },
        ],
      },
      {
        key: "lunch",
        label: "Lunch",
        photo: { id: "1528735602780-2552fd46c7af", alt: "Toasted sandwich" },
        items: [
          { name: "Ham and cheese toastie", note: "With a side salad", price: 7.5 },
          { name: "Brie and cranberry toastie", note: "A winter favourite", price: 7.9 },
          { name: "Soup of the day", note: "With crusty bread and butter", price: 6.5 },
        ],
      },
      {
        key: "bakes",
        label: "Cakes & bakes",
        photo: { id: "1578985545062-69928b1d9587", alt: "Chocolate cake" },
        items: [
          { name: "Fruit scone", note: "With jam and clotted cream", price: 3.5 },
          { name: "Chocolate brownie", note: "Gooey in the middle", price: 3.2 },
          { name: "Slice of cake", note: "Ask what's on the counter today", price: 3.8 },
          { name: "Butter croissant", note: "Warmed for you", price: 2.8 },
        ],
      },
    ],
    cta: "Order for collection",
    noteLabel: "Name for the order",
    notePlaceholder: "e.g. Sam, 12:30",
    footnote: "Sample menu and prices for this demo. The cafe's real menu, prices and photos go here.",
  },
  gallery: {
    kicker: "At Bruks",
    title: "Coffee, cake and *good company*",
    photos: [
      { id: "1551887196-72e32bfc7bf3", alt: "Counter with plants" },
      { id: "1555507036-ab1f4038808a", alt: "Croissants" },
      { id: "1544787219-7f47ccb76574", alt: "Coffee with cookies" },
      { id: "1461023058943-07fcbe16d735", alt: "Hot drink" },
      { id: "1499636136210-6f4ee915583e", alt: "Cookies" },
    ],
  },
  reviews: {
    title: "Why people *love it here*",
    themes: [
      { title: "Friendly welcome", text: "A small team that makes you feel at home." },
      { title: "Fresh, tasty food", text: "Simple lunches and bakes done well." },
      { title: "A calm spot in town", text: "A quiet place to sit down in the middle of a busy day." },
    ],
    note: "Sample review themes for this demo. The cafe's real reviews go here.",
  },
  visit: {
    title: "Pop in for a *cuppa*",
    hours: "9 AM to 4 PM, every day",
    open: 540,
    close: 960,
    address: "1 Peter Lane, York",
    note: "Find us just off the main shopping streets. The opening hours shown are sample times for this demo.",
    buttons: ["Order ahead", "Email us", "Directions"],
  },
  bar: ["Order", "Menu", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
