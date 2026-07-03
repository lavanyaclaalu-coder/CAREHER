import React from "react";
import "../styles/About.css";

export default function About() {
    return (
        <div className="about-page">
            {/* HERO */}
            <section className="about-hero">
                <div className="about-hero-inner">
                    <span className="about-eyebrow">Our Story</span>
                    <h1 className="about-hero-title">
                        Care shouldn't be scattered across a dozen apps.
                    </h1>
                    <p className="about-hero-sub">
                        CareHer brings skincare, haircare, nutrition and mental wellness
                        into one gentle, unified space — built for women, by women.
                    </p>
                </div>
            </section>

            <div className="about-divider" aria-hidden="true">
                <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                    <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" />
                </svg>
            </div>

            {/* STORY */}
            <section className="about-story">
                <div className="about-story-inner">
                    <h2 className="about-section-title">How CareHer began</h2>
                    <p className="about-story-text">
                        <span className="about-dropcap">W</span>e started CareHer after
                        noticing something simple: women's wellness is rarely treated as
                        one connected story. Skincare lives in one app, period tracking in
                        another, nutrition tips somewhere else entirely — and mental
                        wellness is often left out of the conversation altogether.
                    </p>
                    <p className="about-story-text">
                        CareHer was built to change that. A single space where your skin,
                        your hair, your body and your mind are cared for together —
                        because they were never really separate to begin with.
                    </p>
                </div>
            </section>

            {/* VISION & MISSION */}
            <section className="about-vm">
                <div className="about-vm-card">
                    <span className="about-vm-icon">🌙</span>
                    <h3>Our Vision</h3>
                    <p>
                        A world where every woman has one trusted place to understand and
                        care for her whole self — body, skin, and mind — without having to
                        piece it together herself.
                    </p>
                </div>
                <div className="about-vm-card">
                    <span className="about-vm-icon">🌸</span>
                    <h3>Our Mission</h3>
                    <p>
                        To make personalized, gentle wellness guidance accessible to every
                        woman — combining real information with genuine warmth, never
                        judgment.
                    </p>
                </div>
            </section>

            {/* FEATURES */}
            <section className="about-features">
                <h2 className="about-section-title about-center">What CareHer offers</h2>
                <div className="about-features-grid">
                    <div className="about-feature-card">
                        <span className="about-feature-icon">🧴</span>
                        <h4>Skincare</h4>
                        <p>Personalized routines and guidance for every skin type.</p>
                    </div>
                    <div className="about-feature-card">
                        <span className="about-feature-icon">💇</span>
                        <h4>Haircare</h4>
                        <p>Scalp and hair health tips tailored to your hair story.</p>
                    </div>
                    <div className="about-feature-card">
                        <span className="about-feature-icon">🥗</span>
                        <h4>Nutrition</h4>
                        <p>Meal planning and nourishment guidance that fits your goals.</p>
                    </div>
                    <div className="about-feature-card">
                        <span className="about-feature-icon">💜</span>
                        <h4>Mental Wellness</h4>
                        <p>Mood tracking and gentle support for emotional wellbeing.</p>
                    </div>
                    <div className="about-feature-card">
                        <span className="about-feature-icon">🌸</span>
                        <h4>Menstrual Health</h4>
                        <p>Cycle tracking with PCOS/PCOD screening and guidance.</p>
                    </div>
                    <div className="about-feature-card">
                        <span className="about-feature-icon">✨</span>
                        <h4>Wellness Score</h4>
                        <p>One combined score across every part of your self-care.</p>
                    </div>
                </div>
            </section>

            <div className="about-divider about-divider-flip" aria-hidden="true">
                <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
                    <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" />
                </svg>
            </div>

            {/* MEET THE TEAM */}
            <section className="about-team">
                <h2 className="about-section-title about-center">Meet the Team</h2>
                <p className="about-team-sub">The two of us behind CareHer</p>

                <div className="about-team-grid">
                    {/* ---- EDIT THIS CARD: your details ---- */}
                    <div className="about-team-card">
                        <img
                            src="/images/img.jpeg"
                            alt="Your Name"
                            className="about-team-photo"
                        />
                        <h3>LAVANYA C</h3>
                        <p className="about-team-role">Founder & Developer</p>
                        <a href="mailto:lavanyaclaalu@gmail.com" className="about-team-email">
                            lavanyaclaalu@gmail.com
                        </a>
                    </div>

                    {/* ---- EDIT THIS CARD: teammate's details ---- */}
                    <div className="about-team-card">
                        <img
                            src="/images/team.jpeg"
                            alt="Teammate Name"
                            className="about-team-photo"
                        />
                        <h3>SHAMBHAVI N</h3>
                        <p className="about-team-role">Co-Developer</p>
                        <a href="mailto:divyashambhavi@gmail.com" className="about-team-email">
                            divyashambhavi@gmail.com
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
