import { useParams } from "react-router-dom";
import { useNavigate, } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import { details } from "./Skindata";

export default function ProblemDetails() {
    const { key } = useParams();
    const navigate = useNavigate();
    const data = details[key];



    const saveSkinCareData = async () => {
        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/skincare-history/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        user: 1, // Replace with the actual user ID
                        category: key,
                        skin_problem: data.title,
                        symptoms: data.symptoms.join(", "),
                        morning_routine: data.morning.join(", "),
                        night_routine: data.night.join(", "),
                        home_remedies: data.remedies.join(", ")
                    }),
                }
            );

            const result = await response.json();
            console.log(result);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        saveSkinCareData();
    }, [key, data]);

    if (!data) return <h2>Coming Soon 💖</h2>;
    console.log(data);
    return (
        <div className="details-page">
            <div className="back-button" onClick={() => navigate(-1)}>← Back</div>



            {/* HEADER */}
            <div className="header">
                <h1>{data.title}</h1>

            </div>

            {/* INFO CARDS */}
            <div className="grid">
                <div className="card">
                    <h3>Causes</h3>
                    <ul>{data.why.map((item, i) => <li key={i}>{item}</li>)}</ul>
                </div>

                <div className="card">
                    <h3>Symptoms</h3>
                    <ul>{data.symptoms.map((item, i) => <li key={i}>{item}</li>)}</ul>
                </div>

                <div className="card">
                    <h3>Tips</h3>
                    <p>{data.tips}</p>
                </div>
            </div>

            {/* ROUTINE */}
            <div className="routine">
                <div className="card">
                    <h3>☀️ Morning</h3>
                    <ul>{data.morning.map((m, i) => <li key={i}>{m}</li>)}</ul>
                </div>

                <div className="card">
                    <h3>🌙 Night</h3>
                    <ul>{data.night.map((n, i) => <li key={i}>{n}</li>)}</ul>
                </div>
            </div>

            {/* REMEDIES */}
            <div className="section">
                <h2>🌿 Home Remedies</h2>
                <div className="grid">
                    {data.remedies.map((r, i) => (
                        <div className="card small" key={i}>{r}</div>
                    ))}
                </div>
            </div>

            {/* PRODUCTS */}
            <div className="section">
                <h2>🛍️ Products</h2>
                <div className="grid">
                    {data.products.map((item, index) => (
                        <div className="card" key={index}>
                            <h4>{item.name}</h4>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                                <button>Buy Now</button>
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            {/* AVOID */}
            <div className="avoid">
                <h2>🚫 What to Avoid</h2>
                <ul>{data.avoid.map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>

            {/* DISCLAIMER */}
            <p className="disclaimer">
                ⚠️ AI-based suggestions. Not a medical diagnosis.
            </p>

        </div>


    );
}   