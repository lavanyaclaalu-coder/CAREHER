import React, { useState } from "react";
import axios from "axios";

function MoodTracker() {
    const [selectedMood, setSelectedMood] = useState("");
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);

    const moods = [
        { name: "Happy", emoji: "😊" },
        { name: "Sad", emoji: "😢" },
        { name: "Anxious", emoji: "😰" },
        { name: "Calm", emoji: "😌" },
        { name: "Stressed", emoji: "😫" },
        { name: "Angry", emoji: "😠" },
        { name: "Tired", emoji: "😴" },
        { name: "Excited", emoji: "🤩" },
    ];

    const moodImages = {
        Happy: [
            {
                title: "Morning Walk",
                image:
                    "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
                tip: "Walk for 15 minutes in fresh air",
            },
            {
                title: "Healthy Fruits",
                image:
                    "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
                tip: "Eat fruits and stay hydrated",
            },
        ],

        Sad: [
            {
                title: "Deep Breathing",
                image:
                    "https://images.unsplash.com/photo-1518611012118-696072aa579a",
                tip: "Take slow deep breaths for 5 minutes",
            },
            {
                title: "Relaxing Music",
                image:
                    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
                tip: "Listen to calming music and relax",
            },
        ],

        Anxious: [
            {
                title: "Meditation",
                image:
                    "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
                tip: "Sit quietly and focus on breathing",
            },
            {
                title: "Drink Water",
                image:
                    "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
                tip: "Stay hydrated and avoid caffeine",
            },
        ],

        Calm: [
            {
                title: "Yoga Stretch",
                image:
                    "https://images.unsplash.com/photo-1518611012118-696072aa579a",
                tip: "Do simple yoga stretches for balance",
            },
            {
                title: "Nature Walk",
                image:
                    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
                tip: "Spend peaceful time in nature",
            },
        ],

        Stressed: [
            {
                title: "Shoulder Relaxation",
                image:
                    "https://images.unsplash.com/photo-1518611012118-696072aa579a",
                tip: "Relax your shoulders and neck muscles",
            },
            {
                title: "Meditation Break",
                image:
                    "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
                tip: "Take a 5-minute peaceful break",
            },
        ],

        Angry: [
            {
                title: "Walking",
                image:
                    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
                tip: "Walk for 10 minutes to cool down",
            },
            {
                title: "Cold Water",
                image:
                    "https://images.unsplash.com/photo-1523362628745-0c100150b504",
                tip: "Drink cold water and relax",
            },
        ],

        Tired: [
            {
                title: "Fresh Air Walk",
                image:
                    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
                tip: "Take a short walk outside",
            },
            {
                title: "Healthy Snacks",
                image:
                    "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
                tip: "Eat banana, nuts, and energy foods",
            },
        ],

        Excited: [
            {
                title: "Dance Exercise",
                image:
                    "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad",
                tip: "Use your energy with dance or movement",
            },
            {
                title: "Goal Planning",
                image:
                    "https://images.unsplash.com/photo-1455390582262-044cdead277a",
                tip: "Use excitement for something productive",
            },
        ],
    };

    const handleMoodSelect = async (mood) => {
        setSelectedMood(mood);
        setLoading(true);

        try {
            const res = await axios.post("http://localhost:8000/api/mood/", {
                mood: mood,
            });

            setResponse(res.data);
        } catch (error) {
            console.error("Error fetching suggestions:", error);

            setResponse({
                exercise: "Unable to fetch suggestions",
                diet_tip: "Check backend connection",
                sleep_advice: "Make sure Django is running",
                suggestion: "Please verify API/backend setup",
            });
        }

        setLoading(false);
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "lavender",
                padding: "40px",
                fontFamily: "Arial",
                textAlign: "center",
            }}
        >
            <h1>My Fitness & Wellness Tracker</h1>
            <h2>Select Your Mood</h2>

            {/* Emoji Buttons */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "20px",
                    marginTop: "30px",
                    marginBottom: "40px",
                }}
            >
                {moods.map((m) => (
                    <button
                        key={m.name}
                        onClick={() => handleMoodSelect(m.name)}
                        style={{
                            width: "110px",
                            height: "110px",
                            borderRadius: "50%",
                            border: "2px solid #444",
                            backgroundColor: "white",
                            cursor: "pointer",
                            fontSize: "28px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <div>{m.emoji}</div>
                        <span style={{ fontSize: "12px", marginTop: "5px" }}>
                            {m.name}
                        </span>
                    </button>
                ))}
            </div>

            {/* Loading */}
            {loading && <h3>Loading Suggestions...</h3>}

            {/* Result Section */}
            {response && !loading && (
                <div
                    style={{
                        maxWidth: "1000px",
                        margin: "0 auto",
                    }}
                >
                    {/* Suggestion Box */}
                    <div
                        style={{
                            backgroundColor: "white",
                            padding: "25px",
                            borderRadius: "15px",
                            boxShadow: "0 5px 10px rgba(0,0,0,0.1)",
                            textAlign: "left",
                            marginBottom: "30px",
                        }}
                    >
                        <h2>Suggestions for {selectedMood}</h2>

                        <p>
                            <strong>Exercise:</strong> {response.exercise}
                        </p>

                        <p>
                            <strong>Diet Tip:</strong> {response.diet_tip}
                        </p>

                        <p>
                            <strong>Sleep Advice:</strong> {response.sleep_advice}
                        </p>

                        <p>
                            <strong>Positive Suggestion:</strong> {response.suggestion}
                        </p>
                    </div>

                    {/* Dynamic Image Grid */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                            gap: "20px",
                        }}
                    >
                        {(moodImages[selectedMood] || []).map((item, index) => (
                            <div
                                key={index}
                                style={{
                                    backgroundColor: "white",
                                    padding: "15px",
                                    borderRadius: "12px",
                                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                                    textAlign: "center",
                                }}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    style={{
                                        width: "100%",
                                        height: "180px",
                                        objectFit: "cover",
                                        borderRadius: "10px",
                                    }}
                                />

                                <h3>{item.title}</h3>
                                <p>{item.tip}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default MoodTracker;