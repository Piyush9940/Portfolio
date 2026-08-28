/**
 * PIYUSH KUMAR SINGH PORTFOLIO - MAIN INTERACTION LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbarScroll();
  initBackToTop();
  initScrollReveal();
  initTerminalTyping();
  initMobileNavAutoClose();
  initScrollSpy();
  initCopyEmail();
});

// Mobile Navbar Auto Close on Link Click
function initMobileNavAutoClose() {
  const navbarCollapse = document.getElementById('navbarContent');
  if (!navbarCollapse) return;

  document.addEventListener('click', (e) => {
    const isNavLink = e.target.closest('.nav-link') || e.target.closest('.btn-outline-custom');
    if (isNavLink && navbarCollapse.classList.contains('show')) {
      const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
}

// ScrollSpy Active Link Highlighter
function initScrollSpy() {
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('header[id], section[id]');
    const navLinks = document.querySelectorAll('#dynamic-nav-links .nav-link');
    let currentSectionId = '';

    sections.forEach((sec) => {
      const sectionTop = sec.offsetTop - 120;
      const sectionHeight = sec.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Copy Email Utility (Delegated)
function initCopyEmail() {
  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('#copy-email-btn');
    if (!copyBtn) return;

    const email = 'piyushm232103@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email copied to clipboard!', 'success');
    }).catch(() => {
      showToast(`Email: ${email}`, 'info');
    });
  });
}

// Theme Management
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const storedTheme = localStorage.getItem('portfolio_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle-btn i');
  if (icon) {
    icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
  }
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-custom');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('shadow-lg', 'py-2');
      navbar.classList.remove('py-3');
    } else {
      navbar.classList.remove('shadow-lg', 'py-2');
      navbar.classList.add('py-3');
    }
  });
}

// Back To Top Button
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Scroll Reveal Observer
function initScrollReveal() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// Terminal Code Panel Animation
function initTerminalTyping() {
  const terminalCode = document.getElementById('terminal-code');
  if (!terminalCode) return;

  const codeSnippet = `const developer = {
  name: "Piyush Kumar Singh",
  title: "Full Stack & AI Engineer",
  focus: ["Backend Systems", "RAG Pipelines", "Agentic AI"],
  stack: ["Node.js", "Express", "MongoDB", "PyTorch", "Python"],
  status: "Building Scalable AI Products"
};`;

  terminalCode.textContent = codeSnippet;
}



// Global Toast Utility
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toastEl = document.createElement('div');
  const bgClass = type === 'success' ? 'bg-success' : type === 'danger' ? 'bg-danger' : 'bg-primary';
  toastEl.className = `toast align-items-center text-white ${bgClass} border-0 show shadow-lg mb-2`;
  toastEl.role = 'alert';
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body font-weight-bold">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;

  container.appendChild(toastEl);
  setTimeout(() => {
    toastEl.remove();
  }, 4000);
}
