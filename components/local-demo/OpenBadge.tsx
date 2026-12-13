"use client";

import { useEffect, useState } from "react";
import s from "./kit.module.css";

type Props = { open: number; close: number; closedDay?: number; fallback: string };

const clock = (m: number) => {
  const mm = ((m % 1440) + 1440) % 1440;
  const h = Math.floor(mm / 60);
  const min = mm % 60;
  const ap = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return min ? `${h12}:${String(min).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
};

function status({ open, close, closedDay }: Props) {
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const day = ist.getDay();
  // Late-night shops: the small hours still count as the previous day's opening.
  const late = close > 1440 && mins < close - 1440;
  const today = late ? (day + 6) % 7 : day;
  if (closedDay === today) return { on: false, text: `Closed today · back tomorrow at ${clock(open)}` };
  if (late || (mins >= open && mins < close)) return { on: true, text: `Open now · till ${clock(close)}` };
  if (mins < open && open - mins <= 90) return { on: false, text: `Opens in ${open - mins} min` };
  if (mins < open) return { on: false, text: `Opens today at ${clock(open)}` };
  return { on: false, text: `Closed now · opens ${clock(open)}` };
}

export default function OpenBadge(props: Props) {
  const [st, setSt] = useState<{ on: boolean; text: string } | null>(null);

  useEffect(() => {
    setSt(status(props));
    const t = setInterval(() => setSt(status(props)), 60000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <p className={`${s.badge} ${st?.on ? s.badgeOn : ""}`}>
      <span className={s.dot} aria-hidden="true" />
      {st ? st.text : props.fallback}
    </p>
  );
}
