"use client";

import { useState } from "react";
import s from "./ya.module.css";

const menu: { tab: string; items: [string, string, number][] }[] = [
  {
    tab: "Burgers",
    items: [
      ["Classic chicken burger", "Crispy patty, house sauce", 250],
      ["Double cheese chicken", "Two patties, double cheese", 310],
      ["Spicy peri peri", "With jalapeños and slaw", 280],
      ["Veggie crunch", "Crumbed veg patty, mayo", 200],
    ],
  },
  {
    tab: "Mains",
    items: [
      ["Chicken stroganoff", "Creamy, with buttered rice", 380],
      ["Fish and chips", "Crisp battered fish, fries", 360],
      ["Creamy chicken pasta", "White sauce, herbs", 320],
      ["Grilled chicken steak", "Pepper sauce, veggies", 390],
    ],
  },
  {
    tab: "Chinese",
    items: [
      ["Dragon chicken", "Sweet, spicy and saucy", 290],
      ["Chilli chicken", "Kolkata style, dry or gravy", 260],
      ["Hakka noodles", "Wok tossed", 220],
      ["Mixed fried rice", "Egg and chicken", 240],
    ],
  },
  {
    tab: "Platters",
    items: [
      ["Platter 1", "12 to 6 PM, dine-in", 250],
      ["Platter 2", "12 to 6 PM, dine-in", 350],
      ["Burger and fries combo", "With a cold drink", 320],
      ["Party platter for four", "Mix of bestsellers", 899],
    ],
  },
];

export default function MenuTabs() {
  const [i, setI] = useState(0);
  return (
    <div className={s.menu}>
      <div className={s.menuTabs} role="tablist" aria-label="Menu sections">
        {menu.map((m, n) => (
          <button key={m.tab} role="tab" aria-selected={n === i} className={n === i ? s.tabOn : undefined} onClick={() => setI(n)}>
            {m.tab}
          </button>
        ))}
      </div>
      <ul className={s.menuList} role="tabpanel">
        {menu[i].items.map(([name, text, price]) => (
          <li key={name}>
            <div>
              <strong>{name}</strong>
              <span>{text}</span>
            </div>
            <b>₹{price}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
