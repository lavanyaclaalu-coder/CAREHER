import { useState, useEffect } from "react";
import { markModuleVisited } from "../utils/Moduletracker";
import { useNavigate } from "react-router-dom";
import "../styles/Skincare.css";

/* ===================== Skincare.css ===================== */


import { problems } from "./Skindata";

export default function SkincarePage() {
    const navigate = useNavigate();

    useEffect(() => {
        markModuleVisited("skincare");
    }, []);


    return (
        <div className="skin-container">
            <h1>Derma Guide🌼✨</h1>

            {Object.keys(problems).map((group) => (
                <div key={group}>
                    <h2>{group}</h2>
                    <div className="problem-grid">
                        {problems[group].map((p) => (
                            <div
                                key={p.key}
                                className="problem-card"
                                onClick={() => navigate(`/problem/${p.key}`)}
                            >
                                <img src={p.img} alt={p.name} />
                                <p>{p.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            {/* SKIN EDUCATION SECTION */}

            <div
                style={{
                    padding: "60px 40px",
                    background: "#f8f9fa",
                    marginTop: "50px"
                }}
            >
                <h1
                    style={{
                        textAlign: "center",
                        color: "#d63384",
                        marginBottom: "40px",
                        fontSize: "40px"
                    }}
                >
                    Learn About Your Skin
                </h1>

                {/* What is Skin */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "30px",
                        alignItems: "center",
                        marginBottom: "50px"
                    }}
                >
                    <div>
                        <img
                            src="https://tse1.explicit.bing.net/th/id/OIP.q6bCCzOzbu99RGXuiaSnDwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                            alt="Skin Care"
                            style={{
                                width: "100%",
                                borderRadius: "15px",
                                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                            }}
                        />
                    </div>

                    <div>
                        <h2 style={{ color: "#d63384" }}>What is Skin?</h2>

                        <p style={{ lineHeight: "1.8", fontSize: "17px" }}>
                            Skin is the largest organ of the human body. It protects us from
                            harmful bacteria, pollution, UV rays and prevents moisture loss.
                            Healthy skin acts as a strong barrier while also helping regulate
                            body temperature and providing sensory functions.
                        </p>

                        <p style={{ lineHeight: "1.8", fontSize: "17px" }}>
                            Proper skincare helps maintain hydration, prevents acne,
                            slows aging signs, and improves overall skin appearance.
                        </p>
                    </div>
                </div>

                {/* Skin Layers */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "30px",
                        alignItems: "center",
                        marginBottom: "60px"
                    }}
                >
                    <div>
                        <h2 style={{ color: "#d63384" }}>Skin Structure</h2>

                        <div
                            style={{
                                background: "#fff",
                                padding: "20px",
                                borderRadius: "15px",
                                boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
                            }}
                        >
                            <h3>Epidermis</h3>
                            <p>
                                The outermost protective layer responsible for defending against
                                pollutants and bacteria.
                            </p>

                            <h3>Dermis</h3>
                            <p>
                                Contains collagen, elastin, sweat glands and hair follicles.
                            </p>

                            <h3>Hypodermis</h3>
                            <p>
                                Deepest layer that stores fat and helps cushion muscles and bones.
                            </p>
                        </div>
                    </div>

                    <div>
                        <img
                            src="https://media.geeksforgeeks.org/wp-content/uploads/20230316174511/Layers-of-Skin.png"
                            alt="Skin Layers"
                            style={{
                                width: "100%",
                                borderRadius: "15px",
                                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                            }}
                        />
                    </div>
                </div>

                {/* Skin Types */}


                <div
                    style={{
                        marginTop: "50px",
                        padding: "30px",
                        background: "#fff",
                        borderRadius: "20px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
                    }}
                >
                    <h2
                        style={{
                            textAlign: "center",
                            color: "#c44f7d",
                            marginBottom: "30px"
                        }}
                    >
                        Common Skin Types
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                            gap: "25px"
                        }}
                    >

                        {/* Normal Skin */}
                        <div
                            style={{
                                background: "#fff",
                                borderRadius: "15px",
                                overflow: "hidden",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                            }}
                        >
                            <img
                                src="data:image/webp;base64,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"
                                alt="Normal Skin"
                                style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover"
                                }}
                            />

                            <div style={{ padding: "20px" }}>
                                <h3 style={{ color: "#c44f7d" }}>Normal Skin</h3>
                                <p>Balanced moisture and oil production.</p>
                            </div>
                        </div>

                        {/* Dry Skin */}
                        <div
                            style={{
                                background: "#fff",
                                borderRadius: "15px",
                                overflow: "hidden",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                            }}
                        >
                            <img
                                src="https://th.bing.com/th/id/OIP.iWwisNHlYnz8b0A90_8RjgHaE8?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                                alt="Dry Skin"
                                style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover"
                                }}
                            />

                            <div style={{ padding: "20px" }}>
                                <h3 style={{ color: "#c44f7d" }}>Dry Skin</h3>
                                <p>Feels tight and may become flaky.</p>
                            </div>
                        </div>

                        {/* Oily Skin */}
                        <div
                            style={{
                                background: "#fff",
                                borderRadius: "15px",
                                overflow: "hidden",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                            }}
                        >
                            <img
                                src="https://th.bing.com/th/id/OIP.2GK6UJDV6RrPfiCOJDjPIAHaF1?w=209&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                                alt="Oily Skin"
                                style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover"
                                }}
                            />

                            <div style={{ padding: "20px" }}>
                                <h3 style={{ color: "#c44f7d" }}>Oily Skin</h3>
                                <p>
                                    Produces excess sebum and is more prone to clogged pores and acne.
                                </p>
                            </div>
                        </div>

                        {/* Sensitive Skin */}
                        <div
                            style={{
                                background: "#fff",
                                borderRadius: "15px",
                                overflow: "hidden",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                            }}
                        >
                            <img
                                src="https://dermaltherapy.com.au/wp-content/uploads/2024/07/Sensitive-Skin-101-Causes-Symptoms-Treatment.webp"
                                alt="Sensitive Skin"
                                style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover"
                                }}
                            />

                            <div style={{ padding: "20px" }}>
                                <h3 style={{ color: "#c44f7d" }}>Sensitive Skin</h3>
                                <p>Easily irritated by products or weather.</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Daily Routine */}
                <h2
                    style={{
                        textAlign: "center",
                        color: "#d63384",
                        marginBottom: "30px"
                    }}
                >
                    Daily Skincare Routine
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "30px",
                        marginBottom: "60px"
                    }}
                >
                    <div
                        style={{
                            background: "#fff",
                            padding: "25px",
                            borderRadius: "15px",
                            boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
                        }}
                    >
                        <h3 style={{ color: "#ff9800" }}>Morning Routine ☀️</h3>

                        <ol>
                            <li>Cleanser</li>
                            <li>Toner (Optional)</li>
                            <li>Moisturizer</li>
                            <li>Sunscreen SPF 30+</li>
                        </ol>
                    </div>

                    <div
                        style={{
                            background: "#fff",
                            padding: "25px",
                            borderRadius: "15px",
                            boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
                        }}
                    >
                        <h3 style={{ color: "#3f51b5" }}>Night Routine 🌙</h3>

                        <ol>
                            <li>Cleanser</li>
                            <li>Serum</li>
                            <li>Moisturizer</li>
                            <li>Eye Cream (Optional)</li>
                        </ol>
                    </div>
                </div>

                {/* Skin Needs */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "20px",
                        padding: "20px",
                        marginTop: "30px"
                    }}
                >
                    <div
                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "15px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            textAlign: "left",

                        }}
                    >
                        <h3 style={{ color: "#b051a9" }}>💧 Hydration</h3>
                        <p>
                            Hydrated skin appears plump and healthy.
                            Proper moisturizing helps maintain the skin barrier and prevents dryness.
                        </p>
                    </div>

                    <div
                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "15px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            textAlign: "left"
                        }}
                    >
                        <h3 style={{ color: "#b051a9" }}>☀️ Sun Protection</h3>
                        <p>
                            Daily sunscreen shields the skin from harmful UV rays. It helps prevent
                            premature aging, pigmentation, and sun damage.
                        </p>
                    </div>

                    <div
                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "15px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            textAlign: "left"
                        }}
                    >
                        <h3 style={{ color: "#b051a9" }}>🥗 Healthy Nutrition</h3>
                        <p>
                            A balanced diet rich in vitamins and antioxidants supports healthy,
                            glowing skin and improves overall skin function.
                        </p>
                    </div>

                    <div
                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "15px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            textAlign: "justify"
                        }}
                    >
                        <h3 style={{ color: "#b051a9" }}>🌙 Adequate Sleep</h3>
                        <p>
                            Good sleep allows the skin to repair and regenerate. It helps reduce
                            dullness, dark circles, and tired-looking skin.
                        </p>
                    </div>

                    <div
                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "15px",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            textAlign: "left"
                        }}
                    >
                        <h3 style={{ color: "#b051a9" }}>🚰 Proper Water Intake</h3>
                        <p>
                            Drinking enough water supports skin hydration from within. It helps
                            maintain elasticity and a fresh appearance.
                        </p>
                    </div>
                </div>

                {/* Journals */}
                <div
                    style={{
                        background: "#fff",
                        padding: "30px",
                        borderRadius: "20px",
                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
                    }}
                >
                    <h2
                        style={{
                            textAlign: "center",
                            color: "#d63384",
                            marginBottom: "20px"
                        }}
                    >
                        Research Journals & References
                    </h2>

                    <div style={{ padding: "20px" }}>

                        <h3 style={{ color: "#b051a9" }}>Journal of Cosmetic Dermatology</h3>
                        <a
                            href="https://onlinelibrary.wiley.com/journal/14732165"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visit Journal →
                        </a>

                        <h3 style={{ color: "#b051a9", marginTop: "20px" }}>
                            International Journal of Dermatology
                        </h3>
                        <a
                            href="https://onlinelibrary.wiley.com/journal/13654632"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visit Journal →
                        </a>

                        <h3 style={{ color: "#b051a9", marginTop: "20px" }}>
                            American Academy of Dermatology
                        </h3>
                        <a
                            href="https://www.aad.org"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visit Website →
                        </a>

                        <h3 style={{ color: "#b051a9", marginTop: "20px" }}>
                            NCBI Skin Care Research
                        </h3>
                        <a
                            href="https://www.ncbi.nlm.nih.gov/pmc/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visit Research Database →
                        </a>

                        <h3 style={{ color: "#b051a9", marginTop: "20px" }}>
                            Dermatology Research and Practice
                        </h3>
                        <a
                            href="https://www.hindawi.com/journals/drp/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visit Journal →
                        </a>

                    </div>

                </div>
            </div>

            <SkinFAQ />
        </div>
    );
}


