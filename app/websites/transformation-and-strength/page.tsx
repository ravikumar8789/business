import type { Metadata } from "next";
import s from "./tns.module.css";
import FloorExplorer from "./floor-explorer";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Transformation & Strength · Gym in Behala, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;600;800&display=swap";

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

const classes = [
  { name: "Strength", time: "All day", text: "Weights and bodybuilding with a trainer nearby.", id: P.rack, alt: "Barbell on a rack" },
  { name: "CrossFit", time: "7 AM · 7 PM", text: "Fast circuits with kettlebells and bodyweight moves.", id: P.kettlebell, alt: "Kettlebell workout" },
  { name: "Yoga", time: "6:30 AM", text: "Flexibility, breathing and calm in the yoga hall.", id: P.yoga, alt: "Woman holding a yoga pose" },
  { name: "Kickboxing", time: "6 PM", text: "Pads, gloves and footwork that burn serious calories.", id: P.boxing, alt: "Boxing gloves" },
  { name: "Zumba", time: "8 AM · 8 PM", text: "Dance cardio that never feels like a workout.", id: P.zumba, alt: "Group workout class" },
];

const plans = [
  { name: "Monthly", price: "₹1,200", per: "/month", items: ["Both floors", "Trainer guidance", "No admission fee"] },
  {
    name: "Quarterly",
    price: "₹3,300",
    per: "/3 months",
    items: ["Everything in Monthly", "All group classes", "Diet tips"],
    hot: true,
  },
  { name: "Yearly", price: "₹11,000", per: "/year", items: ["Everything in Quarterly", "Progress check every month", "Best value"] },
];

const reviews = [
  { title: "Clean and spacious", text: "Members like the clean, well kept floors with plenty of equipment." },
  { title: "Polite trainers", text: "Reviewers say the trainers are helpful and the vibe is positive." },
  { title: "Good for everyone", text: "People say it suits both beginners and experienced lifters." },
];

export default function TransformationStrength() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Transformation &amp; Strength website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            <span className={s.mark}>T&amp;S</span>
            <span>
              Transformation <small>&amp; Strength</small>
            </span>
          </a>
          <nav className={s.links}>
            <a href="#floors">Floors</a>
            <a href="#classes">Classes</a>
            <a href="#plans">Plans</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#trial" className={s.navCta}>Free trial</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>Buroshibtalla, Behala · Kolkata</p>
          <h1>
            Transform your body. <em>Build real strength.</em>
          </h1>
          <p className={s.lead}>
            Two floors of training, a functional zone, a yoga hall and an open terrace. Polite trainers help
            beginners and serious lifters alike.
          </p>
          <div className={s.ctas}>
            <a href="#trial" className={s.btnVolt}>Book a free trial</a>
            <a href="#visit" className={s.btnDark}>WhatsApp us</a>
          </div>
          <dl className={s.stats}>
            <div><dt>4.7★</dt><dd>139 public reviews</dd></div>
            <div><dt>2</dt><dd>Floors plus terrace</dd></div>
            <div><dt>6 AM</dt><dd>Open till 11 PM</dd></div>
          </dl>
        </div>
        <div className={s.heroArt}>
          <Img id={P.hero} alt="Gym with rows of dumbbells and machines" sizes="(max-width: 900px) 100vw, 50vw" className={s.heroImg} eager />
          <div className={s.badge}>
            <strong>No</strong>
            <span>admission fee</span>
          </div>
          <Img id={P.trainer} alt="Trainer helping a member" sizes="200px" className={s.heroSmall} />
        </div>
      </section>

      <div className={s.ticker} aria-hidden="true">
        <div>
          <span>Strength</span><span>CrossFit</span><span>Yoga</span><span>Kickboxing</span><span>Zumba</span><span>Terrace workouts</span>
          <span>Strength</span><span>CrossFit</span><span>Yoga</span><span>Kickboxing</span><span>Zumba</span><span>Terrace workouts</span>
        </div>
      </div>

      <section id="floors" className={s.band}>
        <p className={s.kicker}>Take the tour</p>
        <h2>Pick a floor</h2>
        <p className={s.sub}>Tap through the gym before you visit.</p>
        <FloorExplorer />
        <p className={s.note}>Floor layout is a sample for this demo.</p>
      </section>

      <section id="classes" className={`${s.band} ${s.ink}`}>
        <p className={s.kicker}>Classes</p>
        <h2>Five ways to train</h2>
        <div className={s.classes}>
          {classes.map((c) => (
            <article key={c.name} className={s.classCard}>
              <Img id={c.id} alt={c.alt} sizes="(max-width: 700px) 80vw, 25vw" />
              <div>
                <span className={s.time}>{c.time}</span>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className={s.noteLight}>Class timings are samples. The real schedule goes here.</p>
      </section>

      <section id="plans" className={s.band}>
        <p className={s.kicker}>Membership</p>
        <h2>Simple plans</h2>
        <div className={s.plans}>
          {plans.map((p) => (
            <div key={p.name} className={p.hot ? `${s.plan} ${s.hot}` : s.plan}>
              {p.hot && <span className={s.tag}>Most popular</span>}
              <h3>{p.name}</h3>
              <p className={s.price}>
                {p.price}
                <small>{p.per}</small>
              </p>
              <ul>
                {p.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <a href="#trial" className={p.hot ? s.btnVolt : s.btnDark}>Start free</a>
            </div>
          ))}
        </div>
        <p className={s.note}>Sample fees for this demo. Real plans and fees go here.</p>
      </section>

      <section id="trial" className={s.trial}>
        <div>
          <p className={s.kicker}>Day one</p>
          <h2>Your first session is on us</h2>
          <p>Walk in, meet a trainer, try both floors and the terrace. Decide after.</p>
        </div>
        <a href="#visit" className={s.btnVolt}>Book on WhatsApp</a>
      </section>

      <section className={s.band}>
        <p className={s.kicker}>Reviews</p>
        <h2>Members say</h2>
        <div className={s.reviewTop}>
          <strong>4.7</strong>
          <span>★★★★★</span>
          <span>139 public reviews</span>
        </div>
        <div className={s.reviews}>
          {reviews.map((r) => (
            <blockquote key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </blockquote>
          ))}
        </div>
        <p className={s.note}>Themes summed up from public reviews. Real quotes go here with the owner&apos;s OK.</p>
        <p className={s.note}>Stock photos for this demo. The gym&apos;s own photos go here.</p>
      </section>

      <section id="visit" className={`${s.band} ${s.visit}`}>
        <div>
          <p className={s.kicker}>Visit</p>
          <h2>Timings</h2>
          <table className={s.hours}>
            <tbody>
              <tr><th>Monday to Saturday</th><td>6 AM to 11 PM</td></tr>
              <tr><th>Sunday</th><td>6 AM to 12 noon</td></tr>
            </tbody>
          </table>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnVolt}>Call now</a>
            <a href="#visit" className={s.btnDark}>WhatsApp</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>SN Roy Road, Buroshibtalla, Behala, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span><strong>Transformation &amp; Strength</strong> · Behala, Kolkata</span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <nav className={s.bar}>
        <a href="#visit">Call</a>
        <a href="#visit">WhatsApp</a>
        <a href="#trial" className={s.barHot}>Free trial</a>
      </nav>
    </div>
  );
}
