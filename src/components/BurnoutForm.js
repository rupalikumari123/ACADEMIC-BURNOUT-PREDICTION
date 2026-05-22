import React, { useState } from "react";
import "../styles/Form.css";

function BurnoutForm({ calculateBurnout }) {
  const [formData, setFormData] = useState({
    study_hours: "",
    stress_level: "",
    assignment_load: "",
    sleep_hours: "",
    attendance: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    calculateBurnout(formData);
  };
   return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Study Hours</label>
        <input
          type="number"
          name="study_hours"
          placeholder="Enter study hours"
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-group">
        <label>Stress Level (1-10)</label>
        <input
          type="number"
          name="stress_level"
          placeholder="Enter stress level"
          onChange={handleChange}
          required
           />
      </div>

      <div className="input-group">
        <label>Assignment Load</label>
        <input
          type="number"
          name="assignment_load"
          placeholder="Enter assignment load"
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-group">
        <label>Sleep Hours</label>
        <input
          type="number"
          name="sleep_hours"
          placeholder="Enter sleep hours"
          onChange={handleChange}
          required
        />
      </div>
 <div className="input-group">
        <label>Attendance (%)</label>
        <input
          type="number"
          name="attendance"
          placeholder="Enter attendance"
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit">Predict Burnout</button>
    </form>
  );
}

export default BurnoutForm;