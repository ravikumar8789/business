"use client";

import { useEffect, useState } from "react";
import s from "./ya.module.css";

type Status = { label: string; line: string; hot: boolean };

function statusFor(mins: number): Status {
  // Kitchen: 12:30 PM to 1:30 AM. Platter deals: 12 to 6 PM, dine-in.
  if (mins >= 750 && mins < 1080)
    return { label: "Open now", line: "Platter deals are on until 6 PM. Dine-in only.", hot: true };
  if (mins >= 1080 || mins < 90)
    return { label: "Open now", line: "Kitchen is open till 1:30 AM. Late-night cravings sorted.", hot: true };
  return { label: "Closed now", line: "We open at 12:30 PM. Come hungry.", hot: false };
}

export default function OpenNow() {
  const [st, setSt] = useState<{ time: string; status: Status } | null>(null);

  useEffect(() => {
    const tick = () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }).format(
        new Date(),
      );
      setSt({ time, status: statusFor(h * 60 + m) });
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={s.openNow} aria-live="polite">
      <span className={st?.status.hot ? s.dotOn : s.dot} />
      <div>
        <strong>{st ? `${st.status.label} · ${st.time} in Behala` : "Open 12:30 PM to 1:30 AM"}</strong>
        <span>{st ? st.status.line : "Platter deals from 12 to 6 PM."}</span>
      </div>
    </div>
  );
}
