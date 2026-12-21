import fs from "node:fs";
import path from "node:path";

export type Category = "gym" | "cafe" | "bakery" | "barber" | "florist" | "dog groomer" | "boxing gym" | "salon" | "auto repair" | "child care" | "diner" | "pastry shop" | "dessert shop" | "gelato" | "coffee bar" | "tailor" | "pet shop" | "driving school" | "dance school" | "cake shop";

export type Demo = {
  slug: string;
  category: Category;
  name: string;
  summary: string;
  /** True when the demo has its own page under app/websites/<slug> instead of saved HTML. */
  custom?: boolean;
};

export const demos: Demo[] = [
  {
    slug: "roys-core-fit",
    category: "gym",
    name: "Roy's Core Fit",
    summary: "Bold photo-led gym site with plans, free trial and reviews.",
    custom: true,
  },
  {
    slug: "cafelogy",
    category: "cafe",
    name: "Cafelogy",
    summary: "Leafy, cosy cafe site with a tabbed menu, food photos and WhatsApp ordering.",
    custom: true,
  },
  {
    slug: "meraki-fitness-studio",
    category: "gym",
    name: "Meraki Fitness Studio",
    summary: "Dark, steel-and-copper gym site with a goal planner, timings and a free trial.",
    custom: true,
  },
  {
    slug: "celestial-cafe",
    category: "cafe",
    name: "Celestial Cafe",
    summary: "Starry night-sky cafe site with a time-of-day picker, signatures and full menu.",
    custom: true,
  },
  {
    slug: "transformation-and-strength",
    category: "gym",
    name: "Transformation & Strength",
    summary: "Bold Behala gym site with a floor-by-floor explorer, classes, plans and a free trial.",
    custom: true,
  },
  {
    slug: "pannas-fresh-n-bakes",
    category: "bakery",
    name: "Panna's Fresh N Bakes",
    summary: "Warm, pastel bakery site with bestsellers, a cake planner with rough prices and fresh-daily bakes.",
    custom: true,
  },
  {
    slug: "walnut-world-bakery-lucknow",
    category: "bakery",
    name: "Walnut World Bakery",
    summary: "Warm walnut-and-cream bakery site with a cake order tray and cake message.",
    custom: true,
  },
  {
    slug: "armor-fitness-nagpur",
    category: "gym",
    name: "Armor Fitness",
    summary: "Black-and-orange gym site with a goal planner, plans and a free trial.",
    custom: true,
  },
  {
    slug: "cafe-yolo-indore",
    category: "cafe",
    name: "Cafe Yolo",
    summary: "Bold late-night veg cafe site with a tap-to-order menu and live open badge.",
    custom: true,
  },
  {
    slug: "cuku-cafe-ranchi",
    category: "cafe",
    name: "Cuku Cafe",
    summary: "Calm sage-and-terracotta coffee shop site with a coffee and bakes menu.",
    custom: true,
  },
  {
    slug: "cafe-amado-bhopal",
    category: "cafe",
    name: "Cafe Amado",
    summary: "Sunlit peach brunch cafe site with a plan-your-table menu.",
    custom: true,
  },
  {
    slug: "best-look-barbers-leeds",
    category: "barber",
    name: "Best Look Barbers",
    summary: "Dark, brass-trimmed barber site for Leeds with real prices and a book-your-slot list.",
    custom: true,
  },
  {
    slug: "bruks-cafe-york",
    category: "cafe",
    name: "Bruks Cafe",
    summary: "Warm green-and-cream York cafe site with an order-for-collection menu.",
    custom: true,
  },
  {
    slug: "flower-folk-reepham",
    category: "florist",
    name: "Flower Folk",
    summary: "Soft pink-and-sage florist site for Norfolk with a bouquet builder and card message.",
    custom: true,
  },
  {
    slug: "community-boxing-gym-leicester",
    category: "boxing gym",
    name: "The Community Boxing Gym",
    summary: "Bold red-and-black boxing gym site for Leicester with goals, plans and a free class.",
    custom: true,
  },
  {
    slug: "classy-canines-birmingham",
    category: "dog groomer",
    name: "Classy Canines",
    summary: "Friendly teal dog grooming site for Birmingham with prices by dog size.",
    custom: true,
  },
  {
    slug: "sweet-jacks-bakery-justin",
    category: "bakery",
    name: "Sweet Jacks Bakery",
    summary: "Pink-and-cream home bakery site for Justin, Texas with a cake order list and cake message.",
    custom: true,
  },
  {
    slug: "hair-shed-georgetown",
    category: "salon",
    name: "Hair Shed",
    summary: "Barn-red family salon site for Georgetown, Kentucky with a service list and booking.",
    custom: true,
  },
  {
    slug: "lind-automotive-gahanna",
    category: "auto repair",
    name: "Lind Automotive",
    summary: "Navy-and-yellow auto repair site for Gahanna, Ohio with a build-your-estimate list.",
    custom: true,
  },
  {
    slug: "kikis-kids-learning-center",
    category: "child care",
    name: "Kiki's Kids Learning Center",
    summary: "Bright, friendly child care site for West Point, Iowa with programs by age and a tour request.",
    custom: true,
  },
  {
    slug: "esthers-family-diner",
    category: "diner",
    name: "Esther's Family Diner",
    summary: "Retro red-and-turquoise diner site for Fort Sumner, New Mexico with a takeout menu.",
    custom: true,
  },
  {
    slug: "albert-county-barber-shop",
    category: "barber",
    name: "The Albert County Barber Shop",
    summary: "Old-fashioned barber shop site for Hillsborough, New Brunswick with a price list and walk-in times.",
    custom: true,
  },
  {
    slug: "ss-auto-repair-pei",
    category: "auto repair",
    name: "S&S Auto Repair",
    summary: "Straight-talking garage site for Charlottetown, PEI with a service estimate and booking.",
    custom: true,
  },
  {
    slug: "country-home-bakery",
    category: "bakery",
    name: "The Country Home Bakery",
    summary: "European-style bakery site for Sussex Corner, New Brunswick with the holiday order form online.",
    custom: true,
  },
  {
    slug: "soggy-paws-shediac",
    category: "dog groomer",
    name: "Soggy Paws Pet Grooming",
    summary: "Playful grooming site for Shediac, New Brunswick with prices by dog size and booking.",
    custom: true,
  },
  {
    slug: "studio-yarmouth-coffee",
    category: "cafe",
    name: "Studio Yarmouth Coffee Shop",
    summary: "Warm coffee shop site for Yarmouth, Nova Scotia with the menu, hours and a pickup order.",
    custom: true,
  },
  {
    slug: "latelier-whakatane",
    category: "pastry shop",
    name: "L'Atelier Whakatāne",
    summary: "French pastry site for Whakatāne, New Zealand with croissants, coffee and pre-order boxes.",
    custom: true,
  },
  {
    slug: "drip-desserts-whakatane",
    category: "dessert shop",
    name: "Drip Desserts",
    summary: "Playful dessert shop site for Whakatāne, New Zealand with weekly drops, hours and orders.",
    custom: true,
  },
  {
    slug: "munchies-gelato-ohope",
    category: "gelato",
    name: "Munchies Gelato",
    summary: "Bright gelato trailer site for Ōhope, New Zealand with flavours, sunny-day hours and event bookings.",
    custom: true,
  },
  {
    slug: "quay-cafe-ohope",
    category: "cafe",
    name: "The Quay Cafe",
    summary: "Seaside cafe site for Ōhope, New Zealand with the all-day menu, hours and pickup orders.",
    custom: true,
  },
  {
    slug: "volk-and-co-whakatane",
    category: "coffee bar",
    name: "Volk & Co Coffee Brew Bar",
    summary: "Clean brew bar site for Whakatāne, New Zealand with espresso, filter and cold brew to order ahead.",
    custom: true,
  },
  {
    slug: "barkat-ali-brothers-kolkata",
    category: "tailor",
    name: "Barkat Ali And Brothers",
    summary: "Classic navy-and-brass site for a Kolkata bespoke tailor since 1910, with a stitching price guide and fitting booking.",
    custom: true,
  },
  {
    slug: "floral-world-kolkata",
    category: "florist",
    name: "Floral World",
    summary: "Blush-pink Bhowanipore florist site with real bouquets, flower-and-cake combos and same-day delivery orders.",
    custom: true,
  },
  {
    slug: "pet-arena-kolkata",
    category: "pet shop",
    name: "Pet Arena",
    summary: "Friendly Paikpara pet shop site with food, grooming and toys to order on WhatsApp, plus new-pet guidance.",
    custom: true,
  },
  {
    slug: "shree-anand-driving-school-coimbatore",
    category: "driving school",
    name: "Shree Anand Driving School",
    summary: "Bold Coimbatore driving school site with a learner-level picker, course plans and licence help.",
    custom: true,
  },
  {
    slug: "dilip-dance-academy-guwahati",
    category: "dance school",
    name: "Dilip Dance Academy",
    summary: "Purple-and-pink Guwahati dance academy site with style picker, batches, fees and a free trial class.",
    custom: true,
  },
  {
    slug: "flavours-fresh-mysore",
    category: "cake shop",
    name: "Flavours Fresh",
    summary: "Sweet Mysore cake shop site with cakes, cupcakes and cake pops to order with a message on the cake.",
    custom: true,
  },
  {
    slug: "poolish-and-co-cygnet",
    category: "bakery",
    name: "Poolish & Co.",
    summary: "Navy-and-wheat sourdough bakery site for Cygnet, Tasmania with pre-orders for loaves and pastries.",
    custom: true,
  },
  {
    slug: "cinnamon-and-cherry-franklin",
    category: "cafe",
    name: "Cinnamon and Cherry",
    summary: "Warm Turkish-inspired cafe site for Franklin, Tasmania with bakery and brunch menus and Turkish drinks.",
    custom: true,
  },
  {
    slug: "dover-top-shop",
    category: "cafe",
    name: "Dover Top Shop",
    summary: "Sea-blue cafe and takeaway site for Dover, Tasmania with breakfast, seafood and burgers to order ahead.",
    custom: true,
  },
];

export function findDemo(slug: string) {
  return demos.find((d) => d.slug === slug);
}

/** Splits a demo's saved HTML file into its font links, CSS and body markup. */
export function loadDemoHtml(slug: string) {
  const file = path.join(process.cwd(), "content", "demos", `${slug}.html`);
  const html = fs.readFileSync(file, "utf8");
  const css = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/)?.[1] ?? "";
  const fonts = [...html.matchAll(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/g)].map(
    (m) => m[1].replace(/&amp;/g, "&"),
  );
  return { css, body, fonts };
}
