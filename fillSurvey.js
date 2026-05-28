import { state, setState, navigate } from './state.js';
import { generateHealthAnalysis } from './data.js';
import { toast } from './helpers.js';

const STEPS = ['Student Info', 'Health Measurements', 'Additional Info'];

export function renderFillSurvey(container) {
  let step = state.surveyStep || 0;
  let answers = { ...state.surveyAnswers };

  // Pre-fill from existing student data
  const s = state.user || {};
  if (!answers.rollNo) answers.rollNo = s.id || '';
  if (!answers.name) answers.name = s.name || '';
  if (!answers.dept) answers.dept = s.dept || 'CSE';
  if (!answers.year) answers.year = s.year || '3rd Year';
  if (!answers.age) answers.age = s.age || 21;
  if (!answers.gender) answers.gender = s.gender || 'Male';
  if (!answers.height) answers.height = 170;
  if (!answers.weight) answers.weight = 68;
  if (!answers.sleep) answers.sleep = s.sleep || 6.5;
  if (!answers.stress) answers.stress = 5;
  if (!answers.exercise) answers.exercise = 3;

  function render() {
    container.innerHTML = `
      <div class="page-header">
        <h1>📝 Health Survey</h1>
        <p>Fill in the details below to get your personalized health analysis.</p>
      </div>

      <div class="card" style="max-width:700px; margin:0 auto;">
        <div class="card-body">
          <!-- STEPS -->
          <div class="survey-steps">
            ${STEPS.map((_, i) => `<div class="survey-step ${i < step ? 'done' : i === step ? 'active' : ''}"></div>`).join('')}
          </div>
          <div class="survey-step-labels">
            ${STEPS.map((label, i) => `<div class="survey-step-label ${i === step ? 'active' : ''}">${i + 1}. ${label}</div>`).join('')}
          </div>

          <!-- STEP CONTENT -->
          <div class="survey-section" id="step-content">
            ${renderStep(step, answers)}
          </div>

          <!-- NAVIGATION -->
          <div class="survey-nav">
            ${step > 0 ? `<button class="btn btn-gray" id="prev-btn">← Previous</button>` : `<button class="btn btn-outline" id="cancel-btn">Cancel</button>`}
            ${step < STEPS.length - 1
              ? `<button class="btn btn-green" id="next-btn">Next →</button>`
              : `<button class="btn btn-green" id="submit-btn">Submit Survey ✓</button>`
            }
          </div>
        </div>
      </div>
    `;

    container.querySelector('#prev-btn')?.addEventListener('click', () => { step--; setState({ surveyStep: step, surveyAnswers: answers }); render(); });
    container.querySelector('#cancel-btn')?.addEventListener('click', () => navigate('student-dashboard'));
    container.querySelector('#next-btn')?.addEventListener('click', () => {
      collectAnswers();
      step++;
      setState({ surveyStep: step, surveyAnswers: answers });
      render();
    });
    container.querySelector('#submit-btn')?.addEventListener('click', () => {
      collectAnswers();
      const analysis = generateHealthAnalysis(answers);
      const updatedStudent = {
        ...state.user,
        bmi: parseFloat(analysis.bmi),
        sleep: parseFloat(answers.sleep),
        stress: answers.stress > 7 ? 'High' : answers.stress > 4 ? 'Moderate' : 'Low',
        stressScore: answers.stress,
        score: analysis.score,
        risk: analysis.risk,
        steps: Math.round(answers.exercise * 2000 + Math.random() * 1000),
      };
      setState({ studentData: updatedStudent, surveyAnswers: {}, surveyStep: 0 });
      toast('Survey submitted! Your analysis is ready. 🎉');
      navigate('my-analysis');
    });

    // Range display
    container.querySelectorAll('input[type=range]').forEach(input => {
      const display = container.querySelector(`#${input.id}-val`);
      if (display) {
        input.addEventListener('input', () => { display.textContent = input.value; });
      }
    });
  }

  function collectAnswers() {
    container.querySelectorAll('[data-field]').forEach(el => {
      const field = el.dataset.field;
      if (el.type === 'radio') { if (el.checked) answers[field] = el.value; }
      else if (el.type === 'checkbox') { answers[field] = el.checked; }
      else if (el.type === 'range' || el.type === 'number') { answers[field] = parseFloat(el.value); }
      else { answers[field] = el.value; }
    });
  }

  render();
}

