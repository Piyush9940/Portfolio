/**
 * PIYUSH KUMAR SINGH PORTFOLIO - DYNAMIC SECTION RENDERER ENGINE
 */

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const [sectionsRes, profileRes] = await Promise.all([
      ApiClient.getSections(),
      ApiClient.getProfile(),
    ]);

    const sections = sectionsRes.data || [];
    const profile = profileRes.data || {};

    renderNavbar(sections);
    renderHero(profile);
    await renderSectionsInOrder(sections, profile);
  } catch (err) {
    console.error('Portfolio initialization error:', err);
  }
});

// 1. Dynamic Navbar Renderer
function renderNavbar(sections) {
  const navContainer = document.getElementById('dynamic-nav-links');
  if (!navContainer) return;

  const validSections = sections.filter((sec) => sec.enabled && sec.showOnHomepage);

  const html = validSections
    .map(
      (sec) => `
    <li class="nav-item">
      <a class="nav-link" href="#${sec.slug}">${sec.title}</a>
    </li>
  `
    )
    .join('');

  navContainer.innerHTML = html;
}

// 2. Hero Section Renderer
function renderHero(profile) {
  const nameEl = document.getElementById('hero-name');
  const headlineEl = document.getElementById('hero-headline');
  const bioEl = document.getElementById('hero-bio');
  const resumeBtn = document.getElementById('hero-resume-btn');
  const githubBtn = document.getElementById('hero-github-btn');
  const linkedinBtn = document.getElementById('hero-linkedin-btn');

  if (nameEl) nameEl.textContent = profile.name || 'Piyush Kumar Singh';
  if (headlineEl) headlineEl.textContent = profile.headline || 'Full Stack Developer | Backend Specialist | AI & Scalable Systems';
  if (bioEl) bioEl.textContent = profile.shortBio || 'Full Stack Developer and AI/ML practitioner building scalable, AI-enabled web applications, real-time systems, and intelligent platforms.';
  
  if (resumeBtn) {
    if (profile.resumeUrl) {
      resumeBtn.href = profile.resumeUrl;
    } else {
      resumeBtn.href = '#contact';
    }
  }
  if (githubBtn && profile.github) githubBtn.href = profile.github;
  if (linkedinBtn && profile.linkedin) linkedinBtn.href = profile.linkedin;

  const footGithub = document.getElementById('footer-github-link');
  const footLinkedin = document.getElementById('footer-linkedin-link');
  const footEmail = document.getElementById('footer-email-link');

  if (footGithub && profile.github) footGithub.href = profile.github;
  if (footLinkedin && profile.linkedin) footLinkedin.href = profile.linkedin;
  if (footEmail && profile.email) footEmail.href = `mailto:${profile.email}`;
}

