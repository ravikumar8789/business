import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, isCategory } from "@/lib/demos";
import { DemoCards, SampleNote, SITE_FONTS, categoryList } from "../components";
import s from "../site.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryList.map((category) => ({ category }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  return isCategory(category) ? { title: `${categories[category].title} · Ravi Kumar` } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={SITE_FONTS} precedence="default" />
      <section className={s.band}>
        <div className={s.wrap}>
          <Link className={s.back} href="/">← All sample websites</Link>
          <h1>{categories[category].title}</h1>
          <p>{categories[category].blurb}</p>
          <DemoCards category={category} />
          <SampleNote />
        </div>
      </section>
    </div>
  );
}
