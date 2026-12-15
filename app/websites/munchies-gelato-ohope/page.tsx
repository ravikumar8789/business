import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Munchies Gelato · Gelato trailer in Ōhope (demo)" };

const config: DemoConfig = {
  slug: "munchies-gelato-ohope",
  name: "Munchies Gelato",
  logo: "Munchies *Gelato*",
  area: "Ōhope, New Zealand",
  currency: "NZD",
  timeZone: "Pacific/Auckland",
  theme: {
    bg: "#fff7fa",
    surface: "#ffffff",
    ink: "#2a1b24",
    muted: "#7b6370",
    line: "#f5dbe6",
    accent: "#e0457b",
    accentInk: "#ffffff",
    accent2: "#3fb59a",
    band: "#3a1f2e",
    bandInk: "#fff7fa",
    display: "'Baloo 2', system-ui, sans-serif",
    body: "'Quicksand', system-ui, sans-serif",
    radius: "22px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Quicksand:wght@400;500;700&display=swap",
  },
  heroStyle: "full",
  hero: {
    kicker: "Little pink trailer · West End, Ōhope",
    title: "Handcrafted gelato, *by the beach*.",
    lead: "Small-batch gelato and sorbets from a little pink trailer at West End. Out on sunny days, and ready to roll up to your next event.",
    photo: { id: "1695217862908-7c7875423256", alt: "Friends holding ice cream cones on a beach" },
    primary: "See the flavours",
    secondary: "Book for an event",
    sticker: "Sunny days · 12 to 6",
  },
  facts: [
    { big: "12–6", small: "on sunny days" },
    { big: "Pink", small: "trailer at West End Road" },
    { big: "Small", small: "batch, handcrafted" },
    { big: "Events", small: "weddings, parties and work do's" },
  ],
  strip: ["Gelato", "Sorbets", "Cups", "Waffle cones", "Events", "Ōhope Beach"],
  about: {
    kicker: "Our story",
    title: "Made in small batches, *scooped* with sand on your feet",
    text: "Munchies is a little pink gelato trailer at the West End of Ōhope. Gelato and sorbets are made by hand, and the trailer opens whenever the sun is out. This page tells people whether you're out today, so they can come straight down.",
    points: [
      "Handcrafted gelato and dairy-free sorbets",
      "Open from 12 to 6 when it's sunny",
      "\"Are we out today?\" right at the top",
      "Book the trailer for weddings and parties",
    ],
    photo: { id: "1648971413826-8377e3c65039", alt: "Display case of colourful gelato" },
  },
  features: {
    kicker: "Come for",
    title: "A scoop of *summer*",
    cards: [
      {
        title: "Gelato",
        text: "Creamy flavours that change with the season.",
        photo: { id: "1765478006783-2df9698dfef6", alt: "Colourful gelato flavours in a display case" },
      },
      {
        title: "Sorbets",
        text: "Bright fruit sorbets, dairy-free and refreshing.",
        photo: { id: "1621096229451-38ce90f1035c", alt: "Strawberry sorbet" },
      },
      {
        title: "Events",
        text: "The pink trailer at your wedding, party or work do. Email to book.",
        photo: { id: "1670307531666-15afd29cb1a0", alt: "Food cart on a beach" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Flavours",
    kicker: "Flavours",
    title: "Today's *scoops*",
    lead: "Tap Add to plan your order, then come down to the trailer. Flavours change often.",
    tabs: [
      {
        key: "gelato",
        label: "Gelato",
        photo: { id: "1637507757297-cd860b7aa216", alt: "Ice cream cone" },
        items: [
          { name: "Single scoop", note: "Cup or cone", price: 6 },
          { name: "Double scoop", note: "Cup or cone", price: 9 },
          { name: "Waffle cone", note: "Add on", price: 1.5 },
        ],
      },
      {
        key: "sorbet",
        label: "Sorbet",
        photo: { id: "1621096229451-38ce90f1035c", alt: "Strawberry sorbet" },
        items: [
          { name: "Single sorbet", note: "Dairy-free", price: 6 },
          { name: "Double sorbet", note: "Mix two flavours", price: 9 },
        ],
      },
      {
        key: "takehome",
        label: "Take home",
        photo: { id: "1649348361043-0b6ed964508c", alt: "Cup of gelato with a spoon" },
        items: [
          { name: "Gelato tub", note: "500 ml", price: 16 },
          { name: "Family tub", note: "1 litre", price: 28 },
        ],
      },
    ],
    cta: "Save my order",
    emptyTitle: "Nothing picked yet",
    emptyText: "Tap Add to choose your scoops.",
    noteLabel: "Event enquiry",
    notePlaceholder: "For example: wedding on 14 Feb, about 80 guests",
    footnote: "Sample flavours and prices for this demo. Munchies' own flavours, prices and photos go here.",
  },
  gallery: {
    kicker: "At West End",
    title: "Pink trailer, *blue sea*",
    photos: [
      { id: "1695217862908-7c7875423256", alt: "Ice cream on the beach" },
      { id: "1672806945986-9729ed767ec9", alt: "Gelato display" },
      { id: "1555992643-0c053cbd87e1", alt: "Holding an ice cream" },
      { id: "1575031745961-1ed57f800a4c", alt: "Scooping gelato" },
      { id: "1711827694559-57aeee77b024", alt: "Cup of ice cream" },
    ],
  },
  reviews: {
    title: "Why Ōhope *walks over*",
    themes: [
      { title: "Proper gelato", text: "Smooth, rich and made by hand." },
      { title: "Beach day treat", text: "The perfect stop after a swim." },
      { title: "That pink trailer", text: "Easy to spot and hard to walk past." },
    ],
    note: "Sample review themes for this demo. Munchies' real reviews go here.",
  },
  visit: {
    title: "Find the pink trailer at *West End*",
    hours: "12 PM to 6 PM on sunny days",
    open: 720,
    close: 1080,
    address: "West End Road, Ōhope",
    note: "We open when the sun is out. On the live site you post \"Out today\" or \"Closed today\" here in one tap.",
    buttons: ["Book an event", "Email us", "Directions"],
  },
  bar: ["Today", "Flavours", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
