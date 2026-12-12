"use client";

import { useState } from "react";
import s from "./tns.module.css";
import { P, photo, srcSet } from "./photos";

const floors = [
  {
    tab: "Floor 1",
    name: "The weights floor",
    text: "Racks, benches, plates and dumbbells for serious strength and bodybuilding work.",
    points: ["Free weights and machines", "Trainers on the floor", "Room to lift without waiting"],
    id: P.weights,
    alt: "Dumbbells and weight plates on a gym floor",
  },
  {
    tab: "Floor 2",
    name: "The functional zone",
    text: "A separate space of about 500 sq ft for CrossFit, kettlebells and the yoga hall.",
    points: ["CrossFit and kettlebell circuits", "Yoga hall", "Kickboxing and Zumba classes"],
    id: P.zumba,
    alt: "Group training in a gym hall",
  },
  {
    tab: "Terrace",
    name: "The open terrace",
    text: "A calm terrace for meditation, stretching and freehand workouts in the open air.",
    points: ["Morning meditation", "Stretching and mobility", "Freehand circuits"],
    id: P.terrace,
    alt: "Person meditating outdoors at sunrise",
  },
];

export default function FloorExplorer() {
  const [i, setI] = useState(0);
  const f = floors[i];
  return (
    <div className={s.explorer}>
      <div className={s.floorTabs} role="tablist" aria-label="Choose a floor">
        {floors.map((x, n) => (
          <button
            key={x.tab}
            role="tab"
            aria-selected={n === i}
            className={n === i ? s.floorOn : undefined}
            onClick={() => setI(n)}
          >
            <span>{x.tab}</span>
            {x.name}
          </button>
        ))}
      </div>
      <div className={s.floorPanel} role="tabpanel">
        <img
          key={f.id}
          src={photo(f.id, 1200)}
          srcSet={srcSet(f.id)}
          sizes="(max-width: 900px) 100vw, 55vw"
          alt={f.alt}
          loading="lazy"
          decoding="async"
        />
        <div>
          <h3>{f.name}</h3>
          <p>{f.text}</p>
          <ul>
            {f.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <a href="#trial" className={s.btnVolt}>Visit this floor</a>
        </div>
      </div>
    </div>
  );
}
