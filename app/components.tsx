import Link from "next/link";
import { categories, demos, type Category } from "@/lib/demos";
import s from "./site.module.css";

export const SITE_FONTS =
  "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Inter:wght@400;600;800&display=swap";

export function DemoCards({ category }: { category: Category }) {
  return (
    <div className={s.cards}>
      {demos
        .filter((d) => d.category === category)
        .map((d) => (
          <Link key={d.slug} className={s.card} href={`/${d.category}/${d.slug}`}>
            <span className={s.tag}>{d.category}</span>
            <h3>{d.name}</h3>
            <p>{d.summary}</p>
            <span className={s.go}>Open demo →</span>
          </Link>
        ))}
    </div>
  );
}

export function SampleNote() {
  return (
    <p className={s.small}>
      These are sample designs. Prices and photos on them are placeholders, and they are not the
      businesses&apos; official websites.
    </p>
  );
}

export const categoryList = Object.keys(categories) as Category[];
