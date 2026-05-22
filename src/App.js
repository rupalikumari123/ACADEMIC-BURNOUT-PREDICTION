import React, { useState } from "react";
import Navbar from "./components/Navbar";
import BurnoutForm from "./components/BurnoutForm";
import BurnoutResult from "./components/BurnoutResult";

import "./styles/App.css";

function App() {
  const [result, setResult] = useState(null);

  const calculateBurnout = (data) => {
    const burnoutScore = (
      data.study_hours * 4 +
      data.stress_level * 6 +
      data.assignment_load * 4 -
      data.sleep_hours * 2 -
      data.attendance * 0.3
    );

    let burnoutLevel = "";

    if (burnoutScore < 33) {
      burnoutLevel = "Low";
    } else if (burnoutScore < 66) {
      burnoutLevel = "Medium";
    } else {
      burnoutLevel = "High";
    }

    setResult({
         score: burnoutScore.toFixed(2),
      level: burnoutLevel,
    });
  };

  return (
    <div>
      <Navbar />

      <div className="container">
        <div className="card">
          <h1>Academic Burnout Predictor</h1>
          <p className="subtitle">
            Predict student burnout level using study habits and stress data.
          </p>

          <BurnoutForm calculateBurnout={calculateBurnout} />

         {result && <BurnoutResult result={result} inputs={result.inputs} />}
        </div>
      </div>
    </div>
     );
}

export default App;