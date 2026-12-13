import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Armor Fitness · Gym in Manewada, Nagpur (demo)" };

const config: DemoConfig = {
  slug: "armor-fitness-nagpur",
  name: "Armor Fitness",
  logo: "Armor *Fitness*",
  area: "Manewada, Nagpur",
  theme: {
    bg: "#0e0f11",
    surface: "#17191c",
    ink: "#f2f2f0",
    muted: "#a3a7ad",
    line: "#2a2d32",
    accent: "#ff4b1f",
    accentInk: "#ffffff",
    accent2: "#ffd24a",
    band: "#1c1f23",
    bandInk: "#f2f2f0",
    display: "'Anton', Impact, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    radius: "6px",
    loud: true,
    fontsHref: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;700;800&display=swap",
  },
  heroStyle: "full",
  hero: {
    kicker: "Gym · Ring Road, Manewada",
    title: "Train hard. *Get strong.* Stay with it.",
    lead: "A big, clean gym on Ring Road with plenty of machines, coaches who know your name and a crew that keeps you coming back.",
    photo: { id: "1534438327276-14e5300c3a48", alt: "Gym floor with weights and machines" },
    primary: "Find your plan",
    secondary: "Book a free trial",
    sticker: "Ask about personal training offers",
  },
  facts: [
    { big: "4.9★", small: "rated by members" },
    { big: "6 AM–10 PM", small: "open every day" },
    { big: "1:1", small: "personal training" },
    { big: "Group", small: "sessions every week" },
  ],
  strip: ["Strength", "Fat loss", "Personal training", "Group sessions", "Cardio", "Free weights"],
  about: {
    kicker: "The gym",
    title: "Space to train, *people who push you*",
    text: "Armor Fitness is built for real progress: lots of equipment so you never wait long, a spotless floor, and trainers who plan your workouts and check your form.",
    points: [
      "Wide range of machines and free weights",
      "Spacious, clean floor that never feels cramped",
      "Trainers who correct form and plan your progress",
      "Friendly community of regulars",
    ],
    photo: { id: "1571019613454-1cb2f99b2d8b", alt: "Trainer guiding a member" },
  },
  features: {
    kicker: "How we train",
    title: "Pick the way *you* like to work",
    cards: [
      {
        title: "Personal training",
        text: "One coach, one plan, built around your goal and checked every week.",
        photo: { id: "1581009146145-b5ef050c2e1e", alt: "Personal training session" },
      },
      {
        title: "Strength floor",
        text: "Racks, benches, dumbbells and machines for every muscle group.",
        photo: { id: "1605296867724-fa87a8ef53fd", alt: "Squat rack and barbell" },
      },
      {
        title: "Group sessions",
        text: "High-energy group workouts to burn fat and stay motivated.",
        photo: { id: "1599058945522-28d584b6f0ff", alt: "Kettlebell workout" },
      },
    ],
  },
  interactive: {
    kind: "plans",
    kicker: "Plans",
    title: "What is your *goal*?",
    lead: "Choose a goal to see a sample week and the plan most members start with.",
    goals: [
      {
        key: "loss",
        label: "Lose fat",
        line: "Burn fat steadily with weights plus cardio, six days a week.",
        week: [
          ["Mon", "Full body + 20 min cardio"],
          ["Tue", "Group HIIT"],
          ["Wed", "Lower body + core"],
          ["Thu", "Group HIIT"],
          ["Fri", "Upper body + cardio"],
          ["Sat", "Long walk or cycle"],
        ],
        suggest: "Quarterly plan with a diet check-in",
      },
      {
        key: "muscle",
        label: "Build muscle",
        line: "Heavy, simple lifting with a plan that adds weight each week.",
        week: [
          ["Mon", "Chest + triceps"],
          ["Tue", "Back + biceps"],
          ["Wed", "Legs"],
          ["Thu", "Shoulders + core"],
          ["Fri", "Upper body volume"],
          ["Sat", "Legs + mobility"],
        ],
        suggest: "Personal training for the first month",
      },
      {
        key: "fit",
        label: "Get fit",
        line: "Feel stronger and fitter with a mix that never gets boring.",
        week: [
          ["Mon", "Full body"],
          ["Tue", "Cardio + stretch"],
          ["Wed", "Group session"],
          ["Thu", "Full body"],
          ["Fri", "Group session"],
          ["Sat", "Rest or yoga"],
        ],
        suggest: "Monthly plan to start",
      },
    ],
    cta: "Start with a free trial",
    plans: [
      { name: "Monthly", price: "₹1,200", per: "/ month", points: ["Full gym access", "Workout plan", "Trainer on the floor"] },
      {
        name: "Quarterly",
        price: "₹3,000",
        per: "/ 3 months",
        points: ["Everything in Monthly", "Body check every month", "Diet guidance"],
        best: true,
      },
      { name: "Personal training", price: "₹4,000", per: "/ month", points: ["1:1 coach", "Custom plan", "Weekly progress check"] },
    ],
    footnote: "Sample plans and prices for this demo. The gym's real plans and offers go here.",
  },
  gallery: {
    kicker: "Inside",
    title: "The *floor*",
    photos: [
      { id: "1540497077202-7c8a3999166f", alt: "Rows of gym machines" },
      { id: "1583454110551-21f2fa2afe61", alt: "Dumbbell rack" },
      { id: "1593079831268-3381b0db4a77", alt: "Weight training" },
      { id: "1574680178050-55c6a6a96e0a", alt: "Lifting session" },
      { id: "1517836357463-d25dfeac3438", alt: "Training with a barbell" },
    ],
  },
  reviews: {
    title: "What members *say*",
    themes: [
      { title: "Trainers who care", text: "Members often name trainer Rahul for his guidance and motivation." },
      { title: "Lots of equipment", text: "People like the range of machines and that the floor is spacious and clean." },
      { title: "A friendly crew", text: "Many say the community makes it easy to keep showing up." },
    ],
  },
  visit: {
    title: "Your first workout is *on us*",
    hours: "6 AM to 10 PM, every day",
    open: 360,
    close: 1320,
    address: "Plot 183, Ring Road, Rukmini Nagar, Manewada, Nagpur",
    note: "Walk in any day for a free trial session and a tour of the floor.",
  },
  bar: ["Call", "Plans", "Free trial"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
