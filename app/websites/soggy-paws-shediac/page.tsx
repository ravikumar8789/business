import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Soggy Paws Pet Grooming · Dog groomer in Shediac, NB (demo)" };

const config: DemoConfig = {
  slug: "soggy-paws-shediac",
  name: "Soggy Paws Pet Grooming",
  logo: "Soggy *Paws*",
  area: "Shediac, New Brunswick",
  currency: "CAD",
  timeZone: "America/Moncton",
  theme: {
    bg: "#eef8f7",
    surface: "#ffffff",
    ink: "#18323a",
    muted: "#52707a",
    line: "#cfe6e3",
    accent: "#1f9e9a",
    accentInk: "#ffffff",
    accent2: "#ff7a59",
    band: "#18323a",
    bandInk: "#eef8f7",
    display: "'Baloo 2', 'Trebuchet MS', sans-serif",
    body: "'Nunito', system-ui, sans-serif",
    radius: "20px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Pet grooming · Main Street, Shediac",
    title: "From *tea cups* to magnificent giants.",
    lead: "Baths, trims and full grooms for dogs of every size, done with patience and plenty of treats, right on Main Street in Shediac.",
    photo: { id: "1611173622933-91942d394b04", alt: "Pomeranian in a towel being combed" },
    primary: "See prices",
    secondary: "Book a groom",
    sticker: "100% recommend, 31 reviews",
  },
  facts: [
    { big: "100%", small: "recommend, from 31 Facebook reviews" },
    { big: "All sizes", small: "tiny pups to gentle giants" },
    { big: "Main St", small: "in the heart of Shediac" },
    { big: "Photos", small: "of every fresh groom" },
  ],
  strip: ["Full grooms", "Bath and brush", "Nail trims", "Puppy intro", "Teeth brushing", "De-shedding"],
  about: {
    kicker: "Our salon",
    title: "Every dog *welcome*",
    text: "Soggy Paws is a friendly grooming salon in Shediac where every dog gets time, patience and a gentle hand. Little or large, nervous or bouncy, they all go home clean and proud.",
    points: [
      "Dogs of every size welcome",
      "Calm, unhurried grooming",
      "A photo of your pup after every groom",
      "Book online and get a reminder before your visit",
    ],
    photo: { id: "1719464454959-9cf304ef4774", alt: "White poodle being trimmed on a grooming table" },
  },
  features: {
    kicker: "What we do",
    title: "Clean, fluffy, *happy*",
    cards: [
      {
        title: "Full groom",
        text: "Bath, blow-dry, haircut, nails and ears, styled the way you like.",
        photo: { id: "1719464454959-9cf304ef4774", alt: "Poodle trim" },
      },
      {
        title: "Bath and brush",
        text: "A deep clean, blow-dry and brush-out between full grooms.",
        photo: { id: "1597595735781-6a57fb8e3e3d", alt: "French bulldog having a bath" },
      },
      {
        title: "Big dog days",
        text: "Room and time for the giants, with plenty of towels on hand.",
        photo: { id: "1581887936036-3f4f7f0b6679", alt: "Large dog being towel dried" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Prices",
    kicker: "Prices",
    title: "Prices by *size*",
    lead: "Pick your dog's size and tap Add to see the total, then request a booking.",
    tabs: [
      {
        key: "small",
        label: "Small dogs",
        photo: { id: "1611173622933-91942d394b04", alt: "Small dog being combed" },
        items: [
          { name: "Full groom", note: "Up to 20 lb", price: 65 },
          { name: "Bath and brush", note: "Up to 20 lb", price: 45 },
          { name: "Puppy intro", note: "First visit, under 6 months", price: 35 },
        ],
      },
      {
        key: "medium",
        label: "Medium dogs",
        photo: { id: "1772437883387-8076cf660c65", alt: "Freshly groomed bichon" },
        items: [
          { name: "Full groom", note: "21 to 50 lb", price: 85 },
          { name: "Bath and brush", note: "21 to 50 lb", price: 60 },
        ],
      },
      {
        key: "large",
        label: "Large & giant",
        photo: { id: "1581887936036-3f4f7f0b6679", alt: "Large dog being dried" },
        items: [
          { name: "Full groom", note: "Over 50 lb", price: 110 },
          { name: "Bath and de-shed", note: "Over 50 lb", price: 90 },
          { name: "Nail trim", note: "Any size, walk in", price: 15 },
        ],
      },
    ],
    cta: "Request a booking",
    emptyTitle: "Nothing picked yet",
    emptyText: "Tap Add to see your total before you book.",
    noteLabel: "Your dog",
    notePlaceholder: "Name, breed and anything we should know",
    footnote: "Sample prices for this demo. The salon's own prices and photos go here.",
  },
  gallery: {
    kicker: "Fresh from the tub",
    title: "Happy *customers*",
    photos: [
      { id: "1772437883387-8076cf660c65", alt: "Groomed bichon" },
      { id: "1534361960057-19889db9621e", alt: "Happy fluffy dog" },
      { id: "1597595735781-6a57fb8e3e3d", alt: "Bath time" },
      { id: "1719464454959-9cf304ef4774", alt: "Poodle trim" },
      { id: "1611173622933-91942d394b04", alt: "Pomeranian in a towel" },
    ],
  },
  reviews: {
    title: "Why Shediac *trusts us*",
    themes: [
      { title: "Gentle with nervous dogs", text: "Pets that hate the bath come home calm." },
      { title: "Beautiful cuts", text: "The style you asked for, every time." },
      { title: "Every size welcome", text: "From tiny pups to the biggest dogs in town." },
    ],
    note: "Sample review themes for this demo. The salon's real reviews go here.",
  },
  visit: {
    title: "Book your pup's *spa day*",
    hours: "9 AM to 5 PM, Monday to Saturday",
    open: 540,
    close: 1020,
    closedDay: 0,
    address: "314 Main Street, Shediac, NB",
    note: "By appointment. The opening hours shown are sample times for this demo.",
    buttons: ["Book a groom", "Email us", "Directions"],
  },
  bar: ["Prices", "Book", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
