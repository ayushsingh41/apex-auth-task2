/**
 * ═══════════════════════════════════════════════════════════════
 * APEX PLANET — main.js
 * Task 2: Interactive UI & Frontend Development
 * Author : Ayush Singh
 * ─────────────────────────────────────────────────────────────
 * TABLE OF CONTENTS
 *  1. Theme System (Dark / Light)
 *  2. Animated Particle Background Canvas
 *  3. Page Progress Bar
 *  4. Scroll Reveal (IntersectionObserver)
 *  5. Count-Up Animation
 *  6. Active Navbar Link on Scroll
 *  7. Navbar Scroll Shadow
 *  8. Tab Switcher (Login ↔ Register)
 *  9. Password Toggle (Show / Hide)
 * 10. Floating Label Validation Helpers
 * 11. Password Strength Meter
 * 12. Password Match Check
 * 13. AJAX Simulation — Username / Email Availability
 * 14. Toast Helper
 * 15. Success Overlay
 * 16. Login Form Handler
 * 17. Register Form Handler
 * 18. Forgot Password Handler
 * 19. Social Auth Handler
 * 20. Newsletter Subscribe
 * ═══════════════════════════════════════════════════════════════
 */

/* ─────────────────────────────────────
   1. THEME SYSTEM (Dark / Light)
───────────────────────────────────── */
const html      = document.documentElement;
const themeIcon = document.getElementById('themeIcon');
const themeToggle = document.getElementById('themeToggle');

/**
 * Applies a theme and persists it to localStorage.
 * @param {'dark'|'light'} theme
 */
function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('apex-theme', theme);
  themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
}

// Toggle on button click
themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Load saved theme on page load
const savedTheme = localStorage.getItem('apex-theme') || 'dark';
applyTheme(savedTheme);


/* ─────────────────────────────────────
   2. ANIMATED PARTICLE BACKGROUND
───────────────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.a  = Math.random() * 0.5 + 0.1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }

    draw() {
      const isDark = html.getAttribute('data-theme') === 'dark';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(13,155,118,${this.a})`
        : `rgba(13,155,118,${this.a * 0.4})`;
      ctx.fill();
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const isDark = html.getAttribute('data-theme') === 'dark';
          ctx.beginPath();
          ctx.strokeStyle = isDark
            ? `rgba(13,155,118,${0.15 * (1 - dist / 120)})`
            : `rgba(13,155,118,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }

  function init() {
    particles = Array.from({ length: 80 }, () => new Particle());
  }

  resize();
  init();
  animate();
  window.addEventListener('resize', () => { resize(); init(); });
})();


/* ─────────────────────────────────────
   3. PAGE PROGRESS BAR
───────────────────────────────────── */
const progressBar = document.getElementById('page-progress');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total    = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = ((scrolled / total) * 100) + '%';
});


/* ─────────────────────────────────────
   4. SCROLL REVEAL (IntersectionObserver)
───────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ─────────────────────────────────────
   5. COUNT-UP ANIMATION
───────────────────────────────────── */
function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  let count    = 0;
  const step   = target / 50;

  const timer = setInterval(() => {
    count += step;
    if (count >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(count);
    }
  }, 30);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCount(e.target);
      countObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.count-up').forEach(el => countObserver.observe(el));


/* ─────────────────────────────────────
   6. ACTIVE NAVBAR LINK ON SCROLL
───────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.apex-nav .nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 80) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});


/* ─────────────────────────────────────
   7. NAVBAR SCROLL SHADOW
───────────────────────────────────── */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.apex-nav');
  nav.style.boxShadow = window.scrollY > 30
    ? '0 4px 24px rgba(0,0,0,0.3)'
    : 'none';
});


/* ─────────────────────────────────────
   8. TAB SWITCHER (Login ↔ Register)
───────────────────────────────────── */
/**
 * Switch between Login and Register tabs.
 * @param {'login'|'register'} tab
 */
function switchTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginForm').style.display    = isLogin ? '' : 'none';
  document.getElementById('registerForm').style.display = isLogin ? 'none' : '';
  document.getElementById('loginTabBtn').classList.toggle('active', isLogin);
  document.getElementById('registerTabBtn').classList.toggle('active', !isLogin);
  clearAllFields();
}

