"use client";

import { useState } from "react";
import s from "./cafelogy.module.css";
import { P, photo } from "./photos";

type Item = { name: string; text: string; price: string; id?: string };

const menu: Record<string, Item[]> = {
  Starters: [
    { name: "Pan fried momo", text: "Crisp on one side, juicy inside", price: "₹150", id: P.momo },
    { name: "Crispy chilli babycorn", text: "Tossed with garlic and spring onion", price: "₹140" },
    { name: "Chicken strips", text: "Golden fried, with dip", price: "₹180" },
    { name: "Honey glazed chicken", text: "With a squeeze of lemon", price: "₹220" },
  ],
  Mains: [
    { name: "Mixed Schezwan noodles", text: "Spicy, wok tossed", price: "₹190", id: P.noodles },
    { name: "Cheese chicken pasta", text: "Creamy and filling", price: "₹200", id: P.pasta },
    { name: "Cheese chicken sandwich", text: "Toasted, loaded with cheese", price: "₹130" },
  ],
  Drinks: [
    { name: "Mango milkshake", text: "Thick and cold", price: "₹120" },
    { name: "Strawberry milkshake", text: "Fresh and creamy", price: "₹130", id: P.shake },
    { name: "Mojito", text: "Mint and lime mocktail", price: "₹110", id: P.mojito },
    { name: "Cold coffee", text: "A cafe classic", price: "₹110", id: P.frappe },
    { name: "Lemongrass tea", text: "Light and fresh", price: "₹60" },
  ],
  Desserts: [{ name: "Sizzler ice cream", text: "Served hot on a sizzling plate", price: "₹160", id: P.icecream }],
};

const tabs = Object.keys(menu);

export default function MenuTabs() {
  const [tab, setTab] = useState(tabs[0]);
  return (
    <div>
      <div className={s.tabs} role="tablist" aria-label="Menu sections">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={tab === t ? `${s.tab} ${s.tabOn}` : s.tab}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className={s.menuList} role="tabpanel">
        {menu[tab].map((it) => (
          <li key={it.name} className={s.menuItem}>
            {it.id ? (
              <img className={s.thumb} src={photo(it.id, 160)} srcSet={`${photo(it.id, 320)} 2x`} alt="" loading="lazy" />
            ) : (
              <span className={s.thumbLeaf} aria-hidden="true">❦</span>
            )}
            <div className={s.menuText}>
              <h3>{it.name}</h3>
              <p>{it.text}</p>
            </div>
            <span className={s.dots} aria-hidden="true" />
            <strong className={s.price}>{it.price}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
