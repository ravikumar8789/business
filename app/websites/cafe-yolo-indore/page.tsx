import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Cafe Yolo · Cafe in Vijay Nagar, Indore (demo)" };

const config: DemoConfig = {
  slug: "cafe-yolo-indore",
  name: "Cafe Yolo",
  logo: "Cafe *Yolo*",
  area: "Vijay Nagar, Indore",
  theme: {
    bg: "#f3f1ec",
    surface: "#ffffff",
    ink: "#1d1d1b",
    muted: "#66645e",
    line: "#dedad1",
    accent: "#ffcc1a",
    accentInk: "#1d1d1b",
    accent2: "#ffcc1a",
    band: "#1d1d1b",
    bandInk: "#f6f4ef",
    display: "'Archivo Black', Impact, sans-serif",
    body: "'Archivo', system-ui, sans-serif",
    radius: "4px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;700&display=swap",
  },
  heroStyle: "full",
  hero: {
    kicker: "Veg cafe · Scheme 78, Vijay Nagar",
    title: "Late cravings? *We're up till 3.*",
    lead: "Loaded sandwiches, cheesy pastas, baked dishes and strong coffee in a bright, laid-back space. All veg, open late every night.",
    photo: { id: "1751076605132-b4172bb8c6a4", alt: "Rustic cafe interior with concrete walls" },
    primary: "See the menu",
    secondary: "Get directions",
    sticker: "Open 11 AM to 3 AM",
  },
  facts: [
    { big: "4.8★", small: "rated by Indore foodies" },
    { big: "100%", small: "vegetarian" },
    { big: "3 AM", small: "kitchen open late" },
    { big: "₹120+", small: "sandwiches" },
  ],
  strip: ["Thunder Paneer", "Mexican Pie roll", "Pink pasta", "Lasagna", "Jalapeño BBQ fries", "Cold coffee"],
  about: {
    kicker: "The cafe",
    title: "Big flavours, *bright space*, no rush",
    text: "Cafe Yolo is where Vijay Nagar comes for a proper bite at any hour. Come with friends after college, after work or after the movie.",
    points: [
      "Pure veg menu with sandwiches, rolls, pastas and bakes",
      "Open till 3 AM for late-night plans",
      "Bright, industrial-style space with a homely feel",
      "Specialty coffee and cold drinks",
    ],
    photo: { id: "1554118811-1e0d58224f24", alt: "Cafe seating area" },
  },
  features: {
    kicker: "Crowd favourites",
    title: "What to *order first*",
    cards: [
      {
        title: "Loaded sandwiches",
        text: "From Veg Club to Thunder Paneer and the Yolo Special, grilled and stacked.",
        photo: { id: "1528735602780-2552fd46c7af", alt: "Grilled sandwich" },
      },
      {
        title: "Cheesy pastas",
        text: "Alfredo, arrabbiata, pink sauce and the house Yolo Special pasta.",
        photo: { id: "1621996346565-e3dbc646d9a9", alt: "Bowl of pasta" },
      },
      {
        title: "Fries and sides",
        text: "Jalapeño BBQ fries and snacks made for sharing at the table.",
        photo: { id: "1573080496219-bb080dd4f877", alt: "Fries" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Build your *order*",
    lead: "Tap Add on what you want and see the total right away, then send the order or show it at the counter.",
    tabs: [
      {
        key: "sandwiches",
        label: "Sandwiches",
        photo: { id: "1528735602780-2552fd46c7af", alt: "Grilled sandwich" },
        items: [
          { name: "Veg Club", note: "Triple-layer classic", price: 120 },
          { name: "Spinach Corn", note: "Creamy and cheesy", price: 149 },
          { name: "Bombay Jumbo", note: "Street-style, extra filling", price: 160 },
          { name: "Mushroom Mega Bite", note: "Grilled mushrooms and cheese", price: 176 },
          { name: "Thunder Paneer", note: "Spicy paneer, grilled", price: 196 },
          { name: "Yolo Special", note: "The house favourite", price: 196 },
        ],
      },
      {
        key: "rolls",
        label: "Rolls",
        photo: { id: "1515022376298-7333f33e704b", alt: "Wraps and rolls" },
        items: [
          { name: "Lebanese Potato roll", note: "Spiced potato, garlic dip", price: 149 },
          { name: "Mexican Pie roll", note: "Beans, salsa and cheese", price: 165 },
          { name: "Mushroom Paneer roll", note: "Loaded and saucy", price: 176 },
        ],
      },
      {
        key: "pasta",
        label: "Pasta & bakes",
        photo: { id: "1597289124948-688c1a35cb48", alt: "Cheesy baked dish" },
        items: [
          { name: "Indian Macaroni", note: "Masala style", price: 190 },
          { name: "Arrabbiata", note: "Spicy red sauce", price: 230 },
          { name: "Alfredo", note: "White sauce, extra cheese", price: 250 },
          { name: "Pink sauce pasta", note: "Half red, half white", price: 260 },
          { name: "Veg lasagna", note: "Baked, bubbling cheese", price: 340 },
        ],
      },
      {
        key: "sides",
        label: "Fries & coffee",
        photo: { id: "1573080496219-bb080dd4f877", alt: "Fries" },
        items: [
          { name: "Jalapeño BBQ fries", note: "Smoky and spicy", price: 160 },
          { name: "Cappuccino", note: "Freshly brewed", price: 120 },
          { name: "Cold coffee", note: "Thick and chilled", price: 150 },
        ],
      },
    ],
    cta: "Send order on WhatsApp",
    footnote: "Sample menu and prices for this demo. The cafe's real menu, prices and photos go here.",
  },
  gallery: {
    kicker: "At Yolo",
    title: "Good food, *good company*",
    photos: [
      { id: "1555396273-367ea4eb4db5", alt: "Cafe interior" },
      { id: "1597289124948-688c1a35cb48", alt: "Cheesy baked dish" },
      { id: "1517487881594-2787fef5ebf7", alt: "Coffee cup" },
      { id: "1515022376298-7333f33e704b", alt: "Wraps and rolls" },
      { id: "1509042239860-f550ce710b93", alt: "Latte" },
    ],
  },
  reviews: {
    title: "Why Indore *loves it*",
    themes: [
      { title: "Generous portions", text: "People mention filling sandwiches and pastas at fair prices." },
      { title: "Open really late", text: "A favourite stop for late-night plans with friends." },
      { title: "A bright, easy space", text: "Many like the airy, industrial look and the relaxed feel." },
    ],
  },
  visit: {
    title: "Pull up a *chair*",
    hours: "11 AM to 3 AM, every day",
    open: 660,
    close: 1620,
    address: "Scheme 78, Aranya Nagar, Vijay Nagar, Indore",
    note: "Drop in any time from lunch to the small hours. Big groups are welcome.",
  },
  bar: ["Call", "Menu", "Order"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
