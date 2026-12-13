import type { CSSProperties, ReactNode } from "react";
import s from "./kit.module.css";
import MenuTray from "./MenuTray";
import OpenBadge from "./OpenBadge";
import PlanPicker from "./PlanPicker";
import { photo, srcSet } from "./photo";
import type { DemoConfig, Photo } from "./types";

function Pic({ p, w = 900, sizes, eager }: { p: Photo; w?: number; sizes: string; eager?: boolean }) {
  return (
    <img
      src={photo(p.id, w)}
      srcSet={srcSet(p.id)}
      sizes={sizes}
      alt={p.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** Words wrapped in *stars* get the highlight colour. */
function Hl({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i): ReactNode =>
        p.startsWith("*") && p.endsWith("*") ? (
          <em key={i} className={s.hl}>
            {p.slice(1, -1)}
          </em>
        ) : (
          p
        ),
      )}
    </>
  );
}

export default function LocalDemo({ config: c }: { config: DemoConfig }) {
  const t = c.theme;
  const vars = {
    "--bg": t.bg,
    "--surface": t.surface,
    "--ink": t.ink,
    "--muted": t.muted,
    "--line": t.line,
    "--accent": t.accent,
    "--accent-ink": t.accentInk,
    "--accent2": t.accent2,
    "--band": t.band,
    "--band-ink": t.bandInk,
    "--display": t.display,
    "--body": t.body,
    "--radius": t.radius,
  } as CSSProperties;

  const isMenu = c.interactive.kind === "menu";
  const vb = c.visit.buttons ?? ["Call", "WhatsApp", "Directions"];
  const inter = c.interactive;

  const heroText = (
    <div>
      {c.hero.sticker && c.heroStyle === "full" && <span className={s.sticker}>{c.hero.sticker}</span>}
      <OpenBadge
        open={c.visit.open}
        close={c.visit.close}
        closedDay={c.visit.closedDay}
        fallback={c.visit.hours}
        tz={c.timeZone}
      />
      <p className={s.kicker}>{c.hero.kicker}</p>
      <h1 className={`${s.display} ${s.heroTitle}`}>
        <Hl text={c.hero.title} />
      </h1>
      <p className={s.heroLead}>{c.hero.lead}</p>
      <div className={s.heroBtns}>
        <a href={isMenu ? "#menu" : "#plans"} className={`${s.btn} ${s.btnMain}`}>
          {c.hero.primary}
        </a>
        <a href="#visit" className={`${s.btn} ${s.btnGhost}`}>
          {c.hero.secondary}
        </a>
      </div>
    </div>
  );

  return (
    <div className={`${s.page} ${t.loud ? s.loud : ""}`} style={vars}>
      <link rel="stylesheet" href={t.fontsHref} precedence="default" />

      <div className={s.demoBar}>
        Demo by Ravi Kumar · sample content · not the official {c.name} website
      </div>

      <header className={s.nav}>
        <div className={`${s.wrap} ${s.navIn}`}>
          <a href="#top" className={s.logo}>
            <Hl text={c.logo} />
          </a>
          <nav className={s.links} aria-label="Sections">
            <a href="#about">About</a>
            <a href={isMenu ? "#menu" : "#plans"}>{inter.kind === "menu" ? (inter.navLabel ?? "Menu") : "Plans"}</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#visit" className={`${s.btn} ${s.btnMain} ${s.btnSmall}`}>
            {c.bar[2]}
          </a>
        </div>
      </header>

      <main id="top">
        {c.heroStyle === "split" ? (
          <section className={s.heroSplit}>
            <div className={`${s.wrap} ${s.heroIn}`}>
              {heroText}
              <div className={s.heroPic}>
                <Pic p={c.hero.photo} w={1200} sizes="(max-width: 950px) 92vw, 45vw" eager />
                {c.hero.sticker && <span className={s.sticker}>{c.hero.sticker}</span>}
              </div>
            </div>
          </section>
        ) : (
          <section className={s.heroFull}>
            <Pic p={c.hero.photo} w={1800} sizes="100vw" eager />
            <div className={`${s.wrap} ${s.heroIn}`}>{heroText}</div>
          </section>
        )}

        <div className={s.wrap}>
          <div className={s.facts}>
            {c.facts.map((f) => (
              <div key={f.small}>
                <strong>{f.big}</strong>
                <span>{f.small}</span>
              </div>
            ))}
          </div>
        </div>

        <section id="about" className={s.section}>
          <div className={`${s.wrap} ${s.about}`}>
            <Pic p={c.about.photo} sizes="(max-width: 950px) 92vw, 42vw" />
            <div>
              <p className={s.kicker}>{c.about.kicker}</p>
              <h2 className={`${s.display} ${s.h2}`}>
                <Hl text={c.about.title} />
              </h2>
              <p>{c.about.text}</p>
              <ul className={s.points}>
                {c.about.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className={s.strip} aria-hidden="true">
          <div className={s.stripRun}>
            {[...c.strip, ...c.strip, ...c.strip, ...c.strip].map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>
        </div>

        <section className={s.section}>
          <div className={s.wrap}>
            <p className={s.kicker}>{c.features.kicker}</p>
            <h2 className={`${s.display} ${s.h2}`}>
              <Hl text={c.features.title} />
            </h2>
            <div className={s.cards}>
              {c.features.cards.map((card) => (
                <article key={card.title} className={s.card}>
                  <Pic p={card.photo} w={700} sizes="(max-width: 950px) 92vw, 30vw" />
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id={isMenu ? "menu" : "plans"} className={`${s.section} ${s.band}`}>
          <div className={s.wrap}>
            <p className={s.kicker}>{inter.kicker}</p>
            <h2 className={`${s.display} ${s.h2}`}>
              <Hl text={inter.title} />
            </h2>
            <p className={s.lead}>{inter.lead}</p>
            {inter.kind === "menu" ? <MenuTray menu={inter} currency={c.currency} /> : <PlanPicker plans={inter} />}
            {inter.kind === "plans" && (
              <div className={s.plans}>
                {inter.plans.map((p) => (
                  <div key={p.name} className={`${s.plan} ${p.best ? s.planBest : ""}`}>
                    {p.best && <span className={s.planTag}>Most picked</span>}
                    <h3>{p.name}</h3>
                    <p className={s.planPrice}>
                      {p.price} <small>{p.per}</small>
                    </p>
                    <ul>
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            <p className={s.foot}>{inter.footnote}</p>
          </div>
        </section>

        <section id="gallery" className={s.section}>
          <div className={s.wrap}>
            <p className={s.kicker}>{c.gallery.kicker}</p>
            <h2 className={`${s.display} ${s.h2}`}>
              <Hl text={c.gallery.title} />
            </h2>
            <div className={s.gallery}>
              {c.gallery.photos.map((p, i) => (
                <Pic
                  key={p.id}
                  p={p}
                  w={i === 0 ? 1100 : 600}
                  sizes={i === 0 ? "(max-width: 950px) 92vw, 46vw" : "(max-width: 950px) 46vw, 23vw"}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className={s.section} style={{ paddingTop: 0 }}>
          <div className={s.wrap}>
            <p className={s.kicker}>What people say</p>
            <h2 className={`${s.display} ${s.h2}`}>
              <Hl text={c.reviews.title} />
            </h2>
            <div className={s.themes}>
              {c.reviews.themes.map((r) => (
                <div key={r.title} className={s.theme}>
                  <div className={s.stars} aria-hidden="true">
                    ★★★★★
                  </div>
                  <strong>{r.title}</strong>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
            <p className={s.sample}>
              {c.reviews.note ??
                "Sample: themes taken from public reviews and written in our own words. Real reviews go here."}
            </p>
          </div>
        </section>

        <section id="visit" className={`${s.section} ${s.band}`}>
          <div className={`${s.wrap} ${s.visit}`}>
            <div>
              <p className={s.kicker}>Visit</p>
              <h2 className={`${s.display} ${s.h2}`}>
                <Hl text={c.visit.title} />
              </h2>
              <p className={s.lead}>{c.visit.note}</p>
            </div>
            <div className={s.visitCard}>
              <OpenBadge
                open={c.visit.open}
                close={c.visit.close}
                closedDay={c.visit.closedDay}
                fallback={c.visit.hours}
                tz={c.timeZone}
              />
              <div className={s.visitRow}>
                <span>Hours</span>
                <strong>{c.visit.hours}</strong>
              </div>
              <div className={s.visitRow}>
                <span>Address</span>
                <strong>{c.visit.address}</strong>
              </div>
              <div className={s.visitBtns}>
                <a href="#visit" className={`${s.btn} ${s.btnMain}`}>
                  {vb[0]}
                </a>
                <a href="#visit" className={`${s.btn} ${s.btnGhost}`}>
                  {vb[1]}
                </a>
                <a href="#visit" className={`${s.btn} ${s.btnGhost}`}>
                  {vb[2]}
                </a>
              </div>
              <p className={s.sample}>
                {c.visit.buttons
                  ? "In this demo the buttons are placeholders. On the live site they open booking, email and Maps."
                  : "In this demo the buttons are placeholders. On the live site they call, open WhatsApp and open Maps."}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <span>
            © {c.name}, {c.area}
          </span>
          <span>Sample website made by Ravi Kumar. Photos are free stock images until real ones are added.</span>
        </div>
      </footer>

      <nav className={s.mBar} aria-label="Quick actions">
        <a href="#visit">{c.bar[0]}</a>
        <a href={isMenu ? "#menu" : "#plans"}>{c.bar[1]}</a>
        <a href="#visit">{c.bar[2]}</a>
      </nav>
    </div>
  );
}
