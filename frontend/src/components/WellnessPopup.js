import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { hasVisitedAllModules, hasPopupBeenShown, markPopupShown } from "../utils/Moduletracker";
import "../styles/WellnessPopup.css";

export default function WellnessPopup() {
    const [show, setShow] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const isLoggedIn = !!localStorage.getItem("user_id");

        if (isLoggedIn && hasVisitedAllModules() && !hasPopupBeenShown()) {
            setShow(true);
        }
    }, []);

    const handleViewScore = () => {
        markPopupShown();
        setShow(false);
        navigate("/wellness-score");
    };

    const handleDismiss = () => {
        markPopupShown();
        setShow(false);
    };

    if (!show) return null;

    return (
        <div className="wp-overlay">
            <div className="wp-modal">
                <div className="wp-icon">🌸</div>
                <h2 className="wp-title">You've explored it all!</h2>
                <p className="wp-text">
                    Skincare, Haircare, Nutrition and Mental Wellness — you've checked in on every part of your
                    self-care journey. Curious how you're doing overall?
                </p>

                <div className="wp-buttons">
                    <button className="wp-btn-primary" onClick={handleViewScore}>
                        See My Wellness Score
                    </button>
                    <button className="wp-btn-secondary" onClick={handleDismiss}>
                        Maybe later
                    </button>
                </div>
            </div>
        </div>
    );
}
