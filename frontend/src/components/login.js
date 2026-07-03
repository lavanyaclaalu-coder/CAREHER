import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function LoginPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        loginId: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.loginId || !formData.password) {
            alert("Please fill all fields");
            return;
        }

        setLoading(true);

        try {
            const res = await axios.post("http://127.0.0.1:8000/api/login/", {
                loginId: formData.loginId,
                password: formData.password,
            });

            // Save user info so the rest of the app knows who's logged in
            localStorage.setItem("user_id", res.data.id);
            localStorage.setItem("username", res.data.username);

            alert("Login successful ✅");
            navigate("/home");
        } catch (err) {
            const message = err.response?.data?.detail || "Login failed. Please check your credentials.";
            alert(message + " ❌");
        }

        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <div style={styles.loginBox}>
                <h2 style={styles.heading}>Welcome Back</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="loginId"
                        placeholder="Email / Phone / Username"
                        value={formData.loginId}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />

                    <button
                        type="submit"
                        style={styles.button}
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p>
                    Don't have an account?{" "}
                    <Link to="/register">
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f3e8ff",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
    },

    loginBox: {
        width: "420px",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        padding: "40px",
        borderRadius: "20px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        textAlign: "center",
    },

    heading: {
        fontSize: "32px",
        fontWeight: "bold",
        marginBottom: "30px",
        color: "#4b0082",
    },

    input: {
        width: "100%",
        padding: "14px",
        marginBottom: "18px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        fontSize: "16px",
        backgroundColor: "#ffffff",
        outline: "none",
        boxSizing: "border-box",
    },

    button: {
        width: "100%",
        padding: "14px",
        backgroundColor: "#d8b4fe",
        color: "#ffffff",
        border: "none",
        borderRadius: "10px",
        fontSize: "18px",
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: "10px",
    },
};
