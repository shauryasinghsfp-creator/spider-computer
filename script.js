/* ============================================================
   SPIDER COMPUTER — INTERACTIVITY
   ============================================================ */

// ---------- STEM PROJECT DATA ----------
const STEM_PROJECTS = [
  {
    id: 'webshooter',
    icon: '🕸️',
    title: 'Web Shooter',
    tag: 'PHYSICS',
    steps: [
      'Gather: syringe, rubber band, water, tape.',
      'Fill syringe halfway with water.',
      'Attach rubber band to the plunger.',
      'Pull back and release to fire a "web"!',
      'Test angle vs distance — record results.',
    ],
  },
  {
    id: 'spidersense',
    icon: '🚨',
    title: 'Spider-Sense Alarm',
    tag: 'ELECTRONICS',
    steps: [
      'You need: buzzer, battery, two wires.',
      'Connect buzzer to battery + wire.',
      'Complete the circuit with a switch.',
      'Test it — the alarm buzzes when activated!',
      'Explain how the closed circuit works.',
    ],
  },
  {
    id: 'slingshot',
    icon: '🎯',
    title: 'Web Slingshot',
    tag: 'MECHANICS',
    steps: [
      'Materials: popsicle sticks, rubber bands, spoon.',
      'Build a frame with sticks and bands.',
      'Attach spoon as the launching cup.',
      'Fire a cotton ball and measure distance.',
      'Change band tension — compare results.',
    ],
  },
  {
    id: 'gravity',
    icon: '🪂',
    title: 'Gravity Glider',
    tag: 'AERODYNAMICS',
    steps: [
      'Use paper, string, and a small weight.',
      'Design a parachute canopy shape.',
      'Tie strings evenly to the weight.',
      'Drop from a height and time the fall.',
      'Modify canopy size and retest.',
    ],
  },
  {
    id: 'spiderbot',
    icon: '🤖',
    title: 'Spider-Bot',
    tag: 'ROBOTICS',
    steps: [
      'Use a vibration motor and a battery.',
      'Attach motor to a small card base.',
      'Add pipe-cleaner legs at angles.',
      'Connect power — watch it crawl!',
      'Adjust leg angles to change direction.',
    ],
  },
  {
    id: 'powerbank',
    icon: '🔋',
    title: 'Bio-Power Cell',
    tag: 'CHEMISTRY',
    steps: [
      'Materials: lemon, copper & zinc strips.',
      'Insert one of each strip into the lemon.',
      'Connect wires to each strip.',
      'Attach to an LED — it lights up!',
      'Explain the chemical reaction.',
    ],
  },
];

// ---------- STATE ----------
const STORAGE_KEY = 'spiderComputerState';
let state = {
  steps: {},          // { projectId: [true,false,...] }
  body: { workout: 5, sleep: 7, mood: 8, energy: 6, hydration: 5 },
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) state = { ...state, ...saved };
  } catch (e) {}
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
loadState();

// ---------- DOM HELPERS ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---------- RENDER STEM CARDS ----------
function renderStem() {
  const grid = $('#stemGrid');
  grid.innerHTML = '';
  STEM_PROJECTS.forEach((proj) => {
    const card = document.createElement('article');
    card.className = 'stem-card reveal';
    card.dataset.id = proj.id;

    const stepsHtml = proj.steps
      .map((step, i) => {
        const checked = state.steps[proj.id]?.[i] ? 'checked' : '';
        return `<li class="${checked ? 'done' : ''}">
          <input type="checkbox" data-project="${proj.id}" data-index="${i}" ${checked} />
          <span>${step}</span>
        </li>`;
      })
      .join('');

    const doneCount = (state.steps[proj.id] || []).filter(Boolean).length;
    const pct = Math.round((doneCount / proj.steps.length) * 100);

    card.innerHTML = `
      <div class="stem-icon">${proj.icon}</div>
      <h3 class="stem-title">${proj.title}</h3>
      <span class="stem-tag">${proj.tag}</span>
      <ul class="stem-steps">${stepsHtml}</ul>
      <div class="stem-card-progress"><span style="width:${pct}%"></span></div>
    `;
    if (pct === 100) card.classList.add('complete');
    grid.appendChild(card);
  });
  observeReveals();
  updateOverallProgress();
}

