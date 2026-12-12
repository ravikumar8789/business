"use client";

import { useState } from "react";
import s from "./celestial.module.css";
import { P, photo } from "./photos";

type Moment = { key: string; label: string; time: string; mood: string; food: string; drink: string; id: string };

const moments: Moment[] = [
  {
    key: "noon",
    label: "Sunlit lunch",
    time: "12 PM to 4 PM",
    mood: "Bright, quiet and easy. Good for a slow lunch or a work break.",
    food: "Crispy fried chicken with masala fries",
    drink: "Irish cold coffee",
    id: P.friedChicken,
  },
  {
    key: "dusk",
    label: "Golden hour",
    time: "4 PM to 7 PM",
    mood: "The lights come on and the photos look their best.",
    food: "Waffle, crisp outside and soft inside",
    drink: "Peach mocktail",
    id: P.waffle,
  },
  {
    key: "night",
    label: "Starry night",
    time: "7 PM to 11:30 PM",
    mood: "Cosy corners, friends and long chats over dinner.",
    food: "Mexican chicken tacos",
    drink: "Orange basil mojito",
    id: P.tacos,
  },
];

export default function SkyPicker() {
  const [i, setI] = useState(2);
  const m = moments[i];
  return (
    <div className={`${s.sky} ${s[m.key]}`}>
      <div className={s.skyBtns} role="tablist" aria-label="Pick a time of day">
        {moments.map((x, n) => (
          <button key={x.key} role="tab" aria-selected={n === i} className={n === i ? s.skyOn : undefined} onClick={() => setI(n)}>
            <span>{x.label}</span>
            <small>{x.time}</small>
          </button>
        ))}
      </div>
      <div className={s.skyBody} role="tabpanel">
        <img src={photo(m.id, 900)} alt={m.food} loading="lazy" decoding="async" />
        <div>
          <p className={s.skyMood}>{m.mood}</p>
          <dl>
            <div><dt>Eat</dt><dd>{m.food}</dd></div>
            <div><dt>Sip</dt><dd>{m.drink}</dd></div>
          </dl>
          <a href="#visit" className={s.btnGold}>Reserve for this time</a>
        </div>
      </div>
    </div>
  );
}
