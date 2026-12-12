import type { Metadata } from "next";
import s from "./pushpa.module.css";

export const metadata: Metadata = { title: "Pushpa Fitness Centre · Gym in Thakurpukur, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:wght@400;500;700&display=swap";

// Free stock photos from Unsplash (Unsplash License). The gym's own photos replace these.
const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

function Img({
  id,
  alt,
  sizes,
  className,
  eager,
}: {
  id: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      className={className}
      src={photo(id, 1200)}
      srcSet={[480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

const P = {
  coach: "1571019614242-c5c5dee9f50b",
  spot: "1534258936925-c58bed479fcb",
  group: "1517130038641-a774d04afb3c",
  women: "1518310383802-640c2de311b2",
  jumps: "1536922246289-88c42f957773",
  pulldown: "1571731956672-f2b94d7dd0cb",
  lift: "1541534741688-6078c6bfb5c5",
  fist: "1519311965067-36d3e5f33d39",
  coachMan: "1758875568932-0eefd3e60090",
  coachWoman: "1595078475328-1ab05d0a6a0e",
  coachPt: "1704223523303-a5ed14561b1f",
};

const steps = [
  { n: "01", title: "Come in for a free workout", text: "Pick a morning or evening slot and train on the floor.", id: P.jumps },
  { n: "02", title: "Quick fitness check", text: "A trainer checks where you are and what you want.", id: P.coach },
  { n: "03", title: "Pick a plan that suits you", text: "Monthly, quarterly or one-to-one. No pressure.", id: P.fist },
];

const trainers = [
  { role: "Strength coach", id: P.coachMan },
  { role: "Beginners and weight loss", id: P.coachWoman },
  { role: "Personal training", id: P.coachPt },
];

const plans = [
  { name: "Monthly", price: "₹1,000", per: "per month", items: ["Full gym floor", "Trainer guidance", "Morning or evening batch"] },
  {
    name: "Quarterly",
    price: "₹2,700",
    per: "for 3 months",
    items: ["Everything in Monthly", "Your own workout plan", "Monthly check-in"],
    hot: true,
  },
  { name: "Personal training", price: "On request", per: "", items: ["One-to-one trainer", "Goal-based plan", "Your chosen slot"] },
];

const gallery = [
  { id: P.group, label: "Group workouts" },
  { id: P.pulldown, label: "Machines" },
  { id: P.women, label: "Dumbbell training" },
  { id: P.lift, label: "Weights area" },
  { id: P.spot, label: "Trainer at work" },
];

const reviews = [
  { title: "Supportive trainers", text: "The most common praise. Trainers push you and look after you." },
  { title: "Well kept equipment", text: "Members say the machines are clean and maintained." },
  { title: "Great for beginners", text: "A motivating place for first-timers and regular lifters alike." },
];

export default function PushpaFitness() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.top}>
      <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Pushpa Fitness Centre website</div>

      <header className={s.nav}>
        <a href="#top" className={s.logo}>
          <span className={s.flower} aria-hidden="true">✿</span> Pushpa <b>Fitness</b>
        </a>
        <nav className={s.links}>
          <a href="#first-visit">First visit</a>
          <a href="#plans">Plans</a>
          <a href="#timings">Timings</a>
          <a href="#visit">Visit</a>
        </nav>
        <a href="#visit" className={s.navCta}>Call now</a>
      </header>
      </div>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.pill}>
            <b>4.9 ★</b> from 154 public reviews
          </p>
          <h1>
            Fitness that feels like <span>family.</span>
          </h1>
          <p className={s.lead}>
            A friendly neighbourhood gym in Thakurpukur, with trainers who push you, support you and remember your
            goals.
          </p>
          <div className={s.ctas}>
            <a href="#first-visit" className={s.btnPrimary}>Book a free first workout</a>
            <a href="#visit" className={s.btnLine}>WhatsApp us</a>
          </div>
          <ul className={s.chips}>
            <li>Beginners welcome</li>
            <li>Morning and evening batches</li>
            <li>Budget friendly</li>
          </ul>
        </div>
        <div className={s.heroArt}>
          <Img id={P.coach} alt="Trainer helping a member with an exercise" sizes="(min-width: 900px) 46vw, 92vw" className={s.arch} eager />
          <Img id={P.women} alt="Women training together with dumbbells" sizes="(min-width: 900px) 16vw, 34vw" className={s.circle} />
          <div className={s.floatCard}>
            <strong>Trainer on the floor</strong>
            <span>in every batch</span>
          </div>
        </div>
      </section>

      <section className={s.strip}>
        <div><strong>4.9★</strong><span>Average rating</span></div>
        <div><strong>154</strong><span>Public reviews</span></div>
        <div><strong>2</strong><span>Batches a day</span></div>
        <div><strong>₹0</strong><span>First workout</span></div>
      </section>

      <section id="first-visit" className={s.band}>
        <p className={s.kicker}>Your first visit</p>
        <h2>Three easy steps to get started</h2>
        <div className={s.steps}>
          {steps.map((st) => (
            <article key={st.n} className={s.step}>
              <Img id={st.id} alt="" sizes="(min-width: 900px) 30vw, 92vw" className={s.stepImg} />
              <div className={s.stepBody}>
                <span className={s.stepNum}>{st.n}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.band} ${s.about}`}>
        <div className={s.aboutPhoto}>
          <Img id={P.spot} alt="Trainer spotting a member on the gym floor" sizes="(min-width: 900px) 44vw, 92vw" />
        </div>
        <div>
          <p className={s.kicker}>Why Pushpa</p>
          <h2>Supportive trainers, for beginners and regulars</h2>
          <p>
            Pushpa Fitness Centre is a neighbourhood gym in Thakurpukur. Members talk about trainers who push and
            support them, equipment that is well looked after, and timings that suit work and college.
          </p>
          <ul className={s.ticks}>
            <li>Modern, well kept equipment</li>
            <li>One-to-one guidance when you need it</li>
            <li>A friendly place to start from zero</li>
          </ul>
        </div>
      </section>

      <section className={`${s.band} ${s.soft}`}>
        <p className={s.kicker}>Our trainers</p>
        <h2>The people in your corner</h2>
        <div className={s.trainers}>
          {trainers.map((t, i) => (
            <article key={t.role} className={s.trainer}>
              <Img id={t.id} alt="" sizes="(min-width: 900px) 30vw, 80vw" />
              <div>
                <h3>Trainer {i + 1}</h3>
                <p>{t.role}</p>
              </div>
            </article>
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. The gym&apos;s own trainers, names and photos go here.</p>
      </section>

      <section id="plans" className={s.band}>
        <p className={s.kicker}>Membership</p>
        <h2>Plans that fit your pocket</h2>
        <div className={s.plans}>
          {plans.map((p) => (
            <div key={p.name} className={p.hot ? `${s.plan} ${s.hot}` : s.plan}>
              {p.hot && <span className={s.badge}>Best value</span>}
              <h3>{p.name}</h3>
              <p className={s.amt}>
                {p.price} <small>{p.per}</small>
              </p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <a href="#visit" className={p.hot ? s.btnLight : s.btnPrimary}>Join after a free workout</a>
            </div>
          ))}
        </div>
        <p className={s.note}>Sample fees for this demo. The gym&apos;s real plans and fees go here.</p>
      </section>

      <section id="timings" className={`${s.band} ${s.dark}`}>
        <p className={s.kicker}>Batch timings</p>
        <h2>Train before work or after college</h2>
        <div className={s.batches}>
          <div className={s.batch}>
            <span className={s.sun} aria-hidden="true">☀</span>
            <h3>Morning</h3>
            <p className={s.time}>6 to 11 AM</p>
            <p>Monday to Saturday</p>
          </div>
          <div className={s.batch}>
            <span className={s.sun} aria-hidden="true">☾</span>
            <h3>Evening</h3>
            <p className={s.time}>4 to 10 PM</p>
            <p>Monday to Friday · Saturday till 9:30 PM</p>
          </div>
        </div>
        <p className={s.closed}>Closed on Sunday</p>
      </section>

      <section className={s.band}>
        <p className={s.kicker}>Inside the gym</p>
        <h2>Take a look around</h2>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <figure key={g.label} className={s.shot}>
              <Img id={g.id} alt={g.label} sizes="(min-width: 900px) 24vw, 70vw" />
              <figcaption>{g.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. The gym&apos;s own photos go here.</p>
      </section>

      <section className={`${s.band} ${s.soft}`}>
        <div className={s.revHead}>
          <div>
            <p className={s.kicker}>Reviews</p>
            <h2>What members say</h2>
          </div>
          <div className={s.score}>
            <strong>4.9</strong>
            <span>★★★★★</span>
            <small>154 public reviews</small>
          </div>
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

      <section className={s.offer}>
        <Img id={P.group} alt="" sizes="100vw" className={s.offerImg} />
        <div className={s.offerInner}>
          <h2>Start this month</h2>
          <p>Visit for a free first workout and a quick fitness check with a trainer.</p>
          <a href="#visit" className={s.btnLight}>Book your free workout</a>
        </div>
      </section>

      <section id="visit" className={`${s.band} ${s.visit}`}>
        <div>
          <p className={s.kicker}>Visit</p>
          <h2>Find us in Thakurpukur</h2>
          <p>Das Para area, Thakurpukur, Kolkata</p>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnPrimary}>Call now</a>
            <a href="#visit" className={s.btnLine}>WhatsApp</a>
          </div>
        </div>
        <div className={s.map}>Google Maps pin goes here</div>
      </section>

      <footer className={s.footer}>
        <span>✿ Pushpa Fitness Centre · Thakurpukur, Kolkata</span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <nav className={s.bottomBar} aria-label="Quick contact">
        <a href="#visit">Call</a>
        <a href="#visit">WhatsApp</a>
        <a href="#first-visit" className={s.bottomCta}>Free workout</a>
      </nav>
    </div>
  );
}
