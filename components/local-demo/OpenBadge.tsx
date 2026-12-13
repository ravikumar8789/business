"use client";

import { useEffect, useState } from "react";
import s from "./kit.module.css";

type Props = { open: number; close: number; closedDay?: number | number[]; fallback: string; tz?: string };

const clock = (m: number) => {
  const mm = ((m % 1440) + 1440) % 1440;
  const h = Math.floor(mm / 60);
  const min = mm % 60;
  const ap = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return min ? `${h12}:${String(min).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Minutes after midnight and weekday in the shop's own time zone. */
function localNow(tz: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
  }).formatToParts(new Date());
  const get = (k: string) => parts.find((p) => p.type === k)?.value ?? "0";
  return { mins: Number(get("hour")) * 60 + Number(get("minute")), day: DAYS.indexOf(get("weekday")) };
}

function status({ open, close, closedDay, tz = "Asia/Kolkata" }: Props) {
  const { mins, day } = localNow(tz);
  const closed = (d: number) => (Array.isArray(closedDay) ? closedDay.includes(d) : closedDay === d);
  // Late-night shops: the small hours still count as the previous day's opening.
  const late = close > 1440 && mins < close - 1440;
  const today = late ? (day + 6) % 7 : day;
  if (closed(today)) {
    let ahead = 1;
    while (ahead < 7 && closed((today + ahead) % 7)) ahead++;
    const when = ahead === 1 ? "tomorrow" : DAYS[(today + ahead) % 7];
    return { on: false, text: `Closed today · back ${when} at ${clock(open)}` };
  }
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
