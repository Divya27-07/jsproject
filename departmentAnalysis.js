import { deptAvgScores, adminStats } from './data.js';
import { scoreColor } from './helpers.js';

export function renderDepartmentAnalysis(container) {
  let selectedDept = 'All Departments';

  const deptData = {
    CSE: { avgHealth: 68.4, avgSleep: 6.4, highStress: 34, atRisk: 8, total: 42 },
    ECE: { avgHealth: 64.1, avgSleep: 6.2, highStress: 38, atRisk: 11, total: 38 },
    ME:  { avgHealth: 62.7, avgSleep: 6.0, highStress: 40, atRisk: 12, total: 35 },
    AI:  { avgHealth: 63.3, avgSleep: 6.3, highStress: 36, atRisk: 5,  total: 28 },
    IS:  { avgHealth: 61.3, avgSleep: 5.9, highStress: 42, atRisk: 6,  total: 30 },
    Civil: { avgHealth: 58.2, avgSleep: 5.7, highStress: 45, atRisk: 10, total: 27 },
  };

  function render() {
    const depts = Object.keys(deptData);
    const filtered = selectedDept === 'All Departments' ? depts : [selectedDept];

    container.innerHTML = `
      <div class="page-header">
        <h1>🏢 Department Analysis</h1>
        <p>Health analytics broken down by department.</p>
      </div>

      <div class="filter-bar mb-20">
        <label style="font-size:0.85rem; font-weight:600; color:#4b6358;">Select Department:</label>
        <select id="dept-filter">
          <option>All Departments</option>
          ${depts.map(d => `<option ${d===selectedDept?'selected':''}>${d}</option>`).join('')}
        </select>
      </div>

      <!-- DEPT SUMMARY CARDS -->
      <div class="stats-grid mb-20">
        <div class="stat-card">
          <div class="stat-icon">💚</div>
          <div class="stat-value">${selectedDept==='All Departments' ? adminStats.avgHealth : deptData[selectedDept]?.avgHealth}</div>
          <div class="stat-label">Avg Health Score</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">😴</div>
          <div class="stat-value">${selectedDept==='All Departments' ? adminStats.avgSleep : deptData[selectedDept]?.avgSleep}</div>
          <div class="stat-label">Avg Sleep (hrs)</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">⚠️</div>
          <div class="stat-value">${selectedDept==='All Departments' ? adminStats.highStress+'%' : deptData[selectedDept]?.highStress+'%'}</div>
          <div class="stat-label">High Stress %</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🔴</div>
          <div class="stat-value">${selectedDept==='All Departments' ? adminStats.atRisk : deptData[selectedDept]?.atRisk}</div>
          <div class="stat-label">At-Risk Students</div>
        </div>
      </div>

      <!-- AVG HEALTH SCORE BY DEPT -->
      <div class="grid-2 mb-20">
        <div class="card">
          <div class="card-header"><h3>📊 Avg Health Score by Department</h3></div>
          <div class="card-body">
            <div class="bar-chart">
              ${filtered.map(d => {
                const sc = deptData[d].avgHealth;
                const col = scoreColor(sc);
                return `
                <div class="bar-row">
                  <span class="bar-label" style="width:50px;">${d}</span>
                  <div class="bar-track">
                    <div class="bar-val" style="width:${sc}%; background:${col};">${sc}</div>
                  </div>
                  <span class="bar-num">${sc}</span>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>😴 Avg Sleep by Department</h3></div>
          <div class="card-body">
            <div class="bar-chart">
              ${filtered.map(d => {
                const sl = deptData[d].avgSleep;
                return `
                <div class="bar-row">
                  <span class="bar-label" style="width:50px;">${d}</span>
                  <div class="bar-track">
                    <div class="bar-val" style="width:${(sl/10)*100}%; background:#3b82f6;">${sl}</div>
                  </div>
                  <span class="bar-num">${sl}</span>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- DEPT COMPARISON TABLE -->
      <div class="card">
        <div class="card-header"><h3>📋 Department Comparison Table</h3></div>
        <div class="card-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total Students</th>
                  <th>Avg Health Score</th>
                  <th>Avg Sleep</th>
                  <th>High Stress %</th>
                  <th>At-Risk Count</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(d => {
                  const dd = deptData[d];
                  const status = dd.avgHealth >= 65 ? 'Good' : dd.avgHealth >= 55 ? 'Moderate' : 'Poor';
                  const statusClass = dd.avgHealth >= 65 ? 'low' : dd.avgHealth >= 55 ? 'moderate' : 'critical';
                  return `
                  <tr>
                    <td><strong>${d}</strong></td>
                    <td>${dd.total}</td>
                    <td>
                      <span style="font-weight:700; color:${scoreColor(dd.avgHealth)};">${dd.avgHealth}</span>/100
                    </td>
                    <td>${dd.avgSleep} hrs</td>
                    <td>${dd.highStress}%</td>
                    <td><span class="risk-badge critical">${dd.atRisk}</span></td>
                    <td><span class="risk-badge ${statusClass}">${status}</span></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#dept-filter')?.addEventListener('change', e => {
      selectedDept = e.target.value;
      render();
    });
  }

  render();
}
