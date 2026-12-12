"use client";

import { useState } from "react";
import s from "./panna.module.css";

const flavours = [
  { name: "Chocolate delight", perKg: 700 },
  { name: "Strawberry delight", perKg: 650 },
  { name: "Mango mousse", perKg: 750 },
  { name: "Black forest", perKg: 600 },
  { name: "Pineapple", perKg: 550 },
];
const sizes = [
  { label: "½ kg", kg: 0.5, serves: "4 to 6" },
  { label: "1 kg", kg: 1, serves: "8 to 10" },
  { label: "2 kg", kg: 2, serves: "16 to 20" },
];
const occasions = ["Birthday", "Anniversary", "Just because"];

export default function CakePlanner() {
  const [f, setF] = useState(0);
  const [z, setZ] = useState(1);
  const [o, setO] = useState(0);
  const [eggless, setEggless] = useState(false);
  const price = Math.round((flavours[f].perKg * sizes[z].kg + (eggless ? 60 * sizes[z].kg : 0)) / 10) * 10;

  return (
    <div className={s.planner}>
      <div className={s.plannerForm}>
        <fieldset>
          <legend>Occasion</legend>
          <div className={s.chips}>
            {occasions.map((x, i) => (
              <button key={x} type="button" aria-pressed={i === o} className={i === o ? s.chipOn : s.chip} onClick={() => setO(i)}>
                {x}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Flavour</legend>
          <div className={s.chips}>
            {flavours.map((x, i) => (
              <button key={x.name} type="button" aria-pressed={i === f} className={i === f ? s.chipOn : s.chip} onClick={() => setF(i)}>
                {x.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Size</legend>
          <div className={s.chips}>
            {sizes.map((x, i) => (
              <button key={x.label} type="button" aria-pressed={i === z} className={i === z ? s.chipOn : s.chip} onClick={() => setZ(i)}>
                {x.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className={s.toggle}>
          <input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} />
          <span>Make it eggless</span>
        </label>
      </div>
      <div className={s.ticket} aria-live="polite">
        <p className={s.ticketKicker}>Your cake</p>
        <h3>
          {flavours[f].name}, {sizes[z].label}
        </h3>
        <p>
          For a {occasions[o].toLowerCase()} · serves {sizes[z].serves}
          {eggless ? " · eggless" : ""}
        </p>
        <p className={s.ticketPrice}>about ₹{price.toLocaleString("en-IN")}</p>
        <a href="#visit" className={s.btnBerry}>Order on WhatsApp</a>
        <p className={s.small}>Name writing is free. Order a day ahead for 2 kg cakes.</p>
      </div>
    </div>
  );
}
