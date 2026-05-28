import { students, departments } from './data.js';
import { riskClass, toast } from './helpers.js';
import { navigate, setState } from './state.js';

export function renderAtRiskStudents(container) {
  let deptFilter = 'All Departments';
  let riskFilter = 'All';
  let search = '';

  function filtered() {
    return students.filter(s => {
      const riskOk = riskFilter === 'All' || s.risk === riskFilter;
      const deptOk = deptFilter === 'All Departments' || s.dept === deptFilter;
      const atRisk = s.score < 50;
      const searchOk = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
      return atRisk && riskOk && deptOk && searchOk;
    });
  }

  function render() {
    const list = filtered();

    container.innerHTML = `
      <div class="page-header">
        <h1>⚠️ At-Risk Students</h1>
        <p>Students with health score below 50 requiring immediate attention.</p>
      </div>

      <div class="notice-box mb-20">
        <span class="notice-icon">⚠️</span>
        <p>42 students are at risk. Immediate attention and counseling recommended.</p>
      </div>

      <!-- FILTERS -->
      <div class="filter-bar mb-20">
        <div class="search-bar" style="flex:1; max-width:320px;">
          <span class="search-icon">🔍</span>
          <input type="text" id="search-input" placeholder="Search by name or roll number..." value="${search}" />
        </div>
        <select id="dept-filter">
          <option>All Departments</option>
          ${departments.map(d => `<option ${d===deptFilter?'selected':''}>${d}</option>`).join('')}
        </select>
        <select id="risk-filter">
          <option value="All">All Risk Levels</option>
          <option value="High" ${riskFilter==='High'?'selected':''}>High Risk</option>
          <option value="Critical" ${riskFilter==='Critical'?'selected':''}>Critical</option>
        </select>
        <button class="btn btn-green" id="filter-btn">Filter</button>
      </div>

      <!-- TABLE -->
      <div class="card">
        <div class="card-header">
          <h3>At-Risk Student List (${list.length})</h3>
          <button class="btn btn-outline btn-sm" id="export-btn">📤 Export CSV</button>
        </div>
        <div class="card-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Health Score</th>
                  <th>Risk Level</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${list.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:#8ca99a;padding:24px;">No students match the filters.</td></tr>` :
                  list.map(s => `
                  <tr>
                    <td><strong>${s.name}</strong></td>
                    <td style="color:#8ca99a;">${s.id}</td>
                    <td>${s.dept}</td>
                    <td>${s.year}</td>
                    <td>
                      <span style="font-family:Fraunces,serif; font-weight:700; font-size:1.1rem; color:${s.score<35?'#ef4444':s.score<50?'#f97316':'#f59e0b'};">${s.score}</span>
                      <span style="color:#8ca99a; font-size:0.78rem;">/100</span>
                    </td>
                    <td><span class="risk-badge ${riskClass(s.risk)}">${s.risk}</span></td>
                    <td>
                      <button class="btn btn-blue btn-sm view-btn" data-id="${s.id}">View Profile</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#search-input')?.addEventListener('input', e => { search = e.target.value; });
    container.querySelector('#filter-btn')?.addEventListener('click', () => {
      deptFilter = container.querySelector('#dept-filter').value;
      riskFilter = container.querySelector('#risk-filter').value;
      search = container.querySelector('#search-input').value;
      render();
    });

    container.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const student = students.find(s => s.id === btn.dataset.id);
        setState({ selectedStudent: student });
        navigate('student-search');
        toast(`Viewing profile: ${student?.name}`);
      });
    });

    container.querySelector('#export-btn')?.addEventListener('click', () => {
      const csv = ['Name,Roll Number,Department,Year,Health Score,Risk Level',
        ...list.map(s => `${s.name},${s.id},${s.dept},${s.year},${s.score},${s.risk}`)
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'at-risk-students.csv';
      a.click();
      toast('CSV exported successfully!');
    });
  }

  render();
}
