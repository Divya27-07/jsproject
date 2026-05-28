// ===== APPLICATION STATE =====
export const state = {
  page: 'landing',       // current page
  role: null,            // 'student' | 'admin'
  user: null,            // logged-in user object
  studentData: null,     // current student's health data
  surveyAnswers: {},     // in-progress survey
  surveyStep: 0,
  adminFilter: { dept: 'All Departments', search: '', riskFilter: 'All' },
  theme: 'light',
  activeTab: null,
  notifications: [],
};

const listeners = [];

export function subscribe(fn) {
  listeners.push(fn);
  return () => { const i = listeners.indexOf(fn); if (i > -1) listeners.splice(i, 1); };
}

export function setState(updates) {
  Object.assign(state, updates);
  listeners.forEach(fn => fn(state));
}

export function navigate(page, extra = {}) {
  setState({ page, ...extra });
  window.scrollTo(0, 0);
}
