import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Classy Canines · Dog grooming salon in Birmingham (demo)" };

const config: DemoConfig = {
  slug: "classy-canines-birmingham",
  name: "Classy Canines Dog Grooming Salon",
  logo: "Classy *Canines*",
  area: "Birmingham",
  currency: "GBP",
  timeZone: "Europe/London",
  theme: {
    bg: "#f3f8f7",
    surface: "#ffffff",
    ink: "#1f3436",
    muted: "#5b6e70",
    line: "#d9e7e5",
    accent: "#1f8a85",
    accentInk: "#ffffff",
    accent2: "#f08a6c",
    band: "#1f3436",
    bandInk: "#f3f8f7",
    display: "'Fredoka', system-ui, sans-serif",
    body: "'Nunito', system-ui, sans-serif",
    radius: "22px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Dog grooming salon · Birmingham",
    title: "Happy dogs, *fluffy finishes*",
    lead: "Gentle, careful grooming for every breed by a City & Guilds qualified groomer with a lifetime of experience with dogs.",
    photo: { id: "1719464454959-9cf304ef4774", alt: "White poodle being trimmed on a grooming table" },
    primary: "See grooming prices",
    secondary: "Request a booking",
  },
  facts: [
    { big: "100%", small: "recommend us on Facebook" },
    { big: "City & Guilds", small: "qualified groomer" },
    { big: "All breeds", small: "small, medium and large" },
    { big: "Lifetime", small: "of experience with dogs" },
  ],
  strip: ["Full grooms", "Bath and brush", "Puppy intro", "Nail trims", "De-shedding", "All breeds"],
  about: {
    kicker: "The salon",
    title: "Grooming with *patience and care*",
    text: "At Classy Canines every dog gets time, patience and a gentle touch. From a first puppy trim to a full breed-style groom, your dog goes home clean, comfy and looking their best.",
    points: [
      "City & Guilds qualified dog groomer",
      "A lifetime of experience with all breeds",
      "Bath, cut, nails and ears in one visit",
      "Full grooms, bath and brush, nails and more",
    ],
    photo: { id: "1611173622933-91942d394b04", alt: "Pomeranian in a towel being combed" },
  },
  features: {
    kicker: "Services",
    title: "Pamper time for *your pup*",
    cards: [
      {
        title: "Full groom",
        text: "Bath, blow-dry, cut and style, nails and ears. Leaves them looking brand new.",
        photo: { id: "1772437883387-8076cf660c65", alt: "Freshly groomed bichon in a collar and tie" },
      },
      {
        title: "Bath and brush",
        text: "A deep clean and thorough brush-out between full grooms.",
        photo: { id: "1597595735781-6a57fb8e3e3d", alt: "French bulldog having a bath" },
      },
      {
        title: "Puppy intro",
        text: "A short, gentle first visit so grooming feels fun from the start.",
        photo: { id: "1534361960057-19889db9621e", alt: "Fluffy white dog running on grass" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Prices",
    kicker: "Prices",
    title: "Choose your *groom*",
    lead: "Pick your dog's size and the services you'd like to see the total, then request a booking.",
    tabs: [
      {
        key: "small",
        label: "Small dogs",
        photo: { id: "1611173622933-91942d394b04", alt: "Small dog being combed" },
        items: [
          { name: "Small full groom", note: "Shih tzu, yorkie, bichon and similar", price: 35 },
          { name: "Small bath and brush", note: "Wash, dry and brush-out", price: 25 },
          { name: "Puppy intro", note: "Under 6 months, gentle first visit", price: 20 },
        ],
      },
      {
        key: "medium",
        label: "Medium dogs",
        photo: { id: "1719464454959-9cf304ef4774", alt: "Poodle being trimmed" },
        items: [
          { name: "Medium full groom", note: "Cockapoo, spaniel, schnauzer and similar", price: 45 },
          { name: "Medium bath and brush", note: "Wash, dry and brush-out", price: 32 },
        ],
      },
      {
        key: "large",
        label: "Large dogs",
        photo: { id: "1581887936036-3f4f7f0b6679", alt: "Large dog being towel dried" },
        items: [
          { name: "Large full groom", note: "Doodles, retrievers, collies and similar", price: 60 },
          { name: "Large bath and brush", note: "Wash, dry and brush-out", price: 40 },
        ],
      },
      {
        key: "extras",
        label: "Extras",
        photo: { id: "1597595735781-6a57fb8e3e3d", alt: "Dog in the bath" },
        items: [
          { name: "Nail trim", note: "Quick and calm", price: 8 },
          { name: "De-shedding treatment", note: "Less hair on the sofa", price: 10 },
          { name: "Teeth clean", note: "Fresher breath", price: 6 },
        ],
      },
    ],
    cta: "Request a booking",
    noteLabel: "Dog's name and breed",
    notePlaceholder: "e.g. Bella, cockapoo",
    emptyTitle: "Nothing picked yet",
    emptyText: "Choose your dog's size, then tap Add.",
    footnote: "Sample services and prices for this demo. The salon's real prices and photos of your own dogs go here.",
  },
  gallery: {
    kicker: "Fresh from the salon",
    title: "Clean, comfy and *looking classy*",
    photos: [
      { id: "1772437883387-8076cf660c65", alt: "Groomed bichon" },
      { id: "1611173622933-91942d394b04", alt: "Pomeranian in a towel" },
      { id: "1719464454959-9cf304ef4774", alt: "Poodle trim" },
      { id: "1534361960057-19889db9621e", alt: "Happy fluffy dog" },
      { id: "1597595735781-6a57fb8e3e3d", alt: "Bath time" },
    ],
  },
  reviews: {
    title: "Why owners *trust us*",
    themes: [
      { title: "Gentle with nervous dogs", text: "Patient handling that keeps dogs calm and happy." },
      { title: "Lovely finishes", text: "Dogs come home soft, fresh and beautifully trimmed." },
      { title: "Friendly and reliable", text: "Easy to book and always kept in the loop." },
    ],
    note: "Sample review themes for this demo. The salon's real reviews go here.",
  },
  visit: {
    title: "Book your dog's *pamper day*",
    hours: "9 AM to 5 PM, Monday to Friday",
    open: 540,
    close: 1020,
    closedDay: [0, 6],
    address: "Kettlewell Way, Birmingham",
    note: "Grooming is by appointment. The opening hours shown are sample times for this demo.",
    buttons: ["Request a booking", "Email us", "Directions"],
  },
  bar: ["Book", "Prices", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
