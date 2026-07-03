import React, { useState } from "react";
import axios from "axios";
import "../styles/Contact.css";

export default function ContactPage() {

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        type: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.phone || !formData.email || !formData.message) {
            alert("Please fill all fields");
            return;
        }

        try {
            await axios.post("http://127.0.0.1:8000/contact/", formData);

            alert("Your complaint/query has been submitted 💜");

            setFormData({
                name: "",
                phone: "",
                email: "",
                type: "",
                message: ""
            });

        } catch (error) {
            console.error(error);
            alert("Something went wrong ❌");
        }
    };

    return (
        <div className="contact-container">

            <div className="contact-box">
                <h2>Contact & Support</h2>
                <p className="subtitle">We’re here to help you 💜</p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Mobile Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Issue Type</option>
                        <option>Complaint</option>
                        <option>Technical Issue</option>
                        <option>Feedback</option>
                        <option>General Query</option>
                    </select>

                    <textarea
                        name="message"
                        placeholder="Describe your issue or question..."
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className="contact-btn">
                        Submit
                    </button>

                </form>
            </div>

        </div>
    );
}