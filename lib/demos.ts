import fs from "node:fs";
import path from "node:path";

export type Category = "gym" | "cafe";

export type Demo = {
  slug: string;
  category: Category;
  name: string;
  summary: string;
};

export const categories: Record<Category, { title: string; blurb: string }> = {
  gym: {
    title: "Gym websites",
    blurb: "Membership plans, trainers, batch timings and a free-trial button.",
  },
  cafe: {
    title: "Cafe websites",
    blurb: "Menu with prices, photos, reviews and WhatsApp or online ordering.",
  },
};

export const demos: Demo[] = [
  {
    slug: "roys-core-fit",
    category: "gym",
    name: "Roy's Core Fit",
    summary: "Membership plans, free trial offer, reviews and timings.",
  },
  {
    slug: "pushpa-fitness-centre",
    category: "gym",
    name: "Pushpa Fitness Centre",
    summary: "Plans, trainers, batch timings and a first-visit offer.",
  },
  {
    slug: "cafelogy",
    category: "cafe",
    name: "Cafelogy",
    summary: "Menu with prices, photos, reviews and WhatsApp ordering.",
  },
  {
    slug: "double-dakers-lane",
    category: "cafe",
    name: "Double Daker's Lane",
    summary: "Menu, photos, timings and a link to order online.",
  },
];

export function isCategory(value: string): value is Category {
  return value in categories;
}

export function findDemo(category: string, slug: string) {
  return demos.find((d) => d.category === category && d.slug === slug);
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
