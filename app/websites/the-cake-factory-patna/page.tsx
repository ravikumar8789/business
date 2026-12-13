import type { Metadata } from "next";
import s from "./cake.module.css";
import CakePicker from "./cake-picker";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "The Cake Factory · Cakes and sweets in Hanuman Nagar, Patna (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito+Sans:wght@400;600;800&family=Caveat:wght@700&display=swap";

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

const belt = ["Black forest", "Pineapple delight", "Red velvet", "Rasgulla", "Gulab jamun", "Pav buns", "Chocolate gems", "Mango cream"];

const sweets = [
  { id: P.rasgulla, alt: "Rasgullas in a clay pot", name: "Large rasgulla", note: "Soft, spongy and soaked in light syrup", price: "₹275" },
  { id: P.gulabJamun, alt: "Gulab jamuns being fried in a kadai", name: "Gulab jamun", note: "Fried slow till golden, then into warm syrup", price: "₹325" },
  { id: P.sweets, alt: "Counter of colourful Indian sweets", name: "Festive boxes", note: "Mixed sweets packed for puja, guests and gifts", price: "Ask" },
];

const reviews = [
  { title: "Cakes for every celebration", text: "Customers keep coming back for birthday and party cakes and praise the taste." },
  { title: "Pastries and patties too", text: "Reviewers mention the pastries and patties as much as the cakes." },
  { title: "Friendly, careful service", text: "People describe the staff as attentive and keen to get the order right." },
];

export default function CakeFactory() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official The Cake Factory website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            <span className={s.logoMark} aria-hidden="true">TCF</span>
            <span>
              The Cake Factory <small>Hanuman Nagar · Patna</small>
            </span>
          </a>
          <nav className={s.links}>
            <a href="#cakes">Cakes</a>
            <a href="#mithai">Mithai</a>
            <a href="#bakery">Bakery</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#cakes" className={s.navCta}>Order a cake</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.ribbon}>100% veg · eggless every day</p>
          <h1>
            Fresh cakes, <span>rolled out</span> every morning.
          </h1>
          <p className={s.lead}>
            Birthday cakes, party cakes, soft rasgullas and warm gulab jamuns from Patna&apos;s 90 Feet Road. Pick a cake, write
            your message and order on WhatsApp.
          </p>
          <div className={s.ctas}>
            <a href="#cakes" className={s.btnCherry}>Design your cake</a>
            <a href="#visit" className={s.btnLine}>Call the shop</a>
          </div>
          <ul className={s.facts}>
            <li>
              <strong>4.5★</strong> 371 online reviews
            </li>
            <li>
              <strong>₹495</strong> eggless 500 g cakes
            </li>
            <li>
              <strong>Daily</strong> 9:30 AM to 9:30 PM
            </li>
          </ul>
        </div>
        <div className={s.heroArt}>
          <div className={s.heroFrame}>
            <Img id={P.hero} alt="Three-layer chocolate cake with cherries" sizes="(min-width: 950px) 40vw, 90vw" eager />
          </div>
          <span className={s.sticker}>
            Made
            <br />
            fresh
            <br />
            today
          </span>
        </div>
      </section>

      <div className={s.belt} aria-label="Made here: black forest, pineapple, red velvet, rasgulla, gulab jamun, pav buns and more">
        <div className={s.beltTrack} aria-hidden="true">
          {[...belt, ...belt].map((b, i) => (
            <span key={i}>
              <i>●</i> {b}
            </span>
          ))}
        </div>
      </div>

      <section id="cakes" className={s.band}>
        <p className={s.kicker}>Cakes</p>
        <h2>Design your cake in 30 seconds</h2>
        <p className={s.sub}>Pick the occasion, choose a cake and type the message. You&apos;ll see it on the cake before you order.</p>
        <CakePicker />
        <p className={s.note}>Sample cakes and prices for this demo. The Cake Factory&apos;s real menu goes here.</p>
      </section>

      <section id="mithai" className={`${s.band} ${s.choco}`}>
        <p className={s.kicker}>Mithai counter</p>
        <h2>Not just cakes. Sweets too.</h2>
        <div className={s.sweets}>
          {sweets.map((m) => (
            <article key={m.name}>
              <Img id={m.id} alt={m.alt} sizes="(min-width: 700px) 30vw, 90vw" />
              <div>
                <h3>{m.name}</h3>
                <p>{m.note}</p>
                <span>{m.price}</span>
              </div>
            </article>
          ))}
        </div>
        <p className={s.note}>Sample prices for this demo.</p>
      </section>

      <section id="bakery" className={`${s.band} ${s.bakery}`}>
        <div className={s.bakeryText}>
          <p className={s.kicker}>Bakery</p>
          <h2>Out of the oven, into your bag</h2>
          <ul className={s.daily}>
            <li>
              <strong>Pav buns</strong>
              <span>4 pieces</span>
              <em>₹50</em>
            </li>
            <li>
              <strong>Veg patties</strong>
              <span>Hot and flaky</span>
              <em>₹30</em>
            </li>
            <li>
              <strong>Pastries</strong>
              <span>Black forest, pineapple, chocolate</span>
              <em>₹60</em>
            </li>
            <li>
              <strong>Breakfast</strong>
              <span>From 9:30 AM</span>
              <em>Daily</em>
            </li>
          </ul>
        </div>
        <div className={s.bakeryPics}>
          <Img id={P.buns} alt="Tray of soft pav buns" sizes="(min-width: 950px) 30vw, 90vw" />
          <Img id={P.counter} alt="Glass counter with pastries and cakes" sizes="(min-width: 950px) 20vw, 45vw" />
        </div>
      </section>

      <section id="reviews" className={`${s.band} ${s.mint}`}>
        <p className={s.kicker}>Reviews</p>
        <h2>Rated 4.5 across 371 online reviews</h2>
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
          <p className={s.big}>9:30 AM to 9:30 PM</p>
          <p>Takeaway, cake orders and breakfast. Order a day ahead for theme cakes.</p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnCherry}>WhatsApp the shop</a>
            <a href="#visit" className={s.btnLine}>Call</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>90 Feet Road, Bhabha Colony, Hanuman Nagar, Patna</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span>
          <strong>The Cake Factory</strong> · Hanuman Nagar, Patna
        </span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <nav className={s.bar}>
        <a href="#cakes">Cakes</a>
        <a href="#visit">Call</a>
        <a href="#cakes" className={s.barHot}>Order</a>
      </nav>
    </div>
  );
}