const skinFAQ = [
    {
        question: "How often should I wash my face?",
        answer:
            "Most dermatologists recommend washing your face twice daily, once in the morning and once before bed."
    },
    {
        question: "Do I need sunscreen every day?",
        answer:
            "Yes. Sunscreen protects your skin from harmful UV rays and helps prevent premature aging and pigmentation."
    },
    {
        question: "What causes acne?",
        answer:
            "Acne can be caused by excess oil production, clogged pores, bacteria, hormonal changes, and stress."
    },
    {
        question: "How much water should I drink for healthy skin?",
        answer:
            "Drinking 2-3 liters of water daily helps maintain skin hydration and overall health."
    },
    {
        question: "Can oily skin skip moisturizer?",
        answer:
            "No. Oily skin still needs hydration. Use a lightweight, oil-free moisturizer."
    },
    {
        question: "What foods improve skin health?",
        answer:
            "Foods rich in vitamins A, C, E, omega-3 fatty acids, fruits, vegetables, and nuts support healthy skin."
    },
    {
        question: "How can I reduce dark spots?",
        answer:
            "Using sunscreen daily and ingredients like Vitamin C, Niacinamide, and Alpha Arbutin may help reduce dark spots."
    },
    {
        question: "How many hours of sleep are good for skin?",
        answer:
            "Around 7-9 hours of quality sleep helps skin repair and regenerate."
    },
    {
        question: "What is the best skincare routine?",
        answer:
            "A basic routine includes cleansing, moisturizing, and sunscreen during the day, with treatment products at night if needed."
    },

    {
        question: "What is my skin type?",
        answer:
            "Skin types are generally classified as Normal, Oily, Dry, Combination, and Sensitive. Understanding your skin type helps you choose suitable skincare products."
    },
    {
        question: "Can stress affect my skin?",
        answer:
            "Yes. Stress can trigger acne breakouts, increase skin sensitivity, and worsen conditions like eczema and psoriasis."
    },
    {
        question: "Why is my skin dry even after moisturizing?",
        answer:
            "Dry skin may result from dehydration, harsh cleansers, hot showers, or environmental factors. Using hydrating ingredients like hyaluronic acid can help."
    },
    {
        question: "Can I use Vitamin C every day?",
        answer:
            "Yes. Vitamin C is generally safe for daily use and helps brighten skin, reduce pigmentation, and protect against environmental damage."
    },
    {
        question: "What age should I start using anti-aging products?",
        answer:
            "Most people begin using preventive anti-aging products such as sunscreen and antioxidants in their early to mid-20s."
    },
    {
        question: "How long does it take to see skincare results?",
        answer:
            "Most skincare products require 4 to 12 weeks of consistent use before visible improvements appear."
    },
    {
        question: "Can lack of sleep cause skin problems?",
        answer:
            "Yes. Insufficient sleep can contribute to dull skin, dark circles, and slower skin repair."
    },
    {
        question: "Should I exfoliate my skin?",
        answer:
            "Exfoliation removes dead skin cells and improves texture. Most people should exfoliate 1–3 times per week depending on their skin type."
    },
    {
        question: "Why do I get dark circles under my eyes?",
        answer:
            "Dark circles can be caused by lack of sleep, genetics, stress, dehydration, or aging."
    },
    {
        question: "Can diet affect my skin?",
        answer:
            "Yes. A balanced diet rich in fruits, vegetables, healthy fats, and water can improve overall skin health."
    },
    {
        question: "Is natural skincare always better?",
        answer:
            "Not necessarily. Natural ingredients can be beneficial, but some may cause irritation. Always choose products based on your skin's needs."
    },
    {
        question: "Can I use multiple serums together?",
        answer:
            "Some serums work well together, while others may irritate the skin. Introduce products gradually and follow professional recommendations."
    },
    {
        question: "Why is sunscreen important indoors?",
        answer:
            "UV rays can penetrate windows, and prolonged exposure to screens may contribute to skin stress. Daily sunscreen is recommended."
    },
    {
        question: "How can I reduce oily skin naturally?",
        answer:
            "Use gentle cleansers, avoid over-washing, stay hydrated, and use lightweight oil-free moisturizers."
    },
    {
        question: "What ingredients help with acne?",
        answer:
            "Salicylic acid, benzoyl peroxide, niacinamide, and retinoids are commonly used to manage acne."
    },
    {
        question: "How do I know if a skincare product is causing irritation?",
        answer:
            "Signs include redness, itching, burning, excessive dryness, or breakouts shortly after using the product."
    },
    {
        question: "Can hormones affect skin health?",
        answer:
            "Yes. Hormonal changes during puberty, menstruation, pregnancy, or stress can affect oil production and trigger acne."
    },
    {
        question: "Why is hydration important for skin?",
        answer:
            "Proper hydration helps maintain skin elasticity, barrier function, and a healthy appearance."
    },
    {
        question: "What is a skin barrier?",
        answer:
            "The skin barrier is the outer protective layer that prevents moisture loss and protects against environmental damage."
    },
    {
        question: "Can skincare completely remove pores?",
        answer:
            "No. Pores are a natural part of the skin. Skincare can minimize their appearance but cannot permanently remove them."
    }
];

function SkinFAQ() {
    const [openIndex, setOpenIndex] = useState(null);
    return (
        <div
            style={{
                maxWidth: "900px",
                margin: "50px auto",
                padding: "20px"
            }}
        >
            <h2
                style={{
                    textAlign: "center",
                    color: "#d63384",
                    marginBottom: "30px"
                }}
            >
                Frequently Asked Skin Questions
            </h2>

            {skinFAQ.map((faq, index) => (
                <div
                    key={index}
                    style={{
                        marginBottom: "15px",
                        borderRadius: "12px",
                        overflow: "hidden",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                    }}
                >
                    <div
                        onClick={() =>
                            setOpenIndex(openIndex === index ? null : index)
                        }
                        style={{
                            background: "#fff",
                            padding: "18px",
                            cursor: "pointer",
                            fontWeight: "600",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}
                    >
                        {faq.question}
                        <span>
                            {openIndex === index ? "  ▴" : "▾"}
                        </span>
                    </div>

                    {openIndex === index && (
                        <div
                            style={{
                                background: "#f8f9fa",
                                padding: "18px",
                                lineHeight: "1.7"
                            }}
                        >
                            {faq.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}


