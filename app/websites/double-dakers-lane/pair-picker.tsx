"use client";

import { useState } from "react";
import s from "./ddl.module.css";
import { bites, sips, photo, type Item } from "./photos";

function Choices({ label, items, picked, onPick }: { label: string; items: Item[]; picked: number; onPick: (i: number) => void }) {
  return (
    <div role="group" aria-label={label}>
      <p className={s.choiceLabel}>{label}</p>
      <div className={s.choices}>
      {items.map((it, i) => (
        <button
          key={it.name}
          type="button"
          className={`${s.choice} ${i === picked ? s.choiceOn : ""}`}
          aria-pressed={i === picked}
          onClick={() => onPick(i)}
        >
          <img src={photo(it.id, 160)} alt="" loading="lazy" decoding="async" />
          <span>{it.name}</span>
          <b>₹{it.price}</b>
        </button>
      ))}
      </div>
    </div>
  );
}

export default function PairPicker() {
  const [b, setB] = useState(0);
  const [d, setD] = useState(1);
  const bite = bites[b];
  const sip = sips[d];
  return (
    <div className={s.picker}>
      <div className={s.pickerControls}>
        <Choices label="1. Pick a bite" items={bites} picked={b} onPick={setB} />
        <Choices label="2. Pick a sip" items={sips} picked={d} onPick={setD} />
      </div>
      <div className={s.pairCard} aria-live="polite">
        <div className={s.pairPhotos}>
          <img key={bite.id} src={photo(bite.id, 700)} alt={bite.name} loading="lazy" decoding="async" />
          <span className={s.plus} aria-hidden="true">+</span>
          <img key={sip.id} src={photo(sip.id, 700)} alt={sip.name} loading="lazy" decoding="async" />
        </div>
        <p className={s.pairNames}>
          {bite.name} <span>&amp;</span> {sip.name}
        </p>
        <div className={s.pairTotal}>
          <span>Your double</span>
          <strong>₹{bite.price + sip.price}</strong>
        </div>
        <a href="#visit" className={s.btnRed}>Order this pair</a>
      </div>
    </div>
  );
}