// 3. Render Sections in Database Specified Order
async function renderSectionsInOrder(sections, profile) {
  const sectionsWrapper = document.getElementById('sections-wrapper');
  if (!sectionsWrapper) return;

  const activeSections = sections.filter((sec) => sec.enabled && sec.showOnHomepage);

  for (const sec of activeSections) {
    const secEl = document.createElement('section');
    secEl.id = sec.slug;
    secEl.className = 'py-5 border-bottom border-secondary border-opacity-10 reveal';

    switch (sec.slug) {
      case 'about':
        secEl.innerHTML = renderAboutHtml(profile, sec);
        break;
      case 'statistics':
        secEl.innerHTML = await renderStatisticsHtml(sec);
        break;
      case 'skills':
        secEl.innerHTML = await renderSkillsHtml(sec);
        break;
      case 'expertise':
        secEl.innerHTML = renderExpertiseHtml(sec);
        break;
      case 'experience':
        secEl.innerHTML = await renderExperienceHtml(sec);
        break;
      case 'projects':
        secEl.innerHTML = await renderProjectsHtml(sec);
        break;
      case 'achievements':
        secEl.innerHTML = await renderAchievementsHtml(sec);
        break;
      case 'hackathons':
        secEl.innerHTML = await renderHackathonsHtml(sec);
        break;
      case 'education':
        secEl.innerHTML = await renderEducationHtml(sec);
        break;
      case 'certifications':
        secEl.innerHTML = await renderCertificationsHtml(sec);
        break;
      case 'services':
        secEl.innerHTML = await renderServicesHtml(sec);
        break;
      case 'blog':
        secEl.innerHTML = await renderBlogHtml(sec);
        break;
      case 'contact':
        secEl.innerHTML = renderContactHtml(profile, sec);
        break;
      default:
        continue;
    }

    sectionsWrapper.appendChild(secEl);
  }

  // Attach post-render event listeners
  initProjectFiltering();
  initContactFormSubmit();
  if (typeof initScrollReveal === 'function') {
    initScrollReveal();
  }

  // Seamless Hash Navigation after dynamic mount
  if (window.location.hash) {
    const targetEl = document.querySelector(window.location.hash);
    if (targetEl) {
      setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }
}


/* SECTION HTML RENDERERS */

function renderAboutHtml(profile, sec) {
  return `
    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-6">
          <div class="status-badge mb-3">
            <span class="status-dot"></span>
            About Piyush
          </div>
          <h2 class="display-6 font-weight-bold mb-4 text-gradient">${sec.title || 'Architecting Intelligent Systems & Scalable Backends'}</h2>
          <p class="text-secondary lead mb-4">
            ${profile.longBio || profile.shortBio}
          </p>
          <div class="row g-3">
            <div class="col-sm-6">
              <div class="glass-card p-3">
                <div class="text-muted small">Current Role</div>
                <div class="font-weight-bold text-primary">Team Lead — Team Technovative</div>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="glass-card p-3">
                <div class="text-muted small">Location</div>
                <div class="font-weight-bold text-primary">${profile.location || 'Bangalore, India'}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="glass-card p-4">
            <h5 class="mb-4 text-accent"><i class="bi bi-cpu me-2"></i>Quick Facts & Positioning</h5>
            <ul class="list-unstyled text-secondary mb-0">
              <li class="mb-3 d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2">
                <span>Specialization</span>
                <strong class="text-primary">Backend + AI/ML + Scalable Systems</strong>
              </li>
              <li class="mb-3 d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2">
                <span>Core Frameworks</span>
                <strong class="text-primary">Node.js, Express, MongoDB, PyTorch</strong>
              </li>
              <li class="mb-3 d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2">
                <span>AI Focus</span>
                <strong class="text-primary">RAG Pipelines, Agentic AI, Computer Vision</strong>
              </li>
              <li class="mb-3 d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2">
                <span>Hackathon Record</span>
                <strong class="text-primary">30+ Events | 2× International Winner</strong>
              </li>
              <li class="d-flex justify-content-between">
                <span>Team Leadership</span>
                <strong class="text-primary">Lead of Team Technovative</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function renderStatisticsHtml(sec) {
  try {
    const res = await ApiClient.getStatistics();
    const stats = res.data || [];
    if (stats.length === 0) return '';

    const cardsHtml = stats
      .map(
        (st) => `
      <div class="col-6 col-md-3">
        <div class="glass-card text-center p-4">
          <i class="bi ${st.icon || 'bi-trophy'} text-accent display-5 mb-2 d-block"></i>
          <h3 class="display-5 font-weight-bold text-gradient mb-1">${st.value}</h3>
          <div class="font-weight-bold text-primary mb-1">${st.label}</div>
          <div class="small text-muted">${st.description}</div>
        </div>
      </div>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="row g-4">${cardsHtml}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

async function renderSkillsHtml(sec) {
  try {
    const res = await ApiClient.getSkills();
    const skills = res.data || [];
    if (skills.length === 0) return '';

    const categories = ['Programming', 'Backend & Database', 'AI / ML', 'Tools & Cloud'];

    const categoryCols = categories
      .map((cat) => {
        const catSkills = skills.filter((s) => s.category === cat);
        if (catSkills.length === 0) return '';

        const skillBadges = catSkills
          .map(
            (s) => `
          <div class="d-flex align-items-center justify-content-between p-2 rounded mb-2" style="background: rgba(255,255,255,0.03);">
            <div class="d-flex align-items-center gap-2">
              <i class="bi ${s.icon || 'bi-code-slash'} text-accent"></i>
              <span class="font-weight-bold text-primary">${s.name}</span>
            </div>
            <span class="badge bg-secondary bg-opacity-25 text-secondary">${s.years || '2+ yrs'}</span>
          </div>
        `
          )
          .join('');

        return `
        <div class="col-md-6 col-lg-3">
          <div class="glass-card h-100 p-4">
            <h5 class="text-accent mb-4 border-bottom border-secondary border-opacity-10 pb-2">${cat}</h5>
            ${skillBadges}
          </div>
        </div>
      `;
      })
      .join('');

    return `
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-5">
          <div class="status-badge mb-2">Technical Capabilities</div>
          <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Technical Stack & Expertise'}</h2>
          <p class="text-secondary">${sec.subtitle || 'Proven hands-on experience across backend engineering, databases, and AI frameworks'}</p>
        </div>
        <div class="row g-4">${categoryCols}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

function renderExpertiseHtml(sec) {
  return `
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-5">
        <div class="status-badge mb-2">System Design</div>
        <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Visual System & AI Architecture'}</h2>
        <p class="text-secondary">${sec.subtitle || 'How data flows through backend microservices, real-time WebSockets, and AI RAG pipelines'}</p>
      </div>

      <div class="glass-card p-4 p-md-5">
        <div class="row text-center align-items-center g-3">
          <div class="col-6 col-md">
            <div class="p-3 rounded border border-secondary border-opacity-20" style="background: rgba(255,255,255,0.02);">
              <i class="bi bi-window-sidebar display-6 text-accent d-block mb-2"></i>
              <strong class="text-primary d-block">Frontend & UI</strong>
              <small class="text-muted">HTML / JS / Bootstrap</small>
            </div>
          </div>
          <div class="col-12 col-md-auto text-muted"><i class="bi bi-arrow-right display-6 d-none d-md-inline"></i><i class="bi bi-arrow-down display-6 d-inline d-md-none"></i></div>
          <div class="col-6 col-md">
            <div class="p-3 rounded border border-secondary border-opacity-20" style="background: rgba(255,255,255,0.02);">
              <i class="bi bi-gear-wide-connected display-6 text-accent d-block mb-2"></i>
              <strong class="text-primary d-block">REST & WebSockets</strong>
              <strong class="text-muted small">Node.js / Express</strong>
            </div>
          </div>
          <div class="col-12 col-md-auto text-muted"><i class="bi bi-arrow-right display-6 d-none d-md-inline"></i><i class="bi bi-arrow-down display-6 d-inline d-md-none"></i></div>
          <div class="col-6 col-md">
            <div class="p-3 rounded border border-secondary border-opacity-20" style="background: rgba(255,255,255,0.02);">
              <i class="bi bi-database-fill-gear display-6 text-accent d-block mb-2"></i>
              <strong class="text-primary d-block">Data Persistence</strong>
              <small class="text-muted">MongoDB / Mongoose</small>
            </div>
          </div>
          <div class="col-12 col-md-auto text-muted"><i class="bi bi-arrow-right display-6 d-none d-md-inline"></i><i class="bi bi-arrow-down display-6 d-inline d-md-none"></i></div>
          <div class="col-6 col-md">
            <div class="p-3 rounded border border-secondary border-opacity-20" style="background: rgba(255,255,255,0.02);">
              <i class="bi bi-robot display-6 text-accent d-block mb-2"></i>
              <strong class="text-primary d-block">AI & RAG Engine</strong>
              <small class="text-muted">PyTorch / LangChain</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function renderExperienceHtml(sec) {
  try {
    const res = await ApiClient.getExperiences();
    const experiences = res.data || [];
    if (experiences.length === 0) return '';

    const itemsHtml = experiences
      .map(
        (exp) => `
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div class="glass-card p-4">
          <div class="d-flex flex-wrap justify-content-between align-items-center mb-2">
            <h4 class="text-primary mb-0 font-weight-bold">${exp.title} — <span class="text-accent">${exp.organization}</span></h4>
            <span class="badge bg-primary bg-opacity-25 text-accent px-3 py-2 rounded-pill">${exp.startDate} – ${exp.endDate}</span>
          </div>
          <p class="text-secondary mb-3">${exp.description}</p>
          <h6 class="text-muted small text-uppercase font-weight-bold mb-2">Key Responsibilities</h6>
          <ul class="text-secondary small mb-3">
            ${(exp.responsibilities || []).map((r) => `<li class="mb-1">${r}</li>`).join('')}
          </ul>
          <div class="d-flex flex-wrap gap-2">
            ${(exp.technologies || []).map((t) => `<span class="badge bg-secondary bg-opacity-25 text-secondary">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-5">
          <div class="status-badge mb-2">Leadership & Track Record</div>
          <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Leadership & Experience'}</h2>
          <p class="text-secondary">${sec.subtitle || 'Proven experience leading multidisciplinary teams and designing production software architecture'}</p>
        </div>
        <div class="timeline">${itemsHtml}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

async function renderProjectsHtml(sec) {
  try {
    const res = await ApiClient.getProjects();
    const projects = res.data || [];
    if (projects.length === 0) return '';

    const categories = ['All', 'AI/ML', 'Backend', 'Full Stack', 'Real-Time', 'Computer Vision', 'RAG'];

    const filterPills = categories
      .map(
        (cat) => `
      <button class="filter-pill ${cat === 'All' ? 'active' : ''}" data-category="${cat}">${cat}</button>
    `
      )
      .join('');

    const cardsHtml = projects
      .map(
        (p) => `
      <div class="col-md-6 col-lg-4 project-card-col" data-categories='${JSON.stringify(p.category || [])}'>
        <div class="glass-card h-100 d-flex flex-column p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge ${p.status === 'Completed' ? 'bg-success' : 'bg-warning'} bg-opacity-25 ${p.status === 'Completed' ? 'text-success' : 'text-warning'} px-3 py-1 rounded-pill">${p.status}</span>
            <span class="text-muted small">${p.year}</span>
          </div>
          <h4 class="text-primary font-weight-bold mb-2">${p.title}</h4>
          <p class="text-secondary small mb-4 flex-grow-1">${p.shortDescription}</p>
          <div class="d-flex flex-wrap gap-1 mb-4">
            ${(p.technologies || []).slice(0, 5).map((t) => `<span class="badge bg-secondary bg-opacity-25 text-secondary small">${t}</span>`).join('')}
          </div>
          <a href="/project-details.html?slug=${p.slug}" class="btn btn-outline-custom btn-sm w-100 justify-content-center">View Technical Details <i class="bi bi-arrow-right ms-1"></i></a>
        </div>
      </div>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-4">
          <div class="status-badge mb-2">Systems & Software</div>
          <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Featured Projects'}</h2>
          <p class="text-secondary">${sec.subtitle || 'Real-world software systems, AI pipelines, and REST architectures built for scale'}</p>
        </div>
        <div class="d-flex flex-wrap justify-content-center gap-2 mb-5">${filterPills}</div>
        <div class="row g-4" id="projects-grid">${cardsHtml}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

async function renderAchievementsHtml(sec) {
  try {
    const res = await ApiClient.getAchievements();
    const achievements = res.data || [];
    if (achievements.length === 0) return '';

    const cardsHtml = achievements
      .map(
        (a) => `
      <div class="col-md-6 col-lg-3">
        <div class="glass-card h-100 p-4">
          <i class="bi bi-award-fill display-5 text-accent mb-3 d-block"></i>
          <h5 class="text-primary font-weight-bold mb-1">${a.title}</h5>
          <div class="text-accent small font-weight-bold mb-2">${a.issuer} ${a.date ? `(${a.date})` : ''}</div>
          <p class="text-secondary small mb-0">${a.description}</p>
        </div>
      </div>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-5">
          <div class="status-badge mb-2">Recognition</div>
          <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Achievements & Honors'}</h2>
        </div>
        <div class="row g-4">${cardsHtml}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

async function renderHackathonsHtml(sec) {
  try {
    const res = await ApiClient.getHackathons();
    const hackathons = res.data || [];
    if (hackathons.length === 0) return '';

    const cardsHtml = hackathons
      .map(
        (h) => `
      <div class="col-md-6">
        <div class="glass-card p-4">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h4 class="text-primary font-weight-bold mb-0">${h.name}</h4>
            <span class="badge bg-warning bg-opacity-25 text-warning px-3 py-1 rounded-pill">${h.position}</span>
          </div>
          <div class="text-accent small font-weight-bold mb-3">${h.organizer} | ${h.location} (${h.year})</div>
          <p class="text-secondary small mb-3">${h.description}</p>
          <div class="d-flex flex-wrap gap-1">
            ${(h.technologies || []).map((t) => `<span class="badge bg-secondary bg-opacity-25 text-secondary small">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-5">
          <div class="status-badge mb-2">Competitive Programming</div>
          <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Hackathon Record'}</h2>
        </div>
        <div class="row g-4">${cardsHtml}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

async function renderEducationHtml(sec) {
  try {
    const res = await ApiClient.getEducation();
    const education = res.data || [];
    if (education.length === 0) return '';

    const itemsHtml = education
      .map(
        (e) => `
      <div class="glass-card p-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center mb-2">
          <h4 class="text-primary font-weight-bold mb-0">${e.degree}</h4>
          <span class="badge bg-primary bg-opacity-25 text-accent px-3 py-2 rounded-pill">${e.startDate} – ${e.endDate}</span>
        </div>
        <div class="text-accent font-weight-bold mb-3">${e.institution} — ${e.location}</div>
        <div class="d-flex flex-wrap gap-2">
          ${(e.focus || []).map((f) => `<span class="badge bg-secondary bg-opacity-25 text-secondary">${f}</span>`).join('')}
        </div>
      </div>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="text-center max-w-2xl mx-auto mb-5">
          <div class="status-badge mb-2">Academic Background</div>
          <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Education'}</h2>
        </div>
        <div class="max-w-3xl mx-auto">${itemsHtml}</div>
      </div>
    `;
  } catch {
    return '';
  }
}

async function renderCertificationsHtml(sec) {
  try {
    const res = await ApiClient.getCertifications();
    const certs = res.data || [];
    if (certs.length === 0) return '';
    return '';
  } catch {
    return '';
  }
}

async function renderServicesHtml(sec) {
  try {
    const res = await ApiClient.getServices();
    const services = res.data || [];
    if (services.length === 0) return '';
    return '';
  } catch {
    return '';
  }
}

async function renderBlogHtml(sec) {
  try {
    const res = await ApiClient.getBlogs();
    const blogs = res.data || [];
    if (blogs.length === 0) return '';
    return '';
  } catch {
    return '';
  }
}

function renderContactHtml(profile, sec) {
  return `
    <div class="container">
      <div class="text-center max-w-2xl mx-auto mb-5">
        <div class="status-badge mb-2">Get In Touch</div>
        <h2 class="display-6 font-weight-bold text-gradient">${sec.title || 'Let us Build Something Great'}</h2>
        <p class="text-secondary">${sec.subtitle || 'Open for high-impact backend engineering, AI roles, and technical collaborations'}</p>
      </div>

      <div class="row g-5">
        <div class="col-lg-5">
          <div class="glass-card p-4">
            <h4 class="text-accent mb-4">Direct Contact</h4>
            <div class="d-flex align-items-center gap-3 mb-4">
              <div class="p-3 rounded-circle bg-primary bg-opacity-10 text-accent"><i class="bi bi-envelope-fill display-6"></i></div>
              <div>
                <div class="text-muted small">Email Address</div>
                <strong class="text-primary">${profile.email || 'piyushm232103@gmail.com'}</strong>
              </div>
            </div>
            <div class="d-flex align-items-center gap-3 mb-4">
              <div class="p-3 rounded-circle bg-primary bg-opacity-10 text-accent"><i class="bi bi-telephone-fill display-6"></i></div>
              <div>
                <div class="text-muted small">Phone</div>
                <strong class="text-primary">${profile.phone || '8953094338'}</strong>
              </div>
            </div>
            <div class="d-flex align-items-center gap-3 mb-4">
              <div class="p-3 rounded-circle bg-primary bg-opacity-10 text-accent"><i class="bi bi-geo-alt-fill display-6"></i></div>
              <div>
                <div class="text-muted small">Location</div>
                <strong class="text-primary">${profile.location || 'Bangalore, India'}</strong>
              </div>
            </div>
            <button id="copy-email-btn" class="btn btn-outline-custom w-100 justify-content-center mt-2"><i class="bi bi-clipboard me-2"></i>Copy Email Address</button>
          </div>
        </div>

        <div class="col-lg-7">
          <form id="contact-form" class="glass-card p-4 p-md-5">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label text-secondary small font-weight-bold">Your Name *</label>
                <input type="text" id="contact-name" class="form-control bg-secondary bg-opacity-10 text-primary border-secondary border-opacity-20" required placeholder="John Doe">
              </div>
              <div class="col-md-6">
                <label class="form-label text-secondary small font-weight-bold">Your Email *</label>
                <input type="email" id="contact-email" class="form-control bg-secondary bg-opacity-10 text-primary border-secondary border-opacity-20" required placeholder="john@example.com">
              </div>
              <div class="col-12">
                <label class="form-label text-secondary small font-weight-bold">Subject *</label>
                <input type="text" id="contact-subject" class="form-control bg-secondary bg-opacity-10 text-primary border-secondary border-opacity-20" required placeholder="Project Inquiry / Job Opportunity">
              </div>
              <div class="col-12">
                <label class="form-label text-secondary small font-weight-bold">Message *</label>
                <textarea id="contact-message" rows="5" class="form-control bg-secondary bg-opacity-10 text-primary border-secondary border-opacity-20" required placeholder="Describe your project, timeline, or position details..."></textarea>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-primary-custom w-100 justify-content-center py-3"><i class="bi bi-send-fill me-2"></i>Send Message</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

// Attach Event Listeners
function initProjectFiltering() {
  const pills = document.querySelectorAll('.filter-pill');
  const cols = document.querySelectorAll('.project-card-col');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const cat = pill.getAttribute('data-category');
      cols.forEach((col) => {
        const itemCats = JSON.parse(col.getAttribute('data-categories') || '[]');
        if (cat === 'All' || itemCats.includes(cat)) {
          col.style.display = 'block';
        } else {
          col.style.display = 'none';
        }
      });
    });
  });
}

function initContactFormSubmit() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;

    try {
      const res = await ApiClient.submitContact({ name, email, subject, message });
      showToast(res.message || 'Message sent successfully!', 'success');
      form.reset();
    } catch (err) {
      showToast(err.message || 'Failed to send message', 'danger');
    }
  });
}
