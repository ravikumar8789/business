import type { Metadata } from "next";
import s from "./rasona.module.css";
import Menu from "./menu";
import OpenBadge from "./open-badge";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Rasona Rooftop Cafe · Rooftop cafe in Behala, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Manrope:wght@400;500;700&display=swap";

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

const bulbs = Array.from({ length: 18 });

const evenings = [
  { icon: "☕", title: "A quick bite after work", text: "Sandwiches, fries and a cold coffee before you head home." },
  { icon: "✦", title: "Adda with friends", text: "Momos and shakes on the roof while the city lights come on." },
  { icon: "🥡", title: "Takeaway on the way", text: "Call ahead and pick up your rolls and pasta, hot and packed." },
];

const reviews = [
  { title: "Creamy pasta", text: "Reviewers single out the white sauce pasta and the corn cheese balls." },
  { title: "Good portions", text: "Chowmein with chilli chicken comes in a filling plate." },
  { title: "Easy evening spot", text: "People call it a good place for a quick bite." },
];

export default function Rasona() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Rasona Rooftop Cafe website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            Rasona <small>Rooftop Cafe</small>
          </a>
          <nav className={s.links}>
            <a href="#menu">Menu</a>
            <a href="#evenings">Evenings</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#visit" className={s.navCta}>Book a table</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.lights} aria-hidden="true">
          {bulbs.map((_, i) => (
            <span key={i} style={{ animationDelay: `${(i % 6) * 0.4}s` }} />
          ))}
        </div>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Behala · Kolkata</p>
          <h1>
            Evenings taste better <em>up on the roof.</em>
          </h1>
          <p className={s.lead}>
            Momos, creamy pasta, shawarma and thick shakes under the fairy lights. Open every evening from 5 PM in Behala.
          </p>
          <OpenBadge />
          <div className={s.ctas}>
            <a href="#menu" className={s.btnAmber}>See the menu</a>
            <a href="#visit" className={s.btnLine}>Book a table</a>
          </div>
          <ul className={s.facts}>
            <li>
              <strong>₹300</strong> for two
            </li>
            <li>
              <strong>5 PM</strong> to 9:30 PM
            </li>
            <li>
              <strong>Wi-Fi</strong> and takeaway
            </li>
          </ul>
        </div>
        <div className={s.heroArt}>
          <div className={s.frame}>
            <Img id={P.hero} alt="Rooftop tables under string lights at night" sizes="(max-width: 950px) 88vw, 40vw" eager />
          </div>
          <div className={s.tag}>
            <strong>Rooftop seats</strong>
            under the lights
          </div>
        </div>
      </section>

      <div className={s.strip}>
        <span>Fast food</span>
        <span>Chinese</span>
        <span>Lebanese</span>
        <span>Shakes</span>
      </div>

      <section id="menu" className={s.band}>
        <p className={s.kicker}>Menu</p>
        <h2>What&apos;s cooking tonight</h2>
        <p className={s.sub}>Pick a section, tap + on what you like and see a rough total before you order.</p>
        <Menu />
        <p className={s.note}>Sample menu and prices for this demo. Rasona&apos;s real menu goes here.</p>
      </section>

      <section id="evenings" className={`${s.band} ${s.dusk}`}>
        <p className={s.kicker}>Evenings</p>
        <h2>Made for the hours after sunset</h2>
        <div className={s.evenings}>
          {evenings.map((e) => (
            <article key={e.title}>
              <span className={s.icon} aria-hidden="true">{e.icon}</span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className={s.band}>
        <p className={s.kicker}>Gallery</p>
        <h2>The roof, the lights, the food</h2>
        <div className={s.gallery}>
          <Img id={P.dusk} alt="Cafe terrace with string lights at dusk" sizes="(max-width: 700px) 100vw, 50vw" />
          <Img id={P.hummus} alt="Hummus with pita bread" sizes="(max-width: 700px) 50vw, 25vw" />
          <Img id={P.chowmein} alt="Plate of chowmein with chillies" sizes="(max-width: 700px) 50vw, 25vw" />
          <Img id={P.night} alt="Friends at tables under warm lights at night" sizes="(max-width: 700px) 100vw, 50vw" />
        </div>
        <p className={s.note}>Stock photos for this demo. Rasona&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={`${s.band} ${s.dusk}`}>
        <p className={s.kicker}>Reviews</p>
        <h2>Rated 4.1 on magicpin</h2>
        <div className={s.reviews}>
          {reviews.map((r) => (
            <blockquote key={r.title}>
              <span aria-hidden="true">★★★★</span>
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
          <h2>Open every evening</h2>
          <p className={s.big}>5 PM to 9:30 PM</p>
          <p>Rooftop seating, Wi-Fi and takeaway. Call or WhatsApp to keep a table.</p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnAmber}>WhatsApp the cafe</a>
            <a href="#visit" className={s.btnLine}>Call</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>Behala, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span>
          <strong>Rasona Rooftop Cafe</strong> · Behala, Kolkata
        </span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <nav className={s.bar}>
        <a href="#menu">Menu</a>
        <a href="#visit">Call</a>
        <a href="#visit" className={s.barHot}>Book</a>
      </nav>
    </div>
  );
}
