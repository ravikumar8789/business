import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Esther's Family Diner · Fort Sumner, New Mexico (demo)" };

const config: DemoConfig = {
  slug: "esthers-family-diner",
  name: "Esther's Family Diner",
  logo: "Esther's *Diner*",
  area: "Fort Sumner, New Mexico",
  currency: "USD",
  timeZone: "America/Denver",
  theme: {
    bg: "#fdf6ec",
    surface: "#ffffff",
    ink: "#2b2321",
    muted: "#6e605a",
    line: "#ecdccb",
    accent: "#c8322b",
    accentInk: "#ffffff",
    accent2: "#1f9e9a",
    band: "#1d2e33",
    bandInk: "#fdf6ec",
    display: "'Alfa Slab One', Georgia, serif",
    body: "'Nunito Sans', system-ui, sans-serif",
    radius: "14px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Nunito+Sans:wght@400;600;800&display=swap",
  },
  heroStyle: "full",
  hero: {
    kicker: "Family diner · Sumner Avenue, Fort Sumner",
    title: "Home cooking, *made with love*",
    lead: "Breakfast, lunch and dinner cooked the way Grandma does it, right in the Village of Fort Sumner.",
    photo: { id: "1767976517439-695377970a0c", alt: "Retro diner with red stools and a checkered floor" },
    primary: "See the menu",
    secondary: "Order takeout",
    sticker: "100% recommend on Facebook",
  },
  facts: [
    { big: "100%", small: "recommend on Facebook" },
    { big: "3 meals", small: "breakfast, lunch and dinner" },
    { big: "Green chile", small: "on almost anything" },
    { big: "Tamales", small: "by the dozen for holidays" },
  ],
  strip: ["Breakfast all morning", "Breakfast burritos", "Green chile", "Enchiladas", "Burgers", "Pie and coffee", "Takeout"],
  about: {
    kicker: "Our kitchen",
    title: "Like eating at *Grandma's*",
    text: "Esther's Family Diner serves home-cooked food to locals and travelers passing through Fort Sumner. Pull up a chair, have a coffee and stay a while.",
    points: [
      "Hearty breakfasts with eggs, bacon and fresh tortillas",
      "New Mexico favorites with red or green chile",
      "Burgers, sandwiches and daily specials",
      "Tamales by the dozen for the holidays",
    ],
    photo: { id: "1734770205674-d117e4ba7926", alt: "Eggs, bacon, hash browns and toast" },
  },
  features: {
    kicker: "Local favorites",
    title: "Come hungry, *leave happy*",
    cards: [
      {
        title: "Big breakfasts",
        text: "Eggs your way, crispy bacon, hash browns and hot coffee.",
        photo: { id: "1529411081224-84ac0d0bf6ab", alt: "Breakfast plate with eggs and bacon" },
      },
      {
        title: "New Mexico plates",
        text: "Enchiladas and chile smothered plates with rice and beans.",
        photo: { id: "1786052600217-992704210ff8", alt: "Plate of meat in red sauce with rice" },
      },
      {
        title: "Burgers and baskets",
        text: "Juicy burgers with green chile and a basket of tots.",
        photo: { id: "1634539453238-564a0273266a", alt: "Hamburger with tater tots" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    kicker: "Menu",
    title: "Order for *takeout*",
    lead: "Add what you'd like to see your total, then send the order and pick it up hot.",
    tabs: [
      {
        key: "breakfast",
        label: "Breakfast",
        photo: { id: "1598259176132-296706ba781a", alt: "Syrup poured over pancakes" },
        items: [
          { name: "Two eggs, bacon and toast", note: "With hash browns", price: 9.99 },
          { name: "Breakfast burrito", note: "Smothered in red or green chile", price: 10.99 },
          { name: "Pancake stack", note: "Three fluffy pancakes", price: 8.49 },
        ],
      },
      {
        key: "lunch",
        label: "Lunch & dinner",
        photo: { id: "1634539453238-564a0273266a", alt: "Burger with tater tots" },
        items: [
          { name: "Green chile cheeseburger", note: "With fries or tots", price: 12.49 },
          { name: "Chicken fried steak", note: "Gravy, mashed potatoes and a roll", price: 14.99 },
          { name: "Daily special", note: "Ask what's cooking today", price: 11.99 },
        ],
      },
      {
        key: "nm",
        label: "New Mexican",
        photo: { id: "1786052599180-aea3127970b6", alt: "Bowl of chile with rice and a chip" },
        items: [
          { name: "Red chile enchiladas", note: "With rice and beans", price: 12.99 },
          { name: "Green chile stew", note: "Bowl with a tortilla", price: 8.99 },
          { name: "Tamales, one dozen", note: "Order ahead for the holidays", price: 24 },
        ],
      },
    ],
    cta: "Send my order",
    footnote: "Sample prices for this demo. The diner's own menu and photos go here.",
  },
  gallery: {
    kicker: "From our kitchen",
    title: "Plates people *come back for*",
    photos: [
      { id: "1538220856186-0be0e085984d", alt: "French toast with coffee and juice" },
      { id: "1710533788728-800be38530a8", alt: "Eggs, bacon, potatoes and toast" },
      { id: "1555992336-fb0d29498b13", alt: "Red booths in a diner" },
      { id: "1570461226513-e08b58a52c53", alt: "Grilled quesadilla" },
      { id: "1702460831732-b75fcd58659e", alt: "Open sign in a diner window" },
    ],
  },
  reviews: {
    title: "Why Fort Sumner *loves Esther's*",
    themes: [
      { title: "Real home cooking", text: "Food that tastes like it came from a family kitchen." },
      { title: "Friendly faces", text: "Locals and travelers treated like old friends." },
      { title: "Big portions", text: "Nobody leaves hungry." },
    ],
    note: "Sample review themes for this demo. The diner's real reviews go here.",
  },
  visit: {
    title: "Pull up a chair on *Sumner Avenue*",
    hours: "7 AM to 8 PM, Monday to Saturday",
    open: 420,
    close: 1200,
    closedDay: 0,
    address: "668 Sumner Ave, Fort Sumner, NM 88119",
    note: "Dine in or take out. The opening hours shown are sample times for this demo.",
    buttons: ["Order takeout", "Email us", "Directions"],
  },
  bar: ["Order", "Menu", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