/** Reset all field states. */
function clearAllFields() {
  document.querySelectorAll('.fl-input').forEach(el => {
    el.classList.remove('is-valid', 'is-invalid');
    el.value = '';
  });
  document.querySelectorAll('.field-feedback').forEach(el => {
    el.className = 'field-feedback';
    el.innerHTML = '';
  });
  document.getElementById('pwStrength').classList.remove('show');
  ['usernameCheck', 'emailCheck'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
}


/* ─────────────────────────────────────
   9. PASSWORD TOGGLE (Show / Hide)
───────────────────────────────────── */
/**
 * Toggle password visibility.
 * @param {string} inputId - ID of the password input
 * @param {HTMLElement} btn - The toggle button element
 */
function togglePw(inputId, btn) {
  const input  = document.getElementById(inputId);
  const icon   = btn.querySelector('i');
  const hidden = input.type === 'password';
  input.type   = hidden ? 'text' : 'password';
  icon.className = hidden ? 'bi bi-eye-slash' : 'bi bi-eye';
}


/* ─────────────────────────────────────
   10. FLOATING LABEL VALIDATION HELPERS
───────────────────────────────────── */
/**
 * Mark a field as valid.
 * @param {string} inputId
 * @param {string} fbId - Feedback element ID
 * @param {string} msg  - Success message
 */
function setValid(inputId, fbId, msg) {
  const input = document.getElementById(inputId);
  const fb    = document.getElementById(fbId);
  input.classList.add('is-valid');
  input.classList.remove('is-invalid');
  if (msg) {
    fb.innerHTML  = `<i class="bi bi-check-circle-fill"></i> ${msg}`;
    fb.className  = 'field-feedback show valid';
  }
}

/**
 * Mark a field as invalid.
 * @param {string} inputId
 * @param {string} fbId - Feedback element ID
 * @param {string} msg  - Error message
 */
function setInvalid(inputId, fbId, msg) {
  const input = document.getElementById(inputId);
  const fb    = document.getElementById(fbId);
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  fb.innerHTML = `<i class="bi bi-exclamation-circle-fill"></i> ${msg}`;
  fb.className = 'field-feedback show invalid';
}

/**
 * Clear a field's validation state.
 * @param {string} inputId
 * @param {string} fbId
 */
function clearField(inputId, fbId) {
  document.getElementById(inputId).classList.remove('is-valid', 'is-invalid');
  const fb = document.getElementById(fbId);
  fb.className = 'field-feedback';
  fb.innerHTML = '';
}

/** Email regex — standard RFC-compatible */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


/* ─────────────────────────────────────
   11. PASSWORD STRENGTH METER
───────────────────────────────────── */
/**
 * Evaluate password strength and update the strength bar UI.
 * @param {HTMLInputElement} input
 */
function checkPwStrength(input) {
  const val     = input.value;
  const wrapper = document.getElementById('pwStrength');
  const label   = document.getElementById('pwStrengthLabel');

  if (!val) { wrapper.classList.remove('show'); return; }
  wrapper.classList.add('show');

  // Score: 0–4
  let score = 0;
  if (val.length >= 8)             score++;  // length
  if (/[A-Z]/.test(val))           score++;  // uppercase
  if (/[0-9]/.test(val))           score++;  // number
  if (/[^A-Za-z0-9]/.test(val))   score++;  // special char

  const bars   = ['bar1', 'bar2', 'bar3', 'bar4'];
  const cls    = score <= 1 ? 'weak' : score <= 2 ? 'medium' : 'strong';
  const labels = ['', 'Weak — add uppercase & symbols', 'Fair — add a symbol or number', 'Good password', 'Strong! 💪'];
  const colors = ['', 'var(--danger)', 'var(--accent)', 'var(--primary-lt)', 'var(--success)'];

  bars.forEach((id, i) => {
    const b = document.getElementById(id);
    b.className = 'pw-bar';
    if (i < score) b.classList.add(cls);
  });

  label.textContent = labels[score] || 'Enter a password';
  label.style.color = colors[score] || 'var(--text-muted)';
}


/* ─────────────────────────────────────
   12. PASSWORD MATCH CHECK
───────────────────────────────────── */
function checkPwMatch() {
  const pw   = document.getElementById('regPw').value;
  const conf = document.getElementById('regConfirm').value;
  if (!conf) { clearField('regConfirm', 'regConfirmFb'); return; }
  if (pw === conf) setValid('regConfirm', 'regConfirmFb', 'Passwords match!');
  else             setInvalid('regConfirm', 'regConfirmFb', 'Passwords do not match');
}


/* ─────────────────────────────────────
   13. AJAX SIMULATION
        — Username & Email Availability
        (Simulates fetch() to check.php)
───────────────────────────────────── */

/** Pre-seeded "taken" data — simulates a database */
const TAKEN_USERNAMES = ['admin', 'ayush', 'tejas', 'john', 'test', 'user', 'apex', 'diwakar'];
const TAKEN_EMAILS    = ['admin@apex.com', 'test@test.com', 'hello@apex.com', 'ayush@apex.com'];

let usernameTimer = null;
let emailTimer    = null;

/**
 * Debounced AJAX check for username availability.
 * Simulates: fetch('php/check.php?type=username&value=…')
 * @param {HTMLInputElement} input
 */
function ajaxCheckUsername(input) {
  clearTimeout(usernameTimer);

  const val     = input.value.trim().toLowerCase();
  const checkEl = document.getElementById('usernameCheck');

  if (val.length < 3) {
    clearField('regUsername', 'regUsernameFb');
    checkEl.innerHTML = '';
    return;
  }

  // Show spinner (simulates network request)
  checkEl.innerHTML = `<span class="spinner-apex" style="
    border-color:rgba(13,155,118,0.3);
    border-top-color:var(--primary-lt);
    width:14px;height:14px;border-width:2px;
  "></span>`;

  usernameTimer = setTimeout(() => {
    // ─── In a real app, replace this block with: ───────────────────
    // fetch(`php/check.php?type=username&value=${encodeURIComponent(val)}`)
    //   .then(r => r.json())
    //   .then(data => {
    //     if (data.taken) { setInvalid(...); } else { setValid(...); }
    //   });
    // ──────────────────────────────────────────────────────────────

    checkEl.innerHTML = '';
    const taken = TAKEN_USERNAMES.includes(val);

    if (taken) {
      setInvalid('regUsername', 'regUsernameFb', 'Username already taken. Try another.');
      checkEl.innerHTML = '<i class="bi bi-x-circle-fill" style="color:var(--danger);"></i>';
    } else {
      setValid('regUsername', 'regUsernameFb', 'Username is available!');
      checkEl.innerHTML = '<i class="bi bi-check-circle-fill" style="color:var(--success);"></i>';
    }
  }, 700); // 700ms debounce
}

/**
 * Debounced AJAX check for email availability.
 * Simulates: fetch('php/check.php?type=email&value=…')
 * @param {HTMLInputElement} input
 */
function ajaxCheckEmail(input) {
  clearTimeout(emailTimer);

  const val     = input.value.trim().toLowerCase();
  const checkEl = document.getElementById('emailCheck');

  if (!EMAIL_REGEX.test(val)) {
    clearField('regEmail', 'regEmailFb');
    checkEl.innerHTML = '';
    return;
  }

  checkEl.innerHTML = `<span class="spinner-apex" style="
    border-color:rgba(13,155,118,0.3);
    border-top-color:var(--primary-lt);
    width:14px;height:14px;border-width:2px;
  "></span>`;

  emailTimer = setTimeout(() => {
    checkEl.innerHTML = '';
    const taken = TAKEN_EMAILS.includes(val);

    if (taken) {
      setInvalid('regEmail', 'regEmailFb', 'Email already registered. Try logging in.');
      checkEl.innerHTML = '<i class="bi bi-x-circle-fill" style="color:var(--danger);"></i>';
    } else {
      setValid('regEmail', 'regEmailFb', 'Email is available!');
      checkEl.innerHTML = '<i class="bi bi-check-circle-fill" style="color:var(--success);"></i>';
    }
  }, 700);
}


/* ─────────────────────────────────────
   14. TOAST HELPER
───────────────────────────────────── */
/**
 * Show a Bootstrap toast notification.
 * @param {string} title
 * @param {string} msg
 * @param {number} [delay=4000]
 */
function showToast(title, msg, delay = 4000) {
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMsg').textContent   = msg;
  const toastEl = document.getElementById('apexToast');
  const toast   = new bootstrap.Toast(toastEl, { delay });
  toast.show();
}


/* ─────────────────────────────────────
   15. SUCCESS OVERLAY
───────────────────────────────────── */
/**
 * Show the full-screen success overlay.
 * @param {string} title
 * @param {string} msg
 * @param {string} [icon='✓']
 */
function showSuccess(title, msg, icon = '✓') {
  document.getElementById('successTitle').textContent = title;
  document.getElementById('successMsg').textContent   = msg;
  document.getElementById('successIcon').textContent  = icon;
  document.getElementById('successOverlay').classList.add('show');
}

/** Close the success overlay. */
function closeSuccess() {
  document.getElementById('successOverlay').classList.remove('show');
}


/* ─────────────────────────────────────
   16. LOGIN FORM HANDLER
───────────────────────────────────── */
async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pw    = document.getElementById('loginPw').value;
  let valid   = true;

  // Validate email
  if (!EMAIL_REGEX.test(email)) {
    setInvalid('loginEmail', 'loginEmailFb', 'Please enter a valid email address.');
    valid = false;
  } else {
    setValid('loginEmail', 'loginEmailFb', 'Looks good!');
  }

  // Validate password
  if (pw.length < 6) {
    setInvalid('loginPw', 'loginPwFb', 'Password must be at least 6 characters.');
    valid = false;
  } else {
    setValid('loginPw', 'loginPwFb', '');
  }

  if (!valid) return;

  // Simulate async login request
  const btn = document.getElementById('loginBtnText');
  btn.innerHTML = '<span class="spinner-apex"></span> Signing in...';

  await new Promise(r => setTimeout(r, 1800));

  btn.innerHTML = '<i class="bi bi-box-arrow-in-right me-2"></i>Sign In';
  showSuccess('Welcome Back! 🎉', `Logged in successfully as ${email}.`);
}


