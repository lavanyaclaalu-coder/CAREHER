import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Index from "./components/index";
import Signup from "./components/Signup";
import Home from "./components/Home";
import Login from "./components/login";
import Contact from "./components/Contact";
import About from "./components/About";
import Skincare from "./skincare/Skincare";
import Skinproblem from "./skincare/Skinproblem";
import Haircare from "./components/Haircare";
import NutritionDashboard from "./components/NutritionDashboard";
import MealPlanner from "./components/MealPlanner";
import MenstrualHealth from "./fitness/MenstrualHealth";
import MoodEnergylog from "./components/MoodEnergyLog";
import VitaminTracker from "./components/VitaminTracker";
import Dashboard from "./fitness/FitnessDashboard";
import ExercisePage from "./fitness/Exerciseplan";
import BMIcalculation from "./fitness/BMICalculation";
import FitnessWellness from "./fitness/FitnessWellness";
import WellnessPopup from "./components/WellnessPopup";
import WellnessScore from "./components/WellnessScore";
import Journals from "./components/Journals";

import "./App.css";

function App() {
  return (
    <Router>
      <WellnessPopup />

      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
        <Route path="/skincare" element={<Skincare />} />
        <Route path="/problem/:key" element={<Skinproblem />} />
        <Route path="/haircare" element={<Haircare />} />
        <Route path="/nutrition" element={<NutritionDashboard />} />
        <Route path="/meal-planner" element={<MealPlanner />} />
        <Route path="/menstrual-health" element={<MenstrualHealth />} />
        <Route path="/mood-log" element={<MoodEnergylog />} />
        <Route path="/vitamin-tracker" element={<VitaminTracker />} />
        <Route path="/fitness" element={<Dashboard />} />
        <Route path="/exercise" element={<ExercisePage />} />
        <Route path="/bmi" element={<BMIcalculation />} />
        <Route path="/fitness-wellness" element={<FitnessWellness />} />
        <Route path="/wellness-score" element={<WellnessScore />} />
        <Route path="/journals" element={<Journals />} />

        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;