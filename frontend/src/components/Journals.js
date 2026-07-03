import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * JOURNALS PAGE — v2
 * -------------------
 * Changes from last version, per feedback:
 *   1. 3-4 real journals in EVERY category (18 total, some legitimately
 *      belong to more than one category — e.g. a menopause journal is both
 *      "Mood Tracker" and "General Wellness" content).
 *   2. Images now actually relate to each journal: since academic journals
 *      don't have public cover photography to pull from, each card uses a
 *      category-coded icon badge + gradient instead of a random stock photo
 *      pretending to be "about" the journal. This is accurate AND it can
 *      never show up as a broken image.
 *   3. Category chips and CTA links are sized to their content — no more
 *      full-width stretched buttons.
 */

const CATEGORIES = [
  "All",
  "Mental Wellness",
  "Fitness",
  "Mood Tracker",
  "Nutrition",
  "Reproductive Health",
  "General Wellness",
];

// ---------------- category visuals (gradient + icon) ----------------
const CATEGORY_META = {
  "General Wellness": {
    gradient: "linear-gradient(135deg, #6B3F63, #C9AEDD)",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 21s-7-4.35-9.5-9C.6 8.1 2.2 4 6 4c2.2 0 3.6 1.2 4.5 2.6C11.4 5.2 12.8 4 15 4c3.8 0 5.4 4.1 3.5 8-2.5 4.65-6.5 9-6.5 9z" />
      </svg>
    ),
  },
  "Mental Wellness": {
    gradient: "linear-gradient(135deg, #4A2545, #9C6B95)",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3.5c-3 0-5 2.3-5 5 0 1.6.6 2.6 1.4 3.6C6 13 6 13.8 6 15v1.5C6 18 7 19 8.5 19H9v1.5c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V19c1.7 0 3-1.3 3-3v-1.2c0-1 .3-1.6.9-2.3.7-.9 1.1-1.9 1.1-3C19 5.8 17 3.5 14 3.5c-1.2 0-2.2.4-3 1.1-.8-.7-1.8-1.1-2-1.1z" />
        <path d="M9.5 9.5h5M10 12.5h4" />
      </svg>
    ),
  },
  Fitness: {
    gradient: "linear-gradient(135deg, #8A3C72, #D9A9CE)",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 9v6M2 10.5v3M20 9v6M22 10.5v3M7 12h10M6 8v8M18 8v8" />
      </svg>
    ),
  },
  "Mood Tracker": {
    gradient: "linear-gradient(135deg, #5B3A5B, #C9A6DD)",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      </svg>
    ),
  },
  Nutrition: {
    gradient: "linear-gradient(135deg, #7A4372, #E3C9F0)",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3c0 3-2 3-2 6a4 4 0 0 0 8 0c0-1.3-.6-2-1.2-2.8" />
        <path d="M12 9v3.5c0 4-2.5 7-6 7.5" />
        <path d="M12 12.5c0 4 2.5 7 6 7.5" />
      </svg>
    ),
  },
  "Reproductive Health": {
    gradient: "linear-gradient(135deg, #3F2140, #B98BC9)",
    icon: (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 21s-7-4.35-9.5-9C.6 8.1 2.2 4 6 4c2.2 0 3.6 1.2 4.5 2.6C11.4 5.2 12.8 4 15 4c3.8 0 5.4 4.1 3.5 8-2.5 4.65-6.5 9-6.5 9z" />
        <path d="M9.5 11.5l1.7 1.7 3.3-3.3" />
      </svg>
    ),
  },
};

