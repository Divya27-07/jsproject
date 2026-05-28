import { navigate } from './state.js';

export function renderLanding(container) {
  container.innerHTML = `
    <div class="landing page">
      <div class="landing-logo">
        <div class="icon">🏥</div>
        <div class="text">
          <h1>Campus Health</h1>
          <p>Check-up &amp; Analysis System</p>
        </div>
      </div>
      <div class="landing-tagline">
        <h2>Choose Your Portal</h2>
        <p>Your Health. Our Priority.</p>
      </div>
      <div class="portal-cards">
        <div class="portal-card student" id="portal-student">
          <div class="card-icon">🎓</div>
          <h3>Student Portal</h3>
          <p>Access your health dashboard, fill survey and view your personalized reports.</p>
          <button class="btn-enter">Enter Student Portal</button>
        </div>
        <div class="portal-card admin" id="portal-admin">
          <div class="card-icon">👩‍⚕️</div>
          <h3>Admin / Faculty Portal</h3>
          <p>View campus analytics, department reports and manage student health data.</p>
          <button class="btn-enter">Enter Admin Portal</button>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#portal-student').addEventListener('click', () => navigate('student-login'));
  container.querySelector('#portal-admin').addEventListener('click', () => navigate('admin-login'));
}
