import type { Metadata } from "next";
import s from "./ddl.module.css";
import PairPicker from "./pair-picker";
import { P, bites, sips, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Double Daker's Lane · Cafe in Behala, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Lilita+One&family=Manrope:wght@400;600;800&display=swap";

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

const ticker = ["Tandoori chicken sandwich", "Loaded burgers", "BBQ nachos", "Cold brews", "Brownie & ice cream", "Matcha shakes"];

const tags = ["House favourite", "Juicy", "Cheesy", "Crunchy", "Sweet tooth", "Bright green", "Hot or cold", "Break time"];

const gallery = [
  { id: P.bulbs, label: "Warm lights inside" },
  { id: P.outdoor, label: "Outdoor seats" },
  { id: P.tray, label: "Sandwich and fries" },
  { id: P.matchaTray, label: "Matcha and brownie" },
  { id: P.friends, label: "Table for the gang" },
  { id: P.canopy, label: "Evenings outside" },
];

const reviews = [
  { title: "Cosy ambience", text: "Reviewers like the lights, decor and music." },
  { title: "Friendly staff", text: "Service is often called warm and helpful." },
  { title: "Comfort food", text: "Burgers and sandwiches get the most praise." },
];

export default function DoubleDakersLane() {
  const menu = [...bites, ...sips];
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Double Daker&apos;s Lane website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            <span className={s.badge} aria-hidden="true">DD</span>
            Double Daker&apos;s <em>Lane</em>
          </a>
          <nav className={s.links}>
            <a href="#menu">Menu</a>
            <a href="#pair">Combo</a>
            <a href="#gallery">Photos</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#visit" className={s.navCta}>Order online</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Behala · Kolkata</p>
          <h1>
            Stacked high.
            <br />
            <em>Served warm.</em>
          </h1>
          <p className={s.lead}>
            A small, cosy cafe in Behala for loaded burgers, grilled sandwiches, shakes and good coffee.
          </p>
          <div className={s.ctas}>
            <a href="#pair" className={s.btnRed}>Build your combo</a>
            <a href="#visit" className={s.btnGhost}>Order online</a>
          </div>
          <p className={s.rating}>
            <b>4.4★</b> from 451 public reviews
          </p>
        </div>
        <div className={s.heroArt}>
          <div className={s.heroFrame}>
            <Img id={P.doubleBurger} alt="Double patty cheeseburger" sizes="(max-width: 900px) 92vw, 48vw" eager />
          </div>
          <div className={s.heroSide}>
            <Img id={P.sandwich} alt="Grilled sandwiches with dips" sizes="180px" eager />
            <span>House favourite</span>
          </div>
          <div className={s.sticker} aria-hidden="true">
            <span>Double</span>
            <b>the</b>
            <span>cheese</span>
          </div>
        </div>
      </section>

      <div className={s.ticker} aria-hidden="true">
        <div className={s.tickerTrack}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>{t} ✦</span>
          ))}
        </div>
      </div>

      <section id="menu" className={s.section}>
        <div className={s.head}>
          <p className={s.eyebrowRed}>Crowd favourites</p>
          <h2>The stuff regulars come back for</h2>
        </div>
        <div className={s.menuGrid}>
          {menu.map((it, i) => (
            <article key={it.name} className={s.card}>
              <div className={s.cardPhoto}>
                <Img id={it.id} alt={it.name} sizes="(max-width: 640px) 46vw, (max-width: 1000px) 30vw, 270px" />
                <span className={s.cardTag}>{tags[i]}</span>
              </div>
              <div className={s.cardBody}>
                <h3>{it.name}</h3>
                <p>{it.text}</p>
                <strong className={s.price}>₹{it.price}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className={s.note}>Sample prices for this demo. The cafe&apos;s real menu and prices go here.</p>
      </section>

      <section id="pair" className={s.pairBand}>
        <div className={s.head}>
          <p className={s.eyebrowYellow}>Make it a double</p>
          <h2>One bite, one sip. Your combo.</h2>
          <p className={s.headLead}>Tap a bite and a drink to see your pair and the total.</p>
        </div>
        <PairPicker />
        <p className={s.noteLight}>Sample prices for this demo.</p>
      </section>

      <section className={s.about}>
        <div className={s.aboutPhotos}>
          <Img id={P.interior} alt="Dimly lit cafe with wooden tables" sizes="(max-width: 900px) 60vw, 30vw" className={s.aboutA} />
          <Img id={P.outdoor} alt="Wooden chairs outside a cafe at night" sizes="(max-width: 900px) 45vw, 22vw" className={s.aboutB} />
        </div>
        <div className={s.aboutText}>
          <p className={s.eyebrowRed}>Our little lane</p>
          <h2>Comfort food in a cosy little cafe</h2>
          <p>
            Double Daker&apos;s Lane is a small cafe with warm lights, music and a few outdoor seats. Regulars come for the
            tandoori chicken sandwich, loaded burgers, nachos and cold brews.
          </p>
          <ul className={s.chips}>
            <li>Dine-in</li>
            <li>Outdoor seating</li>
            <li>Burgers and sandwiches</li>
            <li>Shakes and cold brew</li>
            <li>Order online</li>
          </ul>
        </div>
      </section>

      <section className={s.order}>
        <div className={s.ticket}>
          <div>
            <h2>Hungry at home?</h2>
            <p>Order your favourites online and pick up or get them delivered.</p>
          </div>
          <a href="#visit" className={s.btnInk}>Order online</a>
        </div>
      </section>

      <section id="gallery" className={s.section}>
        <div className={s.head}>
          <p className={s.eyebrowRed}>Inside Double Daker&apos;s Lane</p>
          <h2>Lights on, music up</h2>
        </div>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <figure key={g.id} className={s.polaroid}>
              <Img id={g.id} alt={g.label} sizes="(max-width: 640px) 70vw, 30vw" />
              <figcaption>{g.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. The owner&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={s.reviews}>
        <div className={s.score}>
          <strong>4.4</strong>
          <span className={s.stars} aria-hidden="true">★★★★☆</span>
          <span>from 451 public reviews</span>
        </div>
        <div className={s.bubbles}>
          {reviews.map((r) => (
            <blockquote key={r.title} className={s.bubble}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </blockquote>
          ))}
        </div>
        <p className={s.noteLight}>Themes summed up from public reviews. Real quotes go here with the owner&apos;s OK.</p>
      </section>

      <section id="visit" className={s.visit}>
        <div>
          <p className={s.eyebrowRed}>Come by</p>
          <h2>Find us in Behala</h2>
          <p>Behala, Kolkata (exact address to confirm)</p>
          <dl className={s.hours}>
            <div>
              <dt>Every day</dt>
              <dd>Opening time to confirm · closes 10 PM</dd>
            </div>
          </dl>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnRed}>Call now</a>
            <a href="#visit" className={s.btnGhost}>WhatsApp</a>
            <a href="#visit" className={s.btnGhost}>Order online</a>
          </div>
        </div>
        <div className={s.map}>Google Maps pin goes here</div>
      </section>

      <footer className={s.footer}>
        <span className={s.footLogo}>
          Double Daker&apos;s <em>Lane</em>
        </span>
        <span>Behala, Kolkata · Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <a href="#visit" className={s.floating}>
        <span aria-hidden="true">🍔</span> Order online
      </a>
    </div>
  );
}
