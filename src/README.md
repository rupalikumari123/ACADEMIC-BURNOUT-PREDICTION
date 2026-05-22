# Academic Burnout Predictor

A React-based frontend project that predicts academic burnout levels using:

- Study Hours
- Stress Level
- Assignment Load
- Sleep Hours
- Attendance

## Burnout Formula

burnout_score = (
    study_hours*4 +
    stress_level*6 +
    assignment_load*4 -
    sleep_hours*2 -
    attendance*0.3
)

## Burnout Levels


- Low : score < 33
- Medium : score < 66
- High : score >= 66