// ---------- STEM CHECKBOX EVENTS ----------
$('#stemGrid').addEventListener('change', (e) => {
  const cb = e.target;
  if (cb.type !== 'checkbox') return;
  const { project, index } = cb.dataset;
  if (!state.steps[project]) state.steps[project] = [];
  state.steps[project][index] = cb.checked;

  const card = cb.closest('.stem-card');
  const li = cb.closest('li');
  li.classList.toggle('done', cb.checked);

  const doneCount = state.steps[project].filter(Boolean).length;
  const pct = Math.round((doneCount / STEM_PROJECTS.find(p => p.id === project).steps.length) * 100);
  card.querySelector('.stem-card-progress span').style.width = pct + '%';
  card.classList.toggle('complete', pct === 100);

  saveState();
  updateOverallProgress();
});

function updateOverallProgress() {
  let total = 0, done = 0;
  STEM_PROJECTS.forEach((p) => {
    total += p.steps.length;
    done += (state.steps[p.id] || []).filter(Boolean).length;
  });
  const pct = total ? Math.round((done / total) * 100) : 0;
  $('#stemProgress').style.width = pct + '%';
  $('#stemProgressText').textContent = pct + '%';
}

// ---------- 3D BODY ----------
let bodyDrag = { x: 0, y: 0, targetX: 0, targetY: 0 };

function renderBody(animateRotate = true) {
  const figure = $('#figure3d');
  const b = state.body;
  const status = [];
  if (b.workout >= 8) status.push('💪 STRONG');
  if (b.sleep <= 4) status.push('😴 TIRED');
  if (b.mood >= 8) status.push('😄 HAPPY');
  if (b.hydration >= 8) status.push('💧 HYDRATED');
  if (b.energy <= 3) status.push('🔋 LOW');
  if (!status.length) status.push('⚖️ BALANCED');
  $('#bodyStatus').textContent = status.join(' • ');

  // Apply visual classes
  figure.classList.toggle('revive', b.workout >= 8 && b.energy >= 7);
  figure.classList.toggle('tired', b.sleep <= 4 || b.energy <= 3);
  figure.classList.toggle('happy', b.mood >= 8);
  figure.classList.toggle('hydrated', b.hydration >= 8);

  // Build figure parts if empty
  if (!figure.dataset.built) {
    figure.innerHTML = `
      <div class="body-part head3d"></div>
      <div class="body-part torso3d"></div>
      <div class="body-part arm3d left"></div>
      <div class="body-part arm3d right"></div>
      <div class="body-part leg3d left"></div>
      <div class="body-part leg3d right"></div>
    `;
    figure.dataset.built = 'true';
  }

  // Rotate based on drag
  if (animateRotate) {
    figure.style.transform = `rotateY(${bodyDrag.targetX}deg) rotateX(${bodyDrag.targetY}deg)`;
  }
}

// Slider inputs
['workout','sleep','mood','energy','hydration'].forEach((key) => {
  const input = $('#' + key);
  const label = $('#v' + key.charAt(0).toUpperCase() + key.slice(1));
  input.value = state.body[key];
  label.textContent = input.value;
  input.addEventListener('input', () => {
    state.body[key] = Number(input.value);
    label.textContent = input.value;
    saveState();
    renderBody();
  });
});

// Mouse drag rotation
const stage = $('.body-stage');
const figure = $('#figure3d');
let dragging = false;
figure.classList.add('idle');
stage.addEventListener('mousedown', (e) => { dragging = true; figure.classList.remove('idle'); bodyDrag.x = e.clientX; bodyDrag.y = e.clientY; });
document.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  bodyDrag.targetX += (e.clientX - bodyDrag.x) * 0.5;
  bodyDrag.targetY += (e.clientY - bodyDrag.y) * 0.3;
  bodyDrag.targetY = Math.max(-30, Math.min(30, bodyDrag.targetY));
  bodyDrag.x = e.clientX; bodyDrag.y = e.clientY;
  renderBody();
});
document.addEventListener('mouseup', () => { dragging = false; });

$('#resetBody').addEventListener('click', () => {
  state.body = { workout: 5, sleep: 7, mood: 8, energy: 6, hydration: 5 };
  saveState();
  ['workout','sleep','mood','energy','hydration'].forEach((key) => {
    $('#v' + key.charAt(0).toUpperCase() + key.slice(1)).textContent = state.body[key];
    $('#' + key).value = state.body[key];
  });
  renderBody();
});

