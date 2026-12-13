"use client";

import { useEffect, useState } from "react";
import s from "./rasona.module.css";

const OPEN = 17 * 60; // 5:00 PM
const CLOSE = 21 * 60 + 30; // 9:30 PM

function status() {
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const mins = ist.getHours() * 60 + ist.getMinutes();
  if (mins >= OPEN && mins < CLOSE) return { open: true, text: "Open now · lights on till 9:30 PM" };
  if (mins < OPEN && OPEN - mins <= 90) return { open: false, text: `Opens in ${OPEN - mins} min · 5 PM` };
  if (mins < OPEN) return { open: false, text: "Opens today at 5 PM" };
  return { open: false, text: "Closed now · back tomorrow at 5 PM" };
}

export default function OpenBadge() {
  const [st, setSt] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    setSt(status());
    const t = setInterval(() => setSt(status()), 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <p className={`${s.badge} ${st?.open ? s.badgeOpen : ""}`}>
      <span className={s.dot} aria-hidden="true" />
      {st ? st.text : "Open every evening, 5 PM to 9:30 PM"}
    </p>
  );
}
