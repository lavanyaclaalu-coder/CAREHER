// VitaminTracker.js

import React, { useState } from "react";
import axios from "axios";
import "../styles/Vitamin.css";

const VitaminTracker = () => {
    const [formData, setFormData] = useState({
        sunlightExposure: "",
        dairyIntake: "",
        fruitsIntake: "",
        leafyVeggies: "",
        tirednessLevel: "",
        hairFall: "",
        immunityLevel: "",
        supplementUsage: "",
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
                "http://127.0.0.1:8000/api/vitamin-tracker/",
                formData
            );

            setResult(response.data);
        } catch (error) {
            console.log(error);
            alert("Error submitting vitamin data");
        }
    };

    return (
        <div className="vitamin-container">
            <h1 className="vitamin-title">Vitamin & Supplement Tracker</h1>

            <form className="vitamin-form" onSubmit={handleSubmit}>
                <div className="vitamin-grid">

                    <select name="sunlightExposure" onChange={handleChange} required>
                        <option value="">Daily Sunlight Exposure</option>
                        <option>Less than 15 mins</option>
                        <option>15-30 mins</option>
                        <option>30+ mins</option>
                    </select>

                    <select name="dairyIntake" onChange={handleChange} required>
                        <option value="">Dairy Intake</option>
                        <option>Daily</option>
                        <option>Sometimes</option>
                        <option>Rarely</option>
                    </select>

                    <select name="fruitsIntake" onChange={handleChange} required>
                        <option value="">Fruit Intake</option>
                        <option>Daily</option>
                        <option>3-4 times/week</option>
                        <option>Rarely</option>
                    </select>

                    <select name="leafyVeggies" onChange={handleChange} required>
                        <option value="">Leafy Vegetables Intake</option>
                        <option>Daily</option>
                        <option>Sometimes</option>
                        <option>Rarely</option>
                    </select>

                    <select name="tirednessLevel" onChange={handleChange} required>
                        <option value="">Frequent Tiredness</option>
                        <option>Yes</option>
                        <option>No</option>
                        <option>Sometimes</option>
                    </select>

                    <select name="hairFall" onChange={handleChange} required>
                        <option value="">Hair Fall Issue</option>
                        <option>Low</option>
                        <option>Moderate</option>
                        <option>High</option>
                    </select>

                    <select name="immunityLevel" onChange={handleChange} required>
                        <option value="">Immunity Level</option>
                        <option>Strong</option>
                        <option>Average</option>
                        <option>Weak</option>
                    </select>

                    <select name="supplementUsage" onChange={handleChange} required>
                        <option value="">Taking Supplements?</option>
                        <option>Yes - Regularly</option>
                        <option>Sometimes</option>
                        <option>No</option>
                    </select>

                </div>

                <button type="submit">Generate Vitamin Report</button>
            </form>

            {result && (
                <div className="vitamin-result">
                    <h2>Your Nutrition Analysis</h2>
                    <p><strong>Vitamin Deficiency Risk:</strong> {result.deficiency_risk}</p>
                    <p><strong>Most Needed Vitamin:</strong> {result.priority_vitamin}</p>
                    <p><strong>Suggested Foods:</strong> {result.food_suggestions}</p>
                    <p><strong>Recommended Supplement:</strong> {result.supplement_advice}</p>
                    <p><strong>Health Recommendation:</strong> {result.recommendation}</p>
                </div>
            )}
        </div>
    );
};

export default VitaminTracker;