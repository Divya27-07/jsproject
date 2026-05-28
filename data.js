// ===== CAMPUS HEALTH – DEMO DATA =====

export const departments = ['CSE', 'ECE', 'ME', 'IS', 'AI', 'Civil'];
export const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export function normalizeRollId(id) {
  return String(id || '').trim().toUpperCase();
}

export function isValidRollId(id) {
  return /^1DS\d{2}[A-Z]{2}\d{3}$/.test(normalizeRollId(id));
}

export function isCurrentStudent(student) {
  return Boolean(student && student.current && isValidRollId(student.id));
}

export const students = [
  { id: '1DS22CS110', name: 'Rahul Kumar',     dept: 'CSE', year: '3rd Year', bmi: 22.2, sleep: 6.5, stress: 'Moderate', exercise: '3/5 days', lifestyle: 'Good',      score: 68, risk: 'Moderate', gender: 'Male',   age: 21, steps: 6500, current: true },
  { id: '1DS22ME022', name: 'Rahul Varma',     dept: 'ME',  year: '3rd Year', bmi: 24.1, sleep: 5.0, stress: 'High',     exercise: '1/5 days', lifestyle: 'Poor',      score: 32, risk: 'Critical', gender: 'Male',   age: 22, steps: 3200, current: true },
  { id: '1DS23EC041', name: 'Sneha Reddy',     dept: 'ECE', year: '2nd Year', bmi: 21.0, sleep: 6.2, stress: 'Moderate', exercise: '2/5 days', lifestyle: 'Average',   score: 48, risk: 'High',     gender: 'Female', age: 20, steps: 5100, current: true },
  { id: '1DS21AI075', name: 'Arjun Nair',      dept: 'AI',  year: '4th Year', bmi: 19.5, sleep: 5.5, stress: 'High',     exercise: '2/5 days', lifestyle: 'Poor',      score: 36, risk: 'High',     gender: 'Male',   age: 23, steps: 4200, current: true },
  { id: '1DS23CS078', name: 'Pooja Sharma',    dept: 'CSE', year: '2nd Year', bmi: 23.8, sleep: 7.0, stress: 'Low',      exercise: '4/5 days', lifestyle: 'Good',      score: 74, risk: 'Low',      gender: 'Female', age: 20, steps: 7800, current: true },
  { id: '1DS22IS008', name: 'Vivek Patel',     dept: 'IS',  year: '3rd Year', bmi: 26.2, sleep: 5.5, stress: 'High',     exercise: '1/5 days', lifestyle: 'Poor',      score: 38, risk: 'High',     gender: 'Male',   age: 22, steps: 3000, current: true },
  { id: '1DS22ME033', name: 'Karan Singh',     dept: 'ME',  year: '3rd Year', bmi: 24.5, sleep: 6.0, stress: 'Moderate', exercise: '2/5 days', lifestyle: 'Average',   score: 44, risk: 'High',     gender: 'Male',   age: 22, steps: 5500, current: true },
  { id: '1DS22EC007', name: 'Neha Gupta',      dept: 'ECE', year: '3rd Year', bmi: 20.4, sleep: 6.8, stress: 'Low',      exercise: '3/5 days', lifestyle: 'Good',      score: 41, risk: 'High',     gender: 'Female', age: 21, steps: 6200, current: true },
  { id: '1DS21AI012', name: 'Amit Desai',      dept: 'AI',  year: '4th Year', bmi: 21.8, sleep: 7.2, stress: 'Low',      exercise: '5/5 days', lifestyle: 'Excellent', score: 88, risk: 'Low',      gender: 'Male',   age: 23, steps: 9000, current: true },
  { id: '1DS22EC055', name: 'Priya Menon',     dept: 'ECE', year: '3rd Year', bmi: 22.0, sleep: 6.0, stress: 'Moderate', exercise: '3/5 days', lifestyle: 'Good',      score: 65, risk: 'Moderate', gender: 'Female', age: 21, steps: 6800, current: true },
  { id: '1DS23ME077', name: 'Rohit Bose',      dept: 'ME',  year: '2nd Year', bmi: 27.5, sleep: 5.0, stress: 'High',     exercise: '0/5 days', lifestyle: 'Poor',      score: 28, risk: 'Critical', gender: 'Male',   age: 20, steps: 2100, current: true },
  { id: '1DS24IS001', name: 'Ananya Iyer',     dept: 'IS',  year: '1st Year', bmi: 20.9, sleep: 7.5, stress: 'Low',      exercise: '4/5 days', lifestyle: 'Good',      score: 82, risk: 'Low',      gender: 'Female', age: 19, steps: 8500, current: true },
  { id: '1DS21CS044', name: 'Dev Shah',        dept: 'CSE', year: '4th Year', bmi: 23.0, sleep: 6.3, stress: 'Moderate', exercise: '3/5 days', lifestyle: 'Average',   score: 60, risk: 'Moderate', gender: 'Male',   age: 23, steps: 6000, current: true },
  { id: '1DS23AI009', name: 'Meera Krishnan',  dept: 'AI',  year: '2nd Year', bmi: 21.5, sleep: 6.8, stress: 'Low',      exercise: '4/5 days', lifestyle: 'Good',      score: 78, risk: 'Low',      gender: 'Female', age: 20, steps: 7500, current: true },
];