function renderStep(step, answers) {
  if (step === 0) return `
    <h3>👤 Student Information</h3>
    <div class="form-row">
      <div class="form-group">
        <label>Roll Number</label>
        <div class="input-wrap">
          <span class="input-icon">🪪</span>
          <input type="text" data-field="rollNo" value="${answers.rollNo || ''}" placeholder="1DS24CS110" />
        </div>
      </div>
      <div class="form-group">
        <label>Name</label>
        <div class="input-wrap">
          <span class="input-icon">👤</span>
          <input type="text" data-field="name" value="${answers.name || ''}" placeholder="Your full name" />
        </div>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Department</label>
        <div class="input-wrap">
          <span class="input-icon">🏫</span>
          <select data-field="dept">
            ${['CSE','ECE','ME','IS','AI','Civil'].map(d => `<option ${answers.dept===d?'selected':''}>${d}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Year</label>
        <div class="input-wrap">
          <span class="input-icon">📅</span>
          <select data-field="year">
            ${['1st Year','2nd Year','3rd Year','4th Year'].map(y => `<option ${answers.year===y?'selected':''}>${y}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Age</label>
        <div class="input-wrap">
          <span class="input-icon">🎂</span>
          <input type="number" data-field="age" value="${answers.age || 21}" min="17" max="30" />
        </div>
      </div>
      <div class="form-group">
        <label>Gender</label>
        <div class="radio-group" style="margin-top:8px;">
          <label class="radio-option"><input type="radio" name="gender" data-field="gender" value="Male" ${answers.gender==='Male'?'checked':''}> Male</label>
          <label class="radio-option"><input type="radio" name="gender" data-field="gender" value="Female" ${answers.gender==='Female'?'checked':''}> Female</label>
          <label class="radio-option"><input type="radio" name="gender" data-field="gender" value="Other" ${answers.gender==='Other'?'checked':''}> Other</label>
        </div>
      </div>
    </div>
  `;

  if (step === 1) return `
    <h3>📏 Health Measurements</h3>
    <div class="form-row">
      <div class="form-group">
        <label>Height (cm)</label>
        <div class="input-wrap">
          <span class="input-icon">📏</span>
          <input type="number" data-field="height" value="${answers.height || 170}" min="140" max="210" />
        </div>
      </div>
      <div class="form-group">
        <label>Weight (kg)</label>
        <div class="input-wrap">
          <span class="input-icon">⚖️</span>
          <input type="number" data-field="weight" value="${answers.weight || 68}" min="35" max="150" />
        </div>
      </div>
    </div>
    <div class="form-group">
      <label>Average Sleep Hours per Night: <strong id="sleep-val">${answers.sleep || 6.5}</strong> hrs</label>
      <div class="range-group">
        <input type="range" id="sleep" data-field="sleep" min="3" max="12" step="0.5" value="${answers.sleep || 6.5}" />
        <div class="range-labels"><span>3 hrs</span><span>7-8 hrs (ideal)</span><span>12 hrs</span></div>
      </div>
    </div>
    <div class="form-group">
      <label>Stress Level (1=very low, 10=very high): <strong id="stress-val">${answers.stress || 5}</strong></label>
      <div class="range-group">
        <input type="range" id="stress" data-field="stress" min="1" max="10" value="${answers.stress || 5}" />
        <div class="range-labels"><span>1 (Very Low)</span><span>5</span><span>10 (Very High)</span></div>
      </div>
    </div>
    <div class="form-group">
      <label>Exercise Days per Week: <strong id="exercise-val">${answers.exercise || 3}</strong> days</label>
      <div class="range-group">
        <input type="range" id="exercise" data-field="exercise" min="0" max="7" value="${answers.exercise || 3}" />
        <div class="range-labels"><span>0 days</span><span>3-4 (ideal)</span><span>7 days</span></div>
      </div>
    </div>
  `;

  if (step === 2) return `
    <h3>🌿 Additional Information</h3>
    <div class="form-group">
      <label>Do you smoke?</label>
      <div class="radio-group">
        <label class="radio-option"><input type="radio" name="smoking" data-field="smoking" value="true" ${answers.smoking?'checked':''}> Yes</label>
        <label class="radio-option"><input type="radio" name="smoking" data-field="smoking" value="false" ${!answers.smoking?'checked':''}> No</label>
      </div>
    </div>
    <div class="form-group">
      <label>Do you consume alcohol?</label>
      <div class="radio-group">
        <label class="radio-option"><input type="radio" name="alcohol" data-field="alcohol" value="true" ${answers.alcohol?'checked':''}> Yes</label>
        <label class="radio-option"><input type="radio" name="alcohol" data-field="alcohol" value="false" ${!answers.alcohol?'checked':''}> No</label>
      </div>
    </div>
    <div class="form-group">
      <label>Current health symptoms (select all that apply):</label>
      <div class="checkbox-grid" style="margin-top:8px;">
        ${['Headaches', 'Back Pain', 'Fatigue', 'Anxiety', 'Poor Concentration', 'Digestive Issues', 'Eye Strain', 'None'].map(sym => `
          <label class="checkbox-option">
            <input type="checkbox" data-field="sym_${sym.replace(/\s/g,'_')}" ${(answers[`sym_${sym.replace(/\s/g,'_')}`])?'checked':''}> ${sym}
          </label>
        `).join('')}
      </div>
    </div>
    <div class="form-group">
      <label>Dietary preference</label>
      <div class="input-wrap">
        <span class="input-icon">🥗</span>
        <select data-field="diet">
          <option ${answers.diet==='Vegetarian'?'selected':''}>Vegetarian</option>
          <option ${answers.diet==='Non-Vegetarian'?'selected':''}>Non-Vegetarian</option>
          <option ${answers.diet==='Vegan'?'selected':''}>Vegan</option>
        </select>
      </div>
    </div>
    <div class="form-group">
      <label>Any current medications / chronic conditions?</label>
      <div class="input-wrap">
        <span class="input-icon">💊</span>
        <input type="text" data-field="conditions" value="${answers.conditions||''}" placeholder="E.g. Diabetes, Hypertension, None" />
      </div>
    </div>
  `;
}
