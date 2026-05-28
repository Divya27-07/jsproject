import { navigate } from './state.js';
import { adminStats, deptAvgScores, bmiDistribution, stressDistribution, sleepData, healthTrend2025, healthTrend2024 } from './data.js';
import { drawDonut, drawSparkline } from './helpers.js';

export function renderAdminDashboard(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1>🏥 Admin Dashboard</h1>
      <p>Overview of Campus Health Analytics</p>
    </div>

    <!-- TOP STATS -->
    <div class="stats-grid mb-20">
      <div class="stat-card" style="border-left:4px solid #1a6b3c;">
        <div class="stat-icon">🎓</div>
        <div class="stat-value">${adminStats.total}</div>
        <div class="stat-label">Total Students</div>
        <span class="stat-sub good">All Departments</span>
      </div>
      <div class="stat-card" style="border-left:4px solid #f59e0b;">
        <div class="stat-icon">💚</div>
        <div class="stat-value">${adminStats.avgHealth}</div>
        <div class="stat-label">Avg Health Score</div>
        <span class="stat-sub moderate">Moderate</span>
      </div>
      <div class="stat-card" style="border-left:4px solid #3b82f6;">
        <div class="stat-icon">😴</div>
        <div class="stat-value">${adminStats.avgSleep}</div>
        <div class="stat-label">Avg Sleep (hrs)</div>
        <span class="stat-sub moderate">Best: 7.4</span>
      </div>
      <div class="stat-card" style="border-left:4px solid #10b981;">
        <div class="stat-icon">🏃</div>
        <div class="stat-value">${adminStats.exerciseRate}%</div>
        <div class="stat-label">Exercise Regularly</div>
        <span class="stat-sub moderate">82 Students</span>
      </div>
      <div class="stat-card" style="border-left:4px solid #f97316;">
        <div class="stat-icon">🧠</div>
        <div class="stat-value">${adminStats.highStress}%</div>
        <div class="stat-label">High Stress</div>
        <span class="stat-sub moderate">Score > 50</span>
      </div>
      <div class="stat-card" style="border-left:4px solid #ef4444;">
        <div class="stat-icon">⚠️</div>
        <div class="stat-value">${adminStats.atRisk}</div>
        <div class="stat-label">At-Risk Students</div>
        <span class="stat-sub critical">Score < 50</span>
      </div>
    </div>

    <!-- CHARTS ROW 1 -->
    <div class="grid-2 mb-20">
      <div class="card">
        <div class="card-header"><h3>⚖️ BMI Distribution</h3></div>
        <div class="card-body">
          <div class="donut-chart">
            <div style="width:130px; height:130px; flex-shrink:0;">
              ${drawDonut(null, bmiDistribution, 130)}
            </div>
            <div class="donut-legend">
              ${bmiDistribution.map(d => `
                <div class="legend-item">
                  <span class="legend-dot" style="background:${d.color}"></span>
                  <span class="legend-label">${d.label}</span>
                  <span class="legend-val" style="margin-left:auto; padding-left:12px;">${d.value}%</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3>🧠 Stress Level Distribution</h3></div>
        <div class="card-body">
          <div class="donut-chart">
            <div style="width:130px; height:130px; flex-shrink:0;">
              ${drawDonut(null, stressDistribution, 130)}
            </div>
            <div class="donut-legend">
              ${stressDistribution.map(d => `
                <div class="legend-item">
                  <span class="legend-dot" style="background:${d.color}"></span>
                  <span class="legend-label">${d.label}</span>
                  <span class="legend-val" style="margin-left:auto; padding-left:12px;">${d.value}%</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CHARTS ROW 2 -->
    <div class="grid-2 mb-20">
      <div class="card">
        <div class="card-header"><h3>😴 Sleep Duration (hrs)</h3></div>
        <div class="card-body">
          <div class="bar-chart">
            ${sleepData.map(s => `
              <div class="bar-row">
                <span class="bar-label">${s.hrs}</span>
                <div class="bar-track">
                  <div class="bar-val" style="width:${(s.students/82)*100}%; background:#3b82f6;">
                    ${s.students}
                  </div>
                </div>
                <span class="bar-num">${s.students}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>🏛️ Top Departments by Health Score</h3>
        </div>
        <div class="card-body">
          <div class="bar-chart">
            ${Object.entries(deptAvgScores).sort((a,b)=>b[1]-a[1]).map(([dept, score], i) => {
              const colors = ['#1a6b3c','#10b981','#3b82f6','#f59e0b','#f97316','#8b5cf6'];
              return `
              <div class="bar-row">
                <span class="bar-label">${dept}</span>
                <div class="bar-track">
                  <div class="bar-val" style="width:${score}%; background:${colors[i]};">${score}</div>
                </div>
                <span class="bar-num">${score}</span>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- HEALTH TREND -->
    <div class="card mb-20">
      <div class="card-header">
        <h3>📈 Campus Health Score Trend (All Departments)</h3>
        <div style="display:flex; gap:12px;">
          <span style="display:flex;align-items:center;gap:4px;font-size:0.78rem;"><span style="color:#1a6b3c;font-weight:700;">—</span> 2025</span>
          <span style="display:flex;align-items:center;gap:4px;font-size:0.78rem;"><span style="color:#8ca99a;font-weight:700;">—</span> 2024</span>
        </div>
      </div>
      <div class="card-body">
        ${drawSparkline(healthTrend2025, 700, 100, '#1a6b3c')}
        <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:#8ca99a; margin-top:4px; padding:0 5px;">
          ${['Jan','Feb','Mar','Apr','May','Jun'].map(m => `<span>${m}</span>`).join('')}
        </div>
      </div>
    </div>

    <!-- QUICK ACTIONS -->
    <div class="grid-3">
      <button class="card" style="cursor:pointer; text-align:left; padding:20px;" id="go-atrisk">
        <div style="font-size:28px; margin-bottom:8px;">⚠️</div>
        <div style="font-weight:700; font-size:0.9rem;">View At-Risk Students</div>
        <div style="font-size:0.78rem; color:#8ca99a; margin-top:4px;">42 students need attention</div>
      </button>
      <button class="card" style="cursor:pointer; text-align:left; padding:20px;" id="go-dept">
        <div style="font-size:28px; margin-bottom:8px;">🏢</div>
        <div style="font-weight:700; font-size:0.9rem;">Department Analysis</div>
        <div style="font-size:0.78rem; color:#8ca99a; margin-top:4px;">Compare health across departments</div>
      </button>
      <button class="card" style="cursor:pointer; text-align:left; padding:20px;" id="go-exports">
        <div style="font-size:28px; margin-bottom:8px;">📤</div>
        <div style="font-weight:700; font-size:0.9rem;">Export Data</div>
        <div style="font-size:0.78rem; color:#8ca99a; margin-top:4px;">Download CSV reports</div>
      </button>
    </div>
  `;

  container.querySelector('#go-atrisk')?.addEventListener('click', () => navigate('at-risk-students'));
  container.querySelector('#go-dept')?.addEventListener('click', () => navigate('department-analysis'));
  container.querySelector('#go-exports')?.addEventListener('click', () => navigate('data-exports'));
}