// ---------------- journal data: 3-4 per category ----------------
const journals = [
  // ---- General Wellness ----
  {
    id: "jwh",
    title: "Journal of Women's Health",
    categories: ["General Wellness"],
    publisher: "Mary Ann Liebert, Inc.",
    domain: "liebertpub.com",
    link: "https://www.liebertpub.com/journal/jwh",
    blurb: "The primary source for diagnosis, treatment, and research across every stage of a woman's life.",
    detail: "Founded in 1992, this is one of the longest-running general women's health journals. It publishes research on cardiology, endocrinology, oncology, and mental health, always through the lens of sex-based biology — how conditions actually show up differently in women.",
  },
  {
    id: "whr",
    title: "Women's Health Reports",
    categories: ["General Wellness", "Fitness"],
    publisher: "Mary Ann Liebert, Inc.",
    domain: "liebertpub.com",
    link: "https://home.liebertpub.com/publications/womens-health-reports/654/overview",
    blurb: "Open-access research on clinical care, translational science, and health promotion across every age group.",
    detail: "An open-access companion to the Journal of Women's Health, built for research that needs a faster, freely-readable home. It regularly covers physical activity and how wellness habits shift across a woman's lifespan.",
  },
  {
    id: "bmc-women",
    title: "BMC Women's Health",
    categories: ["General Wellness", "Reproductive Health"],
    publisher: "BioMed Central",
    domain: "bmcwomenshealth.biomedcentral.com",
    link: "https://bmcwomenshealth.biomedcentral.com/",
    blurb: "Fully open-access research on gynaecology, general wellbeing, and health services for women worldwide.",
    detail: "A fully open-access journal, meaning every article is free to read in full. It covers women's health broadly, along with the social and healthcare-access factors that shape outcomes globally.",
  },
  {
    id: "sage-womens-health",
    title: "Women's Health",
    categories: ["General Wellness", "Mental Wellness"],
    publisher: "SAGE Publishing",
    domain: "journals.sagepub.com",
    link: "https://journals.sagepub.com/home/whe",
    blurb: "An open-access journal covering the full spectrum of women's healthcare, from mid-life symptoms to mental load.",
    detail: "Recent issues have covered menopause symptoms and drinking behaviour, how menstruation affects wellbeing, and trauma-informed care — a good general read when a topic doesn't fit neatly into one box.",
  },

  // ---- Mental Wellness ----
  {
    id: "amh",
    title: "Archives of Women's Mental Health",
    categories: ["Mental Wellness", "Mood Tracker"],
    publisher: "Springer",
    domain: "link.springer.com",
    link: "https://link.springer.com/journal/737",
    blurb: "Research on mood, anxiety, and the hormonal shifts that affect emotional wellbeing at every life stage.",
    detail: "The official journal of the Marcé Society and IAWMH, focused squarely on the mind — perinatal depression, anxiety disorders, and how hormonal transitions like pregnancy, postpartum, and menopause shape mental health.",
  },
  {
    id: "frontiers-mental",
    title: "Frontiers in Global Women's Health — Mental Health",
    categories: ["Mental Wellness"],
    publisher: "Frontiers",
    domain: "frontiersin.org",
    link: "https://www.frontiersin.org/journals/global-womens-health/sections/womens-mental-health",
    blurb: "An open-access section dedicated entirely to the psychological and hormonal side of women's health.",
    detail: "Part of Frontiers' Global Women's Health journal, this section publishes fast-turnaround, freely-readable research specifically on mood, cognition, and the mental-health effects of hormonal change.",
  },
  {
    id: "jwmh-oap",
    title: "Journal of Women's Mental Health",
    categories: ["Mental Wellness"],
    publisher: "Open Access Pub",
    domain: "openaccesspub.org",
    link: "https://openaccesspub.org/journal/womans-mental-health",
    blurb: "A behavioral-science journal on the psychological, social, and biological factors shaping women's mental health.",
    detail: "Aimed at behavioral scientists and public-health researchers, this journal focuses on measurement and evidence rather than clinical practice — useful if you want the research behind the recommendations.",
  },

  // ---- Fitness ----
  {
    id: "wspaj",
    title: "Women in Sport and Physical Activity Journal",
    categories: ["Fitness"],
    publisher: "Human Kinetics / UNC Greensboro",
    domain: "journals.humankinetics.com",
    link: "https://journals.humankinetics.com/abstract/journals/wspaj/wspaj-overview.xml",
    blurb: "Peer-reviewed research on women and girls in sport, training, and physical activity across the lifespan.",
    detail: "Published since 1992, WSPAJ covers everything from strength training and injury prevention to how the menstrual cycle affects exercise performance — real research behind real training decisions.",
  },
  {
    id: "acsm-hfj",
    title: "ACSM's Health & Fitness Journal",
    categories: ["Fitness"],
    publisher: "American College of Sports Medicine",
    domain: "acsm.org",
    link: "https://acsm.org/education-resources/journals/health-fitness-journal/",
    blurb: "Practical, evidence-based exercise science for trainers, instructors, and anyone building a fitness routine.",
    detail: "Bimonthly and peer-reviewed, this journal translates exercise science into practical guidance — current topics in strength training, program design, and evidence-based fitness advice.",
  },
  {
    id: "jesf",
    title: "Journal of Exercise Science & Fitness",
    categories: ["Fitness"],
    publisher: "Elsevier",
    domain: "sciencedirect.com",
    link: "https://www.sciencedirect.com/journal/journal-of-exercise-science-and-fitness",
    blurb: "Research on exercise physiology, training methods, and physical fitness across populations.",
    detail: "A broader exercise-science journal that's a good add to your reading list if you want the underlying physiology behind training recommendations, not just the headline advice.",
  },

  // ---- Mood Tracker ----
  {
    id: "menopause",
    title: "Menopause: The Journal of NAMS",
    categories: ["Mood Tracker", "General Wellness"],
    publisher: "The North American Menopause Society",
    domain: "journals.lww.com",
    link: "https://journals.lww.com/menopausejournal/pages/default.aspx",
    blurb: "The clinical reference for hormonal shifts, hot flashes, sleep, and mood changes around menopause.",
    detail: "If you're tracking mood swings or sleep disruption and wondering how much is hormonal, this is the journal written for exactly that question — from hot flashes to long-term bone and heart health after menopause.",
  },
  {
    id: "jad",
    title: "Journal of Affective Disorders",
    categories: ["Mood Tracker"],
    publisher: "Elsevier",
    domain: "sciencedirect.com",
    link: "https://www.sciencedirect.com/journal/journal-of-affective-disorders",
    blurb: "Research on mood disorders — depression, anxiety, and the biological factors that drive emotional swings.",
    detail: "Not women-exclusive, but a core reference for anyone trying to understand the clinical side of mood tracking — what counts as a normal fluctuation versus something worth flagging to a doctor.",
  },

  // ---- Nutrition ----
  {
    id: "jmwh",
    title: "Journal of Midwifery & Women's Health",
    categories: ["Nutrition", "Reproductive Health"],
    publisher: "Wiley, on behalf of ACNM",
    domain: "onlinelibrary.wiley.com",
    link: "https://onlinelibrary.wiley.com/journal/15422011",
    blurb: "Midwifery-led research on maternal nutrition, pregnancy, birth, and early postpartum care.",
    detail: "Published for the American College of Nurse-Midwives, blending clinical guidance with real research on nutrition during pregnancy and postpartum recovery.",
  },
  {
    id: "mcn",
    title: "Maternal & Child Nutrition",
    categories: ["Nutrition"],
    publisher: "Wiley",
    domain: "onlinelibrary.wiley.com",
    link: "https://onlinelibrary.wiley.com/journal/17408709",
    blurb: "Research on nutrition and its outcomes for women and their children, from pregnancy through early childhood.",
    detail: "Covers dietary patterns, micronutrient needs, and nutrition policy for mothers and children — a solid source if you're thinking about nutrition around pregnancy or breastfeeding specifically.",
  },
  {
    id: "jhl",
    title: "Journal of Human Lactation",
    categories: ["Nutrition"],
    publisher: "SAGE, for ILCA",
    domain: "journals.sagepub.com",
    link: "https://journals.sagepub.com/home/jhl",
    blurb: "The clinical and research journal for breastfeeding, lactation, and infant feeding practices.",
    detail: "Published for the International Lactation Consultant Association — peer-reviewed research specifically on breastfeeding physiology, support, and practice.",
  },

  // ---- Reproductive Health ----
  {
    id: "repro-health-bmc",
    title: "Reproductive Health",
    categories: ["Reproductive Health"],
    publisher: "BioMed Central",
    domain: "reproductive-health-journal.biomedcentral.com",
    link: "https://reproductive-health-journal.biomedcentral.com/",
    blurb: "Open-access research on adolescent health, fertility, contraception, and maternal health worldwide.",
    detail: "Fully open access with a particular focus on how reproductive health changes affect people globally, especially in low- and middle-income countries.",
  },
  {
    id: "human-repro",
    title: "Human Reproduction",
    categories: ["Reproductive Health"],
    publisher: "Oxford University Press",
    domain: "academic.oup.com",
    link: "https://academic.oup.com/humrep",
    blurb: "A leading clinical and research journal on fertility, reproductive medicine, and reproductive biology.",
    detail: "One of the most cited journals in reproductive medicine — covers fertility treatment, reproductive endocrinology, and the biology behind conception and pregnancy.",
  },
  {
    id: "contraception",
    title: "Contraception",
    categories: ["Reproductive Health"],
    publisher: "Elsevier",
    domain: "sciencedirect.com",
    link: "https://www.sciencedirect.com/journal/contraception",
    blurb: "Peer-reviewed research on contraceptive methods, family planning, and reproductive decision-making.",
    detail: "A dedicated clinical and research journal on contraceptive methods and family planning — useful if you're comparing options or want the evidence behind them.",
  },
];

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Badge({ journal, size }) {
  const meta = CATEGORY_META[journal.categories[0]];
  const isLarge = size === "large";
  return (
    <div
      style={{
        background: meta.gradient,
        color: "#F7F2FB",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        height: isLarge ? "260px" : "150px",
        width: "100%",
      }}
    >
      {meta.icon}
      <span
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: isLarge ? "22px" : "15px",
          letterSpacing: "0.04em",
          opacity: 0.9,
        }}
      >
        {journal.title
          .split(" ")
          .filter((w) => w.length > 2)
          .slice(0, 3)
          .map((w) => w[0])
          .join("")}
      </span>
    </div>
  );
}

