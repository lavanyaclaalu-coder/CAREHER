import React, { useState } from "react";
import axios from "axios";
import "../styles/bmipage.css";


export default function BMICalculator() {
    const [formData, setFormData] = useState({ weight: "", height: "", age: "", goal: "", });

    const [result, setResult] = useState(null); const [loading, setLoading] = useState(false);

    const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value, }); };

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);

        try {
            const res = await axios.post("http://localhost:8000/api/bmi/", formData);
            setResult(res.data);
        } catch (error) {
            console.error(error);
            setResult({
                bmi: "--",
                category: "Connection Error",
                suggestion: "Please check backend connection.",
                diet_tip: "Backend server should be running.",
                exercise: "Check Django API URL.",
            });
        }

        setLoading(false);

    };

    return (<div style={{ minHeight: "100vh", background: "lavender", padding: "40px", fontFamily: "Arial, sans-serif", }} > <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333", }} > BMI Calculator </h1>

        <div
            style={{
                maxWidth: "900px",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "30px",
            }}
        >
            {/* Input Box */}
            <div
                style={{
                    backgroundColor: "white",
                    padding: "30px",
                    borderRadius: "18px",
                    boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                }}
            >
                <h2 style={{ marginBottom: "20px" }}>Enter Details</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="number"
                        name="weight"
                        placeholder="Weight (kg)"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />

                    <input
                        type="number"
                        name="height"
                        placeholder="Height (cm)"
                        value={formData.height}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />

                    <select
                        name="goal"
                        value={formData.goal}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    >
                        <option value="">Select Goal</option>
                        <option value="Weight Loss">Weight Loss</option>
                        <option value="Weight Gain">Weight Gain</option>
                        <option value="Maintain Weight">Maintain Weight</option>
                    </select>

                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "14px",
                            border: "none",
                            borderRadius: "12px",
                            backgroundColor: "#7c5cff",
                            color: "white",
                            fontSize: "16px",
                            cursor: "pointer",
                            marginTop: "10px",
                        }}
                    >
                        {loading ? "Calculating..." : "Calculate BMI"}
                    </button>
                </form>
            </div>

            {/* Result Box */}
            <div
                style={{
                    backgroundColor: "white",
                    padding: "30px",
                    borderRadius: "18px",
                    boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
                }}
            >
                <h2 style={{ marginBottom: "20px" }}>BMI Result</h2>

                {result ? (
                    <>
                        <p><strong>BMI Value:</strong> {result.bmi}</p>
                        <p><strong>Category:</strong> {result.category}</p>
                        <p><strong>Suggestion:</strong> {result.suggestion}</p>
                        <p><strong>Diet Tip:</strong> {result.diet_tip}</p>
                        <p><strong>Exercise:</strong> {result.exercise}</p>
                    </>
                ) : (
                    <p>Fill the form and click Calculate BMI.</p>
                )}
            </div>
        </div>
    </div>

    );
}

const inputStyle = { width: "100%", padding: "14px", marginBottom: "15px", border: "1px solid #ddd", borderRadius: "10px", fontSize: "15px", outline: "none", boxSizing: "border-box", };
