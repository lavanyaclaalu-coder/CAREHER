import React, { useState } from "react";
import "../styles/fitnes.css";

/* ---------------- VIDEO DATA ---------------- */
const CATEGORIES = [
  {
    key: "mind",
    icon: "🧘",
    label: "Mind & Relaxation",
    subtypes: [
      {
        name: "Yoga",
        videos: [
          { title: "Yoga For Complete Beginners — 20 Min Home Yoga Workout", id: "v7AYKMP6rOE" },
          { title: "Yoga To Feel Your Best — 22 Min Session", id: "BPK9WNtpBgk" },
        ],
      },
      {
        name: "Meditation",
        videos: [
          { title: "10 Min Guided Meditation — Clear Your Mind", id: "uTN29kj7e-w" },
          { title: "10 Min Guided Meditation — Positive Energy & Light", id: "cyMxWXlX9sU" },
          { title: "Daily Calm — 10 Min Mindfulness Meditation", id: "ZToicYcHIOU" },
        ],
      },
      {
        name: "Breathing Exercises",
        videos: [
          { title: "Box Breathing — Calm Stress & Anxiety", id: "tEmt1Znux58" },
          { title: "4-7-8 Breathing Exercise", id: "eZBa63NZbbE" },
          { title: "15 Min Deep Breathing Exercise", id: "F28MGLlpP90" },
        ],
      },
      {
        name: "Tai Chi",
        videos: [
          { title: "Tai Chi for Beginners — 7 Min Routine", id: "cEvSqHZIj8w" },
          { title: "Every Morning Tai Chi — 15 Min Flow", id: "G5R44CPQf6Q" },
          { title: "25 Min Daily Tai Chi Routine (Follow Along)", id: "LlYItJ3j5vs" },
        ],
      },
    ],
  },
  {
    key: "cardio",
    icon: "💓",
    label: "Cardio",
    subtypes: [
      {
        name: "Walking",
        videos: [
          { title: "30 Min Fast Walking Workout", id: "enYITYwvPAQ" },
          { title: "30 Min Walking Workout (Low Impact)", id: "pFvDf1dHoXo" },
        ],
      },
      {
        name: "Running",
        videos: [
          { title: "Ultimate Beginner's Guide to Running", id: "GwKnceMTw9Y" },
          { title: "How to Get Into Running — Everything You Need to Know", id: "vqV0j68ulJA" },
        ],
      },
      {
        name: "Cycling",
        videos: [
          { title: "20 Min Seated Beginner Indoor Cycling Workout", id: "W9sHnLwgz3o" },
          { title: "20 Min Cycling Workout for Beginners", id: "YKCy0HlH55M" },
        ],
      },
      {
        name: "Swimming",
        videos: [
          { title: "How To Swim Freestyle With Perfect Technique", id: "LijdyVaaDnY" },
        ],
      },
      {
        name: "Jump Rope",
        videos: [
          { title: "10 Min Beginner Jump Rope Workout", id: "1BZM2Vre5oc" },
          { title: "20 Min Jump Rope Workout To Lose Weight", id: "drwHK8Xt-8w" },
        ],
      },
      {
        name: "Zumba",
        videos: [
          { title: "Zumba 30 Min Dance Workout for Beginners", id: "LrTBgC0Dhsc" },
          { title: "30 Min Zumba Dance Workout — Full Video", id: "qAJ6EQtGZ28" },
        ],
      },
    ],
  },
  {
    key: "strength",
    icon: "💪",
    label: "Strength",
    subtypes: [
      {
        name: "Strength Training",
        videos: [
          { title: "20 Min Full Body Beginner Friendly Strength Workout", id: "gJQCsZRVPhE" },
          { title: "20 Min Full Body Toning & Strength (Dumbbells)", id: "YYgYRSkFoJs" },
          { title: "17 Min Strength Training for Beginners", id: "WIHy-ZnSndA" },
        ],
      },
    ],
  },
  {
    key: "flexibility",
    icon: "🤸",
    label: "Flexibility",
    subtypes: [
      {
        name: "Stretching",
        videos: [
          { title: "20 Min Full Body Stretch for Flexibility", id: "KjednnUNNjA" },
          { title: "12 Min Daily Stretch — Tight Muscles & Mobility", id: "itJE4neqDJw" },
        ],
      },
      {
        name: "Pilates",
        videos: [
          { title: "20 Min Pilates for Beginners — Full Body", id: "SPEBWOFleOI" },
          { title: "20 Min Full Body Pilates for Beginners (No Equipment)", id: "VJT6CPSK94Q" },
        ],
      },
    ],
  },
  {
    key: "hiit",
    icon: "🔥",
    label: "High Intensity",
    subtypes: [
      {
        name: "HIIT",
        videos: [
          { title: "20 Min Fat Burning HIIT — No Jumping, No Equipment", id: "1V3LgKFZ3dI" },
          { title: "20 Min No Jumping Full Body HIIT (Beginner)", id: "J8EeluUr4ak" },
          { title: "20 Min Killer HIIT Full Body Workout", id: "J4wm6qiv5pI" },
        ],
      },
    ],
  },
];

/* ---------------- COMPONENT ---------------- */
export default function FitnessModule() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].key);
  const [activeSubtype, setActiveSubtype] = useState(CATEGORIES[0].subtypes[0].name);

  const category = CATEGORIES.find((c) => c.key === activeCategory);

  function selectCategory(cat) {
    setActiveCategory(cat.key);
    setActiveSubtype(cat.subtypes[0].name);
  }

  const activeVideos =
    category.subtypes.find((s) => s.name === activeSubtype)?.videos || [];

  return (
    <div className="fitness-container">
      <h1 className="fitness-title">Fitness &amp; Movement Library 🏃</h1>
      <p className="fitness-subtitle">
        Pick what your body needs today — follow along with curated YouTube videos.
      </p>

      {/* CATEGORY TABS */}
      <div className="fitness-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            className={activeCategory === cat.key ? "tab-active" : ""}
            onClick={() => selectCategory(cat)}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* SUBTYPE PILLS */}
      <div className="fitness-subtypes">
        {category.subtypes.map((s) => (
          <button
            key={s.name}
            className={activeSubtype === s.name ? "subtype-active" : ""}
            onClick={() => setActiveSubtype(s.name)}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* VIDEO GRID */}
      <div className="video-grid">
        {activeVideos.map((v, i) => (
          <a
            key={i}
            className="video-card"
            href={v.url || `https://www.youtube.com/watch?v=${v.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="video-thumb-wrap">
              <img
                className="video-thumb"
                src={v.thumb || `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                alt={v.title}
                loading="lazy"
              />
              <span className="play-badge">▶</span>
            </div>
            <div className="video-title">{v.title}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
