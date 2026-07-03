import React from 'react';
import '../styles/fitness.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { markModuleVisited } from '../utils/Moduletracker';

function Dashboard() {
  const navigate = useNavigate();
  useEffect(() => {
    markModuleVisited("mentalWellness");
  }, []);

  return (
    <div className="Dashboard-container">
      <div className="module-grid">
        <Link to="/exercise" className="module">
          <h2>Mood Tracker</h2>
          <p>Tracker your mood</p>
        </Link>

        <Link to="/bmi" className="module">
          <h2>BMI Calculation</h2>
          <p>Calculate your Body Mass Index</p>
        </Link>
        <Link to="/fitness-wellness" className="module">
          <h2>Fitness Wellness</h2>
          <p>Explore fitness and wellness tips</p>
        </Link>
        <Link to="/menstrual-health" className="module">
          <h2>Menstrual Health</h2>
          <p>Learn about menstrual health and wellness</p>
        </Link>
      </div>
    </div>

  );
}

export default Dashboard;