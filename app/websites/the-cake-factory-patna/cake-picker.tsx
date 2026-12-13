"use client";

import { useState } from "react";
import s from "./cake.module.css";
import { P, photo, srcSet } from "./photos";

type Cake = { name: string; note: string; price: number; weight: string; id: string; alt: string };
type Occasion = { key: string; label: string; emoji: string; hint: string; cakes: Cake[] };

const C = {
  blackForest: { name: "Black forest", note: "Cherries, cream and chocolate flakes", price: 495, weight: "500 g", id: P.blackForest, alt: "Black forest cake with cherries on top" },
  pineapple: { name: "Pineapple delight", note: "Soft sponge, fresh cream, pineapple bits", price: 495, weight: "500 g", id: P.pineapple, alt: "Pineapple cream cake with yellow piping" },
  redVelvet: { name: "Red velvet", note: "Cream cheese layers, red crumb coat", price: 550, weight: "500 g", id: P.redVelvet, alt: "Red velvet layer cake with a slice cut out" },
  unicorn: { name: "Rainbow unicorn", note: "Theme cake with candles and toppers", price: 950, weight: "1 kg", id: P.unicorn, alt: "Rainbow unicorn birthday cake with candles" },
  gems: { name: "Chocolate gems", note: "Rich chocolate glaze with colour buttons", price: 520, weight: "500 g", id: P.gems, alt: "Chocolate cake with colourful sweets and candles" },
  mango: { name: "Mango cream", note: "Mango glaze with a gold edge", price: 520, weight: "500 g", id: P.mango, alt: "Cream cake with mango glaze on a gold board" },
};

const occasions: Occasion[] = [
  { key: "birthday", label: "Birthday", emoji: "🎂", hint: "Happy Birthday Riya", cakes: [C.blackForest, C.gems, C.redVelvet] },
  { key: "kids", label: "Kids party", emoji: "🦄", hint: "Happy 5th Aarav", cakes: [C.unicorn, C.gems, C.pineapple] },
  { key: "anniversary", label: "Anniversary", emoji: "💞", hint: "Happy Anniversary", cakes: [C.redVelvet, C.mango, C.blackForest] },
  { key: "festive", label: "Puja & festivals", emoji: "🪔", hint: "Shubh Deepawali", cakes: [C.pineapple, C.mango, C.blackForest] },
];

export default function CakePicker() {
  const [occ, setOcc] = useState(occasions[0]);
  const [pick, setPick] = useState(0);
  const [msg, setMsg] = useState("");
  const [eggless, setEggless] = useState(true);
  const cake = occ.cakes[Math.min(pick, occ.cakes.length - 1)];
  const text = msg.trim() || occ.hint;

  return (
    <div className={s.picker}>
      <div className={s.occasions} role="tablist" aria-label="Pick an occasion">
        {occasions.map((o) => (
          <button
            key={o.key}
            role="tab"
            aria-selected={o.key === occ.key}
            className={o.key === occ.key ? s.occOn : s.occ}
            onClick={() => {
              setOcc(o);
              setPick(0);
            }}
          >
            <span aria-hidden="true">{o.emoji}</span> {o.label}
          </button>
        ))}
      </div>

      <div className={s.pickBody}>
        <div className={s.preview}>
          <img
            key={cake.id}
            src={photo(cake.id, 1000)}
            srcSet={srcSet(cake.id)}
            sizes="(min-width: 950px) 45vw, 92vw"
            alt={cake.alt}
            loading="lazy"
            decoding="async"
          />
          <div className={s.plaque} aria-live="polite">
            <span>{text}</span>
          </div>
          <span className={s.tag}>{eggless ? "Eggless" : "With egg"} · {cake.weight}</span>
        </div>

        <div className={s.pickSide}>
          <ul className={s.cakeList}>
            {occ.cakes.map((c, i) => (
              <li key={c.name}>
                <button className={i === pick ? s.cakeOn : s.cake} onClick={() => setPick(i)} aria-pressed={i === pick}>
                  <img src={photo(c.id, 200)} alt="" loading="lazy" decoding="async" />
                  <span className={s.cakeText}>
                    <strong>{c.name}</strong>
                    <small>{c.note}</small>
                  </span>
                  <span className={s.cakePrice}>₹{c.price}</span>
                </button>
              </li>
            ))}
          </ul>

          <label className={s.msgLabel}>
            Message on the cake
            <input
              value={msg}
              maxLength={28}
              placeholder={occ.hint}
              onChange={(e) => setMsg(e.target.value)}
            />
          </label>

          <div className={s.switchRow}>
            <span>Eggless</span>
            <button
              className={eggless ? s.switchOn : s.switch}
              onClick={() => setEggless(!eggless)}
              role="switch"
              aria-checked={eggless}
              aria-label="Eggless"
            >
              <span />
            </button>
          </div>

          <div className={s.summary}>
            <p>
              <strong>{cake.name}</strong>, {cake.weight}, {eggless ? "eggless" : "with egg"}
              <br />
              &ldquo;{text}&rdquo;
            </p>
            <span className={s.sumPrice}>₹{cake.price}</span>
          </div>
          <a href="#visit" className={s.btnCherry}>Order this on WhatsApp</a>
        </div>
      </div>
    </div>
  );
}
