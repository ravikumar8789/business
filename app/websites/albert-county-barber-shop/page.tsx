import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "The Albert County Barber Shop · Barber in Hillsborough, NB (demo)" };

const config: DemoConfig = {
  slug: "albert-county-barber-shop",
  name: "The Albert County Barber Shop",
  logo: "Albert County *Barber Shop*",
  area: "Hillsborough, New Brunswick",
  currency: "CAD",
  timeZone: "America/Moncton",
  theme: {
    bg: "#f5efe3",
    surface: "#fffaf0",
    ink: "#1d2433",
    muted: "#5c6070",
    line: "#ddd2bd",
    accent: "#a3242b",
    accentInk: "#fffaf0",
    accent2: "#1f3a68",
    band: "#1d2433",
    bandInk: "#f5efe3",
    display: "'Bevan', Georgia, serif",
    body: "'Lato', system-ui, sans-serif",
    radius: "4px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Bevan&family=Lato:wght@400;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Barber shop · Main Street, Hillsborough",
    title: "Old-fashioned *barbering.*",
    lead: "Old-fashioned prices and old-fashioned values. Classic cuts, tidy beards and a friendly chat in the chair, right on Main Street in Hillsborough. Walk-ins always welcome.",
    photo: { id: "1585747860715-2ba37e788b70", alt: "Classic barber shop with black chairs" },
    primary: "See prices",
    secondary: "Walk-in times",
    sticker: "100% recommend on Facebook",
  },
  facts: [
    { big: "100%", small: "recommend, from 15 Facebook reviews" },
    { big: "Walk-ins", small: "welcome, no booking needed" },
    { big: "Main St", small: "in the heart of Hillsborough" },
    { big: "All ages", small: "kids, dads and grandads" },
  ],
  strip: ["Classic cuts", "Buzz cuts", "Beard trims", "Hot towel", "Kids' cuts", "Seniors"],
  about: {
    kicker: "The shop",
    title: "Old-fashioned *values*",
    text: "The Albert County Barber Shop keeps things simple: good cuts, fair prices and a warm welcome for everyone in the county. Sit down, catch up and leave looking sharp.",
    points: [
      "Old-fashioned barbering for all ages",
      "Walk in any time the shop is open",
      "Beard trims and neck shaves to finish",
      "Opening times posted here each week",
    ],
    photo: { id: "1647140655214-e4a2d914971f", alt: "Barber cutting hair with scissors and a comb" },
  },
  features: {
    kicker: "In the chair",
    title: "What we *do*",
    cards: [
      {
        title: "Classic cuts",
        text: "Short back and sides, side parts and tapers, cut the way you've always liked it.",
        photo: { id: "1599351431202-1e0f0137899a", alt: "Neat taper on the neckline" },
      },
      {
        title: "Beard trims",
        text: "Shape, tidy and a clean neckline, finished with a warm towel.",
        photo: { id: "1517832606299-7ae9b720a186", alt: "Beard being trimmed with scissors" },
      },
      {
        title: "Kids' cuts",
        text: "Patient, quick and friendly, so the little ones leave smiling.",
        photo: { id: "1621605815971-fbc98d665033", alt: "Clippers, scissors and comb" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Prices",
    kicker: "Prices",
    title: "Price *list*",
    lead: "Tap Add on what you want to see your total before you come in.",
    tabs: [
      {
        key: "cuts",
        label: "Haircuts",
        photo: { id: "1647140655214-e4a2d914971f", alt: "Barber cutting hair" },
        items: [
          { name: "Men's haircut", note: "Clippers and scissors", price: 20 },
          { name: "Buzz cut", note: "One length all over", price: 15 },
          { name: "Seniors' cut", note: "65 and over", price: 17 },
        ],
      },
      {
        key: "beard",
        label: "Beards",
        photo: { id: "1517832606299-7ae9b720a186", alt: "Beard trim" },
        items: [
          { name: "Beard trim", note: "Shape and tidy", price: 12 },
          { name: "Cut and beard", note: "The full tidy-up", price: 30 },
        ],
      },
      {
        key: "kids",
        label: "Kids",
        photo: { id: "1621605815971-fbc98d665033", alt: "Barber tools" },
        items: [
          { name: "Kids' cut", note: "12 and under", price: 14 },
          { name: "First haircut", note: "With a photo for the family", price: 14 },
        ],
      },
    ],
    cta: "Come in for a cut",
    emptyTitle: "Nothing picked yet",
    emptyText: "Tap Add to see your total.",
    footnote: "Sample prices for this demo. The shop's own prices and photos go here.",
  },
  gallery: {
    kicker: "Fresh cuts",
    title: "Looking *sharp*",
    photos: [
      { id: "1599351431202-1e0f0137899a", alt: "Fade being finished" },
      { id: "1585747860715-2ba37e788b70", alt: "Barber shop chairs" },
      { id: "1621605815971-fbc98d665033", alt: "Barber tools on slate" },
      { id: "1657105052497-f996284ffff8", alt: "Shears and comb" },
      { id: "1647140655214-e4a2d914971f", alt: "Scissor cut" },
    ],
  },
  reviews: {
    title: "Why the county *keeps coming back*",
    themes: [
      { title: "Fair prices", text: "A good cut that doesn't cost a fortune." },
      { title: "Friendly chair", text: "Feels like stopping in to see a neighbour." },
      { title: "No waiting around", text: "Walk in, sit down and you're done in no time." },
    ],
    note: "Sample review themes for this demo. The shop's real reviews go here.",
  },
  visit: {
    title: "Drop in for a *cut*",
    hours: "10 AM to 4:30 PM (sample hours, the week's times are posted here)",
    open: 600,
    close: 990,
    closedDay: 0,
    address: "2787 Main Street, Hillsborough, NB",
    note: "Walk-ins welcome. The opening hours shown are sample times for this demo.",
    buttons: ["Walk-in times", "Email us", "Directions"],
  },
  bar: ["Prices", "Hours", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
