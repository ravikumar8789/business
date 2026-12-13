import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Hair Shed · Family salon in Georgetown, Kentucky (demo)" };

const config: DemoConfig = {
  slug: "hair-shed-georgetown",
  name: "Hair Shed",
  logo: "Hair *Shed*",
  area: "Georgetown, Kentucky",
  currency: "USD",
  timeZone: "America/New_York",
  theme: {
    bg: "#f7f1e8",
    surface: "#fffdf9",
    ink: "#2a1d19",
    muted: "#6f5e56",
    line: "#e5d8c8",
    accent: "#9e2b25",
    accentInk: "#fff8f0",
    accent2: "#c98b3a",
    band: "#2a1d19",
    bandInk: "#f7f1e8",
    display: "'Bitter', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
    radius: "10px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Bitter:wght@600;800&family=Inter:wght@400;500;700&display=swap",
  },
  heroStyle: "full",
  hero: {
    kicker: "Family salon · North Broadway, Georgetown",
    title: "Your family's salon *since 1979*",
    lead: "Cuts, color and styling for the whole family, right on North Broadway in downtown Georgetown.",
    photo: { id: "1600948836101-f9ffda59d250", alt: "Salon chairs facing round mirrors" },
    primary: "See services",
    secondary: "Book a visit",
    sticker: "Family owned since 1979",
  },
  facts: [
    { big: "1979", small: "family owned since" },
    { big: "100%", small: "recommend on Facebook" },
    { big: "Mondays", small: "now open" },
    { big: "All ages", small: "kids, adults and seniors" },
  ],
  strip: ["Women's cuts", "Men's cuts", "Kids' cuts", "Color", "Highlights", "Blowouts", "Beard trims"],
  about: {
    kicker: "The shop",
    title: "A Georgetown *tradition*",
    text: "Hair Shed has been a family-run salon in Georgetown for generations of customers. Come in for a quick trim or a fresh new color, and leave feeling like yourself again.",
    points: [
      "Cuts and styles for women, men and kids",
      "Color, highlights and gray coverage",
      "Blowouts and styling for special days",
      "Friendly downtown shop on North Broadway",
    ],
    photo: { id: "1634449571010-02389ed0f9b0", alt: "Stylist washing a client's hair" },
  },
  features: {
    kicker: "What we do",
    title: "Something for *everyone*",
    cards: [
      {
        title: "Cuts and styles",
        text: "Classic or new, cut to suit your hair and how you wear it.",
        photo: { id: "1774660810725-fb04e002003d", alt: "Stylist styling a client's hair" },
      },
      {
        title: "Color",
        text: "All-over color, highlights and gray blending with a natural finish.",
        photo: { id: "1707812343087-c9ff9e5abb43", alt: "Foil highlights being painted on" },
      },
      {
        title: "Men and kids",
        text: "Quick, tidy cuts for the guys and patient cuts for little ones.",
        photo: { id: "1503951914875-452162b0f3f1", alt: "Man getting a beard trim" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Services",
    kicker: "Services",
    title: "Services and *booking*",
    lead: "Tap Add on what you'd like to see the total, then book your visit.",
    tabs: [
      {
        key: "cuts",
        label: "Cuts",
        photo: { id: "1634449571010-02389ed0f9b0", alt: "Hair wash before a cut" },
        items: [
          { name: "Women's cut and style", note: "Wash, cut and blow-dry", price: 35 },
          { name: "Men's cut", note: "Clippers and scissors", price: 20 },
          { name: "Kids' cut", note: "Ages 10 and under", price: 15 },
        ],
      },
      {
        key: "color",
        label: "Color",
        photo: { id: "1707812343087-c9ff9e5abb43", alt: "Foil highlights" },
        items: [
          { name: "All-over color", note: "Root to ends, one shade", price: 70 },
          { name: "Partial highlights", note: "Brightens around the face", price: 75 },
          { name: "Full highlights", note: "All-over dimension", price: 110 },
        ],
      },
      {
        key: "style",
        label: "Style & extras",
        photo: { id: "1580618672591-eb180b1a973f", alt: "Stylist blow-drying with a round brush" },
        items: [
          { name: "Blowout", note: "Smooth, bouncy finish", price: 30 },
          { name: "Updo", note: "Weddings, proms and events", price: 55 },
          { name: "Beard trim", note: "Shape-up and tidy", price: 12 },
        ],
      },
    ],
    cta: "Book my visit",
    emptyTitle: "Nothing picked yet",
    emptyText: "Tap Add to see your total before you book.",
    footnote: "Sample prices for this demo. The salon's own prices and photos go here.",
  },
  gallery: {
    kicker: "In the chair",
    title: "Fresh looks, *every week*",
    photos: [
      { id: "1580618672591-eb180b1a973f", alt: "Blow-dry with a round brush" },
      { id: "1774660810725-fb04e002003d", alt: "Stylist creating an updo" },
      { id: "1605497788044-5a32c7078486", alt: "Man getting a blow-dry" },
      { id: "1560869713-7d0a29430803", alt: "Curling long brown hair" },
      { id: "1633681926022-84c23e8cb2d6", alt: "Salon with round mirrors and a brick wall" },
    ],
  },
  reviews: {
    title: "Why Georgetown *keeps coming back*",
    themes: [
      { title: "Like family", text: "A friendly chair where everyone knows your name." },
      { title: "Great with color", text: "Color that looks natural and lasts." },
      { title: "Good with kids", text: "Patient cuts that make little ones feel at ease." },
    ],
    note: "Sample review themes for this demo. The salon's real reviews go here.",
  },
  visit: {
    title: "Come see us on *Broadway*",
    hours: "9 AM to 5 PM, Monday to Saturday",
    open: 540,
    close: 1020,
    closedDay: 0,
    address: "114 North Broadway, Georgetown, KY",
    note: "Walk in or book ahead. The opening hours shown are sample times for this demo.",
    buttons: ["Book a visit", "Email us", "Directions"],
  },
  bar: ["Book", "Services", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
