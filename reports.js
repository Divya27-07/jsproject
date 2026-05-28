import { students, adminStats, deptAvgScores } from './data.js';
import { toast } from './helpers.js';
import { state, setState } from './state.js';

// ===== REPORTS & EXPORTS PAGE =====
export function renderReports(container) {
  let activeTab = 'student';

  function render() {
    container.innerHTML = `
      <div class="page-header">
        <h1>📊 Reports &amp; Exports</h1>
        <p>View and download health reports for students and departments.</p>
      </div>

      <div class="tabs">
        <button class="tab ${activeTab==='student'?'active':''}" data-tab="student">Student Reports</button>
        <button class="tab ${activeTab==='dept'?'active':''}" data-tab="dept">Department Reports</button>
        <button class="tab ${activeTab==='export'?'active':''}" data-tab="export">Export Data</button>
      </div>

      <div id="tab-content">
        ${activeTab === 'student' ? renderStudentReports() : ''}
        ${activeTab === 'dept' ? renderDeptReports() : ''}
        ${activeTab === 'export' ? renderExportTab() : ''}
      </div>
    `;

    container.querySelectorAll('.tab').forEach(t => {
      t.addEventListener('click', () => {
        activeTab = t.dataset.tab;
        render();
      });
    });

    container.querySelectorAll('.export-btn-action').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        exportCSV(type);
      });
    });

    container.querySelector('#search-student-report')?.addEventListener('input', e => {
      const q = e.target.value.toLowerCase();
      container.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  function renderStudentReports() {
    return `
      <div class="card">
        <div class="card-header">
          <h3>All Student Reports</h3>
          <div class="search-bar" style="width:240px;">
            <span class="search-icon">🔍</span>
            <input type="text" id="search-student-report" placeholder="Search..." />
          </div>
        </div>
        <div class="card-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Roll No</th>
                  <th>Dept</th>
                  <th>Score</th>
                  <th>BMI</th>
                  <th>Sleep</th>
                  <th>Risk</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                ${students.map(s => `
                  <tr>
                    <td><strong>${s.name}</strong></td>
                    <td style="color:#8ca99a; font-size:0.78rem;">${s.id}</td>
                    <td>${s.dept}</td>
                    <td><span style="font-weight:700; font-family:Fraunces,serif;">${s.score}</span>/100</td>
                    <td>${s.bmi}</td>
                    <td>${s.sleep} hrs</td>
                    <td><span class="risk-badge ${s.risk.toLowerCase().replace(' ','-')}">${s.risk}</span></td>
                    <td><button class="download-btn export-btn-action" data-type="single" data-id="${s.id}">⬇ PDF</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderDeptReports() {
    return `
      <div class="card">
        <div class="card-header"><h3>Department-wise Health Reports</h3></div>
        <div class="card-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Avg Health Score</th>
                  <th>At-Risk Students</th>
                  <th>High Stress %</th>
                  <th>Download</th>
                </tr>
              </thead>
              <tbody>
                ${Object.entries(deptAvgScores).map(([dept, sc]) => `
                  <tr>
                    <td><strong>${dept}</strong></td>
                    <td><span style="font-weight:700; font-family:Fraunces,serif;">${sc}</span>/100</td>
                    <td>${Math.round(Math.random()*10+5)}</td>
                    <td>${Math.round(Math.random()*15+30)}%</td>
                    <td><button class="download-btn export-btn-action" data-type="dept">⬇ CSV</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderExportTab() {
    return `
      <div class="grid-3">
        <div class="export-card">
          <div class="exp-icon">📊</div>
          <h4>Students Data</h4>
          <p>Complete list of all students and health records.</p>
          <button class="btn btn-green export-btn-action" data-type="students">Export CSV</button>
        </div>
        <div class="export-card">
          <div class="exp-icon">🏢</div>
          <h4>Department Analysis</h4>
          <p>Department-wise analysis and comparison reports.</p>
          <button class="btn btn-green export-btn-action" data-type="departments">Export CSV</button>
        </div>
        <div class="export-card">
          <div class="exp-icon">⚠️</div>
          <h4>At-Risk Students</h4>
          <p>List of at-risk students with score below 50.</p>
          <button class="btn btn-amber export-btn-action" data-type="atrisk">Export CSV</button>
        </div>
      </div>
    `;
  }

  function exportCSV(type) {
    let csv = '', filename = '';
    if (type === 'students') {
      csv = 'Name,Roll Number,Department,Year,BMI,Sleep,Stress,Exercise,Health Score,Risk\n' +
        students.map(s => `${s.name},${s.id},${s.dept},${s.year},${s.bmi},${s.sleep},${s.stress},${s.exercise},${s.score},${s.risk}`).join('\n');
      filename = 'students-data.csv';
    } else if (type === 'departments') {
      csv = 'Department,Avg Health Score\n' +
        Object.entries(deptAvgScores).map(([d, sc]) => `${d},${sc}`).join('\n');
      filename = 'department-analysis.csv';
    } else if (type === 'atrisk') {
      const atRisk = students.filter(s => s.score < 50);
      csv = 'Name,Roll Number,Department,Health Score,Risk\n' +
        atRisk.map(s => `${s.name},${s.id},${s.dept},${s.score},${s.risk}`).join('\n');
      filename = 'at-risk-students.csv';
    } else {
      toast('Downloading report...'); return;
    }
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    toast(`${filename} exported! ✅`);
  }

  render();
}

// ===== DATA EXPORTS PAGE =====
export function renderDataExports(container) {
  container.innerHTML = `
    <div class="page-header">
      <h1>📤 Data Exports</h1>
      <p>Download campus health data in different formats.</p>
    </div>

    <div class="grid-3 mb-20">
      <div class="export-card">
        <div class="exp-icon">📊</div>
        <h4>Students Data</h4>
        <p>Complete list of all students and health records (${students.length} records).</p>
        <button class="btn btn-green w-full" id="exp-students">📥 Export CSV</button>
      </div>
      <div class="export-card">
        <div class="exp-icon">🏢</div>
        <h4>Department Analysis</h4>
        <p>Department-wise analysis and comparison reports.</p>
        <button class="btn btn-green w-full" id="exp-dept">📥 Export CSV</button>
      </div>
      <div class="export-card">
        <div class="exp-icon">⚠️</div>
        <h4>At-Risk Students</h4>
        <p>List of at-risk students below score 50.</p>
        <button class="btn btn-amber w-full" id="exp-atrisk">📥 Export CSV</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h3>📈 Export Statistics</h3></div>
      <div class="card-body">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-value">${students.length}</div>
            <div class="stat-label">Total Records</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">⚠️</div>
            <div class="stat-value">${students.filter(s=>s.score<50).length}</div>
            <div class="stat-label">At-Risk Students</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🏢</div>
            <div class="stat-value">${Object.keys(deptAvgScores).length}</div>
            <div class="stat-label">Departments</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📅</div>
            <div class="stat-value">May 2025</div>
            <div class="stat-label">Last Updated</div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#exp-students')?.addEventListener('click', () => {
    const csv = 'Name,Roll Number,Department,Year,BMI,Sleep,Stress,Exercise,Health Score,Risk\n' +
      students.map(s => `${s.name},${s.id},${s.dept},${s.year},${s.bmi},${s.sleep},${s.stress},${s.exercise},${s.score},${s.risk}`).join('\n');
    download(csv, 'students-data.csv');
    toast('Students data exported! ✅');
  });

  container.querySelector('#exp-dept')?.addEventListener('click', () => {
    const csv = 'Department,Avg Health Score\n' + Object.entries(deptAvgScores).map(([d,s]) => `${d},${s}`).join('\n');
    download(csv, 'department-analysis.csv');
    toast('Department data exported! ✅');
  });

  container.querySelector('#exp-atrisk')?.addEventListener('click', () => {
    const atRisk = students.filter(s => s.score < 50);
    const csv = 'Name,Roll Number,Department,Health Score,Risk\n' +
      atRisk.map(s => `${s.name},${s.id},${s.dept},${s.score},${s.risk}`).join('\n');
    download(csv, 'at-risk-students.csv');
    toast('At-risk data exported! ✅');
  });
}

function download(csv, filename) {
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

// ===== SETTINGS PAGE =====
export function renderSettings(container) {
  const isAdmin = state.role === 'admin';

  container.innerHTML = `
    <div class="page-header">
      <h1>⚙️ Settings</h1>
      <p>${isAdmin ? 'System settings and admin preferences.' : 'Customize your system preferences.'}</p>
    </div>

    <div class="grid-2">
      <div>
        <div class="card mb-20">
          <div class="card-header"><h3>🎨 Theme Preference</h3></div>
          <div class="card-body">
            <div class="theme-toggle">
              <button class="theme-btn active" id="light-mode">☀️ Light Mode</button>
              <button class="theme-btn" id="dark-mode">🌙 Dark Mode</button>
            </div>
            <p class="text-sm text-muted mt-12">Dark mode is coming soon!</p>
          </div>
        </div>

        <div class="card mb-20">
          <div class="card-header"><h3>🔔 Notification Settings</h3></div>
          <div class="card-body">
            <div class="settings-section">
              <div class="setting-row">
                <div class="setting-info">
                  <h4>Survey Reminders</h4>
                  <p>Get reminded to fill health survey</p>
                </div>
                <input type="checkbox" checked style="accent-color:#1a6b3c; width:18px; height:18px;" />
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>Health Alerts</h4>
                  <p>Receive alerts when score drops</p>
                </div>
                <input type="checkbox" checked style="accent-color:#1a6b3c; width:18px; height:18px;" />
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>Weekly Reports</h4>
                  <p>Email weekly health summary</p>
                </div>
                <input type="checkbox" style="accent-color:#1a6b3c; width:18px; height:18px;" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        ${isAdmin ? `
          <div class="card mb-20">
            <div class="card-header"><h3>🔴 Reset Demo Data</h3></div>
            <div class="card-body">
              <p class="text-sm text-secondary mb-16">This will remove all demo data and reset the system.</p>
              <button class="btn btn-red" id="reset-btn">🔄 Reset Data</button>
            </div>
          </div>

          <div class="card mb-20">
            <div class="card-header"><h3>👩‍⚕️ Admin Profile</h3></div>
            <div class="card-body">
              <div class="form-group">
                <label>Username</label>
                <div class="input-wrap">
                  <span class="input-icon">👤</span>
                  <input type="text" value="admin" />
                </div>
              </div>
              <div class="form-group">
                <label>Change Password</label>
                <div class="input-wrap">
                  <span class="input-icon">🔒</span>
                  <input type="password" placeholder="New password" />
                </div>
              </div>
              <button class="btn btn-green">💾 Save Changes</button>
            </div>
          </div>
        ` : `
          <div class="card mb-20">
            <div class="card-header"><h3>👤 Profile Settings</h3></div>
            <div class="card-body">
              <div class="form-group">
                <label>Name</label>
                <div class="input-wrap">
                  <span class="input-icon">👤</span>
                  <input type="text" value="${state.user?.name || ''}" />
                </div>
              </div>
              <div class="form-group">
                <label>Email</label>
                <div class="input-wrap">
                  <span class="input-icon">📧</span>
                  <input type="text" placeholder="your.email@college.edu" />
                </div>
              </div>
              <button class="btn btn-green" id="save-profile-btn">💾 Save Profile</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3>🔒 Privacy</h3></div>
            <div class="card-body">
              <div class="alert alert-info">
                ℹ️ Your health data is private and only visible to you and authorized medical staff.
              </div>
              <div class="setting-row">
                <div class="setting-info">
                  <h4>Data Sharing</h4>
                  <p>Allow anonymous data for campus research</p>
                </div>
                <input type="checkbox" style="accent-color:#1a6b3c; width:18px; height:18px;" />
              </div>
            </div>
          </div>
        `}
      </div>
    </div>
  `;

  container.querySelector('#light-mode')?.addEventListener('click', () => toast('Already in Light Mode!', 'info'));
  container.querySelector('#dark-mode')?.addEventListener('click', () => toast('Dark mode coming soon!', 'info'));
  container.querySelector('#reset-btn')?.addEventListener('click', () => {
    if (confirm('Reset all demo data? This cannot be undone.')) toast('Demo data reset!');
  });
  container.querySelector('#save-profile-btn')?.addEventListener('click', () => toast('Profile saved!'));
}
