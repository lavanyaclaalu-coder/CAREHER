
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        dob: "",
        mobile: "",
        countryCode: "+91",
        password: "",
    });

    const navigate = useNavigate();

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Register user
    const handleRegister = async () => {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/register/",
                {
                    username: formData.name,
                    email: formData.email,
                    password: formData.password,
                    mobile: formData.mobile,
                }
            );

            console.log(response.data);
            alert("User Registered Successfully");

            // Redirect to login page
            navigate("/home");

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(
                JSON.stringify(
                    error.response?.data || "Error while saving user"
                )
            );
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.formBox}>
                <h2 style={styles.heading}>Create Account</h2>

                {/* Full Name */}
                <input
                    style={styles.input}
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                {/* Email */}
                <input
                    style={styles.input}
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                {/* Date of Birth */}
                <input
                    style={styles.input}
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                />

                {/* Mobile Number */}
                <div style={styles.phoneRow}>
                    <select
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        style={styles.select}
                    >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                    </select>

                    <input
                        style={styles.phoneInput}
                        type="text"
                        name="mobile"
                        placeholder="Mobile Number"
                        value={formData.mobile}
                        onChange={handleChange}
                    />
                </div>

                {/* Password */}
                <input
                    style={styles.input}
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                {/* Register Button */}
                <button
                    style={styles.button}
                    onClick={handleRegister}
                >
                    Register
                </button>

                {/* Login Link */}
                <p style={styles.loginText}>
                    Already have an account?{" "}
                    <Link to="/login" style={styles.loginLink}>
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;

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

    formBox: {
        width: "450px",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        padding: "40px",
        borderRadius: "20px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        border: "1px solid #e5d4ff",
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

    phoneRow: {
        display: "flex",
        gap: "10px",
        marginBottom: "18px",
    },

    select: {
        width: "30%",
        padding: "14px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        backgroundColor: "#ffffff",
        fontSize: "16px",
        outline: "none",
    },

    phoneInput: {
        width: "70%",
        padding: "14px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        fontSize: "16px",
        backgroundColor: "#ffffff",
        outline: "none",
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

    loginText: {
        marginTop: "20px",
        fontSize: "15px",
        color: "#555",
    },

    loginLink: {
        color: "#7c3aed",
        fontWeight: "bold",
        textDecoration: "none",
        marginLeft: "5px",
    },
};

