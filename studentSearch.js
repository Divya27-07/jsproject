import { state } from './state.js';
import { students } from './data.js';
import { scoreGaugeArc, riskClass, scoreColor, toast } from './helpers.js';

export function renderStudentSearch(container) {
  let search = '';
  let selectedStudent = state.selectedStudent || null;

  function filtered() {
    if (!search) return students.slice(0, 8);
    return students.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toLowerCase().includes(search.toLowerCase()) ||
      s.dept.toLowerCase().includes(search.toLowerCase())
    );
  }

  function renderProfile(s) {
    if (!s) return '<div class="card" style="padding:40px; text-align:center; color:#8ca99a;">Select a student to view their profile.</div>';
    return `
      <div class="card">
        <div class="card-header">
          <h3>Student Profile</h3>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-green btn-sm" id="view-full-btn">View Full Report</button>
            <button class="btn btn-outline btn-sm" id="dl-pdf-btn">⬇ Download PDF</button>
            <button class="btn btn-gray btn-sm" id="export-csv-btn">📤 Export CSV</button>
          </div>
        </div>
        <div class="card-body">
          <div class="grid-1-2">
            <div class="student-profile">
              <div class="student-avatar">🧑‍🎓</div>
              <h3>${s.name}</h3>
              <div class="student-id">${s.id}</div>
              <div style="font-size:0.8rem; color:#4b6358; margin-bottom:12px;">${s.dept} &bull; ${s.year}</div>
              <div style="font-size:0.8rem; margin-bottom:4px;">📅 24 May 2025</div>
              <span class="risk-badge ${riskClass(s.risk)}" style="margin-top:8px;">${s.risk} Risk</span>
              <div class="profile-stats" style="margin-top:16px;">
                <div class="profile-stat">
                  <div class="ps-val">${s.bmi}</div>
                  <div class="ps-label">BMI</div>
                </div>
                <div class="profile-stat">
                  <div class="ps-val">${s.stress}</div>
                  <div class="ps-label">Stress</div>
                </div>
                <div class="profile-stat">
                  <div class="ps-val">${s.sleep} hrs</div>
                  <div class="ps-label">Sleep</div>
                </div>
                <div class="profile-stat">
                  <div class="ps-val">${s.exercise}</div>
                  <div class="ps-label">Exercise</div>
                </div>
              </div>
            </div>
            <div>
              <div style="display:flex; align-items:center; gap:20px; margin-bottom:20px;">
                <div style="width:120px;">${scoreGaugeArc(s.score, 120)}</div>
                <div>
                  <div style="font-size:0.83rem; color:#4b6358;">Health Score</div>
                  <div style="font-family:Fraunces,serif; font-size:2rem; font-weight:700; color:${scoreColor(s.score)};">${s.score}/100</div>
                  <span class="risk-badge ${riskClass(s.risk)}">${s.risk}</span>
                </div>
              </div>
              <div class="indicator-list">
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">BMI</span><span class="ind-vals">${s.bmi} (${s.bmi < 18.5 ? 'Underweight' : s.bmi < 25 ? 'Normal' : 'Overweight'})</span></div>
                  <div class="indicator-bar"><div class="bar-fill ${s.bmi < 25 ? 'good' : 'poor'}" style="width:${Math.min(100,(s.bmi/30)*100)}%"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Sleep</span><span class="ind-vals">${s.sleep} hrs/night</span></div>
                  <div class="indicator-bar"><div class="bar-fill ${s.sleep >= 7 ? 'good' : 'moderate'}" style="width:${(s.sleep/10)*100}%"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Stress</span><span class="ind-vals">${s.stress}</span></div>
                  <div class="indicator-bar"><div class="bar-fill ${s.stress==='Low'?'good':s.stress==='Moderate'?'moderate':'poor'}" style="width:${s.stress==='Low'?'35%':s.stress==='Moderate'?'60%':'85%'}"></div></div>
                </div>
                <div class="indicator-item">
                  <div class="indicator-header"><span class="ind-label">Lifestyle</span><span class="ind-vals">${s.lifestyle}</span></div>
                  <div class="indicator-bar"><div class="bar-fill ${s.lifestyle==='Good'||s.lifestyle==='Excellent'?'good':'moderate'}" style="width:${s.lifestyle==='Excellent'?'95%':s.lifestyle==='Good'?'75%':s.lifestyle==='Average'?'50%':'30%'}"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const list = filtered();
    container.innerHTML = `
      <div class="page-header">
        <h1>🔍 Student Search</h1>
        <p>Search and view individual student health profiles.</p>
      </div>

      <div class="grid-1-2">
        <!-- SEARCH PANEL -->
        <div>
          <div class="card mb-20">
            <div class="card-header"><h3>Search Students</h3></div>
            <div class="card-body">
              <div class="search-bar mb-16">
                <span class="search-icon">🔍</span>
                <input type="text" id="student-search" placeholder="Search by name, roll no or dept..." value="${search}" />
              </div>
              <div style="display:flex; flex-direction:column; gap:8px; max-height:450px; overflow-y:auto;">
                ${list.map(s => `
                  <div class="student-search-row" data-id="${s.id}" style="
                    display:flex; align-items:center; gap:12px; padding:12px;
                    border:1.5px solid ${selectedStudent?.id===s.id?'#1a6b3c':'#dae8e0'};
                    border-radius:10px; cursor:pointer; transition:all 0.2s;
                    background:${selectedStudent?.id===s.id?'#e8f5ed':'white'};
                  ">
                    <div style="width:40px; height:40px; border-radius:50%; background:#1a6b3c; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;">🧑‍🎓</div>
                    <div style="flex:1; min-width:0;">
                      <div style="font-weight:600; font-size:0.88rem;">${s.name}</div>
                      <div style="font-size:0.73rem; color:#8ca99a;">${s.id} &bull; ${s.dept}</div>
                    </div>
                    <div style="text-align:right; flex-shrink:0;">
                      <div style="font-family:Fraunces,serif; font-weight:700; font-size:1rem; color:${scoreColor(s.score)};">${s.score}</div>
                      <span class="risk-badge ${riskClass(s.risk)}" style="font-size:0.65rem; padding:1px 6px;">${s.risk}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- PROFILE PANEL -->
        <div id="profile-panel">
          ${renderProfile(selectedStudent)}
        </div>
      </div>
    `;

    container.querySelector('#student-search')?.addEventListener('input', e => {
      search = e.target.value;
      render();
    });

    container.querySelectorAll('.student-search-row').forEach(row => {
      row.addEventListener('click', () => {
        selectedStudent = students.find(s => s.id === row.dataset.id);
        render();
      });
    });

    container.querySelector('#dl-pdf-btn')?.addEventListener('click', () => {
      if (selectedStudent) toast(`Downloading report for ${selectedStudent.name}...`);
    });

    container.querySelector('#export-csv-btn')?.addEventListener('click', () => {
      if (!selectedStudent) return;
      const s = selectedStudent;
      const csv = `Name,Roll Number,Department,Year,BMI,Sleep,Stress,Exercise,Health Score,Risk\n${s.name},${s.id},${s.dept},${s.year},${s.bmi},${s.sleep},${s.stress},${s.exercise},${s.score},${s.risk}`;
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `student-${s.id}.csv`;
      a.click();
      toast('Exported successfully!');
    });
  }

  render();
}
