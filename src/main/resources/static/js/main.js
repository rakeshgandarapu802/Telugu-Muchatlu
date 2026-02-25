/* ════════════════════════════════════
   PORTFOLIO — MAIN.JS
════════════════════════════════════ */

// ── CUSTOM CURSOR ─────────────────────────────────
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', e => {
  cursorDot.style.left  = e.clientX + 'px';
  cursorDot.style.top   = e.clientY + 'px';
  cursorRing.style.left = e.clientX + 'px';
  cursorRing.style.top  = e.clientY + 'px';
});

document.querySelectorAll('a, button, .filter-btn, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
});

// ── NAV SCROLL ────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ── MOBILE TOGGLE ─────────────────────────────────
document.getElementById('navToggle')?.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  if (links) {
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  }
});

// ── LOAD SKILLS ───────────────────────────────────
async function loadSkills() {
  try {
    const res = await fetch('/api/skills');
    const skills = await res.json();
    const grid = document.getElementById('skillsGrid');

    grid.innerHTML = skills.map(s => `
      <div class="skill-card">
        <div class="skill-header">
          <span class="skill-name">${s.name}</span>
          <span class="skill-level">${s.level}%</span>
        </div>
        <div class="skill-cat">${s.category}</div>
        <div class="skill-bar">
          <div class="skill-fill" data-level="${s.level}"></div>
        </div>
      </div>
    `).join('');

    // Animate bars on scroll
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-fill').forEach(bar => {
            setTimeout(() => {
              bar.style.width = bar.dataset.level + '%';
            }, 100);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    observer.observe(grid);

  } catch (err) {
    console.error('Failed to load skills:', err);
  }
}

// ── LOAD PROJECTS ─────────────────────────────────
let allProjects = [];

async function loadProjects() {
  try {
    const res = await fetch('/api/projects');
    allProjects = await res.json();
    renderProjects('all');
  } catch (err) {
    console.error('Failed to load projects:', err);
  }
}

function renderProjects(filter) {
  const grid = document.getElementById('projectsGrid');
  const filtered = filter === 'all' ? allProjects : allProjects.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="project-card" data-cat="${p.category}">
      <div class="project-category">${p.category}</div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.description}</p>
      <div class="project-tech">
        ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
      <div class="project-links">
        <a href="${p.github}" target="_blank" class="project-link">💻 GitHub</a>
        <a href="${p.demo}" target="_blank" class="project-link">🚀 Live Demo</a>
      </div>
    </div>
  `).join('');

  // Animate cards in
  grid.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 80);
  });
}

// ── FILTER BUTTONS ────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// ── CONTACT FORM ──────────────────────────────────
document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const responseDiv = document.getElementById('formResponse');

  const payload = {
    name:    document.getElementById('name').value.trim(),
    email:   document.getElementById('email').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim()
  };

  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    responseDiv.className = 'form-response ' + data.status;
    responseDiv.textContent = data.message;

    if (data.status === 'success') {
      e.target.reset();
    }
  } catch (err) {
    responseDiv.className = 'form-response error';
    responseDiv.textContent = 'Oops! Something went wrong. Please try again.';
  } finally {
    btn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
    btn.disabled = false;
  }
});

// ── SMOOTH SCROLL ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── SCROLL REVEAL ─────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeUp 0.7s ease forwards';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section-tag, .section-title, .about-text p').forEach(el => {
  el.style.opacity = '0';
  revealObserver.observe(el);
});

// ── INIT ──────────────────────────────────────────
loadSkills();
loadProjects();

console.log('%c🚀 Portfolio App — Spring Boot + Thymeleaf', 'color:#6c63ff;font-size:14px;font-weight:bold;');
