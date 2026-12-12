import type { Metadata } from "next";
import s from "./cafelogy.module.css";
import MenuTabs from "./menu-tabs";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Cafelogy · Cafe in Sarsuna, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,800;1,9..144,600&family=Outfit:wght@400;500;700&display=swap";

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

const favourites = [
  { name: "Pan fried momo", price: "₹150", id: P.momo2, tag: "Most loved" },
  { name: "Schezwan noodles", price: "₹190", id: P.noodles, tag: "Spicy" },
  { name: "Thick milkshakes", price: "₹120", id: P.shake, tag: "Cold and creamy" },
  { name: "Mojito", price: "₹110", id: P.mojito, tag: "Mocktail" },
  { name: "Cheese chicken pasta", price: "₹200", id: P.pasta, tag: "Filling" },
];

const gallery = [
  { id: P.interior, label: "The cafe corner", tall: true },
  { id: P.momo, label: "Momo platter" },
  { id: P.wicker, label: "Plants and decor" },
  { id: P.friends, label: "Evenings with friends", tall: true },
  { id: P.frappe, label: "Shakes and cold coffee" },
  { id: P.plantsBar, label: "Evening seating" },
];

const reviews = [
  { title: "Polite staff", text: "Reviewers often say the staff are polite and quick." },
  { title: "Fair prices", text: "Food is called good and easy on the pocket." },
  { title: "A place to hang out", text: "People come with friends and family, or for a quiet chat." },
];

export default function Cafelogy() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Cafelogy website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            cafe<em>logy</em>
          </a>
          <nav className={s.links}>
            <a href="#menu">Menu</a>
            <a href="#gallery">Photos</a>
            <a href="#reviews">Reviews</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#visit" className={s.navCta}>Order</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Sarsuna · Kolkata</p>
          <h1>
            Momos, shakes <em>&amp; long talks.</em>
          </h1>
          <p className={s.lead}>
            A cosy cafe full of plants near Sarsuna College. Chinese starters, thick shakes and a table to sit with
            friends.
          </p>
          <div className={s.ctas}>
            <a href="#menu" className={s.btnOrange}>See the menu</a>
            <a href="#visit" className={s.btnCream}>Order on WhatsApp</a>
          </div>
        </div>
        <div className={s.heroArt}>
          <Img id={P.interior} alt="Cosy cafe with wooden tables and hanging plants" sizes="(min-width: 900px) 46vw, 92vw" className={s.blob} eager />
          <Img id={P.momo} alt="Plate of momos with dipping sauce" sizes="(min-width: 900px) 18vw, 40vw" className={s.plate} />
          <div className={s.stamp} aria-label="4.4 stars from 1,280 public reviews">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#ring">1,280 PUBLIC REVIEWS · LOVED IN SARSUNA · </textPath>
              </text>
            </svg>
            <strong>4.4★</strong>
          </div>
        </div>
      </section>

      <section className={s.band}>
        <div className={s.head}>
          <p className={s.kicker}>Today&apos;s favourites</p>
          <h2>What everyone orders</h2>
        </div>
        <div className={s.favs}>
          {favourites.map((f) => (
            <article key={f.name} className={s.fav}>
              <div className={s.favImg}>
                <Img id={f.id} alt={f.name} sizes="(min-width: 900px) 20vw, 62vw" />
                <span>{f.tag}</span>
              </div>
              <div className={s.favBody}>
                <h3>{f.name}</h3>
                <strong>{f.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.band} ${s.about}`}>
        <div className={s.aboutPics}>
          <Img id={P.wicker} alt="Table with wicker chair and plants" sizes="(min-width: 900px) 24vw, 46vw" />
          <Img id={P.group} alt="Friends sitting around a table" sizes="(min-width: 900px) 24vw, 46vw" />
        </div>
        <div>
          <p className={s.kicker}>Our little green corner</p>
          <h2>Good food, polite staff, easy on the pocket</h2>
          <p>
            Cafelogy is a cosy cafe in Sarsuna Satellite Township, decorated with plants and small pots. Students,
            couples and families come for the Chinese starters, the shakes and mocktails, and a table to sit and talk.
          </p>
          <ul className={s.tags}>
            <li>Dine-in</li>
            <li>Chinese and cafe food</li>
            <li>Shakes and mocktails</li>
            <li>Birthday get-togethers</li>
          </ul>
        </div>
      </section>

      <section id="menu" className={`${s.band} ${s.menu}`}>
        <div className={s.menuCard}>
          <div className={s.head}>
            <p className={s.kicker}>The menu</p>
            <h2>Pick your plate</h2>
          </div>
          <MenuTabs />
          <p className={s.note}>Sample prices for this demo. Cafelogy&apos;s real menu and prices go here.</p>
        </div>
      </section>

      <section className={s.party}>
        <Img id={P.crowd} alt="" sizes="100vw" className={s.partyImg} />
        <div className={s.partyInner}>
          <span className={s.partyEmoji} aria-hidden="true">🎂</span>
          <h2>Celebrating a birthday?</h2>
          <p>Book a table with friends and ask the team about a cake for the day.</p>
          <a href="#visit" className={s.btnOrange}>Book on WhatsApp</a>
        </div>
      </section>

      <section id="gallery" className={s.band}>
        <div className={s.head}>
          <p className={s.kicker}>Inside Cafelogy</p>
          <h2>Come for the food, stay for the vibe</h2>
        </div>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <figure key={g.label} className={g.tall ? `${s.shot} ${s.tall}` : s.shot}>
              <Img id={g.id} alt={g.label} sizes="(min-width: 900px) 30vw, 46vw" />
              <figcaption>{g.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. The owner&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={`${s.band} ${s.reviewsBand}`}>
        <div className={s.score}>
          <strong>4.4</strong>
          <span>★★★★☆</span>
          <small>from 1,280 public reviews</small>
        </div>
        <div className={s.reviews}>
          {reviews.map((r) => (
            <blockquote key={r.title} className={s.review}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </blockquote>
          ))}
        </div>
        <p className={s.note}>Themes summed up from public reviews. Real quotes go here with the owner&apos;s OK.</p>
      </section>

      <section id="visit" className={`${s.band} ${s.visit}`}>
        <div>
          <p className={s.kicker}>Visit us</p>
          <h2>Near Sarsuna College</h2>
          <p>Sarsuna Satellite Township, near Sarsuna College, Kolkata</p>
          <dl className={s.hours}>
            <div>
              <dt>Every day</dt>
              <dd>Opening time to confirm · closes 11 PM</dd>
            </div>
          </dl>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnOrange}>Call now</a>
            <a href="#visit" className={s.btnLine}>WhatsApp</a>
          </div>
        </div>
        <div className={s.map}>Google Maps pin goes here</div>
      </section>

      <footer className={s.footer}>
        <span className={s.logo}>
          cafe<em>logy</em>
        </span>
        <span>Sarsuna, Kolkata · Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <a href="#visit" className={s.floatOrder}>
        <span aria-hidden="true">🛵</span> Order on WhatsApp
      </a>
    </div>
  );
}
