import { navigate } from './state.js';
import { recommendations, studentReports } from './data.js';
import { riskClass } from './helpers.js';

export function renderRecommendations(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1>💡 Personalized Recommendations</h1>
      <p>Tips based on your health analysis to help you improve your wellbeing.</p>
    </div>

    <div class="alert alert-info mb-20">
      ℹ️ These recommendations are based on your latest survey. Keep filling the survey regularly for updated insights.
    </div>

    <div class="card mb-20">
      <div class="card-header"><h3>🎯 Priority Actions for You</h3></div>
      <div class="card-body">
        <div class="rec-cards">
          ${recommendations.map(rec => `
            <div class="rec-card">
              <div class="rec-icon">${rec.icon}</div>
              <h4>${rec.title}</h4>
              <p>${rec.desc}</p>
              <span class="impact-tag ${rec.impact.toLowerCase()}">${rec.impact} Impact</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>🥗 Nutrition Tips</h3></div>
        <div class="card-body">
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${[
              ['🥑', 'Include avocados, nuts, and seeds for healthy fats'],
              ['🫐', 'Eat antioxidant-rich fruits like berries and pomegranate'],
              ['🥗', 'Fill half your plate with vegetables at each meal'],
              ['🫘', 'Include legumes and pulses for protein and fiber'],
              ['🍵', 'Replace sugary drinks with herbal teas or infused water'],
            ].map(([icon, tip]) => `
              <div style="display:flex; align-items:flex-start; gap:10px; padding:10px; background:#f0f4f1; border-radius:8px;">
                <span style="font-size:20px; flex-shrink:0;">${icon}</span>
                <span style="font-size:0.83rem; color:#4b6358;">${tip}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>🧘 Mental Wellness</h3></div>
        <div class="card-body">
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${[
              ['🧠', 'Practice 10 minutes of mindfulness meditation daily'],
              ['📓', 'Keep a gratitude journal – write 3 things you\'re grateful for'],
              ['🤝', 'Connect with friends and family regularly'],
              ['🎨', 'Engage in creative hobbies to reduce stress'],
              ['📵', 'Take a digital detox for at least 1 hour before bedtime'],
            ].map(([icon, tip]) => `
              <div style="display:flex; align-items:flex-start; gap:10px; padding:10px; background:#f0f4f1; border-radius:8px;">
                <span style="font-size:20px; flex-shrink:0;">${icon}</span>
                <span style="font-size:0.83rem; color:#4b6358;">${tip}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-20">
      <div class="card-header"><h3>🏃 Weekly Exercise Plan</h3></div>
      <div class="card-body">
        <div style="display:grid; grid-template-columns: repeat(7, 1fr); gap:8px; text-align:center;">
          ${[
            ['Mon', '30 min walk + Yoga', '#10b981'],
            ['Tue', 'Strength training', '#3b82f6'],
            ['Wed', 'Rest / Light stretch', '#8ca99a'],
            ['Thu', '20 min run + Core', '#f59e0b'],
            ['Fri', 'Swimming / Cycling', '#8b5cf6'],
            ['Sat', 'Sports / Team games', '#ef4444'],
            ['Sun', 'Active rest – walk', '#10b981'],
          ].map(([day, act, color]) => `
            <div style="background:#f0f4f1; border-radius:8px; padding:10px 4px;">
              <div style="font-size:0.78rem; font-weight:700; color:${color}; margin-bottom:4px;">${day}</div>
              <div style="font-size:0.68rem; color:#4b6358; line-height:1.4;">${act}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderMyReports(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1>📁 My Health Reports</h1>
      <p>View and download your health reports.</p>
    </div>

    <div class="alert alert-success mb-20">
      🔒 Your reports are private and only visible to you.
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Report History</h3>
        <button class="btn btn-green btn-sm" id="new-report-btn">+ New Survey</button>
      </div>
      <div class="card-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Health Score</th>
                <th>Risk Category</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${studentReports.map(r => `
                <tr>
                  <td>${r.date}</td>
                  <td>
                    <span style="font-family:Fraunces,serif; font-weight:700; font-size:1.1rem;">${r.score}</span>
                    <span style="color:#8ca99a; font-size:0.8rem;">/100</span>
                  </td>
                  <td><span class="report-status ${riskClass(r.risk)}">${r.risk}</span></td>
                  <td><button class="download-btn" onclick="window.downloadReport && window.downloadReport()">⬇ Download</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#new-report-btn')?.addEventListener('click', () => navigate('fill-survey'));
}
