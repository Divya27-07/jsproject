// ===== UI HELPERS =====

export function el(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') element.className = v;
    else if (k === 'style') Object.assign(element.style, v);
    else if (k.startsWith('on')) element.addEventListener(k.slice(2), v);
    else element.setAttribute(k, v);
  }
  for (const child of children) {
    if (child == null) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      element.appendChild(document.createTextNode(child));
    } else if (child instanceof Node) {
      element.appendChild(child);
    }
  }
  return element;
}

export function html(strings, ...vals) {
  const raw = strings.reduce((acc, str, i) => acc + str + (vals[i] ?? ''), '');
  const div = document.createElement('div');
  div.innerHTML = raw;
  return div;
}

export function setHTML(container, htmlStr) {
  container.innerHTML = htmlStr;
}

export function scoreColor(score) {
  if (score >= 70) return '#10b981';
  if (score >= 50) return '#f59e0b';
  if (score >= 35) return '#f97316';
  return '#ef4444';
}

export function riskClass(risk) {
  const map = { Low: 'low', Moderate: 'moderate', High: 'high', Critical: 'critical', 'High Risk': 'critical' };
  return map[risk] || 'low';
}

export function scoreStatus(score) {
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Moderate';
  if (score >= 35) return 'High Risk';
  return 'Critical';
}

export function drawDonut(canvas, data, size = 100) {
  // Returns SVG string for a donut chart
  const cx = size / 2, cy = size / 2, r = size * 0.36, stroke = size * 0.14;
  const total = data.reduce((s, d) => s + d.value, 0);
  let cumul = 0;
  const circumference = 2 * Math.PI * r;
  let paths = '';
  for (const d of data) {
    const pct = d.value / total;
    const offset = circumference * (1 - cumul - pct);
    const dashArr = `${circumference * pct} ${circumference * (1 - pct)}`;
    paths += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d.color}" stroke-width="${stroke}"
      stroke-dasharray="${dashArr}" stroke-dashoffset="${-circumference * cumul}"
      transform="rotate(-90 ${cx} ${cy})" />`;
    cumul += pct;
  }
  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
}

export function drawSparkline(data, w = 200, h = 60, color = '#1a6b3c') {
  const min = Math.min(...data), max = Math.max(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (w - 10) + 5;
    const y = h - 5 - ((v - min) / (max - min || 1)) * (h - 10);
    return `${x},${y}`;
  }).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="trend-mini">
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

export function toast(msg, type = 'success') {
  const t = document.createElement('div');
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const colors = { success: '#10b981', error: '#ef4444', info: '#3b82f6', warning: '#f97316' };
  t.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    background: white; border-radius: 10px; padding: 12px 20px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15); display: flex; align-items: center; gap: 10px;
    font-family: DM Sans, sans-serif; font-size: 0.88rem; font-weight: 500; color: #0f2017;
    border-left: 4px solid ${colors[type]}; animation: fadeIn 0.3s ease;
    max-width: 320px;
  `;
  t.innerHTML = `<span>${icons[type]}</span><span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 3000);
}

export function formatDate(d = new Date()) {
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function scoreGaugeArc(score, size = 100) {
  const r = size * 0.38;
  const cx = size / 2, cy = size / 2;
  const startAngle = Math.PI * 0.75;
  const endAngle = startAngle + (Math.PI * 1.5) * (score / 100);
  const toXY = (angle, rr) => [cx + rr * Math.cos(angle), cy + rr * Math.sin(angle)];
  const [sx, sy] = toXY(startAngle, r);
  const [ex, ey] = toXY(endAngle, r);
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const color = scoreColor(score);
  const bgEnd = toXY(startAngle + Math.PI * 1.5, r);
  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <path d="M ${toXY(startAngle, r)} A ${r} ${r} 0 1 1 ${bgEnd[0]} ${bgEnd[1]}"
      fill="none" stroke="#e5e7eb" stroke-width="${size * 0.1}" stroke-linecap="round"/>
    <path d="M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 1 ${ex} ${ey}"
      fill="none" stroke="${color}" stroke-width="${size * 0.1}" stroke-linecap="round"/>
    <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="${size * 0.22}" font-weight="700" fill="${color}"
      font-family="Fraunces, serif">${score}</text>
    <text x="${cx}" y="${cy + size * 0.22}" text-anchor="middle" font-size="${size * 0.1}" fill="#8ca99a">/100</text>
  </svg>`;
}
