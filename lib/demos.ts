import fs from "node:fs";
import path from "node:path";

export type Category = "gym" | "cafe" | "bakery";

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
    slug: "pushpa-fitness-centre",
    category: "gym",
    name: "Pushpa Fitness Centre",
    summary: "Warm, friendly gym site with a free first workout, trainers and batch timings.",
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
    slug: "double-dakers-lane",
    category: "cafe",
    name: "Double Daker's Lane",
    summary: "Bold, playful burger cafe site with a build-your-combo picker and online ordering.",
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
    slug: "ya-burger-cafe",
    category: "cafe",
    name: "Ya Burger Cafe",
    summary: "Neon late-night burger cafe site with a live open-now badge, menu tabs and platter deals.",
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
    slug: "rasona-rooftop-cafe",
    category: "cafe",
    name: "Rasona Rooftop Cafe",
    summary: "Night-sky rooftop cafe site with twinkling lights, an open-now badge and a tap-to-add menu with a running total.",
    custom: true,
  },
  {
    slug: "the-cake-factory-patna",
    category: "bakery",
    name: "The Cake Factory",
    summary: "Cheerful Patna cake shop site with a design-your-cake picker, live message preview, mithai counter and bakery list.",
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
