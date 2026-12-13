import Link from "next/link";
import { Contact, SITE_FONTS } from "./components";
import s from "./site.module.css";

export default function Home() {
  return (
    <div className={`${s.page} ${s.hero} ${s.full}`}>
      <link rel="stylesheet" href={SITE_FONTS} precedence="default" />
      <div className={s.wrap}>
        <p className={s.kicker}>Ravi Kumar · Kolkata</p>
        <h1>We make websites for every business</h1>
        <p className={s.lead}>Shops, gyms, cafes, clinics, salons and more.</p>
        <p style={{ margin: "8px 0 28px" }}>
          <Link className={s.btn} href="/websites">View demo websites →</Link>
        </p>
        <Contact />
      </div>
    </div>
  );
}
