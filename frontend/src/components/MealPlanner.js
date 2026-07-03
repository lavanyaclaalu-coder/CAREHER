// MealPlanner.js

import React, { useState } from "react";
import axios from "axios";
import "../styles/Meal.css";

const MealPlanner = () => {
    const [formData, setFormData] = useState({
        age: "",
        weight: "",
        height: "",
        goal: "",
        dietType: "",
        allergies: "",
        waterIntake: "",
        mealsPerDay: "",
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
                "http://127.0.0.1:8000/api/meal-planner/",
                formData
            );

            setResult(response.data);
        } catch (error) {
            console.log(error);
            alert("Error submitting data");
        }
    };

    return (
        <div className="meal-container">
            <h1 className="meal-title">Weekly Meal Planner</h1>

            <form className="meal-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                    <select name="age" onChange={handleChange} required>
                        <option value="">Select Age</option>
                        <option>18-25</option>
                        <option>26-35</option>
                        <option>36-45</option>
                        <option>46+</option>
                    </select>

                    <input
                        type="number"
                        name="weight"
                        placeholder="Weight (kg)"
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="height"
                        placeholder="Height (cm)"
                        onChange={handleChange}
                        required
                    />

                    <select name="goal" onChange={handleChange} required>
                        <option value="">Select Goal</option>
                        <option>Weight Loss</option>
                        <option>Weight Gain</option>
                        <option>Maintain Weight</option>
                        <option>PCOS Management</option>
                    </select>

                    <select name="dietType" onChange={handleChange} required>
                        <option value="">Diet Preference</option>
                        <option>Vegetarian</option>
                        <option>Non-Vegetarian</option>
                        <option>Vegan</option>
                        <option>Eggetarian</option>
                    </select>

                    <input
                        type="text"
                        name="allergies"
                        placeholder="Food Allergies"
                        onChange={handleChange}
                    />

                    <select name="waterIntake" onChange={handleChange} required>
                        <option value="">Daily Water Intake</option>
                        <option>1-2 Litres</option>
                        <option>2-3 Litres</option>
                        <option>3+ Litres</option>
                    </select>

                    <select name="mealsPerDay" onChange={handleChange} required>
                        <option value="">Meals Per Day</option>
                        <option>3 Meals</option>
                        <option>4 Meals</option>
                        <option>5 Meals</option>
                        <option>6 Meals</option>
                    </select>
                </div>

                <button type="submit">Generate Meal Plan</button>
            </form>

            {result && (
                <div className="result-box">
                    <h2>Your Personalized Plan</h2>
                    <p><strong>Calories:</strong> {result.calories}</p>
                    <p><strong>Protein:</strong> {result.protein}</p>
                    <p><strong>Carbs:</strong> {result.carbs}</p>
                    <p><strong>Fats:</strong> {result.fats}</p>
                    <p><strong>Recommendation:</strong> {result.recommendation}</p>
                </div>
            )}
        </div>
    );
};

export default MealPlanner;


