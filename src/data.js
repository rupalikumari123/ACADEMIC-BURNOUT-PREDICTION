const burnoutInfo = {
  low: "Student is managing academics well.",
  medium: "Student has moderate academic stress.",
  high: "Student may experience severe burnout and needs rest.",
};

// --- ADD THIS FUNCTION BELOW YOUR EXISTING CODE ---
export const getActionableAdvice = (score, inputs) => {
  if (score < 40) {
    return ["✨ Great job! You are maintaining an excellent balance. Keep prioritizing your well-being."];
  }

  const adviceList = [];

  if (parseFloat(inputs.sleepHours) < 6) {
    adviceList.push("💤 Sleep Deficit: Your sleep hours are critically low. Aim for 7-8 hours to improve cognitive function.");
  }
  if (parseFloat(inputs.stressLevel) >= 7) {
    adviceList.push("🧠 High Stress: Try incorporating short 5-10 minute mindfulness or breathing breaks throughout your day.");
  }
  if (parseFloat(inputs.studyHours) > 8) {
    adviceList.push("⏳ Study Overload: Consider breaking your study blocks using the Pomodoro technique (25 mins work, 5 mins break).");
  }
  if (parseFloat(inputs.attendance) < 75) {
    adviceList.push("📉 Low Attendance: Falling below 75% attendance can build academic pressure. Try setting a consistent daily schedule.");
  }

  if (adviceList.length === 0) {
    adviceList.push("⚠️ High Burnout Risk: Your metrics suggest exhaustion. Consider reducing your daily task list.");
  }

  return adviceList;
};

export default burnoutInfo;
