import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "S&S Auto Repair · Garage in Charlottetown, PEI (demo)" };

const config: DemoConfig = {
  slug: "ss-auto-repair-pei",
  name: "S&S Auto Repair",
  logo: "S&S *Auto Repair*",
  area: "Charlottetown, PEI",
  currency: "CAD",
  timeZone: "America/Halifax",
  theme: {
    bg: "#121417",
    surface: "#1c1f24",
    ink: "#f2f2ee",
    muted: "#a9adb4",
    line: "#2e3238",
    accent: "#f5c518",
    accentInk: "#121417",
    accent2: "#f5c518",
    band: "#f2f2ee",
    bandInk: "#121417",
    display: "'Archivo Black', Impact, sans-serif",
    body: "'Archivo', system-ui, sans-serif",
    radius: "6px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;700&display=swap",
    loud: true,
  },
  heroStyle: "full",
  hero: {
    kicker: "Auto repair · Brackley Point Road, Charlottetown",
    title: "Honest repairs. *Island prices.*",
    lead: "Oil changes, brakes, tires and inspections done right the first time, with a straight answer on what your car really needs.",
    photo: { id: "1727893119356-1702fe921cf9", alt: "Mechanics working on cars in a bright workshop" },
    primary: "Get an estimate",
    secondary: "Book a time",
    sticker: "100% recommend on Facebook",
  },
  facts: [
    { big: "100%", small: "recommend on Facebook" },
    { big: "Same day", small: "on most oil changes" },
    { big: "Winter", small: "tire swaps and storage" },
    { big: "PEI", small: "locally owned and run" },
  ],
  strip: ["Oil changes", "Brakes", "Tire swaps", "Inspections", "Diagnostics", "Suspension"],
  about: {
    kicker: "The garage",
    title: "Straight talk, *fair work*",
    text: "S&S Auto Repair is a local Charlottetown garage that treats your car like their own. We explain what we find, give you the price first and only fix what needs fixing.",
    points: [
      "Price agreed before any work starts",
      "Winter tire changeovers booked fast",
      "Check engine lights read and explained",
      "Closures and holiday hours posted here",
    ],
    photo: { id: "1625047509248-ec889cbff17f", alt: "Mechanic inspecting a car engine" },
  },
  features: {
    kicker: "What we fix",
    title: "Keep it *on the road*",
    cards: [
      {
        title: "Maintenance",
        text: "Oil, filters, fluids and a quick check over every time you come in.",
        photo: { id: "1771340742493-52fbd5476ccb", alt: "Mechanic pouring oil into an engine" },
      },
      {
        title: "Brakes and tires",
        text: "Pads, rotors, tire swaps and balancing before the roads get icy.",
        photo: { id: "1645445522156-9ac06bc7a767", alt: "Man working on a tire in a garage" },
      },
      {
        title: "Diagnostics",
        text: "Warning light on? We find the cause and tell you in plain words.",
        photo: { id: "1619642751034-765dfdf7c58e", alt: "Hands with a wrench on an engine" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Estimate",
    kicker: "Estimate",
    title: "Build your *estimate*",
    lead: "Tap Add on the work you need to see a rough total, then book a time to bring your car in.",
    tabs: [
      {
        key: "maintenance",
        label: "Maintenance",
        photo: { id: "1771340742493-52fbd5476ccb", alt: "Oil change" },
        items: [
          { name: "Oil and filter change", note: "Synthetic blend, most cars", price: 79.99 },
          { name: "Seasonal check-over", note: "Fluids, belts, lights and wipers", price: 49.99 },
          { name: "Battery test", note: "Battery priced separately", price: 25 },
        ],
      },
      {
        key: "tires",
        label: "Brakes & tires",
        photo: { id: "1645445522156-9ac06bc7a767", alt: "Tire work" },
        items: [
          { name: "Winter tire changeover", note: "On rims, pressures set", price: 60 },
          { name: "Front brake pads", note: "Parts and labour", price: 219 },
          { name: "Tire balance", note: "All four wheels", price: 70 },
        ],
      },
      {
        key: "diagnostics",
        label: "Diagnostics",
        photo: { id: "1619642751034-765dfdf7c58e", alt: "Engine check" },
        items: [
          { name: "Check engine light", note: "Scan, test and explain", price: 99 },
          { name: "PEI safety inspection", note: "Booked ahead", price: 65 },
        ],
      },
    ],
    cta: "Book a time",
    emptyTitle: "Nothing added yet",
    emptyText: "Tap Add to see a rough total before you book.",
    footnote: "Sample prices for this demo. The garage's own prices and photos go here.",
  },
  gallery: {
    kicker: "In the shop",
    title: "Work done *right*",
    photos: [
      { id: "1771340012319-0b4fca008b54", alt: "Mechanic working on an engine" },
      { id: "1486262715619-67b85e0b08d3", alt: "Close-up of an engine" },
      { id: "1775590766345-c117265f0c1b", alt: "Socket wrench on an engine" },
      { id: "1615906655593-ad0386982a0f", alt: "Mechanic working on a car" },
      { id: "1771340012378-3c86cb649193", alt: "Mechanic checking an engine" },
    ],
  },
  reviews: {
    title: "Why drivers *come back*",
    themes: [
      { title: "Honest advice", text: "They tell you what can wait and what can't." },
      { title: "Fair prices", text: "No surprises on the bill at pickup." },
      { title: "Quick turnaround", text: "Most jobs done the same day." },
    ],
    note: "Sample review themes for this demo. The garage's real reviews go here.",
  },
  visit: {
    title: "Bring your car *in*",
    hours: "8 AM to 5 PM, Monday to Friday",
    open: 480,
    close: 1020,
    closedDay: [0, 6],
    address: "490 Brackley Point Road, Charlottetown, PE",
    note: "Book ahead for tire changeovers. The opening hours shown are sample times for this demo.",
    buttons: ["Book a time", "Email us", "Directions"],
  },
  bar: ["Estimate", "Book", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
