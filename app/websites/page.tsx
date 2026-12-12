import type { Metadata } from "next";
import Link from "next/link";
import { Contact, DemoCards, SITE_FONTS } from "../components";
import s from "../site.module.css";

export const metadata: Metadata = { title: "Websites we've made · Ravi Kumar" };

export default function WebsitesPage() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={SITE_FONTS} precedence="default" />
      <section className={s.band}>
        <div className={s.wrap}>
          <Link className={s.back} href="/">← Home</Link>
          <h1>Websites we&apos;ve made</h1>
          <DemoCards />
          <p className={s.small}>
            These are sample designs. Prices and photos on them are placeholders, and they are not
            the businesses&apos; official websites.
          </p>
          <h2 className={s.section}>Want one for your business?</h2>
          <Contact />
        </div>
      </section>
    </div>
  );
}
