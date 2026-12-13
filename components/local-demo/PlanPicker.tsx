"use client";

import { useState } from "react";
import s from "./kit.module.css";
import type { Plans } from "./types";

export default function PlanPicker({ plans }: { plans: Plans }) {
  const [key, setKey] = useState(plans.goals[0].key);
  const goal = plans.goals.find((g) => g.key === key) ?? plans.goals[0];

  return (
    <div className={s.menu}>
      <div className={s.tabs} role="tablist" aria-label="Choose your goal">
        {plans.goals.map((g) => (
          <button
            key={g.key}
            type="button"
            role="tab"
            aria-selected={g.key === key}
            className={`${s.tab} ${g.key === key ? s.tabOn : ""}`}
            onClick={() => setKey(g.key)}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className={s.week} role="tabpanel" aria-label={goal.label}>
        <p className={s.weekLine}>{goal.line}</p>
        <ol className={s.days}>
          {goal.week.map(([d, w]) => (
            <li key={d}>
              <span>{d}</span>
              <strong>{w}</strong>
            </li>
          ))}
        </ol>
        <p className={s.suggest}>
          Suggested start: <strong>{goal.suggest}</strong>
        </p>
        <a href="#visit" className={`${s.btn} ${s.btnMain}`}>
          {plans.cta}
        </a>
      </div>
    </div>
  );
}
