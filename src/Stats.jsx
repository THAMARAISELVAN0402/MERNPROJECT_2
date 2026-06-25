import React, { useState } from "react";
import "./theme.css";
import "./Stats.css";

const STATS = {
  Test: [
    { label: "Matches", value: "118" },
    { label: "Runs", value: "8950" },
    { label: "Average", value: "50.2" },
    { label: "100s / 50s", value: "28 / 31" },
    { label: "Highest Score", value: "254*" },
  ],
  ODI: [
    { label: "Matches", value: "279" },
    { label: "Runs", value: "14012" },
    { label: "Average", value: "57.6" },
    { label: "100s / 50s", value: "49 / 73" },
    { label: "Highest Score", value: "183" },
  ],
  T20I: [
    { label: "Matches", value: "132" },
    { label: "Runs", value: "4510" },
    { label: "Average", value: "53.1" },
    { label: "100s / 50s", value: "1 / 40" },
    { label: "Highest Score", value: "122*" },
  ],
  IPL: [
    { label: "Matches", value: "274" },
    { label: "Runs", value: "9365" },
    { label: "Average", value: "39.8" },
    { label: "100s / 50s", value: "7 / 61" },
    { label: "Highest Score", value: "113" },
  ],
};

const NOTE =
  "Career totals shown through 2026 — update from your API or database for real-time figures.";

export default function Stats() {
  const formats = Object.keys(STATS);
  const [active, setActive] = useState(formats[0]);

  return (
    <div className="vk-page">
      <section className="vk-hero">
        <span className="vk-eyebrow">By The Numbers</span>
        <h1 className="vk-title">Career Stats</h1>
        <p className="vk-subtitle">
          A scoreboard view of the numbers across every format.
        </p>
      </section>

      <section className="vk-container" style={{ marginTop: "3rem" }}>
        <div className="vk-tabs" role="tablist">
          {formats.map((fmt) => (
            <button
              key={fmt}
              role="tab"
              aria-selected={active === fmt}
              className={"vk-tab" + (active === fmt ? " is-active" : "")}
              onClick={() => setActive(fmt)}
            >
              {fmt}
            </button>
          ))}
        </div>

        <div className="vk-scoreboard">
          {STATS[active].map((s) => (
            <div className="vk-score-cell" key={s.label}>
              <div className="vk-score-value">{s.value}</div>
              <div className="vk-score-label">{s.label}</div>
            </div>
          ))}
        </div>

        <p className="vk-note">{NOTE}</p>
      </section>
    </div>
  );
}
