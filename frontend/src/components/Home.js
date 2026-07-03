import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";


import { FaInstagram, FaYoutube, FaEnvelope } from "react-icons/fa";


const images = [
    "/images/bg1.jpg",
    "/images/bg2.jpg",
    "/images/bg3.jpg",
    "/images/bg4.jpg",
    "/images/bg5.jpg",
];

// ==================== JOURNAL PREVIEW DATA ====================
const journalPreviews = [
    {
        title: "Journal of Women's Health",
        category: "General Wellness",
        image:
            "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&q=80&auto=format&fit=crop",
        link: "https://www.liebertpub.com/journal/jwh",
    },
    {
        title: "Archives of Women's Mental Health",
        category: "Mental Wellness",
        image:
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80&auto=format&fit=crop",
        link: "https://www.springer.com/journal/737",
    },
    {
        title: "Women's Health Reports",
        category: "Fitness",
        image:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop",
        link: "https://home.liebertpub.com/publications/womens-health-reports/654/overview",
    },
    {
        title: "Menopause: The Journal of NAMS",
        category: "Mood Tracker",
        image:
            "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&q=80&auto=format&fit=crop",
        link: "https://journals.lww.com/menopausejournal/pages/default.aspx",
    },
];

export default function Home() {
    const [index, setIndex] = useState(0);

    // CHATBOT STATES

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    // SEND MESSAGE FUNCTION

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = input;

        setMessages((prev) => [
            ...prev,
            { sender: "user", text: userMsg },
        ]);

        setInput("");
        setLoading(true);

        try {
            const res = await fetch(
                "http://127.0.0.1:8000/api/chat/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ message: userMsg }),
                }
            );

            const data = await res.json();

            setMessages((prev) => [
                ...prev,
                { sender: "ai", text: data.reply },
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    sender: "ai",
                    text: "Error connecting to AI server",
                },
            ]);
        }

        setLoading(false);
    };

    return (
        <div
            className="home"
            style={{
                backgroundImage: `url(${images[index]})`,
            }}
        >

            {/* NAVBAR */}

            <nav className="navbar">
                <div className="logo-container">
                    <img
                        src="/images/logo.jpg"
                        alt="Logo"
                        className="img"
                    />

                    <h2>CareHer</h2>
                </div>
            </nav>

            {/* HERO */}

            <div className="hero">
                <h1>Empowering Women, Everyday Wellness</h1>

                <p className="quote">
                    "Care for your body, mind, and soul — because you
                    deserve it all."
                </p>

                {/* MODULE BUTTONS */}

                <div className="grid-container">
                    <a
                        href="/skincare"
                        className="grid-card skincare-card"
                    >
                        <div className="overlay">
                            <h2>Skincare</h2>
                            <p>
                                Let your skin breathe, glow and heal.
                            </p>
                        </div>
                    </a>

                    <a
                        href="/haircare"
                        className="grid-card haircare-card"
                    >
                        <div className="overlay">
                            <h2>Haircare</h2>
                            <p>
                                Your Hair carries your story treat it with
                                love.
                            </p>
                        </div>
                    </a>

                    <a
                        href="/nutrition"
                        className="grid-card nutrition-card"
                    >
                        <div className="overlay">
                            <h2>Nutrition</h2>
                            <p>
                                Nourish your body with the love it deserves.
                            </p>
                        </div>
                    </a>

                    <a
                        href="/Fitness"
                        className="grid-card wellness-card"
                    >
                        <div className="overlay">
                            <h2>Mental Wellness</h2>
                            <p>
                                Healing starts with gentle honesty.
                            </p>
                        </div>
                    </a>
                </div>
                <br></br>
                <br></br>
                <br></br>
                <br></br>

                <div
                    style={{
                        width: "100%",
                        padding: "100px 5%",
                        display: "flex",
                        justifyContent: "center",
                        boxSizing: "border-box",

                    }}
                >
                    <div
                        style={{
                            width: "100%",
                            maxWidth: "1400px",

                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",

                            gap: "50px",
                            alignItems: "center",

                            background: "rgba(255,255,255,0.15)",
                            backdropFilter: "blur(15px)",

                            border: "1px solid rgba(255,255,255,0.25)",

                            padding: "60px",
                            borderRadius: "35px",

                            boxShadow: "0 10px 35px rgba(0,0,0,0.12)",

                            boxSizing: "border-box",
                        }}
                    >
                        {/* LEFT SIDE */}

                        <div
                            style={{
                                width: "100%",
                            }}
                        >
                            <h1
                                style={{
                                    fontSize: "55px",
                                    color: "#5b0036",
                                    marginBottom: "25px",
                                    lineHeight: "1.3",
                                }}
                            >
                                Know About CareHer 💜
                            </h1>

                            <p
                                style={{
                                    color: "#4d2b4d",
                                    lineHeight: "2",
                                    fontSize: "18px",
                                    marginBottom: "35px",
                                }}
                            >
                                CareHer is a women wellness platform designed to
                                support skincare, haircare, nutrition, emotional
                                wellness and self-care in one beautiful space.
                                Explore healthy lifestyle guidance, wellness support
                                and personalized care created specially for women.
                            </p>

                            <Link
                                to="/About"
                                style={{
                                    display: "inline-block",
                                    padding: "16px 32px",
                                    background: "#5b0036",
                                    color: "white",
                                    textDecoration: "none",
                                    borderRadius: "15px",
                                    fontWeight: "bold",
                                    fontSize: "16px",
                                }}
                            >
                                Explore About Us
                            </Link>
                        </div>

                        {/* RIGHT SIDE */}

                        <div
                            style={{
                                width: "100%",

                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "22px",
                            }}
                        >
                            {/* CARD 1 */}

                            <div
                                style={{
                                    background: "rgba(255,255,255,0.28)",
                                    padding: "28px",
                                    borderRadius: "24px",

                                    border: "1px solid rgba(255,255,255,0.3)",

                                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                                }}
                            >
                                <h2
                                    style={{
                                        color: "#5b0036",
                                        marginBottom: "15px",
                                        fontSize: "24px",
                                    }}
                                >
                                    🌸 Smart Wellness
                                </h2>

                                <p
                                    style={{
                                        color: "#5e4162",
                                        lineHeight: "1.8",
                                        fontSize: "15px",
                                    }}
                                >
                                    Personalized skincare, nutrition and wellness
                                    support designed for healthy living.
                                </p>
                            </div>

                            {/* CARD 2 */}

                            <div
                                style={{
                                    background: "rgba(255,255,255,0.28)",
                                    padding: "28px",
                                    borderRadius: "24px",

                                    border: "1px solid rgba(255,255,255,0.3)",

                                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                                }}
                            >
                                <h2
                                    style={{
                                        color: "#5b0036",
                                        marginBottom: "15px",
                                        fontSize: "24px",
                                    }}
                                >
                                    💜 Self-Care
                                </h2>

                                <p
                                    style={{
                                        color: "#5e4162",
                                        lineHeight: "1.8",
                                        fontSize: "15px",
                                    }}
                                >
                                    Helping women build confidence and healthy
                                    self-care routines every day.
                                </p>
                            </div>

                            {/* CARD 3 */}

                            <div
                                style={{
                                    background: "rgba(255,255,255,0.28)",
                                    padding: "28px",
                                    borderRadius: "24px",

                                    border: "1px solid rgba(255,255,255,0.3)",

                                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                                }}
                            >
                                <h2
                                    style={{
                                        color: "#5b0036",
                                        marginBottom: "15px",
                                        fontSize: "24px",
                                    }}
                                >
                                    ✨ Beauty & Care
                                </h2>

                                <p
                                    style={{
                                        color: "#5e4162",
                                        lineHeight: "1.8",
                                        fontSize: "15px",
                                    }}
                                >
                                    Discover skincare and haircare guidance specially
                                    designed for women.
                                </p>
                            </div>

                            {/* CARD 4 */}

                            <div
                                style={{
                                    background: "rgba(255,255,255,0.28)",
                                    padding: "28px",
                                    borderRadius: "24px",

                                    border: "1px solid rgba(255,255,255,0.3)",

                                    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                                }}
                            >
                                <h2
                                    style={{
                                        color: "#5b0036",
                                        marginBottom: "15px",
                                        fontSize: "24px",
                                    }}
                                >
                                    🌿 Healthy Living
                                </h2>

                                <p
                                    style={{
                                        color: "#5e4162",
                                        lineHeight: "1.8",
                                        fontSize: "15px",
                                    }}
                                >
                                    Encouraging positivity, healthy habits and
                                    wellness in a simple way.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ================= CHATBOT SECTION ================= */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "40px",
                        alignItems: "center",
                        background: "#5b0036",
                        padding: "50px",
                        borderRadius: "35px",
                        boxShadow:
                            "0 10px 30px rgba(0,0,0,0.15)",
                    }}
                >
                    {/* LEFT SIDE */}

                    <div>
                        <h1
                            style={{
                                color: "white",
                                fontSize: "45px",
                                marginBottom: "20px",
                            }}
                        >
                            AI Wellness Chatbot 💜
                        </h1>

                        <p
                            style={{
                                color: "#f4d9ff",
                                lineHeight: "2",
                                fontSize: "17px",
                                marginBottom: "30px",
                            }}
                        >
                            Chat with our smart CareHer AI Assistant
                            powered for skincare, wellness, nutrition
                            and self-care guidance.
                        </p>

                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "18px",
                            }}
                        >
                            {[
                                "24/7 AI Support",
                                "Mood-Based Guidance",
                                "Smart Wellness Tips",
                                "Personalized Self-Care",
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        background: "#ffffff18",
                                        padding: "16px",
                                        borderRadius: "15px",
                                        color: "white",
                                    }}
                                >
                                    ✨ {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CHATBOX */}

                    <div
                        style={{
                            background: "white",
                            borderRadius: "30px",
                            padding: "25px",
                            height: "520px",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow:
                                "0 8px 25px rgba(0,0,0,0.15)",
                        }}
                    >
                        {/* HEADER */}

                        <div
                            style={{
                                background: "#f4d5ff",
                                padding: "18px",
                                borderRadius: "15px",
                                marginBottom: "20px",
                                color: "#5b0036",
                                fontWeight: "bold",
                                textAlign: "center",
                                fontSize: "20px",
                            }}
                        >
                            CareHer Assistant 💜
                        </div>

                        {/* CHAT AREA */}

                        <div
                            style={{
                                flex: 1,
                                overflowY: "auto",
                                display: "flex",
                                flexDirection: "column",
                                gap: "15px",
                                paddingRight: "10px",
                            }}
                        >
                            {messages.map((msg, index) => (
                                <div
                                    key={index}
                                    style={{
                                        alignSelf:
                                            msg.sender === "user"
                                                ? "flex-end"
                                                : "flex-start",

                                        background:
                                            msg.sender === "user"
                                                ? "#5b0036"
                                                : "#f4e3ff",

                                        color:
                                            msg.sender === "user"
                                                ? "white"
                                                : "#5b0036",

                                        padding: "14px 18px",
                                        borderRadius: "18px",
                                        maxWidth: "75%",
                                        lineHeight: "1.7",
                                        fontSize: "15px",
                                    }}
                                >
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        {/* INPUT */}

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                marginTop: "20px",
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Type your message..."
                                value={input}
                                onChange={(e) =>
                                    setInput(e.target.value)
                                }
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        sendMessage();
                                    }
                                }}
                                style={{
                                    flex: 1,
                                    padding: "15px",
                                    borderRadius: "15px",
                                    border: "1px solid #d7b3ff",
                                    outline: "none",
                                    fontSize: "15px",
                                }}
                            />

                            <button
                                onClick={sendMessage}
                                style={{
                                    padding: "15px 22px",
                                    border: "none",
                                    borderRadius: "15px",
                                    background: "#5b0036",
                                    color: "white",
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                    fontSize: "15px",
                                }}
                            >
                                {loading ? "Sending..." : "Send"}
                            </button>
                        </div>
                    </div>

                </div>

                {/* ================= EXPLORE JOURNALS SECTION ================= */}

                <div
                    style={{
                        width: "100%",
                        maxWidth: "1400px",
                        margin: "70px auto 0",
                        padding: "0 5%",
                        boxSizing: "border-box",
                    }}
                >
                    <div
                        style={{
                            textAlign: "center",
                            maxWidth: "600px",
                            margin: "0 auto 40px",
                        }}
                    >
                        <span
                            style={{
                                display: "inline-block",
                                fontSize: "12px",
                                letterSpacing: "0.14em",
                                textTransform: "uppercase",
                                color: "#a9639e",
                                fontWeight: 600,
                                marginBottom: "10px",
                            }}
                        >
                            Read &amp; Learn
                        </span>

                        <h2
                            style={{
                                fontSize: "34px",
                                color: "#5b0036",
                                margin: "0 0 12px",
                            }}
                        >
                            Explore Journals on Women's Health
                        </h2>

                        <p
                            style={{
                                color: "#6b5570",
                                fontSize: "15px",
                                lineHeight: "1.7",
                                margin: 0,
                            }}
                        >
                            A small shelf of trusted journals covering mental
                            wellness, fitness, mood, and more — pulled together
                            in one calm corner.
                        </p>
                    </div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(4, 1fr)",
                            gap: "22px",
                        }}
                    >
                        {journalPreviews.map((j) => (
                            <a
                                key={j.title}
                                href={j.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    background: "rgba(255,255,255,0.9)",
                                    borderRadius: "20px",
                                    overflow: "hidden",
                                    textDecoration: "none",
                                    color: "inherit",
                                    boxShadow: "0 8px 22px rgba(91,0,54,0.12)",
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <div style={{ position: "relative", height: "130px" }}>
                                    <img
                                        src={j.image}
                                        alt={j.title}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            display: "block",
                                        }}
                                    />
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: "10px",
                                            left: "10px",
                                            background: "rgba(91,0,54,0.8)",
                                            color: "#f4e3ff",
                                            fontSize: "11px",
                                            padding: "4px 10px",
                                            borderRadius: "999px",
                                        }}
                                    >
                                        {j.category}
                                    </span>
                                </div>

                                <div
                                    style={{
                                        padding: "14px 16px 18px",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "10px",
                                        flex: 1,
                                    }}
                                >
                                    <h3
                                        style={{
                                            fontSize: "15px",
                                            color: "#5b0036",
                                            margin: 0,
                                            lineHeight: "1.35",
                                        }}
                                    >
                                        {j.title}
                                    </h3>
                                    <span
                                        style={{
                                            fontSize: "13px",
                                            color: "#8a3c72",
                                            fontWeight: 600,
                                        }}
                                    >
                                        Read journal →
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>

                    <div style={{ display: "flex", justifyContent: "center" }}>
                        <Link
                            to="/journals"
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                marginTop: "36px",
                                padding: "13px 30px",
                                background: "#5b0036",
                                color: "white",
                                textDecoration: "none",
                                borderRadius: "999px",
                                fontSize: "14px",
                                fontWeight: 600,
                            }}
                        >
                            Open Journals Page <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

            </div>

            {/* ================= NAV LINE BEFORE FOOTER ================= */}

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "18px 6%",
                    background: "#f4e3ff",
                }}
            >
                <Link
                    to="/journals"
                    style={{
                        color: "#5b0036",
                        fontSize: "14px",
                        fontWeight: 600,
                        textDecoration: "none",
                    }}
                >
                    Explore all Women's Health Journals <span aria-hidden="true">→</span>
                </Link>
            </div>
            {/* ================= FOOTER ================= */}

            <footer
                style={{
                    background: "linear-gradient(135deg, #5b0036 0%, #7a1b55 100%)",
                    color: "#ffffff",
                    padding: "50px 8% 25px 8%",
                    fontFamily: "'Poppins', sans-serif",
                    marginTop: "60px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "30px",
                        maxWidth: "1300px",
                        margin: "0 auto",
                        paddingBottom: "30px",
                        borderBottom: "1px solid rgba(255,255,255,0.15)",
                    }}
                >
                    {/* BRAND */}
                    <div style={{ maxWidth: "320px" }}>
                        <h2
                            style={{
                                fontSize: "26px",
                                fontStyle: "italic",
                                fontWeight: 700,
                                color: "#ffffff",
                                marginBottom: "12px",
                            }}
                        >
                            CareHer 💜
                        </h2>
                        <p
                            style={{
                                fontSize: "14px",
                                lineHeight: "1.7",
                                color: "#f0d9ff",
                            }}
                        >
                            Empowering women, everyday wellness. Care for your body, mind
                            and soul — because you deserve it all.
                        </p>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3
                            style={{
                                fontSize: "16px",
                                fontWeight: 600,
                                marginBottom: "16px",
                                color: "#ffffff",
                            }}
                        >
                            Quick Links
                        </h3>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "10px",
                            }}
                        >
                            <a href="/home" style={{ color: "#f0d9ff", textDecoration: "none", fontSize: "14px" }}>
                                Home
                            </a>
                            <a href="/about" style={{ color: "#f0d9ff", textDecoration: "none", fontSize: "14px" }}>
                                About Us
                            </a>
                            <a href="/contact" style={{ color: "#f0d9ff", textDecoration: "none", fontSize: "14px" }}>
                                Contact Us
                            </a>
                        </div>
                    </div>

                    {/* SOCIALS */}
                    <div>
                        <h3
                            style={{
                                fontSize: "16px",
                                fontWeight: 600,
                                marginBottom: "16px",
                                color: "#ffffff",
                            }}
                        >
                            Connect With Us
                        </h3>
                        <div style={{ display: "flex", gap: "14px" }}>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    background: "rgba(255,255,255,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#ffffff",
                                    fontSize: "18px",
                                    textDecoration: "none",
                                    transition: "background 0.25s ease",
                                }}
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    background: "rgba(255,255,255,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#ffffff",
                                    fontSize: "18px",
                                    textDecoration: "none",
                                }}
                            >
                                <FaYoutube />
                            </a>

                            <a
                                href="mailto:careher46@gmail.com"
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    background: "rgba(255,255,255,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#ffffff",
                                    fontSize: "18px",
                                    textDecoration: "none",
                                }}
                            >
                                <FaEnvelope />
                            </a>
                        </div>
                    </div>
                </div>

                {/* COPYRIGHT */}
                <div
                    style={{
                        textAlign: "center",
                        paddingTop: "22px",
                        fontSize: "13px",
                        color: "#e0b8e8",
                    }}
                >
                    © 2026 CareHer. All Rights Reserved. Made with 💜 for women's wellness.
                </div>
            </footer>
        </div>
    );
}
