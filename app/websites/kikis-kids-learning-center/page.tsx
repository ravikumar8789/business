import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Kiki's Kids Learning Center & Preschool · West Point, Iowa (demo)" };

const config: DemoConfig = {
  slug: "kikis-kids-learning-center",
  name: "Kiki's Kids Learning Center & Preschool",
  logo: "Kiki's *Kids*",
  area: "West Point, Iowa",
  currency: "USD",
  timeZone: "America/Chicago",
  theme: {
    bg: "#fffaf0",
    surface: "#ffffff",
    ink: "#23304a",
    muted: "#5d6a82",
    line: "#f1e6cf",
    accent: "#2f8fd8",
    accentInk: "#ffffff",
    accent2: "#f6a623",
    band: "#23304a",
    bandInk: "#fffaf0",
    display: "'Baloo 2', 'Trebuchet MS', sans-serif",
    body: "'Nunito', system-ui, sans-serif",
    radius: "22px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;800&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Child care & preschool · West Point, Iowa",
    title: "A happy place to *learn and grow*",
    lead: "Caring child care and preschool for children from 6 weeks to 10 years, on Hayes Lane between Donnellson and West Point.",
    photo: { id: "1578349035260-9f3d4042f1f7", alt: "Children playing with toys on the floor" },
    primary: "See programs",
    secondary: "Book a tour",
    sticker: "Ages 6 weeks to 10 years",
  },
  facts: [
    { big: "6 wks", small: "youngest age we care for" },
    { big: "10 yrs", small: "oldest, before and after school" },
    { big: "100%", small: "recommend on Facebook" },
    { big: "Preschool", small: "learning every day" },
  ],
  strip: ["Infant care", "Toddlers", "Preschool", "School age", "Summer care", "Healthy snacks", "Outdoor play"],
  about: {
    kicker: "About us",
    title: "Where little ones *feel at home*",
    text: "Kiki's Kids is a warm, home-style learning center for local families. Every day mixes play, early learning and plenty of time outside.",
    points: [
      "Infant, toddler, preschool and school-age care",
      "Early reading, numbers and crafts built into play",
      "Before and after school care up to age 10",
      "Easy drop-off between Donnellson and West Point",
    ],
    photo: { id: "1587323655395-b1c77a12c89a", alt: "Adult and child coloring at a table" },
  },
  features: {
    kicker: "A day at Kiki's",
    title: "Play, learn, *repeat*",
    cards: [
      {
        title: "Hands-on play",
        text: "Blocks, puzzles and pretend play that build little minds.",
        photo: { id: "1484820540004-14229fe36ca4", alt: "Child stacking colorful blocks" },
      },
      {
        title: "Arts and crafts",
        text: "Drawing, painting and making things to bring home.",
        photo: { id: "1605627079912-97c3810a11a4", alt: "Child drawing with craft supplies" },
      },
      {
        title: "Ready for school",
        text: "Letters, numbers and routines that make kindergarten easy.",
        photo: { id: "1777056491418-d4ff81a4ad92", alt: "Young children at a classroom table" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Programs",
    kicker: "Programs",
    title: "Programs and *weekly rates*",
    lead: "Add a program for each child to see your weekly total, then ask us about a spot.",
    tabs: [
      {
        key: "little",
        label: "Infants & toddlers",
        photo: { id: "1484820540004-14229fe36ca4", alt: "Toddler playing with blocks" },
        items: [
          { name: "Infant care, full week", note: "6 weeks to 18 months", price: 220 },
          { name: "Toddler care, full week", note: "18 months to 3 years", price: 195 },
        ],
      },
      {
        key: "preschool",
        label: "Preschool",
        photo: { id: "1605627079912-97c3810a11a4", alt: "Preschooler drawing" },
        items: [
          { name: "Preschool, full week", note: "Ages 3 to 5, learning all day", price: 175 },
          { name: "Preschool, part week", note: "Three days a week", price: 115 },
        ],
      },
      {
        key: "school",
        label: "School age",
        photo: { id: "1777056491418-d4ff81a4ad92", alt: "Children at a table" },
        items: [
          { name: "Before and after school", note: "Ages 5 to 10", price: 90 },
          { name: "Summer care, full week", note: "Ages 5 to 10", price: 160 },
        ],
      },
    ],
    cta: "Ask about a spot",
    noteLabel: "Child's age and start date",
    notePlaceholder: "Age 3, starting in January",
    emptyTitle: "No programs added yet",
    emptyText: "Tap Add for each child to see your weekly total.",
    footnote: "Sample rates for this demo. The center's own rates and photos go here.",
  },
  gallery: {
    kicker: "Around the center",
    title: "Busy, happy *days*",
    photos: [
      { id: "1761403942462-04b8b97f1fe9", alt: "Children's drawings on a wall" },
      { id: "1786667395574-8121327f52c8", alt: "Toy bins on classroom shelves" },
      { id: "1567746455504-cb3213f8f5b8", alt: "Bright nursery room" },
      { id: "1588075592446-265fd1e6e76f", alt: "Children sitting on a blue carpet" },
      { id: "1453749024858-4bca89bd9edc", alt: "Box of crayons" },
    ],
  },
  reviews: {
    title: "Why parents *choose Kiki's*",
    themes: [
      { title: "Caring staff", text: "Kids are greeted by name and looked after like family." },
      { title: "Learning through play", text: "Children come home with new words, songs and crafts." },
      { title: "Peace of mind", text: "Clean, safe rooms and friendly updates at pickup." },
    ],
    note: "Sample review themes for this demo. The center's real reviews go here.",
  },
  visit: {
    title: "Come visit *Kiki's*",
    hours: "6:30 AM to 5:30 PM, Monday to Friday",
    open: 390,
    close: 1050,
    closedDay: [0, 6],
    address: "1858 Hayes Ln, West Point, IA",
    note: "Tours by appointment. The hours shown are sample times for this demo.",
    buttons: ["Book a tour", "Email us", "Directions"],
  },
  bar: ["Tour", "Programs", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
