import React from "react";
import "./theme.css";
import "./Records.css";

const RECORDS = [
  {
    title: "Most ODI Centuries",
    value: "51",
    detail: "Overtook Sachin Tendulkar's 49 ODI hundreds to become the format's leading century-maker.",
  },
  {
    title: "Fastest to 8,000 / 9,000 / 10,000+ ODI runs",
    value: "Fastest ever",
    detail: "Reached multiple ODI run milestones in fewer innings than any other batter in history.",
  },
  {
    title: "Most runs in a T20 World Cup",
    value: "2022 edition",
    detail: "Set the record for most runs scored by any batter in a single T20 World Cup tournament.",
  },
  {
    title: "Most ODI Player of the Match awards",
    value: "Leading",
    detail: "Holds one of the highest tallies of Player of the Match awards in ODI cricket.",
  },
  {
    title: "Most successful Test captain (India)",
    value: "40 wins",
    detail: "India's most successful Test captain by number of wins, redefining the team's away record.",
  },
  {
    title: "First player: ODI + Test Player of the Year, same year",
    value: "2018",
    detail: "Became the first cricketer to win ICC's Test and ODI Cricketer of the Year in a single year.",
  },
];

export default function Records() {
  return (
    <div className="vk-page">
      <section className="vk-hero">
        <span className="vk-eyebrow">Records Book</span>
        <h1 className="vk-title">Records</h1>
        <p className="vk-subtitle">
          Milestones that have rewritten the record books across formats.
        </p>
      </section>

      <section className="vk-container" style={{ marginTop: "3rem" }}>
        <div className="vk-grid vk-records-grid">
          {RECORDS.map((r) => (
            <article className="vk-card vk-record-card" key={r.title}>
              <span className="vk-pill vk-pill--gold">{r.value}</span>
              <h3>{r.title}</h3>
              <p>{r.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
