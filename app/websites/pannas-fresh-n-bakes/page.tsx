import type { Metadata } from "next";
import s from "./panna.module.css";
import CakePlanner from "./cake-planner";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Panna's Fresh N Bakes · Bakery in Behala, Kolkata (demo)" };

const FONTS = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=DM+Sans:wght@400;500;700&display=swap";

function Img({ id, alt, sizes, className, eager }: { id: string; alt: string; sizes: string; className?: string; eager?: boolean }) {
  return (
    <img
      className={className}
      src={photo(id, 1200)}
      srcSet={srcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

const bestsellers = [
  { name: "Strawberry delight", text: "Soft sponge, fresh cream and strawberry layers.", price: 330, id: P.strawberry, alt: "Slice of strawberry cream cake" },
  { name: "Chocolate delight", text: "Rich, layered and everyone's first pick.", price: 350, id: P.chocolate, alt: "Chocolate layer cake" },
  { name: "Rainbow sprinkle", text: "Bright layers and sprinkles, a birthday favourite.", price: 360, id: P.birthday, alt: "Rainbow layer cake with sprinkles" },
  { name: "Black forest", text: "The classic, with cherries and cream.", price: 300, id: P.forest, alt: "Black forest cake" },
];

const daily = [
  { name: "Breads", text: "Baked fresh, with no preservatives.", id: P.bread, alt: "Fresh loaves of bread" },
  { name: "Patties and puffs", text: "Hot from the oven every evening.", id: P.croissant, alt: "Golden baked puffs" },
  { name: "Cookies", text: "Butter, choco chip and nankhatai.", id: P.cookies, alt: "Plate of cookies" },
];

const reviews = [
  { title: "Cakes worth the trip", text: "Customers love the creative layers and how fresh the cakes taste." },
  { title: "Easy on the pocket", text: "People keep coming back for the fair prices." },
  { title: "Friendly counter", text: "Reviewers say the staff are warm and helpful." },
];

export default function Pannas() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Panna&apos;s Fresh N Bakes website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            Panna&apos;s <small>Fresh N Bakes</small>
          </a>
          <nav className={s.links}>
            <a href="#bestsellers">Cakes</a>
            <a href="#plan">Plan a cake</a>
            <a href="#daily">Fresh daily</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#plan" className={s.navCta}>Order a cake</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Behala Bazar · Kolkata</p>
          <h1>
            Fresh cakes, <em>baked every day</em> in Behala.
          </h1>
          <p className={s.lead}>
            Layered cakes, fresh breads and evening patties from the bakery Behala loves. Eggless and sugar-free cakes on
            request.
          </p>
          <div className={s.ctas}>
            <a href="#plan" className={s.btnBerry}>Plan your cake</a>
            <a href="#visit" className={s.btnLine}>Call the bakery</a>
          </div>
          <ul className={s.facts}>
            <li>
              <strong>4.5★</strong> Google rating
            </li>
            <li>
              <strong>10 AM</strong> to 10 PM daily
            </li>
            <li>
              <strong>₹200</strong> for two
            </li>
          </ul>
        </div>
        <div className={s.heroArt}>
          <div className={s.arch}>
            <Img id={P.hero} alt="Chocolate cake on a cake stand" sizes="(max-width: 900px) 90vw, 45vw" eager />
          </div>
          <div className={s.tag}>
            <strong>Fresh</strong>
            every morning
          </div>
        </div>
      </section>

      <div className={s.strip}>
        <span>Eggless on request</span>
        <span>Sugar-free on request</span>
        <span>Name writing free</span>
        <span>Takeaway</span>
      </div>

      <section id="bestsellers" className={s.band}>
        <p className={s.kicker}>Bestsellers</p>
        <h2>The cakes people come back for</h2>
        <div className={s.cards}>
          {bestsellers.map((c) => (
            <article key={c.name} className={s.card}>
              <Img id={c.id} alt={c.alt} sizes="(max-width: 700px) 90vw, 25vw" />
              <div>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <span className={s.price}>from ₹{c.price} · ½ kg</span>
              </div>
            </article>
          ))}
        </div>
        <p className={s.note}>Sample prices for this demo. Panna&apos;s real price list goes here.</p>
      </section>

      <section id="plan" className={`${s.band} ${s.blush}`}>
        <p className={s.kicker}>Plan a cake</p>
        <h2>Build your cake in three taps</h2>
        <p className={s.sub}>Pick the occasion, flavour and size to see a rough price, then send it to the bakery.</p>
        <CakePlanner />
        <p className={s.note}>Prices in the planner are samples for this demo.</p>
      </section>

      <section id="daily" className={s.band}>
        <p className={s.kicker}>Fresh daily</p>
        <h2>From the oven, not a factory</h2>
        <div className={s.daily}>
          {daily.map((d) => (
            <article key={d.name}>
              <Img id={d.id} alt={d.alt} sizes="(max-width: 700px) 90vw, 33vw" />
              <h3>{d.name}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.band} ${s.cocoa}`}>
        <p className={s.kicker}>At the counter</p>
        <h2>A peek inside</h2>
        <div className={s.gallery}>
          <Img id={P.counter} alt="Bakery counter with cakes" sizes="(max-width: 700px) 100vw, 66vw" />
          <Img id={P.cupcakes} alt="Cupcakes with cream" sizes="(max-width: 700px) 50vw, 33vw" />
          <Img id={P.pastries} alt="Row of sprinkle cupcakes" sizes="(max-width: 700px) 50vw, 33vw" />
          <Img id={P.mango} alt="Strawberry pudding cups" sizes="(max-width: 700px) 100vw, 33vw" />
        </div>
        <p className={s.note}>Stock photos for this demo. Panna&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={s.band}>
        <p className={s.kicker}>Reviews</p>
        <h2>Rated 4.5 on Google</h2>
        <div className={s.reviews}>
          {reviews.map((r) => (
            <blockquote key={r.title}>
              <span aria-hidden="true">★★★★★</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </blockquote>
          ))}
        </div>
        <p className={s.note}>Themes summed up from public reviews. Real quotes go here with the owner&apos;s OK.</p>
      </section>

      <section id="visit" className={`${s.band} ${s.visit}`}>
        <div>
          <p className={s.kicker}>Visit</p>
          <h2>Open every day</h2>
          <p className={s.big}>10 AM to 10 PM</p>
          <p>Takeaway counter. Cake orders by phone or WhatsApp.</p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnBerry}>WhatsApp the bakery</a>
            <a href="#visit" className={s.btnLine}>Call</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>Diamond Harbour Road, near Behala Bazar metro, Behala, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span>
          <strong>Panna&apos;s Fresh N Bakes</strong> · Behala, Kolkata
        </span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <nav className={s.bar}>
        <a href="#bestsellers">Cakes</a>
        <a href="#visit">Call</a>
        <a href="#plan" className={s.barHot}>Order</a>
      </nav>
    </div>
  );
}