export const deptAvgScores = {
  CSE: 68.4, ECE: 64.1, ME: 62.7, AI: 63.3, IS: 61.3, Civil: 58.2,
};

export const healthTrend = [
  { month: 'Jan', score: 60 }, { month: 'Feb', score: 58 },
  { month: 'Mar', score: 62 }, { month: 'Apr', score: 64 },
  { month: 'May', score: 68 }, { month: 'Jun', score: 66 },
];

export const healthTrend2025 = [62, 60, 65, 67, 70, 68];
export const healthTrend2024 = [55, 52, 58, 60, 62, 60];

export const bmiDistribution = [
  { label: 'Underweight', value: 18.7, color: '#3b82f6' },
  { label: 'Normal',      value: 38.1, color: '#10b981' },
  { label: 'Overweight',  value: 24.8, color: '#f97316' },
  { label: 'Obese',       value: 18.4, color: '#ef4444' },
];

export const stressDistribution = [
  { label: 'Low',      value: 30, color: '#10b981' },
  { label: 'Moderate', value: 45, color: '#f59e0b' },
  { label: 'High',     value: 24, color: '#f97316' },
];

export const sleepData = [
  { hrs: '<5', students: 18 },
  { hrs: '5-6', students: 42 },
  { hrs: '6-7', students: 71 },
  { hrs: '7-8', students: 82 },
  { hrs: '>8',  students: 37 },
];

export const adminStats = {
  avgHealth: 63.7,
  avgSleep: 6.4,
  exerciseRate: 33.2,
  highStress: 34.8,
  atRisk: 42,
  total: 250,
};

export const studentReports = [
  { date: '24 May 2025', score: 68, risk: 'Moderate' },
  { date: '30 Apr 2025', score: 62, risk: 'Moderate' },
  { date: '18 Mar 2025', score: 55, risk: 'High Risk' },
  { date: '15 Feb 2025', score: 48, risk: 'High Risk' },
];

export const recommendations = [
  { icon: '😴', title: 'Improve Sleep Quality', desc: 'Aim for 7-8 hours of sleep every night.', impact: 'High', color: '#3b82f6' },
  { icon: '🧘', title: 'Reduce Stress',          desc: 'Practice meditation, deep breathing.', impact: 'High', color: '#8b5cf6' },
  { icon: '🏃', title: 'Exercise Regularly',     desc: 'At least 30 minutes of exercise daily.', impact: 'High', color: '#10b981' },
  { icon: '🥦', title: 'Healthy Nutrition',      desc: 'Eat balanced meals with fruits and vegetables.', impact: 'Medium', color: '#f59e0b' },
  { icon: '📵', title: 'Reduce Screen Time',     desc: 'Limit screen time to less than 3 hours.', impact: 'Medium', color: '#ef4444' },
  { icon: '💧', title: 'Stay Hydrated',           desc: 'Drink 8-10 glasses of water daily.', impact: 'Medium', color: '#06b6d4' },
];

// ===== DEMO SURVEY RESPONSES =====
export function generateHealthAnalysis(survey) {
  const bmi = survey.weight / ((survey.height / 100) ** 2);
  let score = 100;
  // BMI
  if (bmi < 18.5 || bmi > 30) score -= 20;
  else if (bmi > 25) score -= 10;
  // Sleep
  if (survey.sleep < 5) score -= 20;
  else if (survey.sleep < 7) score -= 10;
  // Stress
  if (survey.stress > 7) score -= 20;
  else if (survey.stress > 5) score -= 10;
  // Exercise
  if (survey.exercise < 2) score -= 15;
  else if (survey.exercise < 4) score -= 5;
  // Lifestyle habits
  if (survey.smoking) score -= 15;
  if (survey.alcohol) score -= 10;
  score = Math.max(20, Math.min(100, score));
  const risk = score >= 70 ? 'Low' : score >= 50 ? 'Moderate' : score >= 35 ? 'High' : 'Critical';
  const bmiStatus = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
  return { score: Math.round(score), risk, bmi: bmi.toFixed(1), bmiStatus };
}
