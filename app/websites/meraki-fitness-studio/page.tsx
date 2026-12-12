import type { Metadata } from "next";
import s from "./meraki.module.css";
import GoalPlanner from "./goal-planner";
import { P, photo, srcSet } from "./photos";

export const metadata: Metadata = { title: "Meraki Fitness Studio · Gym in Behala, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&family=Plus+Jakarta+Sans:wght@400;600;800&display=swap";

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

const steps = [
  { n: "01", word: "Decide", text: "Tell us your goal on day one. A trainer listens and sets a starting point." },
  { n: "02", word: "Commit", text: "Pick your slot, six days a week. We keep you on track when motivation dips." },
  { n: "03", word: "Succeed", text: "See it in the mirror and on the bar. We check your progress every month." },
];

const training = [
  { title: "Functional training", text: "Kettlebells, ropes and bodyweight moves for everyday strength.", id: P.functional },
  { title: "Strength training", text: "Racks, plates and dumbbells, with form checked on every lift.", id: P.strength },
  { title: "HIIT", text: "Short, sharp circuits that burn fat and build stamina.", id: P.hiit },
  { title: "Trainer guidance", text: "Helpful trainers for your workout plan and diet questions.", id: P.coach },
];

const perks = ["Air conditioned floor", "Modern equipment", "Clean and hygienic", "Gender friendly", "Parking", "Wi-Fi"];

const plans = [
  { name: "Monthly", price: "₹1,500", per: "/month", items: ["Full gym floor", "Functional + strength", "Trainer guidance"] },
  {
    name: "Quarterly",
    price: "₹4,000",
    per: "/3 months",
    items: ["Everything in Monthly", "Diet guidance", "Monthly progress check"],
    hot: true,
  },
  { name: "Half-yearly", price: "₹7,500", per: "/6 months", items: ["Everything in Quarterly", "Body measurements", "Best value"] },
];

const days = [
  { d: "Mon", open: false },
  { d: "Tue", open: true },
  { d: "Wed", open: true },
  { d: "Thu", open: true },
  { d: "Fri", open: true },
  { d: "Sat", open: true },
  { d: "Sun", open: true },
];

const gallery = [
  { id: P.floor, alt: "Gym floor with machines and racks", wide: true },
  { id: P.dumbbells, alt: "Dumbbells on a rack" },
  { id: P.rope, alt: "Man training with battle ropes" },
  { id: P.kettle, alt: "Kettlebells lined up on the floor" },
  { id: P.woman, alt: "Woman doing a workout", wide: true },
];

const reviews = [
  { title: "Helpful trainers", text: "Members say the trainers guide them and actually care." },
  { title: "Clean environment", text: "The studio is often praised for being neat and hygienic." },
  { title: "Modern equipment", text: "Reviewers like the kit for functional and strength work." },
];

export default function Meraki() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
        <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Meraki Fitness Studio website</div>
        <header className={s.nav}>
          <a href="#top" className={s.logo}>
            MERAKI <small>fitness studio</small>
          </a>
          <nav className={s.links}>
            <a href="#method">Method</a>
            <a href="#training">Training</a>
            <a href="#plans">Plans</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#trial" className={s.navCta}>Free trial</a>
        </header>
      </div>

      <section id="top" className={s.hero}>
        <Img id={P.hero} alt="Dark gym floor with weights and machines" sizes="100vw" className={s.heroImg} eager />
        <div className={s.heroInner}>
          <p className={s.eyebrow}>Manton, Behala · Kolkata</p>
          <h1>
            <span>Decide.</span>
            <span>Commit.</span>
            <span className={s.copper}>Succeed.</span>
          </h1>
          <p className={s.lead}>
            A clean, air-conditioned studio for functional and strength training, with trainers who help you
            every step of the way.
          </p>
          <div className={s.ctas}>
            <a href="#trial" className={s.btnCopper}>Book a free trial</a>
            <a href="#visit" className={s.btnLine}>WhatsApp us</a>
          </div>
        </div>
        <dl className={s.stats}>
          <div><dt>5.0★</dt><dd>Average rating</dd></div>
          <div><dt>168</dt><dd>Public reviews</dd></div>
          <div><dt>6 days</dt><dd>A week, 6 AM to 11 PM</dd></div>
        </dl>
      </section>

      <section id="method" className={s.band}>
        <p className={s.kicker}>The Meraki method</p>
        <h2>Three words. One promise.</h2>
        <div className={s.steps}>
          {steps.map((x) => (
            <article key={x.n} className={s.step}>
              <span className={s.num}>{x.n}</span>
              <h3>{x.word}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="training" className={`${s.band} ${s.dark}`}>
        <p className={s.kicker}>Training</p>
        <h2>Train for real life</h2>
        <div className={s.training}>
          {training.map((t) => (
            <article key={t.title} className={s.card}>
              <Img id={t.id} alt="" sizes="(max-width: 700px) 100vw, 25vw" />
              <div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </article>
          ))}
        </div>
        <ul className={s.perks}>
          {perks.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className={s.band}>
        <div className={s.plannerHead}>
          <div>
            <p className={s.kicker}>Your first week</p>
            <h2>What&apos;s your goal?</h2>
          </div>
          <p>Tap a goal to see a sample week. Your trainer fine-tunes it when you join.</p>
        </div>
        <GoalPlanner />
      </section>

      <section id="plans" className={`${s.band} ${s.stone}`}>
        <p className={s.kicker}>Membership</p>
        <h2>Pick your commitment</h2>
        <div className={s.plans}>
          {plans.map((p) => (
            <div key={p.name} className={`${s.planCard} ${p.hot ? s.hot : ""}`}>
              {p.hot && <span className={s.badge}>Most chosen</span>}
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
              <a href="#trial" className={p.hot ? s.btnCopper : s.btnDark}>Start with a free trial</a>
            </div>
          ))}
        </div>
        <p className={s.note}>Sample fees for this demo. Meraki&apos;s real plans and fees go here.</p>
      </section>

      <section id="trial" className={s.trial}>
        <Img id={P.dark} alt="" sizes="100vw" className={s.trialImg} />
        <div className={s.trialInner}>
          <p className={s.kicker}>Step one</p>
          <h2>Your first workout is free</h2>
          <p>Come in, meet a trainer and try the floor before you decide.</p>
          <a href="#visit" className={s.btnCopper}>Book on WhatsApp</a>
        </div>
      </section>

      <section className={`${s.band} ${s.dark}`}>
        <p className={s.kicker}>Inside the studio</p>
        <h2>Built for hard work</h2>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <Img key={g.id} id={g.id} alt={g.alt} sizes="(max-width: 700px) 50vw, 33vw" className={g.wide ? s.wide : undefined} />
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. Meraki&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={s.band}>
        <div className={s.reviewHead}>
          <div>
            <p className={s.kicker}>Reviews</p>
            <h2>Members rate it 5.0</h2>
          </div>
          <div className={s.score}>
            <strong>5.0</strong>
            <span>★★★★★</span>
            <small>168 public reviews</small>
          </div>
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
      </section>

      <section id="visit" className={`${s.band} ${s.visit}`}>
        <div>
          <p className={s.kicker}>Visit</p>
          <h2>Timings</h2>
          <div className={s.days}>
            {days.map((d) => (
              <span key={d.d} className={d.open ? s.dayOpen : s.dayShut}>
                {d.d}
              </span>
            ))}
          </div>
          <p className={s.hours}>
            <strong>Tuesday to Sunday:</strong> 6 AM to 11 PM
            <br />
            <strong>Monday:</strong> closed
          </p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnCopper}>Call now</a>
            <a href="#visit" className={s.btnLineDark}>WhatsApp</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>Siddhinath Chatterjee Road, Manton, Behala, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span><b>Meraki Fitness Studio</b> · Behala, Kolkata</span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <div className={s.bar}>
        <a href="#visit">Call</a>
        <a href="#visit">WhatsApp</a>
        <a href="#trial" className={s.barHot}>Free trial</a>
      </div>
    </div>
  );
}
