import React, { useState, useEffect } from "react";
import axios from "axios";
import { markModuleVisited } from "../utils/Moduletracker";
import "../styles/Haircare.css";

function HairReportForm() {
  const [formData, setFormData] = useState({
    hair_type: "",
    scalp_type: "",
    hair_fall_level: "",
    damage_symptoms: "",
    stress_level: "",
    water_intake: "",
    sleep_hours: "",
    diet_type: ""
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
        "http://127.0.0.1:8000/api/hairreport/",
        formData
      );

      setResult(response.data);
      alert("Hair Report Generated Successfully");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Something went wrong");
    }
  };


  useEffect(() => {
    markModuleVisited("haircare");
  }, []);
  return (
    <div className="main-container">

      {/* Form Section */}
      <div className="form-card">
        <h1>Hair Health Analysis</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid-contain">

            <select name="hair_type" onChange={handleChange} required>
              <option value="">Select Hair Type</option>
              <option>Straight</option>
              <option>Wavy</option>
              <option>Curly</option>
              <option>Coily</option>
            </select>

            <select name="scalp_type" onChange={handleChange} required>
              <option value="">Select Scalp Type</option>
              <option>Oily</option>
              <option>Dry</option>
              <option>Normal</option>
              <option>Dandruff</option>
            </select>

            <select name="hair_fall_level" onChange={handleChange} required>
              <option value="">Select Hair Fall Level</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select name="damage_symptoms" onChange={handleChange} required>
              <option value="">Select Damage Symptoms</option>
              <option>Split Ends</option>
              <option>Breakage</option>
              <option>Dryness</option>
              <option>Frizz</option>
            </select>

            <select name="stress_level" onChange={handleChange} required>
              <option value="">Select Stress Level</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select name="water_intake" onChange={handleChange} required>
              <option value="">Water Intake (Litres)</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4+</option>
            </select>

            <select name="sleep_hours" onChange={handleChange} required>
              <option value="">Sleep Hours</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8+</option>
            </select>

            <select name="diet_type" onChange={handleChange} required>
              <option value="">Select Diet Type</option>
              <option>Vegetarian</option>
              <option>Non-Vegetarian</option>
            </select>
          </div>

          <button type="submit">Generate Report</button>
        </form>
      </div>

      {/* Result Section moved BELOW */}
      {result && (
        <div className="result-card">
          <h2>Generated Report</h2>

          <p><strong>Hair Score:</strong> {result.hair_score}</p>
          <p><strong>Hair Fall Prediction:</strong> {result.hair_fall_prediction}</p>
          <p><strong>Damage Analysis:</strong> {result.damage_analysis}</p>

          <h3>Recommended Products</h3>
          <p>Shampoo: {result.product_recommendation.shampoo}</p>
          <p>Oil: {result.product_recommendation.oil}</p>
          <p>Serum: {result.product_recommendation.serum}</p>
          <p>Mask: {result.product_recommendation.mask}</p>

          <h3>Diet Plan</h3>
          <ul>
            {result.diet_plan.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      {/* HAIR EDUCATION SECTION */}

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
            color: "#8b5e3c",
            marginBottom: "40px"
          }}
        >
          🌿 Hair Health & Wellness Guide
        </h1>

        {/* Discover Your Hair */}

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
            <img
              src="https://tse1.explicit.bing.net/th/id/OIP.a2yepKVwHbVgCw22sGg8TwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Healthy Hair"
              style={{
                width: "100%",
                borderRadius: "15px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
              }}
            />
          </div>

          <div>
            <h2 style={{ color: "#8b5e3c" }}>
              🌿 Discover Your Hair
            </h2>

            <p style={{ lineHeight: "1.8" }}>
              Hair is more than just appearance. It protects the scalp,
              regulates temperature, and reflects overall health.
              Understanding your hair helps you choose suitable products
              and maintain strong, healthy strands.
            </p>

            <p style={{ lineHeight: "1.8" }}>
              Proper hair care can reduce hair fall, improve shine,
              strengthen roots, and support healthy growth.
            </p>
          </div>
        </div>

        {/* Understanding Hair Health */}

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
            <h2 style={{ color: "#8b5e3c" }}>
              🧬 Understanding Hair Health
            </h2>

            <p style={{ lineHeight: "1.8" }}>
              Hair is a keratin-based filament that grows from follicles in the skin, consisting of
              a visible shaft and a biologically active root embedded in the follicle.
              Hair health depends on the structure and function of the hair and scalp. Hair grows
              from tiny organs in the skin called hair follicles, which receive oxygen and nutrients through blood vessels.
              The hair shaft has three layers: the cuticle (protective outer layer), cortex (provides strength, elasticity, and color),
              and sometimes the medulla (inner core). Hair grows through three stages: anagen (growth), catagen (transition), and
              telogen (resting). Healthy hair requires enough protein, vitamins, minerals, and proper hydration. Sebaceous glands produce
              sebum, a natural oil that keeps the hair and scalp moisturized. Factors such as hormones, genetics, nutrition, blood circulation,
              and environmental conditions influence hair growth, strength, and shine..</p>


            <p style={{ lineHeight: "1.8" }}>
              The hair anatomy includes the 'hair shaft' (the visible part), the 'hair follicle' (the root structure within the skin), and the 'hair bulb', where new hair cells are produced. The 'dermal papilla' supplies nutrients through blood vessels, while the 'sebaceous gland' secretes oil to keep the hair and scalp healthy and protected.

            </p>
          </div>

          <div>
            <img
              src="https://png.pngtree.com/png-clipart/20220511/original/pngtree-human-hair-anatomy-infographics-with-cross-section-of-skin-layers-hair-png-image_7700193.png"
              alt="Hair Health"
              style={{
                width: "100%",
                borderRadius: "15px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
              }}
            />
          </div>
        </div>



        {/* Hair Types */}

        <h2
          style={{
            textAlign: "center",
            color: "#8b5e3c",
            marginBottom: "30px"
          }}
        >
          ✨ Hair Texture & Types
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "25px",
            marginBottom: "60px"
          }}
        >
          {[
            {
              name: "Straight Hair",
              image:
                "https://cdn2.stylecraze.com/wp-content/uploads/2021/03/Understanding-Different-Types-Of-Straight-Hair.jpg",
              desc: "Naturally smooth and shiny."
            },
            {
              name: "Wavy Hair",
              image:
                "https://www.shutterstock.com/image-photo/portrait-beautiful-girl-luxurious-curly-600nw-2250115561.jpg",
              desc: "Soft S-shaped pattern."
            },
            {
              name: "Curly Hair",
              image:
                "https://thumbs.dreamstime.com/b/back-view-woman-long-curly-black-hair-back-view-woman-long-curly-black-hair-against-plain-background-325755097.jpg",
              desc: "Defined curls with volume."
            },
            {
              name: "Coily Hair",
              image:
                "https://evalectric.com/wp-content/uploads/hair-type-coily.jpg",
              desc: "Tightly coiled texture."
            }
          ].map((hair, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={hair.image}
                alt={hair.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover"
                }}
              />

              <div style={{ padding: "20px" }}>
                <h3>{hair.name}</h3>
                <p>{hair.desc}</p>
              </div>
            </div>
          ))}
        </div>



        <div style=
          {{
            textalign: "center",
            margin: "40px 0"
          }}>
          <h2 style={{ color: "#8B5E3C", fontSize: "28px" }}>
            Essentials for Healthy Hair💧

          </h2>
        </div>

        <div style=
          {{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            margin: "20px 0"
          }}
        >

          <div style=
            {{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              textAlign: "center"
            }}>
            <h3>🥗 Balanced Nutrition</h3>
            <p style={{ color: "#666", fontSize: "14px" }}>
              Provides vitamins and proteins needed for stronger, healthier hair growth.
            </p>
          </div>

          <div style=
            {{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxshadow: "0 2px 10px rgba(0,0,0,0.08)",
              textalign: "center"
            }}>
            <h3>😴 Quality Sleep</h3>
            <p style=
              {{
                color: "#666",
                fontSize: "14px"
              }}>
              Supports cell repair and helps reduce stress-related hair fall.
            </p>
          </div>

          <div style=
            {{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxshadow: "0 2px 10px rgba(0,0,0,0.08)",
              textalign: "center"
            }}>
            <h3>🏆 Scalp Care</h3>
            <p style=
              {{
                color: "#666",
                fontSize: "14px"
              }}>
              Maintains a clean scalp and promotes healthy hair follicles.
            </p>
          </div>

          <div style=
            {{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxshadow: "0 2px 10px rgba(0,0,0,0.08)",
              textalign: "center"
            }}>
            <h3>🔥 Heat Protection</h3>
            <p style=
              {{
                color: "#666",
                fontSize: "14px"
              }}>
              Prevents damage, dryness, and breakage caused by styling tools.
            </p>
          </div>

          <div style=
            {{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxshadow: "0 2px 10px rgba(0,0,0,0.08)",
              textalign: "center"
            }}>
            <h3>✂️ Regular Trims</h3>
            <p style=
              {{
                color: "#666",
                fontSize: "14px"
              }}>
              Removes split ends and keeps hair looking healthy and fresh.
            </p>
          </div>

        </div>

        {/* Research Journals Section */}

        <h2
          style={{
            textAlign: "center",
            color: "#d63384",
            marginBottom: "40px",
            marginTop: "60px"
          }}
        >
          📚 Research Journals & References
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "25px",
            marginBottom: "50px"
          }}
        >
          {/* Card 1 */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ color: "#b35bb3" }}>
              International Journal of Trichology
            </h3>

            <a
              href="https://journals.lww.com/ijot"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Journal →
            </a>
          </div>

          {/* Card 2 */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ color: "#b35bb3" }}>
              Journal of Cosmetic Dermatology
            </h3>

            <a
              href="https://onlinelibrary.wiley.com/journal/14732165"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Journal →
            </a>
          </div>

          {/* Card 3 */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ color: "#b35bb3" }}>
              Skin Appendage Disorders
            </h3>

            <a
              href="https://karger.com/sad"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Journal →
            </a>
          </div>

          {/* Card 4 */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ color: "#b35bb3" }}>
              Journal of Investigative Dermatology
            </h3>

            <a
              href="https://www.jidonline.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Website →
            </a>
          </div>

          {/* Card 5 */}
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ color: "#b35bb3" }}>
              NCBI Hair Research Database
            </h3>

            <a
              href="https://www.ncbi.nlm.nih.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Research Database →
            </a>
          </div>
        </div>

        <HairFAQ />
      </div>

    </div>
  );
}

