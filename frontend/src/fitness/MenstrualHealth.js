import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/MenstrualHealth.css";

const API_BASE = "http://127.0.0.1:8000/api";

// Axios instance with auth header attached automatically
const api = axios.create({
    baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // adjust "token" key if yours is named differently
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const SYMPTOM_QUESTIONS = [
    { key: "irregular_periods", label: "Do you often have irregular or unpredictable periods?" },
    { key: "heavy_bleeding", label: "Do you experience unusually heavy bleeding?" },
    { key: "acne", label: "Do you have persistent acne, especially along the jawline?" },
    { key: "excess_facial_hair", label: "Do you have excess facial or body hair growth?" },
    { key: "hair_thinning", label: "Have you noticed hair thinning or hair loss on your scalp?" },
    { key: "weight_gain", label: "Have you experienced unexplained weight gain, especially around the belly?" },
    { key: "fatigue", label: "Do you often feel fatigued even after adequate rest?" },
    { key: "mood_swings", label: "Do you experience frequent mood swings or anxiety?" },
    { key: "sugar_cravings", label: "Do you have frequent sugar or carb cravings?" },
    { key: "difficulty_conceiving", label: "Have you experienced difficulty conceiving (if applicable)?" },
];

export default function MenstrualHealth() {
    const [activeTab, setActiveTab] = useState("tracker");

    // ---- PERIOD TRACKER STATE ----
    const [lastPeriod, setLastPeriod] = useState("");
    const [cycleLength, setCycleLength] = useState(28);
    const [periodLength, setPeriodLength] = useState(5);
    const [profile, setProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);

    // ---- SYMPTOM TRACKER STATE ----
    const [symptoms, setSymptoms] = useState({});
    const [symptomSaved, setSymptomSaved] = useState(false);

    // ---- PCOS QUIZ STATE ----
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizResult, setQuizResult] = useState(null);
    const [quizLoading, setQuizLoading] = useState(false);

    // Load existing profile on mount
    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get("/menstrual-profile/");
            const data = res.data;
            setProfile(data);
            setLastPeriod(data.last_period_date);
            setCycleLength(data.cycle_length);
            setPeriodLength(data.period_length);
        } catch (err) {
            console.log("No profile yet or server not reachable.");
        }
    };

    const saveProfile = async () => {
        setProfileLoading(true);
        try {
            const res = await api.post("/menstrual-profile/", {
                last_period_date: lastPeriod,
                cycle_length: cycleLength,
                period_length: periodLength,
            });
            setProfile(res.data);
        } catch (err) {
            console.error("Error saving profile:", err);
        }
        setProfileLoading(false);
    };

    const toggleSymptom = (key) => {
        setSymptoms((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const saveSymptoms = async () => {
        try {
            await api.post("/symptoms/", symptoms);
            setSymptomSaved(true);
            setTimeout(() => setSymptomSaved(false), 3000);
        } catch (err) {
            console.error("Error saving symptoms:", err);
        }
    };

    const toggleQuizAnswer = (key) => {
        setQuizAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const submitQuiz = async () => {
        setQuizLoading(true);
        try {
            const res = await api.post("/pcos-assessment/", { answers: quizAnswers });
            setQuizResult(res.data);
        } catch (err) {
            console.error("Error submitting quiz:", err);
        }
        setQuizLoading(false);
    };

    // Days until next period (client-side calc if we have last period + cycle length)
    const getDaysUntilNextPeriod = () => {
        if (!lastPeriod) return null;
        const last = new Date(lastPeriod);
        const next = new Date(last);
        next.setDate(next.getDate() + Number(cycleLength));
        const today = new Date();
        const diff = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
        return diff;
    };

    const daysUntil = getDaysUntilNextPeriod();

    return (
        <div className="menhealth-container">
            <h1 className="menhealth-title">Menstrual Health & PCOS/PCOD Guidance 💜</h1>
            <p className="menhealth-subtitle">
                Track your cycle, log your symptoms, and get gentle guidance — all in one place.
            </p>

            {/* TABS */}
            <div className="menhealth-tabs">
                <button
                    className={activeTab === "tracker" ? "tab-active" : ""}
                    onClick={() => setActiveTab("tracker")}
                >
                    Period Tracker
                </button>
                <button
                    className={activeTab === "symptoms" ? "tab-active" : ""}
                    onClick={() => setActiveTab("symptoms")}
                >
                    Symptom Log
                </button>
                <button
                    className={activeTab === "quiz" ? "tab-active" : ""}
                    onClick={() => setActiveTab("quiz")}
                >
                    PCOS/PCOD Check
                </button>
            </div>

            {/* ---- TAB 1: PERIOD TRACKER ---- */}
            {activeTab === "tracker" && (
                <div className="menhealth-card">
                    <div className="menhealth-grid">
                        <div className="input-group">
                            <label>Last period start date</label>
                            <input
                                type="date"
                                value={lastPeriod}
                                onChange={(e) => setLastPeriod(e.target.value)}
                            />
                        </div>
                        <div className="input-group">
                            <label>Average cycle length (days)</label>
                            <input
                                type="number"
                                min="20"
                                max="45"
                                value={cycleLength}
                                onChange={(e) => setCycleLength(e.target.value)}
                            />
                        </div>
                        <div className="input-group">
                            <label>Average period length (days)</label>
                            <input
                                type="number"
                                min="1"
                                max="10"
                                value={periodLength}
                                onChange={(e) => setPeriodLength(e.target.value)}
                            />
                        </div>
                    </div>

                    <button className="save-btn" onClick={saveProfile} disabled={profileLoading || !lastPeriod}>
                        {profileLoading ? "Saving..." : "Save & Predict"}
                    </button>

                    {daysUntil !== null && (
                        <div className="prediction-box">
                            {daysUntil >= 0 ? (
                                <p>
                                    Your next period is expected in{" "}
                                    <strong>{daysUntil} day{daysUntil !== 1 ? "s" : ""}</strong>.
                                </p>
                            ) : (
                                <p>Your predicted date has passed — update your last period date above.</p>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* ---- TAB 2: SYMPTOM LOG ---- */}
            {activeTab === "symptoms" && (
                <div className="menhealth-card">
                    <p className="tab-instruction">Check anything you're currently experiencing:</p>
                    <div className="symptom-grid">
                        {SYMPTOM_QUESTIONS.map((q) => (
                            <label key={q.key} className="symptom-checkbox">
                                <input
                                    type="checkbox"
                                    checked={!!symptoms[q.key]}
                                    onChange={() => toggleSymptom(q.key)}
                                />
                                <span>{q.label}</span>
                            </label>
                        ))}
                    </div>
                    <button className="save-btn" onClick={saveSymptoms}>
                        Save Today's Log
                    </button>
                    {symptomSaved && <p className="saved-confirmation">✓ Symptoms saved!</p>}
                </div>
            )}

            {/* ---- TAB 3: PCOS/PCOD QUIZ ---- */}
            {activeTab === "quiz" && (
                <div className="menhealth-card">
                    {!quizResult ? (
                        <>
                            <p className="tab-instruction">
                                Answer honestly — this is a self-screening tool, not a diagnosis.
                            </p>
                            <div className="quiz-list">
                                {SYMPTOM_QUESTIONS.map((q) => (
                                    <div key={q.key} className="quiz-question">
                                        <span>{q.label}</span>
                                        <div className="quiz-options">
                                            <button
                                                className={quizAnswers[q.key] === true ? "option-selected" : ""}
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.key]: true }))}
                                            >
                                                Yes
                                            </button>
                                            <button
                                                className={quizAnswers[q.key] === false ? "option-selected" : ""}
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.key]: false }))}
                                            >
                                                No
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="save-btn" onClick={submitQuiz} disabled={quizLoading}>
                                {quizLoading ? "Analyzing..." : "Get My Result"}
                            </button>
                        </>
                    ) : (
                        <div className="quiz-result">
                            <h2 className={`risk-badge risk-${quizResult.risk_level}`}>
                                {quizResult.risk_level.toUpperCase()} LIKELIHOOD
                            </h2>
                            <p className="result-summary">{quizResult.summary}</p>

                            <h3>Suggested Diet & Lifestyle</h3>
                            <ul className="diet-list">
                                {quizResult.diet_recommendations.map((tip, i) => (
                                    <li key={i}>{tip}</li>
                                ))}
                            </ul>

                            <p className="disclaimer">{quizResult.disclaimer}</p>

                            <button
                                className="save-btn"
                                onClick={() => {
                                    setQuizResult(null);
                                    setQuizAnswers({});
                                }}
                            >
                                Retake Quiz
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
