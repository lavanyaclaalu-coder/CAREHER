import { useNavigate, Link } from "react-router-dom";
import react from "react";
import "../styles/index.css";

export default function IndexPage() {
    const navigate = useNavigate();

    const handleExplore = () => {
        navigate("/register");
    };

    return (
        <div className="index-page">
            <div className="center-grid">

                <img
                    src="./images/logo.jpg"
                    alt="Logo"
                    className="main-logo"
                />

                <h1 className="main-heading">
                    your personal companion
                </h1>

                <p className="main-quote">
                    “Beauty begins the moment you decide to care for yourself.”
                </p>

                <p className="main-about">
                    Fitness • Skincare • Career Guidance • Smart AI Support
                </p>

                <button
                    className="explore-btn"
                    onClick={handleExplore}
                >
                    Explore Now
                </button>

            </div>
        </div>
    );
}