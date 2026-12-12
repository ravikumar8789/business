import type { Metadata } from "next";
import s from "./celestial.module.css";
import SkyPicker from "./sky-picker";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Celestial Cafe · Cafe in Behala, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Jost:wght@400;500;600&display=swap";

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

function Moon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M26 4a16 16 0 1 0 10 28A14 14 0 1 1 26 4Z" fill="currentColor" />
      <circle cx="31" cy="11" r="1.6" fill="currentColor" />
      <circle cx="35" cy="19" r="1" fill="currentColor" />
    </svg>
  );
}

const signatures = [
  { name: "Gondhoraj chicken", price: "₹370", note: "Kolkata's favourite lime, in crisp strips", id: P.friedChicken },
  { name: "Classic waffle", price: "₹220", note: "Crisp outside, soft inside", id: P.waffle },
  { name: "Peach mocktail", price: "₹180", note: "Cold, fruity and bright", id: P.mocktail },
  { name: "Mexican chicken tacos", price: "₹290", note: "Loaded and saucy", id: P.tacos },
];

const menu = [
  {
    title: "Starters",
    items: [
      ["Gondhoraj chicken pakora", "₹370"],
      ["Mongolian chicken, dry", "₹370"],
      ["Cheese stuffed mushrooms", "₹260"],
      ["Prawn cutlet", "₹475"],
      ["Masala fries", "₹160"],
    ],
  },
  {
    title: "Mains",
    items: [
      ["Crispy fried chicken", "₹320"],
      ["Baked fish", "₹380"],
      ["Mexican chicken tacos", "₹290"],
      ["Chicken club sandwich", "₹275"],
      ["Chicken compound salad", "₹349"],
    ],
  },
  {
    title: "Sips and sweets",
    items: [
      ["Orange basil mojito", "₹180"],
      ["Irish cold coffee", "₹190"],
      ["Caramel cold coffee", "₹190"],
      ["Hazelnut coffee", "₹170"],
      ["Waffle with ice cream", "₹250"],
    ],
  },
];

const gallery = [
  { id: P.night, label: "Window seats", cls: "tall" },
  { id: P.coldCoffee, label: "Coffee breaks" },
  { id: P.cosy, label: "Cosy corners" },
  { id: P.latte, label: "Latte art" },
  { id: P.dessert, label: "Desserts", cls: "tall" },
  { id: P.lights, label: "Coffee bar", cls: "wideLg" },
];

const reviews = [
  { title: "Cosy and photogenic", text: "Visitors call it a relaxed, pretty place for evenings out." },
  { title: "Refreshing drinks", text: "The peach mocktail and orange basil mojito get special mentions." },
  { title: "Friendly staff", text: "Reviewers often say the team is warm and welcoming." },
];

export default function Celestial() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Celestial Cafe website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            <Moon className={s.logoMoon} />
            <span>
              Celestial <small>cafe</small>
            </span>
          </a>
          <nav className={s.links}>
            <a href="#moments">Moments</a>
            <a href="#menu">Menu</a>
            <a href="#reviews">Reviews</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#visit" className={s.navCta}>Reserve</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.stars} aria-hidden="true" />
        <div className={s.heroText}>
          <p className={s.eyebrow}>✦ James Long Sarani, Behala</p>
          <h1>
            Heavenly bites,
            <br />
            <em>starry evenings.</em>
          </h1>
          <p className={s.lead}>
            A cosy cafe for waffles, mocktails, coffee and comfort food. Come for the food, stay for the glow.
          </p>
          <div className={s.ctas}>
            <a href="#menu" className={s.btnGold}>See the menu</a>
            <a href="#visit" className={s.btnGhost}>Reserve a table</a>
          </div>
          <dl className={s.stats}>
            <div><dt>4.3★</dt><dd>228 ratings</dd></div>
            <div><dt>11:30</dt><dd>Open till, every night</dd></div>
            <div><dt>₹1,000</dt><dd>For two, about</dd></div>
          </dl>
        </div>
        <div className={s.heroArt}>
          <div className={s.orbit} aria-hidden="true" />
          <Img id={P.interior} alt="Warm, softly lit cafe interior" sizes="(max-width: 900px) 80vw, 40vw" className={s.arch} eager />
          <Img id={P.mocktail} alt="Colourful mocktail" sizes="140px" className={s.planetA} />
          <Img id={P.waffle} alt="Waffle on a plate" sizes="120px" className={s.planetB} />
        </div>
      </section>

      <section id="moments" className={s.band}>
        <p className={s.kicker}>✦ Moments</p>
        <h2>Which sky are you coming under?</h2>
        <p className={s.sub}>Pick a time of day and we&apos;ll suggest what to order.</p>
        <SkyPicker />
      </section>

      <section className={`${s.band} ${s.light}`}>
        <p className={s.kicker}>✦ Signatures</p>
        <h2>Our brightest stars</h2>
        <div className={s.signatures}>
          {signatures.map((x) => (
            <article key={x.name} className={s.sig}>
              <Img id={x.id} alt={x.name} sizes="(max-width: 700px) 70vw, 25vw" />
              <div>
                <h3>{x.name}</h3>
                <p>{x.note}</p>
                <span className={s.price}>{x.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="menu" className={s.band}>
        <p className={s.kicker}>✦ Menu</p>
        <h2>The full constellation</h2>
        <div className={s.menu}>
          {menu.map((col) => (
            <div key={col.title} className={s.menuCol}>
              <h3>{col.title}</h3>
              <ul>
                {col.items.map(([name, price]) => (
                  <li key={name}>
                    <span>{name}</span>
                    <i aria-hidden="true" />
                    <b>{price}</b>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={s.note}>Sample menu and prices for this demo. Celestial&apos;s real menu goes here.</p>
      </section>

      <section className={`${s.band} ${s.light}`}>
        <p className={s.kicker}>✦ Inside</p>
        <h2>Made for photos</h2>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <figure key={g.id} className={g.cls ? s[g.cls] : undefined}>
              <Img id={g.id} alt={g.label} sizes="(max-width: 700px) 50vw, 33vw" />
              <figcaption>{g.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.noteDark}>Stock photos for this demo. Celestial&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={s.band}>
        <div className={s.reviewHead}>
          <div>
            <p className={s.kicker}>✦ Reviews</p>
            <h2>What guests say</h2>
          </div>
          <div className={s.score}>
            <strong>4.3</strong>
            <span>★★★★☆</span>
            <small>228 public ratings</small>
          </div>
        </div>
        <div className={s.reviews}>
          {reviews.map((r) => (
            <blockquote key={r.title}>
              <Moon className={s.quoteMoon} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </blockquote>
          ))}
        </div>
        <p className={s.note}>Themes summed up from public reviews. Real quotes go here with the owner&apos;s OK.</p>
      </section>

      <section id="visit" className={`${s.band} ${s.visit}`}>
        <div>
          <p className={s.kicker}>✦ Visit</p>
          <h2>Open every day</h2>
          <p className={s.hours}>
            <strong>12 noon to 11:30 PM</strong>
            <br />
            Dine in, takeaway and parties
          </p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnGold}>Reserve on WhatsApp</a>
            <a href="#visit" className={s.btnGhost}>Call</a>
          </div>
          <p className={s.small}>Bike parking nearby.</p>
        </div>
        <div>
          <h2>Find us</h2>
          <p>James Long Sarani, Behala, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span><b>Celestial Cafe</b> · Behala, Kolkata</span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <div className={s.bar}>
        <a href="#menu">Menu</a>
        <a href="#visit">Call</a>
        <a href="#visit" className={s.barHot}>Reserve</a>
      </div>
    </div>
  );
}
