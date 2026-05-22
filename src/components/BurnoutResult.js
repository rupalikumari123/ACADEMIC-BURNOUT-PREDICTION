// import React from "react";
// import "../styles/Result.css";

// function BurnoutResult({ result }) {
//   return (
//     <div className="result-box">
//       <h2>Prediction Result</h2>

//       <p>
//         <strong>Burnout Score:</strong> {result.score}
//       </p>

//       <p>
//         <strong>Burnout Level:</strong>
//         <span className={`level ${result.level.toLowerCase()}`}>
//           {result.level}
//         </span>
//       </p>
//     </div>
//   );
// }

// export default BurnoutResult;




import React from 'react';
import { getActionableAdvice } from '../data'; // This imports the function you just added

const BurnoutResult = ({ score, burnoutLevel, inputs }) => {
  // Safe fallback to an empty object if inputs aren't loaded yet
  const adviceTips = getActionableAdvice(score, inputs || {});

  return (
    <div className="burnout-result-container">
      <h2>Prediction Result</h2>
      <p>Burnout Score: <strong>{score}</strong></p>
      <p>Burnout Level: <span className={`badge ${burnoutLevel?.toLowerCase()}`}>{burnoutLevel}</span></p>
      
      {/* --- NEW RECOMMENDATIONS SECTION --- */}
      <hr style={{ margin: '20px 0', borderTop: '1px dashed #ccc' }} />
      <div className="recommendations-box" style={{ textAlign: 'left', marginTop: '15px' }}>
        <h4 style={{ color: '#4A5568', marginBottom: '10px' }}>🎯 Recommended Steps for You:</h4>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
          {adviceTips.map((tip, index) => (
            <li key={index} style={{ marginBottom: '8px', color: '#4A5568' }}>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BurnoutResult;