/* ─────────────────────────────────────
   17. REGISTER FORM HANDLER
───────────────────────────────────── */
async function handleRegister() {
  const name     = document.getElementById('regName').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const pw       = document.getElementById('regPw').value;
  const confirm  = document.getElementById('regConfirm').value;
  const terms    = document.getElementById('termsCheck').checked;
  let valid      = true;

  // Name
  if (name.length < 2) {
    setInvalid('regName', 'regNameFb', 'Name must be at least 2 characters.');
    valid = false;
  } else {
    setValid('regName', 'regNameFb', 'Name looks good!');
  }

  // Username (check JS-side length + existing AJAX result)
  if (username.length < 3) {
    setInvalid('regUsername', 'regUsernameFb', 'Username must be at least 3 characters.');
    valid = false;
  } else if (document.getElementById('regUsername').classList.contains('is-invalid')) {
    valid = false; // AJAX already flagged it as taken
  }

  // Email
  if (!EMAIL_REGEX.test(email)) {
    setInvalid('regEmail', 'regEmailFb', 'Please enter a valid email address.');
    valid = false;
  } else if (document.getElementById('regEmail').classList.contains('is-invalid')) {
    valid = false; // AJAX already flagged it as taken
  }

  // Password length
  if (pw.length < 8) {
    setInvalid('regPw', 'regPwFb', 'Password must be at least 8 characters.');
    valid = false;
  }

  // Password match
  if (!confirm || pw !== confirm) {
    setInvalid('regConfirm', 'regConfirmFb', 'Passwords do not match.');
    valid = false;
  } else if (confirm) {
    setValid('regConfirm', 'regConfirmFb', 'Passwords match!');
  }

  // Terms checkbox
  if (!terms) {
    showToast('Terms Required', 'Please accept the Terms of Service to continue.');
    valid = false;
  }

  if (!valid) return;

  // Simulate async registration request
  const btn = document.getElementById('regBtnText');
  btn.innerHTML = '<span class="spinner-apex"></span> Creating account...';

  await new Promise(r => setTimeout(r, 2000));

  btn.innerHTML = '<i class="bi bi-person-plus me-2"></i>Create Account';
  showSuccess('Account Created! 🚀', `Welcome aboard, ${name}! Your account is ready.`, '✓');
}


