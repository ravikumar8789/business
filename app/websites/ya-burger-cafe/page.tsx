import type { Metadata } from "next";
import s from "./ya.module.css";
import OpenNow from "./open-now";
import MenuTabs from "./menu-tabs";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Ya Burger Cafe · Burgers in Behala, Kolkata (demo)" };

const FONTS = "https://fonts.googleapis.com/css2?family=Bungee&family=Space+Grotesk:wght@400;500;700&display=swap";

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

const signatures = [
  { name: "Classic chicken burger", text: "The one everyone orders first.", price: 250, id: P.burgerFries, alt: "Burger with fries", tone: "tPink" },
  { name: "Fish and chips", text: "Crisp batter, flaky fish, hot fries.", price: 360, id: P.fishChips, alt: "Fish and chips", tone: "tMustard" },
  { name: "Chicken stroganoff", text: "Creamy comfort for a late dinner.", price: 380, id: P.pasta, alt: "Creamy pasta dish", tone: "tCyan" },
];

const gallery = [
  { id: P.neon, alt: "Dimly lit bar with warm lights", cls: "wide" },
  { id: P.burgerStack, alt: "Tall stacked burger" },
  { id: P.noodles, alt: "Crispy fried chicken" },
  { id: P.burgerDark, alt: "Burger on a dark table" },
  { id: P.interior, alt: "Cafe tables under hanging lights", cls: "wide" },
];

const reviews = [
  { title: "Food first", text: "Food is the top-rated part, at 4.5 out of 5 on public ratings.", tone: "tPink" },
  { title: "Worth ordering", text: "Fish and chips, dragon chicken and chilli chicken come up again and again.", tone: "tMustard" },
  { title: "Good service", text: "Reviewers rate the service 4.3 and call the staff friendly.", tone: "tCyan" },
];

export default function YaBurger() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Ya Burger Cafe website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            YA<span>!</span> <small>burger cafe</small>
          </a>
          <nav className={s.links}>
            <a href="#signatures">Signatures</a>
            <a href="#menu">Menu</a>
            <a href="#deals">Deals</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#visit" className={s.navCta}>Order</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Bose Para Road · Behala</p>
          <h1>
            Burgers <span className={s.pink}>till</span> <span className={s.mustard}>1:30 AM</span>
          </h1>
          <p className={s.lead}>
            Juicy burgers, fish and chips, creamy pastas and Kolkata-style Chinese. Open late, every night, for
            about ₹600 for two.
          </p>
          <OpenNow />
          <div className={s.ctas}>
            <a href="#menu" className={s.btnPink}>See the menu</a>
            <a href="#visit" className={s.btnLine}>Order on WhatsApp</a>
          </div>
        </div>
        <div className={s.heroArt}>
          <div className={s.sticker}>
            <Img id={P.hero} alt="Cheeseburger on a dark background" sizes="(max-width: 900px) 90vw, 45vw" eager />
          </div>
          <span className={s.burst}>
            <strong>4.3★</strong>
            32 ratings
          </span>
          <span className={s.label}>Late night ✦ Behala</span>
        </div>
      </section>

      <div className={s.marquee} aria-hidden="true">
        <div>
          <span>Burgers</span><span>Fish and chips</span><span>Stroganoff</span><span>Dragon chicken</span><span>Platters</span>
          <span>Burgers</span><span>Fish and chips</span><span>Stroganoff</span><span>Dragon chicken</span><span>Platters</span>
        </div>
      </div>

      <section id="signatures" className={s.band}>
        <p className={s.kicker}>Signatures</p>
        <h2>Order these first</h2>
        <div className={s.signatures}>
          {signatures.map((x) => (
            <article key={x.name} className={`${s.sig} ${s[x.tone]}`}>
              <Img id={x.id} alt={x.alt} sizes="(max-width: 700px) 90vw, 30vw" />
              <div>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                <span className={s.price}>₹{x.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="menu" className={`${s.band} ${s.cream}`}>
        <p className={s.kicker}>Menu</p>
        <h2>What&apos;s cooking</h2>
        <MenuTabs />
        <p className={s.note}>Sample menu and prices for this demo. Ya Burger&apos;s real menu goes here.</p>
      </section>

      <section id="deals" className={s.deal}>
        <Img id={P.platter} alt="Grilled food platter" sizes="(max-width: 900px) 100vw, 50vw" className={s.dealImg} />
        <div>
          <p className={s.kicker}>Afternoon deal</p>
          <h2>Platters from ₹250</h2>
          <p>Every day from 12 to 6 PM, dine-in only. Bring a friend, share a platter, stay for dessert.</p>
          <a href="#visit" className={s.btnMustard}>Reserve a table</a>
        </div>
      </section>

      <section className={s.band}>
        <p className={s.kicker}>Inside</p>
        <h2>After dark</h2>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <Img key={g.id} id={g.id} alt={g.alt} sizes="(max-width: 700px) 50vw, 33vw" className={g.cls ? s[g.cls] : undefined} />
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. Ya Burger&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={s.band}>
        <p className={s.kicker}>Reviews</p>
        <h2>Rated 4.3 by guests</h2>
        <div className={s.reviews}>
          {reviews.map((r) => (
            <blockquote key={r.title} className={s[r.tone]}>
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
          <h2>Open late, every day</h2>
          <p className={s.big}>12:30 PM to 1:30 AM</p>
          <p>Dine in, takeaway and home delivery.</p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnPink}>Order on WhatsApp</a>
            <a href="#visit" className={s.btnLine}>Call</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>Bose Para Road, Behala, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span><strong>Ya Burger Cafe</strong> · Behala, Kolkata</span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <nav className={s.bar}>
        <a href="#menu">Menu</a>
        <a href="#visit">Call</a>
        <a href="#visit" className={s.barHot}>Order</a>
      </nav>
    </div>
  );
}
