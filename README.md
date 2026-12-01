# GRADE//SHIFT

**Academic performance analytics, grade simulation, GPA forecasting, and academic recovery planning.**

GRADE//SHIFT is a responsive React + TypeScript application for students who want to understand their current academic standing, test possible grade outcomes, and plan toward a cumulative GPA goal.

## Features

- **Academic dashboard:** cumulative GPA, projected GPA, active course load, goal progress, and course workspace.
- **Grade simulator:** live weighted grade calculations with adjustable midterm, final, assignment, and participation scores.
- **What-if lab:** compare conservative, expected, and ambitious exam outcomes.
- **Target planner:** calculate a required exam average and the future GPA needed to reach a cumulative target.
- **Academic forecast:** visualize a projected GPA trajectory based on the current course plan.
- **GPA recovery lab:** model future grade scenarios and estimate the impact of a course retake.
- **Course management:** add courses, set credit hours, customize syllabus weights, and save course scores.
- **Local persistence:** course and profile data are saved in browser local storage.

## Tech stack

- React
- TypeScript
- Vite
- Recharts
- Lucide React
- CSS

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Important calculation notes

The starter workspace contains sample academic data. Replace it with your own GPA, completed GPA credits, course scores, credit hours, and syllabus weights before using projections.

The default grade scale is a configurable starting convention using a 4.0 GPA scale. Actual grading scales, plus/minus rules, repeated-course treatment, and GPA-credit calculations vary by institution. The retake analyzer is an estimate and does not assume a school will replace an earlier grade.

## Project

Built by Cat Millwood.
