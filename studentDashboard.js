import { state, navigate } from './state.js';
import { scoreGaugeArc, drawSparkline, scoreColor, riskClass } from './helpers.js';
import { healthTrend } from './data.js';

export function renderStudentDashboard(container) {
  const s = state.studentData || state.user || {};
  const score = s.score || 68;
  const color = scoreColor(score);
  const trend = healthTrend.map(h => h.score);

  container.innerHTML = `
    <div class="page-header">
      <h1>Welcome back, ${s.name || 'Student'} 👋</h1>
      <p>Stay healthy, stay happy! Here's your health overview.</p>
    </div>

    <!-- HEALTH SCORE + QUICK STATS -->
    <div class="grid-2-1 mb-20">
      <div class="health-score-display card">
        <div class="score-circle">
          ${scoreGaugeArc(score, 110)}
        </div>
        <div class="score-info" style="flex:1">
          <h3>Health Score</h3>
          <div class="score-status ${riskClass(s.risk)}">${s.risk || 'Moderate'}</div>
          <p>Complete your survey to get personalized insights and improve your health.</p>
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button class="btn btn-green btn-sm" id="fill-survey-btn">📝 Fill Survey</button>
            <button class="btn btn-outline btn-sm" id="view-analysis-btn">📈 View Analysis</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Health Trend</h3></div>
        <div class="card-body">
          ${drawSparkline(trend, 200, 80, color)}
          <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:#8ca99a; margin-top:6px;">
            ${healthTrend.map(h => `<span>${h.month}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- KEY METRICS -->
    <div class="stats-grid mb-20">
      <div class="stat-card">
        <div class="stat-icon">⚖️</div>
        <div class="stat-value">${s.bmi || 22.2}</div>
        <div class="stat-label">BMI</div>
        <span class="stat-sub good">Normal</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">😴</div>
        <div class="stat-value">${s.sleep || 6.5}<span style="font-size:1rem"> hrs</span></div>
        <div class="stat-label">Sleep (hrs)</div>
        <span class="stat-sub moderate">Moderate</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🧠</div>
        <div class="stat-value">${typeof s.stressScore !== 'undefined' ? s.stressScore : 6}</div>
        <div class="stat-label">Stress (1-10)</div>
        <span class="stat-sub moderate">Moderate</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">👟</div>
        <div class="stat-value">${(s.steps || 6500).toLocaleString()}</div>
        <div class="stat-label">Steps</div>
        <span class="stat-sub good">Good</span>
      </div>
    </div>

    <!-- HEALTH OVERVIEW + QUICK TIPS -->
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><h3>📋 Health Overview</h3></div>
        <div class="card-body">
          <div class="indicator-list">
            <div class="indicator-item">
              <div class="indicator-header">
                <span class="ind-label">BMI</span>
                <span class="ind-vals">${s.bmi || 22.2} / 30</span>
              </div>
              <div class="indicator-bar"><div class="bar-fill good" style="width:${Math.min(100, ((s.bmi||22.2)/30)*100)}%"></div></div>
            </div>
            <div class="indicator-item">
              <div class="indicator-header">
                <span class="ind-label">Sleep</span>
                <span class="ind-vals">${s.sleep || 6.5} / 10 hrs</span>
              </div>
              <div class="indicator-bar"><div class="bar-fill moderate" style="width:${((s.sleep||6.5)/10)*100}%"></div></div>
            </div>
            <div class="indicator-item">
              <div class="indicator-header">
                <span class="ind-label">Stress</span>
                <span class="ind-vals">Moderate / High</span>
              </div>
              <div class="indicator-bar"><div class="bar-fill moderate" style="width:55%"></div></div>
            </div>
            <div class="indicator-item">
              <div class="indicator-header">
                <span class="ind-label">S-Stress</span>
                <span class="ind-vals">Low</span>
              </div>
              <div class="indicator-bar"><div class="bar-fill good" style="width:70%"></div></div>
            </div>
            <div class="indicator-item">
              <div class="indicator-header">
                <span class="ind-label">Lifestyle</span>
                <span class="ind-vals">${s.lifestyle || 'Good'}</span>
              </div>
              <div class="indicator-bar"><div class="bar-fill good" style="width:70%"></div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>💡 Quick Recommendations</h3></div>
        <div class="card-body">
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div class="alert alert-warning">😴 Improve sleep quality – Aim for 7-8 hrs nightly.</div>
            <div class="alert alert-info">🧘 Try 10 min meditation daily to reduce stress.</div>
            <div class="alert alert-success">🏃 Keep up your exercise habit – 3 days/week is great!</div>
            <div class="alert alert-warning">💧 Drink at least 8 glasses of water today.</div>
          </div>
          <button class="btn btn-green w-full mt-16" id="all-recs-btn">View All Recommendations →</button>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#fill-survey-btn')?.addEventListener('click', () => navigate('fill-survey'));
  container.querySelector('#view-analysis-btn')?.addEventListener('click', () => navigate('my-analysis'));
  container.querySelector('#all-recs-btn')?.addEventListener('click', () => navigate('recommendations'));
}
