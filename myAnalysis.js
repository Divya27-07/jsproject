import { state, navigate } from './state.js';
import { scoreGaugeArc, drawSparkline, scoreColor, riskClass } from './helpers.js';
import { healthTrend, healthTrend2025, healthTrend2024 } from './data.js';

export function renderMyAnalysis(container) {
  const s = state.studentData || state.user || {};
  const score = s.score || 68;
  const color = scoreColor(score);

  container.innerHTML = `
    <div class="page-header">
      <h1>📈 My Analysis</h1>
      <p>Detailed health analysis based on your latest survey.</p>
    </div>

    <!-- PROFILE + SCORE -->
    <div class="grid-1-2 mb-20">
      <div class="card student-profile">
        <div class="student-avatar">🧑‍🎓</div>
        <h3>${s.name || 'Student'}</h3>
        <div class="student-id">${s.id || 'N/A'} &bull; ${s.dept || 'CSE'} &bull; ${s.year || '3rd Year'}</div>
        <div class="profile-stats">
          <div class="profile-stat">
            <div class="ps-val">${s.bmi || 22.2}</div>
            <div class="ps-label">BMI</div>
          </div>
          <div class="profile-stat">
            <div class="ps-val">${s.sleep || 6.5} hrs</div>
            <div class="ps-label">Avg Sleep</div>
          </div>
          <div class="profile-stat">
            <div class="ps-val">${s.stress || 'Moderate'}</div>
            <div class="ps-label">Stress Level</div>
          </div>
          <div class="profile-stat">
            <div class="ps-val">${s.exercise || '3/5 days'}</div>
            <div class="ps-label">Exercise</div>
          </div>
        </div>
        <div style="margin-top:16px; width:100%;">
          <span class="risk-badge ${riskClass(s.risk)}" style="width:100%; justify-content:center; padding:8px;">
            Risk Level: ${s.risk || 'Moderate'}
          </span>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Health Score</h3>
          <button class="btn btn-outline btn-sm" onclick="window.downloadReport()">⬇ Download Report</button>
        </div>
        <div class="card-body">
          <div style="display:flex; align-items:center; gap:24px;">
            <div style="width:150px; flex-shrink:0;">${scoreGaugeArc(score, 150)}</div>
            <div style="flex:1;">
              <div class="indicator-list">
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">BMI</span><span class="ind-vals">${s.bmi || 22.2} / 30 &bull; 75%</span></div>
                  <div class="indicator-bar"><div class="bar-fill good" style="width:75%"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Sleep</span><span class="ind-vals">${s.sleep || 6.5} hrs &bull; 66%</span></div>
                  <div class="indicator-bar"><div class="bar-fill moderate" style="width:66%"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Stress</span><span class="ind-vals">${s.stress || 'Moderate'} &bull; 60%</span></div>
                  <div class="indicator-bar"><div class="bar-fill moderate" style="width:60%"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Exercise</span><span class="ind-vals">${s.exercise || '3/5 days'} &bull; 60%</span></div>
                  <div class="indicator-bar"><div class="bar-fill moderate" style="width:60%"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Lifestyle</span><span class="ind-vals">${s.lifestyle || 'Good'} &bull; 70%</span></div>
                  <div class="indicator-bar"><div class="bar-fill good" style="width:70%"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TRENDS + BREAKDOWN -->
    <div class="grid-2 mb-20">
      <div class="card">
        <div class="card-header"><h3>📊 Health Score Trend</h3></div>
        <div class="card-body">
          <div style="display:flex; gap:12px; margin-bottom:12px;">
            <span style="display:flex;align-items:center;gap:4px;font-size:0.78rem;"><span style="color:#1a6b3c;font-weight:700;">—</span> 2025</span>
            <span style="display:flex;align-items:center;gap:4px;font-size:0.78rem;"><span style="color:#8ca99a;font-weight:700;">—</span> 2024</span>
          </div>
          ${drawSparkline(healthTrend2025, 360, 100, '#1a6b3c')}
          <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:#8ca99a; margin-top:4px;">
            ${['Jan','Feb','Mar','Apr','May','Jun'].map(m => `<span>${m}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>🔍 Health Breakdown</h3></div>
        <div class="card-body">
          <div class="bar-chart">
            <div class="bar-row">
              <span class="bar-label">BMI</span>
              <div class="bar-track"><div class="bar-val good" style="width:75%;background:#10b981">75%</div></div>
              <span class="bar-num">7.5/10</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Sleep</span>
              <div class="bar-track"><div class="bar-val moderate" style="width:66%;background:#f59e0b">66%</div></div>
              <span class="bar-num">6.6/10</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Stress</span>
              <div class="bar-track"><div class="bar-val moderate" style="width:55%;background:#f97316">55%</div></div>
              <span class="bar-num">5.5/10</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Exercise</span>
              <div class="bar-track"><div class="bar-val moderate" style="width:60%;background:#f59e0b">60%</div></div>
              <span class="bar-num">6.0/10</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Lifestyle</span>
              <div class="bar-track"><div class="bar-val good" style="width:70%;background:#10b981">70%</div></div>
              <span class="bar-num">7.0/10</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ACTION BUTTONS -->
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <button class="btn btn-green btn-lg" onclick="window.downloadReport()">⬇ Download My Report</button>
      <button class="btn btn-outline btn-lg" id="retake-btn">🔄 Retake Survey</button>
      <button class="btn btn-gray btn-lg" id="view-recs-btn">💡 View Recommendations</button>
    </div>
  `;

  window.downloadReport = () => {
    const content = `CAMPUS HEALTH REPORT
====================
Student: ${s.name || 'N/A'}
Roll No: ${s.id || 'N/A'}
Department: ${s.dept || 'N/A'}
Year: ${s.year || 'N/A'}
Date: ${new Date().toLocaleDateString('en-IN')}

HEALTH SCORE: ${score}/100
Risk Level: ${s.risk || 'Moderate'}

KEY METRICS
-----------
BMI: ${s.bmi || 22.2}
Sleep: ${s.sleep || 6.5} hrs/night
Stress: ${s.stress || 'Moderate'}
Exercise: ${s.exercise || '3/5 days'}
Lifestyle: ${s.lifestyle || 'Good'}

RECOMMENDATIONS
---------------
1. Improve sleep quality – Aim for 7-8 hours nightly
2. Practice stress management techniques
3. Maintain regular exercise schedule
4. Stay hydrated – 8-10 glasses of water daily
5. Follow balanced nutrition plan

Generated by Campus Health Check-up & Analysis System
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `health-report-${s.id || 'student'}.txt`;
    a.click();
  };

  container.querySelector('#retake-btn')?.addEventListener('click', () => navigate('fill-survey'));
  container.querySelector('#view-recs-btn')?.addEventListener('click', () => navigate('recommendations'));
}
