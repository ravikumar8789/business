import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "The Community Boxing Gym · Boxing and fitness in Leicester (demo)" };

const config: DemoConfig = {
  slug: "community-boxing-gym-leicester",
  name: "The Community Boxing Gym",
  logo: "Community *Boxing Gym*",
  area: "Western Road, Leicester",
  currency: "GBP",
  timeZone: "Europe/London",
  theme: {
    bg: "#f2f0ec",
    surface: "#ffffff",
    ink: "#141414",
    muted: "#5c5a56",
    line: "#dcd8d0",
    accent: "#d7262e",
    accentInk: "#ffffff",
    accent2: "#d7262e",
    band: "#141414",
    bandInk: "#f2f0ec",
    display: "'Bebas Neue', Impact, sans-serif",
    body: "'Barlow', system-ui, sans-serif",
    radius: "0px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;500;700&display=swap",
    loud: true,
  },
  heroStyle: "full",
  hero: {
    kicker: "Boxing gym and fitness studio · Leicester",
    title: "Box for fitness. *Build confidence.*",
    lead: "Recreational boxing and fitness classes for every level, in a gym that's all about community. No experience needed, just turn up ready to work.",
    photo: { id: "1517438322307-e67111335449", alt: "Coach holding pads for a boxer" },
    primary: "See classes and plans",
    secondary: "Try a free class",
    sticker: "Beginners welcome",
  },
  facts: [
    { big: "100%", small: "recommend us on Facebook" },
    { big: "1.1K", small: "people follow the gym" },
    { big: "All levels", small: "from first class to sparring" },
    { big: "Low cost", small: "classes for everyone" },
  ],
  strip: ["Boxing fitness", "Pad work", "Bag work", "Technique", "Circuits", "Community"],
  about: {
    kicker: "The gym",
    title: "More than a *workout*",
    text: "The Community Boxing Gym is a recreational boxing gym and fitness studio on Western Road. We're about bringing people together, getting fit and building confidence, in and out of the gym.",
    points: [
      "Boxing fitness classes for complete beginners",
      "Technique, pad work and bag work with friendly coaches",
      "A welcoming crowd from all walks of life",
      "Build fitness, confidence and friendships",
    ],
    photo: { id: "1716306886418-f84f6d4c2f3a", alt: "Row of heavy bags in a boxing gym" },
  },
  features: {
    kicker: "Classes",
    title: "Find your *round*",
    cards: [
      {
        title: "Boxing fitness",
        text: "High-energy rounds of bag work, pads and circuits. Great for getting fit fast.",
        photo: { id: "1773289338309-50476faedda2", alt: "Woman throwing a punch in boxing gloves" },
      },
      {
        title: "Technique",
        text: "Stance, footwork and combinations, taught step by step.",
        photo: { id: "1517438322307-e67111335449", alt: "Pad work with a coach" },
      },
      {
        title: "Strength and conditioning",
        text: "Kettlebells and bodyweight work to back up your boxing.",
        photo: { id: "1599058945522-28d584b6f0ff", alt: "Kettlebell" },
      },
    ],
  },
  interactive: {
    kind: "plans",
    kicker: "Plans",
    title: "What's your *goal*?",
    lead: "Pick a goal to see a sample week and where most people start.",
    goals: [
      {
        key: "fit",
        label: "Get fit",
        line: "Sweat, laugh and get fitter with three classes a week.",
        week: [
          ["Mon", "Boxing fitness"],
          ["Wed", "Circuits"],
          ["Fri", "Boxing fitness"],
          ["Sat", "Open gym"],
        ],
        suggest: "Monthly membership",
      },
      {
        key: "learn",
        label: "Learn to box",
        line: "Build proper technique from the ground up, at your own pace.",
        week: [
          ["Tue", "Technique"],
          ["Thu", "Pad work"],
          ["Sat", "Open gym and bag work"],
        ],
        suggest: "Free first class, then monthly",
      },
      {
        key: "confidence",
        label: "Build confidence",
        line: "Start small with a coach who's on your side.",
        week: [
          ["Mon", "Beginners' boxing"],
          ["Thu", "One to one session"],
        ],
        suggest: "Pay as you go to start",
      },
    ],
    cta: "Book a free first class",
    plans: [
      { name: "Pay as you go", price: "£6", per: "per class", points: ["Any group class", "No commitment", "Gloves to borrow"] },
      {
        name: "Monthly",
        price: "£35",
        per: "per month",
        points: ["Unlimited classes", "Open gym access", "Cancel any time"],
        best: true,
      },
      { name: "One to one", price: "£25", per: "per session", points: ["Your own coach", "Pads and technique", "Times that suit you"] },
    ],
    footnote: "Sample classes and prices for this demo. The gym's real timetable and prices go here.",
  },
  gallery: {
    kicker: "In the gym",
    title: "Gloves on, *let's go*",
    photos: [
      { id: "1549719386-74dfcbf7dbed", alt: "Boxing gloves on the gym floor" },
      { id: "1716306886418-f84f6d4c2f3a", alt: "Heavy bags" },
      { id: "1773289338309-50476faedda2", alt: "Boxer training" },
      { id: "1517438322307-e67111335449", alt: "Pad work" },
      { id: "1571019613454-1cb2f99b2d8b", alt: "Coach guiding a member" },
    ],
  },
  reviews: {
    title: "Why members *stick with it*",
    themes: [
      { title: "A real community", text: "A gym where people know your name and cheer you on." },
      { title: "Great for beginners", text: "Patient coaching that makes the first class easy." },
      { title: "Confidence boost", text: "People leave fitter and feeling stronger in themselves." },
    ],
    note: "Sample review themes for this demo. The gym's real reviews go here.",
  },
  visit: {
    title: "Your first class is *on us*",
    hours: "7 AM to 9 PM, Monday to Saturday",
    open: 420,
    close: 1260,
    closedDay: 0,
    address: "122 Western Road, Leicester",
    note: "Wear comfy kit and bring water. The opening hours shown are sample times for this demo.",
    buttons: ["Book a free class", "Email us", "Directions"],
  },
  bar: ["Free class", "Plans", "Visit"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
