import React from 'react';
import { useState, useEffect } from 'react';
import { markModuleVisited } from "../utils/Moduletracker";
import { Link } from 'react-router-dom';
import '../styles/nutrition.css';


const Dashboard = () => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const faqs = [
    {
      question: "What is a balanced diet?",
      answer: "A balanced diet contains carbohydrates, proteins, healthy fats, vitamins, minerals, and water. It provides all the nutrients your body needs for optimal health."
    },
    {
      question: "Why is nutrition important?",
      answer: "Nutrition fuels the body and supports growth, immunity, and overall well-being. Good nutrition helps prevent many chronic diseases."
    },
    {
      question: "How much water should I drink daily?",
      answer: "Most adults need 2–3 liters of water daily. Requirements vary based on activity level, climate, and health conditions."
    },
    {
      question: "What are carbohydrates?",
      answer: "Carbohydrates are the body's primary energy source. They are found in foods like rice, bread, fruits, vegetables, and grains."
    },
    {
      question: "Why are proteins important?",
      answer: "Proteins help build and repair muscles, tissues, and organs. They are essential for growth and recovery."
    },
    {
      question: "What are healthy fats?",
      answer: "Healthy fats support brain function and heart health. Good sources include nuts, seeds, olive oil, and avocados."
    },
    {
      question: "What foods are rich in vitamins?",
      answer: "Fruits, vegetables, dairy products, and whole foods are excellent sources of essential vitamins."
    },
    {
      question: "Why are minerals important?",
      answer: "Minerals help maintain strong bones, healthy muscles, and proper nerve function. Common minerals include calcium and iron."
    },
    {
      question: "Can nutrition affect immunity?",
      answer: "Yes, proper nutrition strengthens the immune system and helps the body fight infections more effectively."
    },
    {
      question: "What is dietary fiber?",
      answer: "Dietary fiber supports healthy digestion and gut health. It is found in fruits, vegetables, legumes, and whole grains."
    },
    {
      question: "How can I improve my eating habits?",
      answer: "Eat more whole foods, drink enough water, and reduce processed foods. Small consistent changes create lasting results."
    },
    {
      question: "Why is breakfast important?",
      answer: "Breakfast provides energy after an overnight fast and helps improve concentration and productivity."
    },
    {
      question: "Can poor nutrition cause fatigue?",
      answer: "Yes, nutrient deficiencies and unhealthy eating patterns can lead to low energy and tiredness."
    },
    {
      question: "What are antioxidants?",
      answer: "Antioxidants protect cells from damage caused by free radicals. They are abundant in colorful fruits and vegetables."
    },
    {
      question: "How much protein do I need daily?",
      answer: "Protein needs vary by age, weight, and activity level. Most adults require around 0.8 grams per kilogram of body weight."
    },
    {
      question: "Can nutrition help with weight management?",
      answer: "Yes, balanced nutrition supports healthy weight loss or maintenance by providing proper nutrients and controlling hunger."
    },
    {
      question: "What are whole grains?",
      answer: "Whole grains contain all parts of the grain and provide more fiber and nutrients than refined grains."
    },
    {
      question: "Why should I eat fruits daily?",
      answer: "Fruits provide vitamins, minerals, antioxidants, and fiber that support overall health and disease prevention."
    },
    {
      question: "How many meals should I eat per day?",
      answer: "There is no universal number. Focus on balanced meals that fit your lifestyle and nutritional needs."
    },
    {
      question: "Can dehydration affect health?",
      answer: "Yes, dehydration may cause headaches, fatigue, dizziness, and reduced concentration."
    },
    {
      question: "What is mindful eating?",
      answer: "Mindful eating involves paying attention to hunger and fullness cues while enjoying food without distractions."
    },
    {
      question: "Why are vegetables important?",
      answer: "Vegetables are rich in nutrients and fiber while being low in calories, making them essential for a healthy diet."
    },
    {
      question: "What causes nutritional deficiencies?",
      answer: "Poor dietary choices, certain medical conditions, and inadequate nutrient intake can cause deficiencies."
    },
    {
      question: "What foods are rich in iron?",
      answer: "Iron-rich foods include spinach, lentils, beans, red meat, and fortified cereals."
    },
    {
      question: "Why is calcium important?",
      answer: "Calcium helps build strong bones and teeth while supporting muscle and nerve function."
    },
    {
      question: "Can nutrition improve brain health?",
      answer: "Yes, nutrients such as omega-3 fats, vitamins, and antioxidants support memory and cognitive function."
    },
    {
      question: "What foods support heart health?",
      answer: "Fruits, vegetables, whole grains, nuts, fish, and healthy oils are beneficial for heart health."
    },
    {
      question: "How can I reduce sugar intake?",
      answer: "Limit sugary drinks and processed snacks while choosing whole foods and natural sources of sweetness."
    },
    {
      question: "What are superfoods?",
      answer: "Superfoods are nutrient-dense foods such as berries, spinach, salmon, nuts, and seeds that offer multiple health benefits."
    },
    {
      question: "How can I maintain a healthy diet long-term?",
      answer: "Focus on balance, variety, hydration, and consistency rather than restrictive diets. Sustainable habits lead to lasting results."
    }
  ];
  useEffect(() => {
    markModuleVisited("nutrition");
  }, []);

  return (

    <div className="dashboard-container">
      <h1 className="dashboard-title">Nutrition & Wellness</h1>
      <div className="modules-grid">
        <Link to="/meal-planner" className="module-box">
          <img src="https://tse1.mm.bing.net/th/id/OIP.03WIomFTlB30193F7Vus3wHaE8?pid=Api&P=0&h=180" alt="Meal Planner" />
          <h2>Meal Planner</h2>
        </Link>

        <Link to="/mood-log" className="module-box">
          <img src="https://tse2.mm.bing.net/th/id/OIP.IaSgM_KkBLCKGlfI0uwdmQHaD4?pid=Api&P=0&h=180" alt="Mood & Energy Log" />
          <h2>Mood & Energy Log</h2>
        </Link>
        <Link to="/vitamin-tracker" className="module-box">
          <img src="https://i.etsystatic.com/41305535/r/il/722a15/5792481325/il_fullxfull.5792481325_lb23.jpg" alt="Vitamin Tracker" />
          <h2>Vitamin Tracker</h2>
        </Link>
      </div>

      {/* Nutrition Types Section */}
      <div
        style={{
          padding: "50px 30px",
          backgroundColor: "#f8f9fa",
          marginTop: "40px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "36px",
            color: "#2c3e50",
            marginBottom: "15px",
          }}
        >
          Essential Types of Nutrition
        </h2>

        <p
          style={{
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto 40px",
            color: "#555",
            fontSize: "17px",
            lineHeight: "1.7",
          }}
        >
          Nutrition is the foundation of a healthy life. Different nutrients
          support various body functions such as growth, energy production,
          immunity, and overall well-being. Explore the major nutrients below.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
          }}
        >
          {/* Protein */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f"
              alt="Protein Foods"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#27ae60" }}>Protein</h3>
              <p>
                Proteins are the building blocks of the body. They help repair
                tissues, build muscles, and support healthy skin, hair, and organs.
                Common sources include eggs, fish, chicken, beans, and dairy
                products.
              </p>
            </div>
          </div>

          {/* Carbohydrates */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff"
              alt="Carbohydrates"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#f39c12" }}>Carbohydrates</h3>
              <p>
                Carbohydrates are the body's primary source of energy. They fuel the
                brain, muscles, and daily activities. Healthy sources include whole
                grains, fruits, vegetables, oats, and brown rice.
              </p>
            </div>
          </div>

          {/* Healthy Fats */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5"
              alt="Healthy Fats"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#e74c3c" }}>Healthy Fats</h3>
              <p>
                Healthy fats support brain function, hormone production, and heart
                health. Avocados, nuts, seeds, olive oil, and fatty fish are
                excellent sources of beneficial fats.
              </p>
            </div>
          </div>

          {/* Vitamins */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1610832958506-aa56368176cf"
              alt="Vitamins"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#8e44ad" }}>Vitamins</h3>
              <p>
                Vitamins help regulate important body functions, strengthen immunity,
                and maintain healthy skin and vision. Fruits and vegetables are rich
                in essential vitamins.
              </p>
            </div>
          </div>

          {/* Minerals */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352"
              alt="Minerals"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#3498db" }}>Minerals</h3>
              <p>
                Minerals such as calcium, iron, magnesium, and potassium are vital
                for bone strength, oxygen transport, muscle movement, and overall
                body health.
              </p>
            </div>
          </div>
          {/* calcium */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="data:image/webp;base64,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"
              alt="Calcium Rich Foods"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#27ae60" }}>Calcium</h3>
              <p>
                Calcium is essential for building and maintaining strong bones and teeth.
                It also supports muscle function and nerve transmission. Dairy products,
                leafy greens, and fortified foods are excellent sources of calcium.
              </p>
            </div>
          </div>

          {/* Water */}
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d"
              alt="Water"
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#16a085" }}>Water</h3>
              <p>
                Water is essential for life. It helps regulate body temperature,
                transport nutrients, remove waste, and keep organs functioning
                efficiently throughout the day.
              </p>
            </div>
          </div>

        </div>

      </div>{/* ===================== NUTRITION BENEFITS SECTION ===================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "60px 30px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "36px",
            marginBottom: "15px",
            color: "#2c3e50",
          }}
        >
          Benefits of Good Nutrition
        </h2>

        <p
          style={{
            textAlign: "center",
            maxWidth: "800px",
            margin: "0 auto 40px",
            color: "#666",
            lineHeight: "1.8",
          }}
        >
          Proper nutrition supports every function of the body. Eating a balanced
          diet helps improve physical health, mental well-being, and overall quality
          of life.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
          }}
        >
          {[
            {
              title: "Boosts Energy",
              desc: "Provides the fuel needed for daily activities, exercise, and overall productivity.",
            },
            {
              title: "Strengthens Immunity",
              desc: "Supports the immune system and helps the body fight infections effectively.",
            },
            {
              title: "Supports Brain Health",
              desc: "Essential nutrients improve concentration, memory, and cognitive performance.",
            },
            {
              title: "Promotes Healthy Growth",
              desc: "Important for muscle development, tissue repair, and body maintenance.",
            },
            {
              title: "Improves Heart Health",
              desc: "A balanced diet helps maintain healthy cholesterol and blood pressure levels.",
            },
            {
              title: "Maintains Healthy Weight",
              desc: "Proper nutrition helps manage body weight and prevent obesity.",
            },
            {
              title: "Enhances Skin & Hair",
              desc: "Nutrients support healthy skin, stronger hair, and better appearance.",
            },
            {
              title: "Supports Bone Strength",
              desc: "Calcium, vitamin D, and minerals help maintain strong bones and teeth.",
            },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#fff",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  color: "#27ae60",
                  marginBottom: "12px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#555",
                  lineHeight: "1.7",
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ===================== COMMON NUTRITIONAL DEFICIENCIES ===================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "60px 30px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "36px",
            marginBottom: "15px",
            color: "#2c3e50",
          }}
        >
          Common Nutritional Deficiencies
        </h2>

        <p
          style={{
            textAlign: "center",
            maxWidth: "850px",
            margin: "0 auto 40px",
            color: "#666",
            lineHeight: "1.8",
          }}
        >
          Nutritional deficiencies occur when the body does not receive enough
          essential nutrients. Recognizing these deficiencies early can help prevent
          long-term health complications.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
          }}
        >
          <div
            style={{
              padding: "25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#e74c3c" }}>Iron Deficiency</h3>
            <p>
              Can cause fatigue, weakness, dizziness, and reduced concentration.
              Iron-rich foods include spinach, beans, red meat, and lentils.
            </p>
          </div>

          <div
            style={{
              padding: "25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#3498db" }}>Vitamin D Deficiency</h3>
            <p>
              May lead to weak bones, muscle pain, and reduced immunity. Sunlight,
              fish, eggs, and fortified foods are major sources.
            </p>
          </div>

          <div
            style={{
              padding: "25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#8e44ad" }}>Vitamin B12 Deficiency</h3>
            <p>
              Can result in tiredness, memory issues, and nerve-related problems.
              Found mainly in dairy products, eggs, fish, and meat.
            </p>
          </div>

          <div
            style={{
              padding: "25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#16a085" }}>Calcium Deficiency</h3>
            <p>
              Increases the risk of weak bones and osteoporosis. Milk, yogurt,
              cheese, and leafy vegetables are rich calcium sources.
            </p>
          </div>

          <div
            style={{
              padding: "25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#f39c12" }}>Protein Deficiency</h3>
            <p>
              May cause muscle loss, slow recovery, weakness, and reduced immunity.
              Include eggs, legumes, fish, dairy, and poultry regularly.
            </p>
          </div>

          <div
            style={{
              padding: "25px",
              borderRadius: "15px",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#2ecc71" }}>Magnesium Deficiency</h3>
            <p>
              Can contribute to muscle cramps, fatigue, sleep disturbances, and
              irregular heart rhythms. Nuts, seeds, and whole grains help replenish
              magnesium levels.
            </p>
          </div>
        </div>
      </div>
      {/* ===================== DAILY NUTRITION TIPS ===================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "70px 30px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "36px",
            color: "#2c3e50",
            marginBottom: "15px",
          }}
        >
          Daily Nutrition Tips for a Healthier Lifestyle
        </h2>

        <p
          style={{
            textAlign: "center",
            maxWidth: "900px",
            margin: "0 auto 50px",
            color: "#666",
            lineHeight: "1.8",
            fontSize: "17px",
          }}
        >
          Healthy eating is not about strict diets or giving up your favorite foods.
          It is about making smart and sustainable choices every day. Following
          these nutrition tips can help improve energy levels, support overall
          health, and reduce the risk of chronic diseases.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
          }}
        >

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#27ae60" }}>🥗 Eat a Balanced Plate</h3>
            <p>
              Fill half your plate with fruits and vegetables, one-quarter with
              lean proteins, and one-quarter with whole grains. This ensures
              your body receives a variety of essential nutrients.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#3498db" }}>💧 Stay Hydrated</h3>
            <p>
              Drink plenty of water throughout the day. Proper hydration helps
              regulate body temperature, supports digestion, and improves
              concentration and energy levels.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#e67e22" }}>🌾 Choose Whole Grains</h3>
            <p>
              Replace refined grains with whole grains such as oats, brown rice,
              quinoa, and whole wheat products to improve digestion and maintain
              stable energy levels.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#8e44ad" }}>🍎 Increase Fruit Intake</h3>
            <p>
              Fruits are packed with vitamins, minerals, antioxidants, and fiber.
              Aim to include a variety of colorful fruits in your daily diet.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#16a085" }}>🥦 Eat More Vegetables</h3>
            <p>
              Vegetables provide essential nutrients while being naturally low in
              calories. Include leafy greens, carrots, tomatoes, broccoli, and
              other vegetables regularly.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#c0392b" }}>🍗 Prioritize Lean Proteins</h3>
            <p>
              Lean proteins help build and repair tissues while supporting muscle
              health. Good sources include fish, eggs, legumes, poultry, and
              low-fat dairy products.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#f39c12" }}>🍬 Limit Added Sugar</h3>
            <p>
              Excess sugar intake can contribute to weight gain and other health
              issues. Choose natural sweeteners and reduce consumption of sugary
              beverages and snacks.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#2980b9" }}>🧂 Reduce Excess Salt</h3>
            <p>
              Too much sodium may increase blood pressure. Flavor foods with herbs,
              spices, lemon juice, and natural seasonings instead of excess salt.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#2ecc71" }}>⏰ Never Skip Breakfast</h3>
            <p>
              A nutritious breakfast helps kickstart metabolism, improves focus,
              and provides the energy needed for daily activities.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#d35400" }}>🍽️ Practice Mindful Eating</h3>
            <p>
              Eat slowly, enjoy your meals, and pay attention to hunger and fullness
              cues. This can help prevent overeating and improve digestion.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#7f8c8d" }}>🥜 Healthy Snacking</h3>
            <p>
              Choose nutrient-dense snacks such as nuts, seeds, fruits, yogurt,
              or whole-grain crackers instead of processed snacks.
            </p>
          </div>

          <div style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}>
            <h3 style={{ color: "#34495e" }}>📋 Plan Your Meals</h3>
            <p>
              Meal planning helps maintain a balanced diet, reduces unhealthy food
              choices, saves time, and supports long-term nutrition goals.
            </p>
          </div>

        </div>
      </div>
      <div style={{ marginTop: "60px", backgroundColor: "#ffffff", padding: "60px 30px" }}>
        <h2
          style={{
            textAlign: "center",
            color: "#d63384",
            marginBottom: "40px",
            fontSize: "36px",
          }}
        >
          Research Journals & References
        </h2>

        <div style={{ lineHeight: "2.5" }}>

          <h3 style={{ color: "#b455b6" }}>
            The Journal of Nutrition
          </h3>
          <a
            href="https://academic.oup.com/jn"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            Advances in Nutrition
          </h3>
          <a
            href="https://academic.oup.com/advances"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            American Journal of Clinical Nutrition
          </h3>
          <a
            href="https://academic.oup.com/ajcn"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            Nutrition Reviews
          </h3>
          <a
            href="https://academic.oup.com/nutritionreviews"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            Public Health Nutrition
          </h3>
          <a
            href="https://www.cambridge.org/core/journals/public-health-nutrition"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            European Journal of Nutrition
          </h3>
          <a
            href="https://link.springer.com/journal/394"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            Nutrition Journal
          </h3>
          <a
            href="https://nutritionj.biomedcentral.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Journal →
          </a>

          <h3 style={{ color: "#b455b6", marginTop: "20px" }}>
            NCBI Nutrition Research Database
          </h3>
          <a
            href="https://www.ncbi.nlm.nih.gov"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#6c2b5a", textDecoration: "none" }}
          >
            Visit Research Database →
          </a>

        </div>
      </div>




      <div
        style={{
          padding: "70px 30px",
          background: "#f8f4f8",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#e83e8c",
            fontSize: "36px",
            marginBottom: "40px",
          }}
        >
          Frequently Asked Nutrition Questions
        </h2>

        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                borderRadius: "15px",
                marginBottom: "15px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                onClick={() =>
                  setOpenFAQ(openFAQ === index ? null : index)
                }
                style={{
                  padding: "22px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontWeight: "600",
                  color: "#6d214f",
                }}
              >
                {faq.question}
                <span>
                  {openFAQ === index ? "▲" : "▼"}
                </span>
              </div>

              {openFAQ === index && (
                <div
                  style={{
                    padding: "0 22px 22px",
                    color: "#555",
                    lineHeight: "1.7",
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;