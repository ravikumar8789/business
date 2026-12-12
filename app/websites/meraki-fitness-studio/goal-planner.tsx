"use client";

import { useState } from "react";
import s from "./meraki.module.css";

type Goal = { label: string; line: string; week: [string, string][]; plan: string };

const goals: Goal[] = [
  {
    label: "Lose weight",
    line: "Burn more, eat smarter and keep the habit going.",
    plan: "Quarterly plan with diet guidance",
    week: [
      ["Tue", "HIIT circuit"],
      ["Wed", "Strength, full body"],
      ["Thu", "Cardio + core"],
      ["Sat", "Functional circuit"],
      ["Sun", "Long walk or rest"],
    ],
  },
  {
    label: "Build strength",
    line: "Lift with good form and add weight every week.",
    plan: "Monthly plan with a trainer check-in",
    week: [
      ["Tue", "Legs"],
      ["Wed", "Push: chest, shoulders"],
      ["Fri", "Pull: back, arms"],
      ["Sat", "Legs + core"],
      ["Sun", "Mobility"],
    ],
  },
  {
    label: "Get active again",
    line: "Start easy, learn the basics and build up slowly.",
    plan: "Monthly plan, trainer-led first week",
    week: [
      ["Tue", "Intro to the floor"],
      ["Thu", "Light strength"],
      ["Sat", "Functional basics"],
      ["Sun", "Stretch and walk"],
    ],
  },
  {
    label: "Sport and stamina",
    line: "Speed, power and the engine to last the whole match.",
    plan: "Quarterly plan with HIIT sessions",
    week: [
      ["Tue", "Sprint intervals"],
      ["Wed", "Power lifts"],
      ["Thu", "Agility + plyo"],
      ["Sat", "HIIT"],
      ["Sun", "Recovery"],
    ],
  },
];

export default function GoalPlanner() {
  const [i, setI] = useState(0);
  const g = goals[i];
  return (
    <div className={s.planner}>
      <div className={s.goalBtns} role="tablist" aria-label="Choose your goal">
        {goals.map((x, n) => (
          <button
            key={x.label}
            role="tab"
            aria-selected={n === i}
            className={n === i ? s.goalOn : undefined}
            onClick={() => setI(n)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className={s.plan} role="tabpanel">
        <p className={s.planLine}>{g.line}</p>
        <ol className={s.week}>
          {g.week.map(([d, t]) => (
            <li key={d}>
              <b>{d}</b>
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <p className={s.planFoot}>
          Suggested start: <strong>{g.plan}</strong>
        </p>
        <a href="#visit" className={s.btnCopper}>Plan my first week</a>
      </div>
    </div>
  );
}
