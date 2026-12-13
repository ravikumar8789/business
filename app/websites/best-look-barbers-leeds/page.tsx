import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Best Look Barbers · Barber in Headingley, Leeds (demo)" };

const config: DemoConfig = {
  slug: "best-look-barbers-leeds",
  name: "Best Look Barbers",
  logo: "Best Look *Barbers*",
  area: "Headingley, Leeds",
  currency: "GBP",
  timeZone: "Europe/London",
  theme: {
    bg: "#141414",
    surface: "#1f1e1c",
    ink: "#f4efe6",
    muted: "#b3aca0",
    line: "#34322e",
    accent: "#c9a45c",
    accentInk: "#141414",
    accent2: "#c9a45c",
    band: "#ece5d8",
    bandInk: "#141414",
    display: "'Oswald', Impact, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    radius: "2px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;700&display=swap",
    loud: true,
  },
  heroStyle: "full",
  hero: {
    kicker: "Barber · Otley Road, Headingley",
    title: "Sharp fades. *Clean lines.* No fuss.",
    lead: "Skin fades, scissor cuts and beard trims with a hot towel finish, a short walk from the heart of Headingley.",
    photo: { id: "1585747860715-2ba37e788b70", alt: "Barbershop with black chairs and a brick wall" },
    primary: "See prices",
    secondary: "Book a slot",
    sticker: "Rated 5.0 on Booksy",
  },
  facts: [
    { big: "5.0★", small: "from 1,000+ Booksy reviews" },
    { big: "£16", small: "haircuts from" },
    { big: "30 min", small: "for a skin fade" },
    { big: "Kids", small: "welcome, under 12s £12.50" },
  ],
  strip: ["Skin fades", "Scissor cuts", "Beard shape-ups", "Hot towel", "Kids' cuts", "Card payments"],
  about: {
    kicker: "The shop",
    title: "Your local barber on *Otley Road*",
    text: "Best Look Barbers is a friendly Headingley barbershop for students, families and everyone in between. Come in for a quick tidy or the full works.",
    points: [
      "Skin fades, tapers and classic scissor cuts",
      "Beard trims and shape-ups finished with a hot towel",
      "Child friendly and step-free inside",
      "Card payments and free Wi-Fi while you wait",
    ],
    photo: { id: "1647140655214-e4a2d914971f", alt: "Barber cutting hair with scissors and a comb" },
  },
  features: {
    kicker: "What we do best",
    title: "Pick your *cut*",
    cards: [
      {
        title: "Skin fades",
        text: "Smooth, even fades blended right down to the skin. About 30 minutes.",
        photo: { id: "1599351431202-1e0f0137899a", alt: "Razor fade on the neckline" },
      },
      {
        title: "Beard and hot towel",
        text: "Trim, sharp shape-up and a hot towel to finish. About 20 minutes.",
        photo: { id: "1517832606299-7ae9b720a186", alt: "Beard being trimmed with scissors" },
      },
      {
        title: "Scissor cuts",
        text: "Longer styles cut by hand and finished the way you wear it.",
        photo: { id: "1657105052497-f996284ffff8", alt: "Thinning shears and a comb" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Prices",
    kicker: "Prices",
    title: "Price list and *booking*",
    lead: "Tap Add on what you want to see the total and how long it takes, then book your slot.",
    tabs: [
      {
        key: "cuts",
        label: "Haircuts",
        photo: { id: "1647140655214-e4a2d914971f", alt: "Barber cutting hair" },
        items: [
          { name: "Haircut", note: "Clippers and scissors, styled", price: 16 },
          { name: "Scissors cut", note: "Cut fully by hand", price: 17 },
          { name: "Skin fade", note: "About 30 min", price: 18 },
        ],
      },
      {
        key: "beard",
        label: "Beard & hot towel",
        photo: { id: "1517832606299-7ae9b720a186", alt: "Beard trim" },
        items: [
          { name: "Beard trim, shape-up & hot towel", note: "About 20 min", price: 13 },
          { name: "The full works", note: "Haircut, beard trim, shape-up and hot towel, about 45 min", price: 28 },
        ],
      },
      {
        key: "kids",
        label: "Kids & quick cuts",
        photo: { id: "1621605815971-fbc98d665033", alt: "Clippers, scissors and comb" },
        items: [
          { name: "Under 12 haircut", note: "Patient, friendly and quick", price: 12.5 },
          { name: "One grade all over", note: "Quick and neat, about 15 min", price: 13 },
        ],
      },
    ],
    cta: "Book your slot",
    emptyTitle: "Nothing picked yet",
    emptyText: "Tap Add to see your total before you book.",
    footnote: "Prices as listed on the shop's Booksy page. The shop's own photos go here.",
  },
  gallery: {
    kicker: "In the chair",
    title: "Fresh cuts, *every day*",
    photos: [
      { id: "1599351431202-1e0f0137899a", alt: "Fade being finished with a razor" },
      { id: "1621605815971-fbc98d665033", alt: "Barber tools on slate" },
      { id: "1585747860715-2ba37e788b70", alt: "Barbershop interior" },
      { id: "1657105052497-f996284ffff8", alt: "Shears and comb" },
      { id: "1647140655214-e4a2d914971f", alt: "Scissor cut" },
    ],
  },
  reviews: {
    title: "Why Headingley *keeps coming back*",
    themes: [
      { title: "Consistent fades", text: "The kind of cut you can book again and again and get the same result." },
      { title: "Easy to book", text: "Pick a time online, turn up and you're in the chair." },
      { title: "Good with kids", text: "A relaxed shop where younger customers feel at ease." },
    ],
    note: "Sample review themes for this demo. The shop's real reviews go here.",
  },
  visit: {
    title: "Come in for a *fresh cut*",
    hours: "9 AM to 6 PM, Monday to Saturday",
    open: 540,
    close: 1080,
    closedDay: 0,
    address: "43a Otley Road, Headingley, Leeds LS6 3AB",
    note: "Walk in or book ahead. The opening hours shown are sample times for this demo.",
    buttons: ["Book a slot", "Email us", "Directions"],
  },
  bar: ["Book", "Prices", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
