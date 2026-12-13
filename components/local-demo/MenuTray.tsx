"use client";

import { useState } from "react";
import s from "./kit.module.css";
import { money, photo, srcSet } from "./photo";
import type { Currency, Menu } from "./types";

export default function MenuTray({ menu, currency = "INR" }: { menu: Menu; currency?: Currency }) {
  const rupees = (n: number) => money(n, currency);
  const [tab, setTab] = useState(menu.tabs[0].key);
  const [tray, setTray] = useState<Record<string, number>>({});
  const [note, setNote] = useState("");
  const active = menu.tabs.find((t) => t.key === tab) ?? menu.tabs[0];

  const all = menu.tabs.flatMap((t) => t.items);
  const count = Object.values(tray).reduce((a, b) => a + b, 0);
  const total = Object.entries(tray).reduce(
    (sum, [name, q]) => sum + (all.find((i) => i.name === name)?.price ?? 0) * q,
    0,
  );

  const change = (name: string, d: number) =>
    setTray((t) => {
      const q = (t[name] ?? 0) + d;
      const next = { ...t };
      if (q <= 0) delete next[name];
      else next[name] = q;
      return next;
    });

  return (
    <div className={s.menu}>
      <div className={s.tabs} role="tablist" aria-label="Menu sections">
        {menu.tabs.map((t) => (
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

      <div className={s.menuBody} role="tabpanel" aria-label={active.label}>
        <div className={s.menuPhoto}>
          <img
            key={active.photo.id}
            src={photo(active.photo.id, 1000)}
            srcSet={srcSet(active.photo.id)}
            sizes="(max-width: 950px) 92vw, 42vw"
            alt={active.photo.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <ul className={s.items}>
          {active.items.map((i) => (
            <li key={i.name}>
              <div className={s.itemText}>
                <strong>{i.name}</strong>
                <span>{i.note}</span>
              </div>
              <span className={s.price}>{rupees(i.price)}</span>
              <div className={s.qty}>
                {tray[i.name] ? (
                  <>
                    <button type="button" aria-label={`Remove one ${i.name}`} onClick={() => change(i.name, -1)}>
                      −
                    </button>
                    <span aria-live="polite">{tray[i.name]}</span>
                    <button type="button" aria-label={`Add one more ${i.name}`} onClick={() => change(i.name, 1)}>
                      +
                    </button>
                  </>
                ) : (
                  <button type="button" className={s.add} onClick={() => change(i.name, 1)}>
                    Add
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={s.tray}>
        <div className={s.trayInfo}>
          {count ? (
            <>
              <strong>
                {count} item{count > 1 ? "s" : ""} · {rupees(total)}
              </strong>
              <span>
                {Object.entries(tray)
                  .map(([n, q]) => `${q} × ${n}`)
                  .join(", ")}
              </span>
            </>
          ) : (
            <>
              <strong>{menu.emptyTitle ?? "Your order is empty"}</strong>
              <span>{menu.emptyText ?? "Tap Add on anything you like."}</span>
            </>
          )}
        </div>
        {menu.noteLabel && (
          <label className={s.note}>
            <span>{menu.noteLabel}</span>
            <input
              value={note}
              maxLength={40}
              placeholder={menu.notePlaceholder}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>
        )}
        <a href="#visit" className={`${s.btn} ${s.btnMain} ${count ? "" : s.btnDim}`}>
          {menu.cta}
        </a>
      </div>
    </div>
  );
}
