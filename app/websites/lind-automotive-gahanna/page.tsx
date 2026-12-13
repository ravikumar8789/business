import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Lind Automotive · Auto repair in Gahanna, Ohio (demo)" };

const config: DemoConfig = {
  slug: "lind-automotive-gahanna",
  name: "Lind Automotive",
  logo: "Lind *Automotive*",
  area: "Gahanna, Ohio",
  currency: "USD",
  timeZone: "America/New_York",
  theme: {
    bg: "#f3f5f8",
    surface: "#ffffff",
    ink: "#111b2b",
    muted: "#55627a",
    line: "#dde3ec",
    accent: "#f5b700",
    accentInk: "#111b2b",
    accent2: "#f5b700",
    band: "#111b2b",
    bandInk: "#f3f5f8",
    display: "'Barlow Condensed', Impact, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    radius: "6px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&family=Inter:wght@400;500;700&display=swap",
    loud: true,
  },
  heroStyle: "full",
  hero: {
    kicker: "Auto repair · West Johnstown Road, Gahanna",
    title: "Honest repairs from a *family-owned* shop",
    lead: "Full-service auto repair for cars, trucks and SUVs. Straight answers, fair prices and work done right the first time.",
    photo: { id: "1727893119356-1702fe921cf9", alt: "Mechanics working on cars in a bright workshop" },
    primary: "Build an estimate",
    secondary: "Book service",
    sticker: "98% recommend on Facebook",
  },
  facts: [
    { big: "98%", small: "recommend on Facebook" },
    { big: "Family", small: "owned and run" },
    { big: "Full", small: "service shop" },
    { big: "All makes", small: "cars, trucks and SUVs" },
  ],
  strip: ["Oil changes", "Brakes", "Tires", "Check engine lights", "Batteries", "AC service", "Inspections"],
  about: {
    kicker: "The shop",
    title: "Your neighborhood *mechanic*",
    text: "Lind Automotive is a family-owned repair shop in Gahanna. We explain what your car needs, show you the price before we start, and get you back on the road.",
    points: [
      "Clear estimates before any work starts",
      "Maintenance, repairs and diagnostics",
      "Domestic and import vehicles",
      "Easy drop-off on West Johnstown Road",
    ],
    photo: { id: "1625047509248-ec889cbff17f", alt: "Mechanic inspecting a car engine" },
  },
  features: {
    kicker: "What we fix",
    title: "From oil changes to *engine work*",
    cards: [
      {
        title: "Maintenance",
        text: "Oil changes, filters and fluid checks on the schedule your car needs.",
        photo: { id: "1487754180451-c456f719a1fc", alt: "Motor oil being poured into an engine" },
      },
      {
        title: "Brakes and tires",
        text: "Pads, rotors, rotations and alignments for a safe, smooth ride.",
        photo: { id: "1645445522156-9ac06bc7a767", alt: "Man working on a tire in a garage" },
      },
      {
        title: "Diagnostics",
        text: "Check engine light on? We find the cause and explain your options.",
        photo: { id: "1615906655593-ad0386982a0f", alt: "Mechanic working on a car engine" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Estimate",
    kicker: "Estimate",
    title: "Build your *estimate*",
    lead: "Tap Add on the services you need to see a rough total, then book a time to drop off your car.",
    tabs: [
      {
        key: "maintenance",
        label: "Maintenance",
        photo: { id: "1771340742493-52fbd5476ccb", alt: "Mechanic pouring oil into an engine" },
        items: [
          { name: "Synthetic oil change", note: "Up to 5 quarts, filter included", price: 69.99 },
          { name: "Tire rotation", note: "All four tires, pressure set", price: 25 },
          { name: "Battery test and replacement", note: "Battery priced separately", price: 39.99 },
        ],
      },
      {
        key: "brakes",
        label: "Brakes & tires",
        photo: { id: "1645445522156-9ac06bc7a767", alt: "Tire work in a garage" },
        items: [
          { name: "Front brake pads", note: "Parts and labor", price: 189 },
          { name: "Four-wheel alignment", note: "With a printout", price: 99.99 },
          { name: "Rear brake pads", note: "Parts and labor", price: 179 },
        ],
      },
      {
        key: "diagnostics",
        label: "Diagnostics",
        photo: { id: "1619642751034-765dfdf7c58e", alt: "Hands with a wrench on an engine" },
        items: [
          { name: "Check engine diagnostic", note: "Scan, test and explain", price: 99 },
          { name: "AC check and recharge", note: "Refrigerant included", price: 149 },
        ],
      },
    ],
    cta: "Book service",
    emptyTitle: "Nothing added yet",
    emptyText: "Tap Add to see a rough total before you book.",
    footnote: "Sample prices for this demo. The shop's own prices and photos go here.",
  },
  gallery: {
    kicker: "In the shop",
    title: "Work we're *proud of*",
    photos: [
      { id: "1771340012319-0b4fca008b54", alt: "Mechanic working on an engine in the shop" },
      { id: "1771340012378-3c86cb649193", alt: "Mechanic checking an engine" },
      { id: "1486262715619-67b85e0b08d3", alt: "Close-up of an engine" },
      { id: "1775590766345-c117265f0c1b", alt: "Socket wrench on a car engine" },
      { id: "1619642751034-765dfdf7c58e", alt: "Hands with a wrench on an engine" },
    ],
  },
  reviews: {
    title: "Why drivers *trust us*",
    themes: [
      { title: "Honest advice", text: "Told what really needs fixing, and what can wait." },
      { title: "Fair prices", text: "The bill matches the estimate." },
      { title: "Quick turnaround", text: "Cars back on the road the same day when possible." },
    ],
    note: "Sample review themes for this demo. The shop's real reviews go here.",
  },
  visit: {
    title: "Drop off your car in *Gahanna*",
    hours: "8 AM to 5:30 PM, Monday to Friday",
    open: 480,
    close: 1050,
    closedDay: [0, 6],
    address: "275 W Johnstown Rd, Gahanna, OH",
    note: "Book ahead or call in. The opening hours shown are sample times for this demo.",
    buttons: ["Book service", "Email us", "Directions"],
  },
  bar: ["Book", "Estimate", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
