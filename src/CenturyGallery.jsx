import React, { useState } from "react";
import "./theme.css";
import "./CenturyGallery.css";

/**
 * Replace `image` with real photos (place files in /public/images/centuries/
 * or fetch URLs from your backend/MongoDB collection).
 */
const CENTURIES = [
  { id: 1, opponent: "Sri Lanka", venue: "Kolkata", format: "ODI", score: "183", year: "2012", image: "/images/centuries/placeholder-1.jpg" },
  { id: 2, opponent: "Pakistan", venue: "Adelaide", format: "ODI (WC)", score: "107", year: "2015", image: "/images/centuries/placeholder-2.jpg" },
  { id: 3, opponent: "Australia", venue: "Adelaide", format: "Test", score: "141", year: "2014", image: "/images/centuries/placeholder-3.jpg" },
  { id: 4, opponent: "West Indies", venue: "North Sound", format: "Test", score: "200*", year: "2016", image: "/images/centuries/placeholder-4.jpg" },
  { id: 5, opponent: "South Africa", venue: "Centurion", format: "Test", score: "153", year: "2018", image: "/images/centuries/placeholder-5.jpg" },
  { id: 6, opponent: "Afghanistan", venue: "Dubai", format: "Asia Cup", score: "122", year: "2022", image: "/images/centuries/placeholder-6.jpg" },
  { id: 7, opponent: "Bangladesh", venue: "Pune", format: "ODI (WC)", score: "103", year: "2023", image: "/images/centuries/placeholder-7.jpg" },
  { id: 8, opponent: "South Africa", venue: "Eden Gardens", format: "ODI (WC)", score: "121*", year: "2023", image: "/images/centuries/placeholder-8.jpg" },
  { id: 9, opponent: "New Zealand", venue: "Wankhede", format: "ODI (WC)", score: "117", year: "2023", image: "/images/centuries/placeholder-9.jpg" },
];

export default function CenturyGallery() {
  const [active, setActive] = useState(null);

  return (
    <div className="vk-page">
      <section className="vk-hero">
        <span className="vk-eyebrow">Innings to Remember</span>
        <h1 className="vk-title">Century Gallery</h1>
        <p className="vk-subtitle">
          A photo wall of standout hundreds. Click any card for the innings
          card view.
        </p>
      </section>

      <section className="vk-container" style={{ marginTop: "3rem" }}>
        <div className="vk-gallery-grid">
          {CENTURIES.map((c) => (
            <button
              key={c.id}
              className="vk-gallery-card"
              onClick={() => setActive(c)}
            >
              <div
                className="vk-gallery-image"
                style={{ backgroundImage: `url(${c.image})` }}
              />
              <div className="vk-gallery-overlay">
                <span className="vk-pill">{c.format}</span>
                <h3>{c.score} vs {c.opponent}</h3>
                <p>{c.venue} · {c.year}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <div className="vk-lightbox" onClick={() => setActive(null)}>
          <div className="vk-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div
              className="vk-lightbox-image"
              style={{ backgroundImage: `url(${active.image})` }}
            />
            <div className="vk-lightbox-info">
              <span className="vk-pill vk-pill--gold">{active.format}</span>
              <h2>{active.score} vs {active.opponent}</h2>
              <p>{active.venue} · {active.year}</p>
              <button className="vk-lightbox-close" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
