import type { Metadata } from "next";
import s from "./roys.module.css";

export const metadata: Metadata = { title: "Roy's Core Fit · Gym in Behala, Kolkata (demo)" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;600;800&display=swap";

// Free stock photos from Unsplash (Unsplash License). Roy's own photos replace these.
const photo = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

function Img({ id, alt, sizes, className }: { id: string; alt: string; sizes: string; className?: string }) {
  return (
    <img
      className={className}
      src={photo(id, 1200)}
      srcSet={[480, 800, 1200, 1800].map((w) => `${photo(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

const P = {
  hero: "1517836357463-d25dfeac3438",
  floor: "1571902943202-507ec2618e8f",
  dumbbells: "1576678927484-cc907957088c",
  rope: "1548690312-e3b507d8c110",
  barbell: "1574680096145-d05b474e2155",
  plate: "1549476464-37392f717541",
  room: "1534438327276-14e5300c3a48",
  industrial: "1623874514711-0f321325f318",
  mono: "1526506118085-60ce8714f8c5",
};

const programs = [
  { title: "Strength", text: "Free weights, racks and benches for every level.", id: P.barbell },
  { title: "Cardio", text: "Treadmills, bikes and conditioning work.", id: P.floor },
  { title: "Personal training", text: "A plan made for your body and your goal.", id: P.rope },
  { title: "One-to-one coaching", text: "A coach who checks your form, every set.", id: P.plate },
];

const plans = [
  { name: "Monthly", price: "₹1,200", per: "/month", items: ["Full gym floor", "Cardio and strength", "Trainer guidance"] },
  {
    name: "Quarterly",
    price: "₹3,300",
    per: "/3 months",
    items: ["Everything in Monthly", "Diet tips", "Progress check every month"],
    hot: true,
  },
  { name: "Personal training", price: "On request", per: "", items: ["One-to-one coach", "Plan made for you", "Flexible slot"] },
];

const gallery = [
  { id: P.room, alt: "Woman standing among gym equipment", big: true },
  { id: P.dumbbells, alt: "Row of dumbbells on a rack" },
  { id: P.industrial, alt: "Weight benches in a spacious gym" },
  { id: P.mono, alt: "Man training hard in black and white" },
  { id: P.floor, alt: "Gym floor with machines", big: true },
];

const reviews = [
  { title: "Clean and spacious", text: "Members mention a well kept, roomy floor." },
  { title: "Good coaching", text: "One-to-one attention comes up again and again." },
  { title: "For all ages", text: "Teens and adults both train here." },
];

export default function RoysCoreFit() {
  return (
    <div className={s.page}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <div className={s.demo}>Demo by Ravi Kumar · sample content · not the official Roy&apos;s Core Fit website</div>

      <header className={s.nav}>
        <a href="#top" className={s.logo}>
          ROY&apos;S <span>CORE FIT</span>
        </a>
        <nav className={s.links}>
          <a href="#programs">Programs</a>
          <a href="#plans">Plans</a>
          <a href="#reviews">Reviews</a>
          <a href="#visit">Visit</a>
        </nav>
        <a href="#trial" className={s.navCta}>Free trial</a>
      </header>

      <section id="top" className={s.hero}>
        <img
          className={s.heroImg}
          src={photo(P.hero, 1600)}
          srcSet={[640, 1000, 1600, 2400].map((w) => `${photo(P.hero, w)} ${w}w`).join(", ")}
          sizes="100vw"
          alt="Athlete gripping a loaded barbell"
          fetchPriority="high"
        />
        <div className={s.heroInner}>
          <p className={s.eyebrow}>Behala · Kolkata</p>
          <h1>
            Stronger<br />
            <em>every week.</em>
          </h1>
          <p className={s.heroLead}>
            A clean, spacious neighbourhood gym near Behala Chowrasta, with strength, cardio and one-to-one coaching.
          </p>
          <div className={s.ctas}>
            <a href="#trial" className={s.btnPrimary}>Book a free trial</a>
            <a href="#visit" className={s.btnGhost}>WhatsApp us</a>
          </div>
          <dl className={s.stats}>
            <div><dt>5.0★</dt><dd>Average rating</dd></div>
            <div><dt>126</dt><dd>Public reviews</dd></div>
            <div><dt>1:1</dt><dd>Coaching</dd></div>
          </dl>
        </div>
      </section>

      <div className={s.marquee} aria-hidden="true">
        <div className={s.track}>
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              STRENGTH <b>✦</b> CARDIO <b>✦</b> PERSONAL TRAINING <b>✦</b> ONE-TO-ONE <b>✦</b> FREE TRIAL <b>✦</b> BEHALA <b>✦</b>{" "}
            </span>
          ))}
        </div>
      </div>

      <section className={`${s.band} ${s.about}`}>
        <div className={s.aboutText}>
          <p className={s.kicker}>Why Roy&apos;s</p>
          <h2>Train with a coach who knows your name</h2>
          <p>
            Roy&apos;s Core Fit is a neighbourhood gym where you&apos;re not just a membership number. The floor is
            spacious and kept clean, the equipment covers strength and cardio, and a coach is there to guide every
            session.
          </p>
          <ul className={s.ticks}>
            <li>Spacious, clean training floor</li>
            <li>Strength and cardio equipment</li>
            <li>Personal and one-to-one coaching</li>
            <li>Free trial before you join</li>
          </ul>
        </div>
        <div className={s.aboutPics}>
          <Img id={P.dumbbells} alt="Dumbbells lined up on a rack" sizes="(max-width: 800px) 50vw, 25vw" className={s.picA} />
          <Img id={P.rope} alt="Woman training with battle ropes" sizes="(max-width: 800px) 50vw, 25vw" className={s.picB} />
        </div>
      </section>

      <section id="programs" className={`${s.band} ${s.dark}`}>
        <p className={s.kicker}>Programs</p>
        <h2>Pick your way to train</h2>
        <div className={s.programs}>
          {programs.map((p) => (
            <article key={p.title} className={s.program}>
              <Img id={p.id} alt="" sizes="(max-width: 800px) 100vw, 25vw" />
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="plans" className={s.band}>
        <p className={s.kicker}>Membership</p>
        <h2>Simple plans, no surprises</h2>
        <div className={s.plans}>
          {plans.map((p) => (
            <div key={p.name} className={`${s.plan} ${p.hot ? s.hot : ""}`}>
              {p.hot && <span className={s.badge}>Most popular</span>}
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
              <a href="#trial" className={p.hot ? s.btnPrimary : s.btnDark}>Start with a free trial</a>
            </div>
          ))}
        </div>
        <p className={s.note}>Sample fees for this demo. Roy&apos;s real plans and fees go here.</p>
      </section>

      <section id="trial" className={s.trial}>
        <Img id={P.industrial} alt="" sizes="100vw" className={s.trialImg} />
        <div className={s.trialInner}>
          <h2>Your first session is on us</h2>
          <p>Come in for a trial workout, meet the coach and see the floor before you join.</p>
          <a href="#visit" className={s.btnPrimary}>Book on WhatsApp</a>
        </div>
      </section>

      <section className={`${s.band} ${s.dark}`}>
        <p className={s.kicker}>Inside the gym</p>
        <h2>Room to move, gear to lift</h2>
        <div className={s.gallery}>
          {gallery.map((g) => (
            <Img
              key={g.id}
              id={g.id}
              alt={g.alt}
              sizes="(max-width: 800px) 50vw, 33vw"
              className={g.big ? s.big : undefined}
            />
          ))}
        </div>
        <p className={s.note}>Stock photos for this demo. Roy&apos;s own photos go here.</p>
      </section>

      <section id="reviews" className={s.band}>
        <div className={s.reviewHead}>
          <div>
            <p className={s.kicker}>Reviews</p>
            <h2>Members love it here</h2>
          </div>
          <div className={s.score}>
            <strong>5.0</strong>
            <span>★★★★★</span>
            <small>126 public reviews</small>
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
          <table className={s.hours}>
            <tbody>
              <tr><td>Morning batch</td><td>Time to confirm</td></tr>
              <tr><td>Evening batch</td><td>Time to confirm</td></tr>
            </tbody>
          </table>
          <div className={s.ctas}>
            <a href="#visit" className={s.btnPrimary}>Call now</a>
            <a href="#visit" className={s.btnGhost}>WhatsApp</a>
          </div>
        </div>
        <div>
          <h2>Find us</h2>
          <p>Near Behala Chowrasta, Kolkata</p>
          <div className={s.map}>Google Maps pin goes here</div>
        </div>
      </section>

      <footer className={s.footer}>
        <span><b>Roy&apos;s Core Fit</b> · Behala, Kolkata</span>
        <span>Phone, WhatsApp and Instagram links go here</span>
        <span>Website by Ravi Kumar</span>
      </footer>

      <a href="#visit" className={s.fab} aria-label="WhatsApp Roy's Core Fit">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z"
          />
        </svg>
      </a>
    </div>
  );
}