/* ─────────────────────────────────────
   18. FORGOT PASSWORD HANDLER
───────────────────────────────────── */
async function handleForgot() {
  const email = document.getElementById('forgotEmail').value.trim();

  if (!EMAIL_REGEX.test(email)) {
    showToast('Invalid Email', 'Please enter a valid email address.');
    return;
  }

  // Simulate sending reset email
  await new Promise(r => setTimeout(r, 1000));

  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('forgotModal'));
  modal.hide();

  showToast('Reset Link Sent!', `Check ${email} for your password reset link.`);
}


/* ─────────────────────────────────────
   19. SOCIAL AUTH HANDLER
───────────────────────────────────── */
/**
 * Simulate OAuth redirect.
 * @param {'Google'|'GitHub'|'LinkedIn'} provider
 */
function socialAuth(provider) {
  showToast(`${provider} Sign-In`, `Redirecting to ${provider} OAuth... (Demo)`);
}


/* ─────────────────────────────────────
   20. NEWSLETTER SUBSCRIBE
───────────────────────────────────── */
function subscribeNewsletter() {
  const email = document.getElementById('nlEmail').value.trim();
  if (!EMAIL_REGEX.test(email)) {
    showToast('Invalid Email', 'Please enter a valid email to subscribe.');
    return;
  }
  document.getElementById('nlEmail').value = '';
  showToast('Subscribed! 🎉', 'Thanks for subscribing to ApexPlanet updates!');
}
