import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Cafe Amado · Cafe in Arera Colony, Bhopal (demo)" };

const config: DemoConfig = {
  slug: "cafe-amado-bhopal",
  name: "Cafe Amado",
  logo: "Cafe *Amado*",
  area: "Arera Colony, Bhopal",
  theme: {
    bg: "#fbf1ea",
    surface: "#fffaf6",
    ink: "#3d2a22",
    muted: "#7f655a",
    line: "#efd9cc",
    accent: "#b8583a",
    accentInk: "#fff7f1",
    accent2: "#f3c9b4",
    band: "#4a2f25",
    bandInk: "#fbefe7",
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Jost', system-ui, sans-serif",
    radius: "18px",
    fontsHref:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500;600&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Cafe · Arera Colony",
    title: "Brunch, sunlight and a little *amado*",
    lead: "Amado means “in love”. Fluffy pancakes, hearty burgers, wood-fired style pizzas and desserts in a sunlit room full of plants.",
    photo: { id: "1762275160954-8e838b53f677", alt: "Sunlit cafe with plants and wooden furniture" },
    primary: "See the menu",
    secondary: "Book a table",
    sticker: "About ₹1,000 for two",
  },
  facts: [
    { big: "4.8★", small: "rated by Bhopal diners" },
    { big: "All day", small: "breakfast to dinner" },
    { big: "2nd floor", small: "E-2/69, Arera Colony" },
    { big: "Plants", small: "big windows, calm space" },
  ],
  strip: ["Pancakes", "Waffles", "Amado Burger", "Pizzas", "Pastas", "Chocolate truffle cake", "Orange marmalade doughnut"],
  about: {
    kicker: "Our space",
    title: "A room made for *long brunches*",
    text: "Peach and cream walls, big windows, jute and terracotta lamps, and plants in every corner. Cafe Amado is the place for a slow breakfast, a catch-up or a date.",
    points: [
      "All-day breakfast with pancakes, waffles and omelettes",
      "Burgers, pizzas, sandwiches and pastas",
      "Desserts like chocolate truffle cake",
      "Sunlit, plant-filled space on the second floor",
    ],
    photo: { id: "1551887196-72e32bfc7bf3", alt: "Cafe counter with plants" },
  },
  features: {
    kicker: "On the table",
    title: "Made to *share*",
    cards: [
      {
        title: "Breakfast all day",
        text: "Stacks of pancakes, crisp waffles and fluffy omelettes, whenever you wake up.",
        photo: { id: "1528207776546-365bb710ee93", alt: "Stack of pancakes" },
      },
      {
        title: "The Amado Burger",
        text: "Our signature burger, juicy and loaded, with fries on the side.",
        photo: { id: "1568901346375-23c9450c58cd", alt: "Burger" },
      },
      {
        title: "Desserts",
        text: "Chocolate truffle cake and orange marmalade doughnuts to end on a sweet note.",
        photo: { id: "1551024506-0bccd828d307", alt: "Chocolate dessert" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Plan your *table*",
    lead: "Tap Add to plan what your table will order and see the total before you arrive.",
    tabs: [
      {
        key: "breakfast",
        label: "Breakfast",
        photo: { id: "1612182062633-9ff3b3598e96", alt: "Pancakes with berries" },
        items: [
          { name: "Classic pancakes", note: "Maple syrup and butter", price: 280 },
          { name: "Belgian waffle", note: "Chocolate or berry", price: 300 },
          { name: "Cheese omelette", note: "With toast", price: 240 },
        ],
      },
      {
        key: "mains",
        label: "Burgers & pizza",
        photo: { id: "1597289124948-688c1a35cb48", alt: "Pizza" },
        items: [
          { name: "Amado Burger", note: "House signature, with fries", price: 340 },
          { name: "Margherita pizza", note: "Tomato, basil, mozzarella", price: 380 },
          { name: "Grilled sandwich", note: "With chips", price: 260 },
        ],
      },
      {
        key: "pasta",
        label: "Pasta",
        photo: { id: "1621996346565-e3dbc646d9a9", alt: "Pasta" },
        items: [
          { name: "Alfredo pasta", note: "Creamy white sauce", price: 360 },
          { name: "Arrabbiata", note: "Spicy tomato", price: 340 },
        ],
      },
      {
        key: "dessert",
        label: "Desserts",
        photo: { id: "1551024506-0bccd828d307", alt: "Chocolate dessert" },
        items: [
          { name: "Chocolate truffle cake", note: "Rich and dark", price: 220 },
          { name: "Orange marmalade doughnut", note: "Soft and zesty", price: 180 },
          { name: "Cappuccino", note: "To finish", price: 160 },
        ],
      },
    ],
    cta: "Book a table on WhatsApp",
    footnote: "Sample menu and prices for this demo. The cafe's real menu, prices and photos go here.",
  },
  gallery: {
    kicker: "At Amado",
    title: "Little moments, *in love*",
    photos: [
      { id: "1554118811-1e0d58224f24", alt: "Cafe seating" },
      { id: "1562376552-0d160a2f238d", alt: "Waffle" },
      { id: "1509042239860-f550ce710b93", alt: "Latte" },
      { id: "1528207776546-365bb710ee93", alt: "Pancakes" },
      { id: "1501339847302-ac426a4a7cbb", alt: "Cosy corner" },
    ],
  },
  reviews: {
    title: "Why guests *come back*",
    themes: [
      { title: "A beautiful space", text: "People love the plants, the light and the calm, pretty decor." },
      { title: "Great for brunch", text: "Pancakes, waffles and the burger come up again and again." },
      { title: "Warm service", text: "Guests mention friendly staff who make them feel welcome." },
    ],
  },
  visit: {
    title: "Save a *table*",
    hours: "9 AM to 10:30 PM, every day",
    open: 540,
    close: 1350,
    address: "2nd floor, E-2/69, Arera Colony, Bhopal",
    note: "Weekends get busy at brunch, so message ahead and we'll keep a table ready.",
  },
  bar: ["Call", "Menu", "Book"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
