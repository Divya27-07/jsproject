import { state, navigate, setState } from './state.js';
import { scoreColor, scoreStatus } from './helpers.js';

const studentNav = [
  { id: 'student-dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'fill-survey',       icon: '📝', label: 'Fill Survey' },
  { id: 'my-analysis',       icon: '📈', label: 'My Analysis' },
  { id: 'recommendations',   icon: '💡', label: 'Recommendations' },
  { id: 'my-reports',        icon: '📁', label: 'My Reports' },
  { id: 'settings',          icon: '⚙️', label: 'Settings' },
];

const adminNav = [
  { id: 'admin-dashboard',    icon: '🏠', label: 'Admin Dashboard' },
  { id: 'department-analysis',icon: '🏢', label: 'Department Analysis' },
  { id: 'at-risk-students',   icon: '⚠️', label: 'At-Risk Students', badge: '42' },
  { id: 'student-search',     icon: '🔍', label: 'Student Search' },
  { id: 'reports',            icon: '📊', label: 'Reports & Exports' },
  { id: 'data-exports',       icon: '📤', label: 'Data Exports' },
  { id: 'admin-settings',     icon: '⚙️', label: 'Settings' },
];

export function renderSidebar(container) {
  const isAdmin = state.role === 'admin';
  const nav = isAdmin ? adminNav : studentNav;
  const user = state.user || {};
  const score = state.studentData?.score || user.score || 0;
  const color = scoreColor(score);
  const status = scoreStatus(score);

  container.innerHTML = `
    <div class="sidebar-header">
      <div class="sidebar-logo">🏥</div>
      <div class="brand">
        <h3>Campus Health</h3>
        <p>Check-up & Analysis</p>
      </div>
    </div>
    <div class="sidebar-user">
      <div class="user-avatar">${isAdmin ? '👩‍⚕️' : '🧑‍🎓'}</div>
      <div class="user-name">${user.name || (isAdmin ? 'Admin' : 'Student')}</div>
      <div class="user-sub">${isAdmin ? 'Administrator' : (user.id || '')}</div>
      ${!isAdmin ? `<div class="health-badge"><span style="color:${color}">●</span> ${score}/100 &middot; ${status}</div>` : ''}
    </div>
    <nav class="sidebar-nav">
      <div class="nav-label">${isAdmin ? 'Admin Portal' : 'Student Portal'}</div>
      ${nav.map(item => `
        <button class="nav-item ${state.page === item.id ? 'active' : ''}" data-page="${item.id}">
          <span class="nav-icon">${item.icon}</span>
          <span>${item.label}</span>
          ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
        </button>
      `).join('')}
    </nav>
    <div class="sidebar-footer">
      <button class="nav-item" id="logout-btn">
        <span class="nav-icon">🚪</span>
        <span>Logout</span>
      </button>
    </div>
  `;

  container.querySelectorAll('.nav-item[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.page));
  });

  container.querySelector('#logout-btn')?.addEventListener('click', () => {
    setState({ page: 'landing', role: null, user: null, studentData: null });
  });
}
