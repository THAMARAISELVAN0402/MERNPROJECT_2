import React from "react";
import "./theme.css";
import "./History.css";

const TIMELINE = [
  {
    year: "1988",
    title: "Born in Delhi",
    text: "Virat Kohli was born on 5 November 1988 in Delhi, India, into a Punjabi family.",
  },
  {
    year: "2002",
    title: "Delhi U-15 debut",
    text: "Picked for the Delhi U-15 team, where his scoring consistency first drew attention.",
  },
  {
    year: "2006",
    title: "First-class debut",
    text: "Made his first-class debut for Delhi, batting under difficult personal circumstances that revealed his mental toughness.",
  },
  {
    year: "2008",
    title: "U-19 World Cup winner",
    text: "Captained India to the U-19 World Cup title in Malaysia, announcing himself on the world stage.",
  },
  {
    year: "2008",
    title: "ODI debut",
    text: "Made his senior India debut against Sri Lanka in Dambulla.",
  },
  {
    year: "2011",
    title: "World Cup champion",
    text: "Part of the India squad that won the 2011 Cricket World Cup on home soil.",
  },
  {
    year: "2014",
    title: "Test captain",
    text: "Took over as Test captain, beginning an era defined by aggressive, fitness-driven cricket.",
  },
  {
    year: "2018",
    title: "ICC Cricketer of the Year",
    text: "Swept ICC's top honours, becoming the first player to win both ODI and Test Player of the Year awards in the same year.",
  },
  {
    year: "2022",
    title: "Asia Cup century",
    text: "Ended a long century drought with a memorable hundred against Afghanistan in the Asia Cup.",
  },
  {
    year: "2023",
    title: "50th ODI century",
    text: "Surpassed Sachin Tendulkar's tally to score his 50th ODI hundred during the World Cup at home.",
  },
];

export default function History() {
  return (
    <div className="vk-page">
      <section className="vk-hero">
        <span className="vk-eyebrow">The Journey</span>
        <h1 className="vk-title">History</h1>
        <p className="vk-subtitle">
          From the streets of Delhi to the summit of world cricket — the
          story of a career built on relentless self-improvement.
        </p>
      </section>

      <section className="vk-container" style={{ marginTop: "3rem" }}>
        <h2 className="vk-section-title">Timeline</h2>
        <ol className="vk-timeline">
          {TIMELINE.map((item) => (
            <li className="vk-timeline-item" key={item.year + item.title}>
              <div className="vk-timeline-year">{item.year}</div>
              <div className="vk-timeline-dot" />
              <div className="vk-timeline-content">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