function DetailRow({ journal, index }) {
  const [ref, visible] = useScrollReveal();
  const reversed = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`wj-detail-row ${reversed ? "wj-reversed" : ""} ${visible ? "wj-visible" : ""
        }`}
    >
      <div className="wj-detail-image-wrap">
        <Badge journal={journal} size="large" />
      </div>
      <div className="wj-detail-text">
        <span className="wj-detail-category">{journal.categories[0]}</span>
        <h3 className="wj-detail-title">{journal.title}</h3>
        <p className="wj-detail-publisher">Published by {journal.publisher}</p>
        <p className="wj-detail-copy">{journal.detail}</p>
        <a
          href={journal.link}
          target="_blank"
          rel="noopener noreferrer"
          className="wj-detail-link"
        >
          Visit {journal.domain} →
        </a>
      </div>
    </div>
  );
}

export default function Journals() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? journals
      : journals.filter((j) => j.categories.includes(activeCategory));

  return (
    <div className="wj-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap');

        .wj-page {
          font-family: 'Work Sans', 'Segoe UI', sans-serif;
          background: #F7F2FB;
          color: #2B1930;
        }

        /* ==================== HERO ==================== */
        .wj-hero {
          position: relative;
          min-height: 340px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 6%;
          background:
            radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12), transparent 45%),
            linear-gradient(150deg, #3F2140, #7A4372 55%, #C9AEDD);
        }
        .wj-hero-inner { max-width: 620px; }
        .wj-hero-eyebrow {
          display: inline-block;
          color: #E9DFF5;
          font-size: 12px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 14px;
        }
        .wj-hero h1 {
          font-family: 'Fraunces', serif;
          font-size: 40px;
          color: #FFFFFF;
          margin: 0 0 14px;
          line-height: 1.15;
        }
        .wj-hero p {
          color: #F1E6F8;
          font-size: 15px;
          line-height: 1.7;
          margin: 0;
        }
        .wj-hero-back {
          position: absolute;
          top: 26px;
          left: 6%;
          display: inline-flex;
          width: auto;
          flex: 0 0 auto;
          color: #F1E6F8;
          font-size: 13px;
          text-decoration: none;
          font-weight: 500;
        }
        .wj-hero-back:hover { text-decoration: underline; }

        /* ==================== CATEGORY FILTERS (small, not stretched) ==================== */
        .wj-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          padding: 34px 6% 10px;
          max-width: 1000px;
          margin: 0 auto;
        }
        .wj-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
          width: auto;
          white-space: nowrap;
          border: 1px solid #D9C2E8;
          background: #FFFFFF;
          color: #5A3A57;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }
        .wj-chip:hover {
          border-color: #7A4372;
          color: #3F2140;
        }
        .wj-chip.wj-chip-active {
          background: #3F2140;
          border-color: #3F2140;
          color: #F7F2FB;
        }

        /* ==================== JOURNAL GRID (flex) ==================== */
        .wj-grid-section {
          padding: 30px 6% 30px;
          max-width: 1180px;
          margin: 0 auto;
        }
        .wj-category-count {
          text-align: center;
          color: #9C6B95;
          font-size: 13px;
          margin: 0 0 26px;
        }
        .wj-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          justify-content: center;
        }
        .wj-card {
          flex: 1 1 280px;
          max-width: 300px;
          background: #FFFFFF;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #EADFF2;
          box-shadow: 0 8px 22px rgba(63, 33, 64, 0.07);
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .wj-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 34px rgba(63, 33, 64, 0.16);
        }
        .wj-card-image-wrap { position: relative; }
        .wj-card-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(255,255,255,0.9);
          color: #3F2140;
          font-size: 10.5px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 999px;
        }
        .wj-card-body {
          padding: 18px 20px 22px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .wj-card-title {
          font-family: 'Fraunces', serif;
          font-size: 16px;
          color: #3F2140;
          margin: 0;
          line-height: 1.3;
        }
        .wj-card-blurb {
          font-size: 12.5px;
          color: #6B5570;
          line-height: 1.55;
          margin: 0;
          flex: 1;
        }
        .wj-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 6px;
          font-size: 12px;
          gap: 8px;
        }
        .wj-card-domain {
          color: #9C6B95;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .wj-card-cta {
          display: inline-flex;
          flex: 0 0 auto;
          width: auto;
          white-space: nowrap;
          color: #7A4372;
          font-weight: 700;
        }

        /* ==================== SCROLL DETAIL SECTION ==================== */
        .wj-about {
          background: #EFE3F7;
          padding: 70px 6% 90px;
          margin-top: 40px;
        }
        .wj-about-heading {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 50px;
        }
        .wj-about-heading span {
          display: inline-block;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #9C6B95;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .wj-about-heading h2 {
          font-family: 'Fraunces', serif;
          font-size: 30px;
          color: #3F2140;
          margin: 0 0 10px;
        }
        .wj-about-heading p {
          color: #6B5570;
          font-size: 14.5px;
          line-height: 1.6;
        }

        .wj-detail-row {
          display: flex;
          align-items: center;
          gap: 50px;
          max-width: 1080px;
          margin: 0 auto 56px;
          opacity: 0;
          transform: translateY(26px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .wj-detail-row.wj-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .wj-detail-row.wj-reversed { flex-direction: row-reverse; }

        .wj-detail-image-wrap {
          flex: 1 1 340px;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 16px 36px rgba(63, 33, 64, 0.18);
        }
        .wj-detail-text { flex: 1 1 380px; }
        .wj-detail-category {
          display: inline-block;
          background: #D9C2E8;
          color: #3F2140;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.04em;
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 12px;
        }
        .wj-detail-title {
          font-family: 'Fraunces', serif;
          font-size: 22px;
          color: #3F2140;
          margin: 0 0 6px;
        }
        .wj-detail-publisher {
          font-size: 12.5px;
          color: #9C6B95;
          margin: 0 0 14px;
          font-style: italic;
        }
        .wj-detail-copy {
          font-size: 14.5px;
          color: #4A3548;
          line-height: 1.75;
          margin: 0 0 18px;
        }
        .wj-detail-link {
          display: inline-flex;
          flex: 0 0 auto;
          width: auto;
          white-space: nowrap;
          color: #7A4372;
          font-weight: 700;
          font-size: 13.5px;
          text-decoration: none;
        }
        .wj-detail-link:hover { text-decoration: underline; }

        @media (max-width: 760px) {
          .wj-detail-row, .wj-detail-row.wj-reversed {
            flex-direction: column;
            gap: 22px;
          }
          .wj-hero h1 { font-size: 28px; }
        }
      `}</style>

      {/* ==================== HERO ==================== */}
      <section className="wj-hero">
        <Link to="/" className="wj-hero-back">← Back to Home</Link>
        <div className="wj-hero-inner">
          <span className="wj-hero-eyebrow">Reading Room</span>
          <h1>Journals for Total Women's Health</h1>
          <p>
            18 peer-reviewed journals across mental wellness, fitness, mood,
            nutrition, and reproductive health — 3 to 4 in every category.
          </p>
        </div>
      </section>

      {/* ==================== CATEGORY FILTERS ==================== */}
      <div className="wj-filters">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            style={{ width: "auto", flex: "0 0 auto" }}
            className={`wj-chip ${activeCategory === cat ? "wj-chip-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ==================== JOURNAL GRID ==================== */}
      <section className="wj-grid-section">
        <p className="wj-category-count">
          Showing {filtered.length} journal{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </p>
        <div className="wj-grid">
          {filtered.map((j) => (
            <a
              key={j.id}
              href={j.link}
              target="_blank"
              rel="noopener noreferrer"
              className="wj-card"
            >
              <div className="wj-card-image-wrap">
                <Badge journal={j} size="small" />
                <span className="wj-card-tag">{j.categories[0]}</span>
              </div>
              <div className="wj-card-body">
                <h3 className="wj-card-title">{j.title}</h3>
                <p className="wj-card-blurb">{j.blurb}</p>
                <div className="wj-card-footer">
                  <span className="wj-card-domain">{j.domain}</span>
                  <span className="wj-card-cta">Read →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ==================== SCROLL-REVEAL DETAIL SECTION ==================== */}
      <section className="wj-about">
        <div className="wj-about-heading">
          <span>About These Journals</span>
          <h2>What each journal actually covers</h2>
          <p>
            Scroll through for a closer look at who publishes each journal,
            what it focuses on, and where to read it.
          </p>
        </div>

        {journals.map((j, i) => (
          <DetailRow key={j.id} journal={j} index={i} />
        ))}
      </section>
    </div>
  );
}