const hairFAQ = [
  {
    question: "How often should I wash my hair?",
    answer: "Most people should wash their hair 2–3 times a week depending on their scalp type and oil production."
  },
  {
    question: "What causes hair fall?",
    answer: "Hair fall can occur due to stress, genetics, hormonal changes, poor nutrition, or scalp conditions."
  },
  {
    question: "Can stress affect hair growth?",
    answer: "Yes. High stress levels can disrupt the hair growth cycle and increase hair shedding."
  },
  {
    question: "Which vitamins are important for healthy hair?",
    answer: "Biotin, Vitamin D, Iron, Zinc, and Vitamin B12 support healthy hair growth."
  },
  {
    question: "Does trimming hair make it grow faster?",
    answer: "No. Trimming prevents split ends and breakage but does not increase growth speed."
  },
  {
    question: "Is daily shampooing harmful?",
    answer: "Daily shampooing may remove natural oils and cause dryness in some hair types."
  },
  {
    question: "How can I reduce dandruff?",
    answer: "Using anti-dandruff shampoos and maintaining scalp hygiene can help control dandruff."
  },
  {
    question: "Does drinking water improve hair health?",
    answer: "Yes. Proper hydration helps keep hair healthy, soft, and less prone to dryness."
  },
  {
    question: "Why does hair become frizzy?",
    answer: "Frizz is usually caused by dryness, humidity, or damage to the hair cuticle."
  },
  {
    question: "How can I prevent heat damage?",
    answer: "Apply a heat protectant and avoid excessive use of straighteners and curling tools."
  },
  {
    question: "Is oiling good for hair?",
    answer: "Hair oils help moisturize the scalp, reduce dryness, and improve hair softness."
  },
  {
    question: "Which foods promote healthy hair?",
    answer: "Protein-rich foods, leafy greens, fruits, nuts, and seeds support healthy hair growth."
  },
  {
    question: "What causes split ends?",
    answer: "Split ends occur when the hair shaft becomes damaged due to heat, friction, or dryness."
  },
  {
    question: "Can genetics cause hair loss?",
    answer: "Yes. Hereditary hair loss is one of the most common causes of hair thinning."
  },
  {
    question: "How much sleep is needed for healthy hair?",
    answer: "Adults should aim for 7–9 hours of sleep to support healthy hair growth."
  },
  {
    question: "What is a healthy scalp?",
    answer: "A healthy scalp is clean, balanced, and free from irritation, flakes, and excessive oil."
  },
  {
    question: "Can hair texture change over time?",
    answer: "Yes. Hormones, aging, and environmental factors can influence hair texture."
  },
  {
    question: "Why does hair become dry?",
    answer: "Dry hair can result from heat styling, over-washing, weather conditions, or chemical treatments."
  },
  {
    question: "Is brushing hair beneficial?",
    answer: "Gentle brushing helps distribute natural oils and reduce tangles."
  },
  {
    question: "What causes an itchy scalp?",
    answer: "An itchy scalp may result from dandruff, dryness, allergies, or product buildup."
  },
  {
    question: "Can exercise improve hair health?",
    answer: "Exercise improves blood circulation, which supports healthy hair follicles."
  },
  {
    question: "Does sunlight damage hair?",
    answer: "Excessive sun exposure can weaken hair strands and increase dryness."
  },
  {
    question: "How fast does hair grow?",
    answer: "Hair typically grows around 1–1.5 centimeters per month."
  },
  {
    question: "Does smoking affect hair growth?",
    answer: "Yes. Smoking may reduce blood flow to hair follicles and contribute to hair loss."
  },
  {
    question: "How can I maintain healthy hair?",
    answer: "Eat a balanced diet, stay hydrated, manage stress, and follow a proper hair care routine."
  }
];

function HairFAQ() {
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
        Frequently Asked Hair Questions
      </h2>

      {hairFAQ.map((faq, index) => (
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

export default HairReportForm;