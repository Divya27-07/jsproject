import { state, subscribe } from './state.js';
import { renderLanding } from './landing.js';
import { renderStudentLogin, renderAdminLogin } from './auth.js';
import { renderStudentDashboard } from './studentDashboard.js';
import { renderFillSurvey } from './fillSurvey.js';
import { renderMyAnalysis } from './myAnalysis.js';
import { renderRecommendations, renderMyReports } from './recommendations.js';
import { renderAdminDashboard } from './adminDashboard.js';
import { renderDepartmentAnalysis } from './departmentAnalysis.js';
import { renderAtRiskStudents } from './atRiskStudents.js';
import { renderStudentSearch } from './studentSearch.js';
import { renderReports, renderDataExports, renderSettings } from './reports.js';
import { renderSidebar } from './sidebar.js';

const app = document.getElementById('app');

function renderRoot() {
  if (!app) return;
  const page = state.page || 'landing';

  if (page === 'landing') {
    app.innerHTML = '';
    renderLanding(app);
    return;
  }

  if (page === 'student-login') {
    app.innerHTML = '';
    renderStudentLogin(app);
    return;
  }

  if (page === 'admin-login') {
    app.innerHTML = '';
    renderAdminLogin(app);
    return;
  }

  app.innerHTML = `
    <div class="app-layout">
      <aside class="sidebar" id="sidebar"></aside>
      <main class="main-content" id="page-content"></main>
    </div>
  `;

  const sidebarEl = document.getElementById('sidebar');
  const pageEl = document.getElementById('page-content');

  if (sidebarEl) renderSidebar(sidebarEl);
  if (pageEl) renderPage(pageEl, page);
}

function renderPage(container, page) {
  switch (page) {
    case 'student-dashboard': return renderStudentDashboard(container);
    case 'fill-survey': return renderFillSurvey(container);
    case 'my-analysis': return renderMyAnalysis(container);
    case 'recommendations': return renderRecommendations(container);
    case 'my-reports': return renderMyReports(container);
    case 'admin-dashboard': return renderAdminDashboard(container);
    case 'department-analysis': return renderDepartmentAnalysis(container);
    case 'at-risk-students': return renderAtRiskStudents(container);
    case 'student-search': return renderStudentSearch(container);
    case 'reports': return renderReports(container);
    case 'data-exports': return renderDataExports(container);
    case 'settings':
    case 'admin-settings':
      return renderSettings(container);
    default:
      return renderLanding(container);
  }
}

subscribe(renderRoot);
renderRoot();
