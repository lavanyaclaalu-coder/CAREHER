import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/WellnessScore.css";

const API_BASE = "http://127.0.0.1:8000/api";

const api = axios.create({ baseURL: API_BASE });

// Helper — safely grab the most recent entry whether the endpoint
// returns a list or a single object
function getLatest(data) {
    if (!data) return null;
    if (Array.isArray(data)) {
        return data.length > 0 ? data[data.length - 1] : null;
    }
    return data;
}

export default function WellnessScore() {
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState({
        skincare: { score: null, message: "No data yet", link: "/skincare" },
        haircare: { score: null, message: "No data yet", link: "/haircare" },
        nutrition: { score: null, message: "No data yet", link: "/nutrition" },
        mentalWellness: { score: null, message: "No data yet", link: "/Fitness" },
    });

    useEffect(() => {
        loadAllData();
    }, []);

    const loadAllData = async () => {
        setLoading(true);
        const newCategories = { ...categories };

        // ---- SKINCARE ----
        try {
            const res = await api.get("/skincare-history/");
            const entry = getLatest(res.data);
            if (entry) {
                const hasProblem = entry.skin_problem && entry.skin_problem.toLowerCase() !== "none";
                newCategories.skincare = {
                    score: hasProblem ? 60 : 90,
                    message: hasProblem
                        ? `You logged "${entry.skin_problem}" recently — check your routine tips.`
                        : "Your skin log looks steady — keep up your routine!",
                    link: "/skincare",
                };
            }
        } catch (err) {
            console.log("Skincare data not available yet.");
        }

        // ---- HAIRCARE ----
        try {
            const res = await api.get("/hairreport/");
            const entry = getLatest(res.data);
            if (entry) {
                const fall = (entry.hair_fall_level || "").toLowerCase();
                const score = fall === "high" ? 55 : fall === "medium" ? 70 : 90;
                newCategories.haircare = {
                    score,
                    message:
                        fall === "high"
                            ? "Higher hair fall logged — try the scalp care tips in Haircare."
                            : "Your hair health looks good — stay consistent!",
                    link: "/haircare",
                };
            }
        } catch (err) {
            console.log("Haircare data not available yet.");
        }

        // ---- NUTRITION (via BMI) ----
        try {
            const res = await api.get("/bmi/");
            const entry = getLatest(res.data);
            if (entry && entry.bmi_result) {
                const bmi = entry.bmi_result;
                const inRange = bmi >= 18.5 && bmi <= 24.9;
                newCategories.nutrition = {
                    score: inRange ? 88 : 62,
                    message: inRange
                        ? "Your BMI is in a healthy range — nice work!"
                        : "Your BMI is outside the typical healthy range — check Nutrition for guidance.",
                    link: "/nutrition",
                };
            }
        } catch (err) {
            console.log("Nutrition/BMI data not available yet.");
        }

        // ---- MENTAL WELLNESS (via Mood Tracker) ----
        try {
            const res = await api.get("/mood/");
            const entry = getLatest(res.data);
            if (entry && entry.mood) {
                const mood = entry.mood.toLowerCase();
                const good = mood.includes("good") || mood.includes("happy") || mood.includes("great");
                newCategories.mentalWellness = {
                    score: good ? 92 : 58,
                    message: good
                        ? "Your mood has been positive lately 💜"
                        : `You logged feeling "${entry.mood}" recently — Mental Wellness has some gentle tips.`,
                    link: "/Fitness",
                };
            }
        } catch (err) {
            console.log("Mood data not available yet.");
        }

        setCategories(newCategories);
        setLoading(false);
    };

    // Overall score = average of whatever categories have real data
    const scoredCategories = Object.entries(categories).filter(([_, c]) => c.score !== null);
    const overallScore =
        scoredCategories.length > 0
            ? Math.round(scoredCategories.reduce((sum, [_, c]) => sum + c.score, 0) / scoredCategories.length)
            : null;

    const getScoreColor = (score) => {
        if (score === null) return "#bbb";
        if (score >= 80) return "#4a9d6f";
        if (score >= 60) return "#d4a534";
        return "#c0435f";
    };

    const getScoreLabel = (score) => {
        if (score === null) return "No data";
        if (score >= 80) return "Great";
        if (score >= 60) return "Okay";
        return "Needs Attention";
    };

    // Build the closing personalized summary
    const buildSummary = () => {
        if (scoredCategories.length === 0) return null;

        const sorted = [...scoredCategories].sort((a, b) => b[1].score - a[1].score);
        const best = sorted[0];
        const worst = sorted[sorted.length - 1];

        const labelMap = {
            skincare: "Skincare",
            haircare: "Haircare",
            nutrition: "Nutrition",
            mentalWellness: "Mental Wellness",
        };

        return { best: labelMap[best[0]], worst: labelMap[worst[0]], bestScore: best[1].score, worstScore: worst[1].score };
    };

    const summary = buildSummary();

    return (
        <div className="wellness-container">
            <h1 className="wellness-title">Your Wellness Score 🌸</h1>
            <p className="wellness-subtitle">
                A snapshot of your skincare, haircare, nutrition and mental wellness — all in one place.
            </p>

            {loading ? (
                <p className="loading-text">Loading your wellness data...</p>
            ) : (
                <>
                    {/* MAIN GAUGE */}
                    <div className="gauge-wrapper">
                        <div
                            className="gauge-ring"
                            style={{
                                background: `conic-gradient(${getScoreColor(overallScore)} ${
                                    overallScore ? (overallScore / 100) * 360 : 0
                                }deg, #eee 0deg)`,
                            }}
                        >
                            <div className="gauge-inner">
                                <span className="gauge-score">{overallScore !== null ? overallScore : "--"}</span>
                                <span className="gauge-max">/ 100</span>
                            </div>
                        </div>
                        <p className="gauge-label" style={{ color: getScoreColor(overallScore) }}>
                            {getScoreLabel(overallScore)}
                        </p>
                    </div>

                    {/* PER-CATEGORY GRID */}
                    <div className="category-grid">
                        {Object.entries(categories).map(([key, cat]) => (
                            <div className="category-card" key={key}>
                                <div className="category-header">
                                    <h3>
                                        {key === "skincare" && "🧴 Skincare"}
                                        {key === "haircare" && "💇 Haircare"}
                                        {key === "nutrition" && "🥗 Nutrition"}
                                        {key === "mentalWellness" && "💜 Mental Wellness"}
                                    </h3>
                                    <span
                                        className="category-score"
                                        style={{ color: getScoreColor(cat.score) }}
                                    >
                                        {cat.score !== null ? cat.score : "--"}
                                    </span>
                                </div>

                                <div className="score-bar-bg">
                                    <div
                                        className="score-bar-fill"
                                        style={{
                                            width: `${cat.score || 0}%`,
                                            background: getScoreColor(cat.score),
                                        }}
                                    />
                                </div>

                                <p className="category-message">{cat.message}</p>

                                <a href={cat.link} className="category-link">
                                    Go to {key === "mentalWellness" ? "Mental Wellness" : key} →
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* CLOSING PERSONALIZED SUMMARY */}
                    {summary && (
                        <div className="summary-box">
                            <h2>Your Wellness Review 📝</h2>
                            <p className="summary-good">
                                ✅ You're doing great with <strong>{summary.best}</strong> ({summary.bestScore}/100) —
                                keep it up!
                            </p>
                            {summary.worst !== summary.best && (
                                <p className="summary-focus">
                                    🎯 Focus a little more on <strong>{summary.worst}</strong> ({summary.worstScore}
                                    /100) this week — small steps make a big difference.
                                </p>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
