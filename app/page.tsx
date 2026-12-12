import { categories } from "@/lib/demos";
import { DemoCards, SampleNote, SITE_FONTS, categoryList } from "./components";
import s from "./site.module.css";

export default function Home() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={SITE_FONTS} precedence="default" />
      <section className={`${s.hero} ${s.band}`}>
        <div className={s.wrap}>
          <p className={s.kicker}>Kolkata · websites for shops, gyms and cafes</p>
          <h1>Your business, online in a few days</h1>
          <p className={s.lead}>
            I&apos;m Ravi Kumar. I build simple, fast websites for local businesses, with your menu or
            plans, photos, timings, reviews and one-tap Call and WhatsApp buttons.
          </p>
          <a className={s.btn} href="#demos">See sample websites</a>
          <ul className={s.points}>
            <li><b>Works on every phone</b>Most of your customers will find you on mobile.</li>
            <li><b>Easy to reach you</b>Call, WhatsApp and Google Maps right on the page.</li>
            <li><b>Updates included</b>Send me new prices or photos and I&apos;ll change them.</li>
          </ul>
        </div>
      </section>

      <section id="demos" className={s.band}>
        <div className={s.wrap}>
          {categoryList.map((c, i) => (
            <div key={c} id={c} className={i ? s.section : undefined}>
              <h2>{categories[c].title}</h2>
              <DemoCards category={c} />
            </div>
          ))}
          <SampleNote />
        </div>
      </section>

      <section className={`${s.alt} ${s.band}`}>
        <div className={s.wrap}>
          <h2>How it works</h2>
          <ol className={s.steps}>
            <li>We talk for 10 minutes about your business.</li>
            <li>I build your site with your menu or plans, photos and timings.</li>
            <li>You check it and ask for changes.</li>
            <li>It goes live on your own web address.</li>
          </ol>
        </div>
      </section>

      <section id="contact" className={s.band}>
        <div className={s.wrap}>
          <h2>Want one for your business?</h2>
          <p>Message me and I&apos;ll make a free sample for you to look at first.</p>
          {/* Put your WhatsApp link here, for example https://wa.me/91XXXXXXXXXX */}
          <a className={s.btn} href="#contact">Message Ravi on WhatsApp</a>
        </div>
      </section>

      <footer className={`${s.band} ${s.footer}`}>
        <div className={s.wrap}>© 2026 Ravi Kumar · Websites for local businesses, Kolkata</div>
      </footer>
    </div>
  );
}
