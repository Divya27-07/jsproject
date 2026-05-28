import { navigate, setState } from './state.js';
import { students, normalizeRollId, isValidRollId, isCurrentStudent } from './data.js';
import { toast } from './helpers.js';

export function renderStudentLogin(container) {
  container.innerHTML = `
    <div class="auth-page page">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-icon">🎓</div>
          <h2>Student Login</h2>
          <p>Login to access your dashboard</p>
        </div>
        <div class="form-group">
          <label>Roll Number</label>
          <div class="input-wrap">
            <span class="input-icon">🪪</span>
            <input type="text" id="roll" placeholder="1DS24CS110" value="" />
          </div>
        </div>
        <div class="form-group">
          <label>Name</label>
          <div class="input-wrap">
            <span class="input-icon">👤</span>
            <input type="text" id="sname" placeholder="Enter your name" value="" />
          </div>
        </div>
        <button class="btn-primary" id="student-login-btn">Login</button>
        <div class="auth-footer">
          <p>New here? <a id="go-home">Go to Home</a></p>
          <p style="margin-top:10px; font-size:0.75rem; color:#8ca99a;">Demo: Roll: 1DS22CS110 / Any name</p>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#student-login-btn').addEventListener('click', () => {
    const roll = normalizeRollId(container.querySelector('#roll').value);
    const name = container.querySelector('#sname').value.trim();
    if (!roll || !name) { toast('Please fill in all fields', 'error'); return; }
    if (!isValidRollId(roll)) {
      toast('Roll number must match 1DSYYDDNNN format, e.g. 1DS24CS110', 'error');
      return;
    }

    const student = students.find(s => s.id === roll && isCurrentStudent(s));
    if (!student) {
      toast('No active student found for that roll number. Please use a current college roll number.', 'error');
      return;
    }

    setState({ role: 'student', user: { ...student, name }, studentData: student, page: 'student-dashboard' });
    toast(`Welcome, ${name}! 👋`);
  });

  container.querySelector('#go-home').addEventListener('click', () => navigate('landing'));
}

export function renderAdminLogin(container) {
  container.innerHTML = `
    <div class="auth-page page">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-icon">👩‍⚕️</div>
          <h2>Admin Login</h2>
          <p>Login to access admin dashboard</p>
        </div>
        <div class="form-group">
          <label>Username</label>
          <div class="input-wrap">
            <span class="input-icon">👤</span>
            <input type="text" id="uname" placeholder="Enter username" value="admin" />
          </div>
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="input-wrap">
            <span class="input-icon">🔒</span>
            <input type="password" id="pwd" placeholder="Enter password" value="admin123" />
          </div>
        </div>
        <div class="form-check" style="margin-bottom:8px;">
          <label><input type="checkbox" /> Remember me</label>
          <a>Forgot Password?</a>
        </div>
        <button class="btn-primary" id="admin-login-btn">Login</button>
        <div class="auth-footer">
          <p>Demo: admin / admin123</p>
          <p style="margin-top:6px;"><a id="go-home2">← Back to Home</a></p>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#admin-login-btn').addEventListener('click', () => {
    const uname = container.querySelector('#uname').value.trim();
    const pwd = container.querySelector('#pwd').value.trim();
    if (uname === 'admin' && pwd === 'admin123') {
      setState({ role: 'admin', user: { name: 'Dr. Priya Admin', role: 'Administrator' }, page: 'admin-dashboard' });
      toast('Welcome, Admin! 👩‍⚕️');
    } else {
      toast('Invalid credentials. Use admin/admin123', 'error');
    }
  });

  container.querySelector('#go-home2').addEventListener('click', () => navigate('landing'));
}
