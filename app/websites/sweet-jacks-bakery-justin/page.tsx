import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Sweet Jacks Bakery · Home bakery in Justin, Texas (demo)" };

const config: DemoConfig = {
  slug: "sweet-jacks-bakery-justin",
  name: "Sweet Jacks Bakery",
  logo: "Sweet Jacks *Bakery*",
  area: "Justin, Texas",
  currency: "USD",
  timeZone: "America/Chicago",
  theme: {
    bg: "#fff8f4",
    surface: "#ffffff",
    ink: "#3b2620",
    muted: "#7d6058",
    line: "#f0dcd4",
    accent: "#d9577a",
    accentInk: "#ffffff",
    accent2: "#e8a33d",
    band: "#3b2620",
    bandInk: "#fff3ec",
    display: "'Fraunces', Georgia, serif",
    body: "'DM Sans', system-ui, sans-serif",
    radius: "18px",
    fontsHref: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=DM+Sans:wght@400;500;700&display=swap",
  },
  heroStyle: "split",
  hero: {
    kicker: "Home bakery · Justin, Texas",
    title: "Custom cakes and cookies, *baked to order*",
    lead: "Birthday cakes, decorated cookies and cupcakes made in small batches for families across Justin, Rhome, Argyle and Fort Worth.",
    photo: { id: "1606983340126-99ab4feaa64a", alt: "Chocolate birthday cake with frosting roses" },
    primary: "Start an order",
    secondary: "Pickup info",
    sticker: "100% recommend on Facebook",
  },
  facts: [
    { big: "100%", small: "recommend on Facebook" },
    { big: "2022", small: "baking since" },
    { big: "Custom", small: "cakes for any party" },
    { big: "Markets", small: "find us at local pop-ups" },
  ],
  strip: ["Birthday cakes", "Decorated cookies", "Cupcakes", "Party orders", "Market pop-ups", "Made to order"],
  about: {
    kicker: "Our kitchen",
    title: "Small batches, *big flavor*",
    text: "Sweet Jacks is a home bakery in Justin, Texas. Every cake and cookie is made to order, so it's fresh for your party and decorated the way you want it.",
    points: [
      "Custom cakes in your colors and theme",
      "Decorated sugar cookies by the dozen",
      "Cupcakes for classrooms, showers and parties",
      "Look for our booth at local markets",
    ],
    photo: { id: "1499636136210-6f4ee915583e", alt: "Fresh cookies on a tray" },
  },
  features: {
    kicker: "What we bake",
    title: "Made for your *celebration*",
    cards: [
      {
        title: "Custom cakes",
        text: "Tell us the party, the colors and the flavor. We'll design the cake around it.",
        photo: { id: "1604413191066-4dd20bedf486", alt: "Pink and white cake with flowers" },
      },
      {
        title: "Decorated cookies",
        text: "Soft sugar cookies iced by hand, perfect as party favors or gifts.",
        photo: { id: "1544787219-7f47ccb76574", alt: "Cookies with a cup of coffee" },
      },
      {
        title: "Cupcakes",
        text: "Swirled frosting, sprinkles and fun toppers for every age.",
        photo: { id: "1519869325930-281384150729", alt: "Cupcakes with frosting" },
      },
    ],
  },
  interactive: {
    kind: "menu",
    navLabel: "Order",
    kicker: "Order",
    title: "Plan your *order*",
    lead: "Add what you'd like, write the message for your cake, and send the order. We'll reply to confirm the date and pickup.",
    tabs: [
      {
        key: "cakes",
        label: "Cakes",
        photo: { id: "1542007920-992d2c424d09", alt: "White iced cake with flowers on top" },
        items: [
          { name: "6 inch round cake", note: "Serves about 10, your flavor and colors", price: 45 },
          { name: "8 inch round cake", note: "Serves about 20", price: 65 },
          { name: "Two-tier party cake", note: "Serves about 40, custom design", price: 140 },
        ],
      },
      {
        key: "cupcakes",
        label: "Cupcakes",
        photo: { id: "1693060258764-eb0703f47690", alt: "Three frosted cupcakes on a plate" },
        items: [
          { name: "Classic cupcakes, dozen", note: "Vanilla, chocolate or strawberry", price: 30 },
          { name: "Themed cupcakes, dozen", note: "Matched to your party", price: 38 },
        ],
      },
      {
        key: "cookies",
        label: "Cookies",
        photo: { id: "1499636136210-6f4ee915583e", alt: "Fresh cookies" },
        items: [
          { name: "Decorated sugar cookies, dozen", note: "Hand iced in your colors", price: 42 },
          { name: "Chocolate chip cookies, dozen", note: "Big, soft and chewy", price: 18 },
        ],
      },
    ],
    cta: "Send my order",
    noteLabel: "Message on the cake",
    notePlaceholder: "Happy 5th Birthday, Ava!",
    emptyTitle: "Nothing added yet",
    emptyText: "Tap Add to plan your order and see the total.",
    footnote: "Sample prices for this demo. The bakery's own prices and photos go here.",
  },
  gallery: {
    kicker: "Fresh from the oven",
    title: "Recent *bakes*",
    photos: [
      { id: "1677840147140-252adb9ca347", alt: "Pink cake with strawberries" },
      { id: "1584982890941-b788ae5a54df", alt: "Cake topped with a strawberry" },
      { id: "1578985545062-69928b1d9587", alt: "Chocolate cake on a stand" },
      { id: "1557308536-ee471ef2c390", alt: "Pink cake with flowers and berries" },
      { id: "1595261072825-e41bf12ea0b4", alt: "Two-tier chocolate birthday cake" },
    ],
  },
  reviews: {
    title: "Why families *order again*",
    themes: [
      { title: "Looks like the picture", text: "Cakes come out just the way they were planned." },
      { title: "Tastes even better", text: "Moist cake and frosting that isn't too sweet." },
      { title: "Easy to order", text: "Quick replies and a pickup time that suits you." },
    ],
    note: "Sample review themes for this demo. The bakery's real reviews go here.",
  },
  visit: {
    title: "Pick up in *Justin*",
    hours: "Orders taken 9 AM to 6 PM, Monday to Saturday",
    open: 540,
    close: 1080,
    closedDay: 0,
    address: "Justin, Texas. Pickup details are shared when you order.",
    note: "Serving Justin, Rhome, Argyle, Denton and Fort Worth. The hours shown are sample times for this demo.",
    buttons: ["Start an order", "Email us", "Pickup info"],
  },
  bar: ["Email us", "Order", "Pickup"],
};

export default function Page() {
  return <LocalDemo config={config} />;
}
