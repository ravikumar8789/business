"use client";

import { useState } from "react";
import s from "./rasona.module.css";
import { P, photo, srcSet } from "./photos";

type Item = { name: string; note: string; price: number };
type Tab = { key: string; label: string; id: string; alt: string; items: Item[] };

const tabs: Tab[] = [
  {
    key: "bites",
    label: "Bites",
    id: P.momo,
    alt: "Plate of steamed momos with chutney",
    items: [
      { name: "Tandoori momos", note: "Smoky, with red chutney", price: 180 },
      { name: "Corn cheese balls", note: "Crisp outside, gooey inside", price: 160 },
      { name: "Chicken cheese sandwich", note: "Grilled and loaded", price: 190 },
      { name: "Veg sandwich", note: "Veg cutlet, cheese and schezwan", price: 170 },
      { name: "French fries", note: "Salted or peri peri", price: 110 },
    ],
  },
  {
    key: "mains",
    label: "Pasta & Chinese",
    id: P.pasta,
    alt: "Creamy penne pasta in a bowl",
    items: [
      { name: "Chicken white sauce pasta", note: "Creamy, cheesy, a house favourite", price: 260 },
      { name: "Veg white sauce pasta", note: "With sweet corn and peppers", price: 220 },
      { name: "Chicken chowmein", note: "Wok tossed, Kolkata style", price: 170 },
      { name: "Chilli chicken", note: "Dry or gravy", price: 220 },
    ],
  },
  {
    key: "lebanese",
    label: "Lebanese",
    id: P.shawarma,
    alt: "Chicken shawarma wraps with fries",
    items: [
      { name: "Chicken shawarma roll", note: "Garlic sauce and pickles", price: 150 },
      { name: "Shawarma platter", note: "With pita, fries and dip", price: 240 },
      { name: "Hummus with pita", note: "Creamy, with olive oil", price: 180 },
    ],
  },
  {
    key: "shakes",
    label: "Shakes & coolers",
    id: P.shake,
    alt: "Thick chocolate cookie shake",
    items: [
      { name: "Oreo shake", note: "Thick, with cookie crumbs", price: 160 },
      { name: "Cold coffee", note: "With a scoop of ice cream", price: 140 },
      { name: "Strawberry shake", note: "Pink and creamy", price: 150 },
      { name: "Virgin mojito", note: "Mint, lime and soda", price: 120 },
    ],
  },
];

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function Menu() {
  const [tab, setTab] = useState(tabs[0].key);
  const [tray, setTray] = useState<Record<string, number>>({});
  const active = tabs.find((t) => t.key === tab) ?? tabs[0];

  const all = tabs.flatMap((t) => t.items);
  const count = Object.values(tray).reduce((a, b) => a + b, 0);
  const total = Object.entries(tray).reduce((sum, [name, q]) => sum + (all.find((i) => i.name === name)?.price ?? 0) * q, 0);

  const add = (name: string) => setTray((t) => ({ ...t, [name]: (t[name] ?? 0) + 1 }));
  const remove = (name: string) =>
    setTray((t) => {
      const q = (t[name] ?? 0) - 1;
      const next = { ...t };
      if (q <= 0) delete next[name];
      else next[name] = q;
      return next;
    });

  return (
    <div className={s.menu}>
      <div className={s.tabs} role="tablist" aria-label="Menu sections">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={t.key === tab}
            className={`${s.tab} ${t.key === tab ? s.tabOn : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={s.menuBody} role="tabpanel">
        <div className={s.menuPhoto}>
          <img
            key={active.id}
            src={photo(active.id, 1000)}
            srcSet={srcSet(active.id)}
            sizes="(max-width: 950px) 92vw, 40vw"
            alt={active.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <ul className={s.items}>
          {active.items.map((i) => (
            <li key={i.name}>
              <div>
                <strong>{i.name}</strong>
                <span>{i.note}</span>
              </div>
              <span className={s.itemPrice}>{fmt(i.price)}</span>
              <div className={s.qty}>
                {tray[i.name] ? (
                  <>
                    <button type="button" onClick={() => remove(i.name)} aria-label={`Remove one ${i.name}`}>
                      −
                    </button>
                    <span aria-live="polite">{tray[i.name]}</span>
                  </>
                ) : null}
                <button type="button" onClick={() => add(i.name)} aria-label={`Add ${i.name}`}>
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={`${s.tray} ${count ? s.trayOn : ""}`} aria-live="polite">
        {count ? (
          <>
            <span>
              <strong>
                {count} {count === 1 ? "item" : "items"}
              </strong>{" "}
              · about {fmt(total)}
            </span>
            <div className={s.trayActions}>
              <button type="button" className={s.trayClear} onClick={() => setTray({})}>
                Clear
              </button>
              <a href="#visit" className={s.btnAmber}>
                Order on WhatsApp
              </a>
            </div>
          </>
        ) : (
          <span>Tap + to build your order. The total shows here.</span>
        )}
      </div>
    </div>
  );
}