// ---------- SIDEBAR AI ASSISTANT ----------
const AI_RESPONSES = {
  'boast': 'You ARE capable of amazing things! Remember: even Spider-Man needed practice. Break your problem into tiny steps and take the first one. You\'ve got this! 🕷️💪',
  'dayplan': 'Here\'s a Spidey day plan:\n1) 🎯 Pick ONE top priority\n2) 🍎 Energy & hydration\n3) ⏱️ 25-min focus sprints\n4) 🧘 Take breaks\n5) ✅ Review wins!',
  'study': 'Study like a hero: active recall, teach it back, spaced repetition, and Pomodoro breaks. Reward yourself after each win! 📚',
  'stemset': 'Try the Web Slingshot (mechanics) or Bio-Power Cell (chemistry) — both are quick, fun, and STEM-packed! 🔬',
  'default': 'Let\'s work through it together. What\'s the very first step you\'re stuck on? Baby steps count! 🕸️',
};

function addMsg(text, who) {
  const chat = $('#aiChat');
  const msg = document.createElement('div');
  msg.className = 'ai-msg ' + who;
  msg.textContent = text;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

function aiRespond(query) {
  const q = query.toLowerCase();
  let reply = AI_RESPONSES.default;
  if (q.includes('boost') || q.includes('confident') || q.includes('stuck') || q.includes('give up')) reply = AI_RESPONSES.boast;
  else if (q.includes('plan') || q.includes('day') || q.includes('schedule')) reply = AI_RESPONSES.dayplan;
  else if (q.includes('study') || q.includes('learn') || q.includes('focus')) reply = AI_RESPONSES.study;
  else if (q.includes('stem') || q.includes('project') || q.includes('build') || q.includes('idea')) reply = AI_RESPONSES.stemset;
  addMsg(reply, 'bot');
}

$('#aiSend').addEventListener('click', () => {
  const input = $('#aiInput');
  if (!input.value.trim()) return;
  addMsg(input.value, 'user');
  setTimeout(() => aiRespond(input.value), 500);
  input.value = '';
});

$('#aiInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $('#aiSend').click();
});

$$('.ai-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    addMsg(btn.dataset.q, 'user');
    setTimeout(() => aiRespond(btn.dataset.q), 500);
  });
});

// Sidebar open/close
$('#openSidebar').addEventListener('click', () => { $('#sidebar').classList.add('open'); $('#sidebarOverlay').classList.add('show'); });
$('#closeSidebar').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#sidebarOverlay').classList.remove('show'); });
$('#sidebarOverlay').addEventListener('click', () => { $('#sidebar').classList.remove('open'); $('#sidebarOverlay').classList.remove('show'); });

// ---------- HUD CLOCK ----------
function updateClock() {
  const now = new Date();
  $('#clock').textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

// ---------- CUSTOM CURSOR ----------
const dot = $('.cursor-dot');
const ring = $('.cursor-ring');
document.addEventListener('mousemove', (e) => {
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
  setTimeout(() => {
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
  }, 40);
});
document.addEventListener('mouseover', (e) => {
  if (e.target.closest('a, button, input[type="checkbox"], input[type="range"], .ai-q')) {
    ring.classList.add('hover');
  }
});
document.addEventListener('mouseout', (e) => {
  if (e.target.closest('a, button, input[type="checkbox"], input[type="range"], .ai-q')) {
    ring.classList.remove('hover');
  }
});

// ---------- WEB PARTICLE CANVAS ----------
const canvas = $('#webCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function spawnParticle() {
  const fromLeft = Math.random() > 0.5;
  particles.push({
    x: fromLeft ? -10 : innerWidth + 10,
    y: Math.random() * innerHeight * 0.7,
    vx: fromLeft ? 1 + Math.random() * 2 : -(1 + Math.random() * 2),
    vy: 0.5 + Math.random() * 1.5,
    r: 1 + Math.random() * 2,
    life: 1,
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(230,36,41,0.4)';
  ctx.lineWidth = 1;
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.004;
    if (p.life <= 0) { particles.splice(i, 1); return; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(230,36,41,${p.life * 0.6})`;
    ctx.fill();
    // draw web string
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - p.vx * 20, p.y);
    ctx.strokeStyle = `rgba(255,255,255,${p.life * 0.2})`;
    ctx.stroke();
  });
  requestAnimationFrame(animateParticles);
}
setInterval(spawnParticle, 120);
animateParticles();

// ---------- REVEAL ON SCROLL ----------
function observeReveals() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  $$('.reveal').forEach((el) => obs.observe(el));
}

// ---------- INIT ----------
renderStem();
renderBody();
