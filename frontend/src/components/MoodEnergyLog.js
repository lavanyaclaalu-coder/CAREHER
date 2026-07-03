// MoodEnergyLog.js

import React, { useState } from "react";
import axios from "axios";
import "../styles/Mood.css";

const MoodEnergyLog = () => {
    const [formData, setFormData] = useState({
        moodLevel: "",
        energyLevel: "",
        sleepQuality: "",
        breakfastTaken: "",
        stressLevel: "",
        waterIntake: "",
        exerciseDone: "",
        screenTime: "",
    });

    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/mood-energy/",
                formData
            );

            setResult(response.data);
        } catch (error) {
            console.log(error);
            alert("Error submitting mood log");
        }
    };

    return (
        <div className="mood-container">
            <h1 className="mood-title">Mood & Energy Log</h1>

            <form className="mood-form" onSubmit={handleSubmit}>
                <div className="mood-grid">

                    <select name="moodLevel" onChange={handleChange} required>
                        <option value="">Today's Mood</option>
                        <option>Happy</option>
                        <option>Neutral</option>
                        <option>Sad</option>
                        <option>Anxious</option>
                        <option>Stressed</option>
                    </select>

                    <select name="energyLevel" onChange={handleChange} required>
                        <option value="">Energy Level</option>
                        <option>Very High</option>
                        <option>Good</option>
                        <option>Low</option>
                        <option>Very Low</option>
                    </select>

                    <select name="sleepQuality" onChange={handleChange} required>
                        <option value="">Sleep Quality</option>
                        <option>Excellent</option>
                        <option>Good</option>
                        <option>Average</option>
                        <option>Poor</option>
                    </select>

                    <select name="breakfastTaken" onChange={handleChange} required>
                        <option value="">Breakfast Taken?</option>
                        <option>Yes</option>
                        <option>No</option>
                    </select>

                    <select name="stressLevel" onChange={handleChange} required>
                        <option value="">Stress Level</option>
                        <option>Low</option>
                        <option>Moderate</option>
                        <option>High</option>
                    </select>

                    <select name="waterIntake" onChange={handleChange} required>
                        <option value="">Water Intake Today</option>
                        <option>Less than 1L</option>
                        <option>1-2L</option>
                        <option>2-3L</option>
                        <option>3L+</option>
                    </select>

                    <select name="exerciseDone" onChange={handleChange} required>
                        <option value="">Exercise Done?</option>
                        <option>Yes - Heavy</option>
                        <option>Yes - Light</option>
                        <option>No</option>
                    </select>

                    <select name="screenTime" onChange={handleChange} required>
                        <option value="">Screen Time</option>
                        <option>Less than 2 hrs</option>
                        <option>2-4 hrs</option>
                        <option>5-7 hrs</option>
                        <option>8+ hrs</option>
                    </select>

                </div>

                <button type="submit">Generate Mood Report</button>
            </form>

            {result && (
                <div className="mood-result">
                    <h2>Your Wellness Report</h2>
                    <p><strong>Mood Score:</strong> {result.mood_score}</p>
                    <p><strong>Energy Score:</strong> {result.energy_score}</p>
                    <p><strong>Stress Analysis:</strong> {result.stress_analysis}</p>
                    <p><strong>Suggested Food:</strong> {result.food_suggestion}</p>
                    <p><strong>Daily Recommendation:</strong> {result.recommendation}</p>
                </div>
            )}
        </div>
    );
};

export default MoodEnergyLog;