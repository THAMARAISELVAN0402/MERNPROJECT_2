import React from "react";
import "./theme.css";
import "./Achievements.css";

const AWARDS = [
  { year: "2011", award: "ICC Cricket World Cup winner" },
  { year: "2012", award: "ICC ODI Player of the Year" },
  { year: "2017", award: "Sir Garfield Sobers Trophy — ICC Cricketer of the Year" },
  { year: "2018", award: "ICC Test Player of the Year" },
  { year: "2018", award: "ICC ODI Player of the Year" },
  { year: "2018", award: "Wisden Leading Cricketer in the World" },
  { year: "2019", award: "Wisden Leading Cricketer in the World" },
  { year: "2018", award: "Rajiv Gandhi Khel Ratna (India's highest sporting honour)" },
  { year: "2017", award: "Padma Shri (India's fourth-highest civilian award)" },
  { year: "2023", award: "ICC Men's ODI Cricketer of the Year" },
];

export default function Achievements() {
  return (
    <div className="vk-page">
      <section className="vk-hero">
        <span className="vk-eyebrow">Honours Board</span>
        <h1 className="vk-title">Achievements</h1>
        <p className="vk-subtitle">
          Individual and team honours collected across a career defined by
          consistency at the top level.
        </p>
      </section>

      <section className="vk-container" style={{ marginTop: "3rem" }}>
        <h2 className="vk-section-title">Awards &amp; Honours</h2>
        <ul className="vk-award-list">
          {AWARDS.map((a, i) => (
            <li className="vk-award-row" key={i}>
              <span className="vk-award-year">{a.year}</span>
              <span className="vk-award-name">{a.award}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
