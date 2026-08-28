/**
 * PIYUSH KUMAR SINGH PORTFOLIO - ADMIN CMS DASHBOARD CONTROLLER
 */

document.addEventListener('DOMContentLoaded', async () => {
  initAdminAuth();
  initTabNavigation();
  initSectionDragAndDrop();
  initAddForms();
});

// Auth Guard & Login Logic
async function initAdminAuth() {
  const loginOverlay = document.getElementById('login-overlay');
  const adminContent = document.getElementById('admin-content');
  const loginForm = document.getElementById('login-form');
  const logoutBtn = document.getElementById('logout-btn');

  const token = localStorage.getItem('admin_token');

  if (token) {
    try {
      await ApiClient.getMe();
      if (loginOverlay) loginOverlay.style.display = 'none';
      if (adminContent) adminContent.style.display = 'block';
      loadAdminDashboardData();
    } catch {
      localStorage.removeItem('admin_token');
      if (loginOverlay) loginOverlay.style.display = 'flex';
      if (adminContent) adminContent.style.display = 'none';
    }
  } else {
    if (loginOverlay) loginOverlay.style.display = 'flex';
    if (adminContent) adminContent.style.display = 'none';
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      try {
        const res = await ApiClient.login(email, password);
        localStorage.setItem('admin_token', res.token);
        showToast('Login successful!', 'success');
        if (loginOverlay) loginOverlay.style.display = 'none';
        if (adminContent) adminContent.style.display = 'block';
        loadAdminDashboardData();
      } catch (err) {
        showToast(err.message || 'Invalid login credentials', 'danger');
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('admin_token');
      window.location.reload();
    });
  }
}

// Tab Navigation with URL Hash Deep-Linking
function initTabNavigation() {
  const navLinks = document.querySelectorAll('.admin-nav-link');
  const tabPanes = document.querySelectorAll('.tab-pane-cms');

  function switchTab(targetTab) {
    navLinks.forEach((l) => {
      if (l.getAttribute('data-tab') === targetTab) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });
    tabPanes.forEach((p) => (p.style.display = 'none'));

    const pane = document.getElementById(`tab-${targetTab}`);
    if (pane) pane.style.display = 'block';
    window.location.hash = targetTab;
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = link.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Activate tab from URL hash on load (e.g. /admin#skills)
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    const matchingLink = document.querySelector(`.admin-nav-link[data-tab="${initialHash}"]`);
    if (matchingLink) {
      switchTab(initialHash);
    }
  }
}

// Main CMS Data Loader
async function loadAdminDashboardData() {
  await Promise.all([
    loadOverviewCounts(),
    loadProfileTab(),
    loadSectionsTab(),
    loadProjectsTab(),
    loadSkillsTab(),
    loadExperienceTab(),
    loadEducationTab(),
    loadAchievementsTab(),
    loadHackathonsTab(),
    loadMessagesTab(),
    loadSettingsTab(),
  ]);
}

// 1. Overview Analytics
async function loadOverviewCounts() {
  try {
    const [projects, skills, achievements, hackathons, messages] = await Promise.all([
      ApiClient.adminGetAll('projects'),
      ApiClient.adminGetAll('skills'),
      ApiClient.adminGetAll('achievements'),
      ApiClient.adminGetAll('hackathons'),
      ApiClient.request('/contact/admin/all'),
    ]);

    document.getElementById('stat-count-projects').textContent = projects.count || 0;
    document.getElementById('stat-count-skills').textContent = skills.count || 0;
    document.getElementById('stat-count-achievements').textContent = achievements.count || 0;
    document.getElementById('stat-count-hackathons').textContent = hackathons.count || 0;
    document.getElementById('stat-count-messages').textContent = messages.count || 0;
  } catch (err) {
    console.error('Failed to load summary stats:', err);
  }
}

// 2. Profile & Resume Manager
async function loadProfileTab() {
  try {
    const res = await ApiClient.getProfile();
    const p = res.data || {};

    document.getElementById('admin-profile-name').value = p.name || '';
    document.getElementById('admin-profile-headline').value = p.headline || '';
    document.getElementById('admin-profile-shortBio').value = p.shortBio || '';
    document.getElementById('admin-profile-location').value = p.location || '';
    document.getElementById('admin-profile-email').value = p.email || '';
    document.getElementById('admin-profile-phone').value = p.phone || '';
    document.getElementById('admin-profile-github').value = p.github || '';
    document.getElementById('admin-profile-linkedin').value = p.linkedin || '';

    const profileForm = document.getElementById('profile-form');
    profileForm.onsubmit = async (e) => {
      e.preventDefault();
      const updated = {
        name: document.getElementById('admin-profile-name').value,
        headline: document.getElementById('admin-profile-headline').value,
        shortBio: document.getElementById('admin-profile-shortBio').value,
        location: document.getElementById('admin-profile-location').value,
        email: document.getElementById('admin-profile-email').value,
        phone: document.getElementById('admin-profile-phone').value,
        github: document.getElementById('admin-profile-github').value,
        linkedin: document.getElementById('admin-profile-linkedin').value,
      };

      await ApiClient.request('/profile', { method: 'PUT', body: JSON.stringify(updated) });
      showToast('Profile updated successfully!', 'success');
    };

    // Resume Upload Form
    const resumeForm = document.getElementById('resume-upload-form');
    resumeForm.onsubmit = async (e) => {
      e.preventDefault();
      const fileInput = document.getElementById('resume-file-input');
      if (!fileInput.files[0]) return;

      try {
        const uploadRes = await ApiClient.uploadResume(fileInput.files[0]);
        showToast('Resume uploaded & active resume updated!', 'success');
        document.getElementById('current-resume-link').href = uploadRes.data.fileUrl;
      } catch (err) {
        showToast(err.message || 'Failed to upload resume', 'danger');
      }
    };
  } catch (err) {
    console.error('Failed profile tab load:', err);
  }
}

// 3. Homepage Drag-and-Drop Sections Manager
async function loadSectionsTab() {
  try {
    const res = await ApiClient.adminGetAll('sections');
    const sections = res.data || [];

    const listContainer = document.getElementById('sections-drag-list');
    if (!listContainer) return;

    listContainer.innerHTML = sections
      .map(
        (s) => `
      <div class="glass-card p-3 mb-2 d-flex align-items-center justify-content-between section-drag-item" draggable="true" data-id="${s._id}">
        <div class="d-flex align-items-center gap-3">
          <i class="bi bi-grip-vertical display-6 text-muted cursor-grab"></i>
          <div>
            <strong class="text-primary d-block">${s.title}</strong>
            <small class="text-muted">Slug: #${s.slug} | Order: ${s.order}</small>
          </div>
        </div>
        <div class="form-check form-switch">
          <input class="form-check-input section-toggle-switch" type="checkbox" data-id="${s._id}" ${s.enabled ? 'checked' : ''}>
          <label class="form-check-label text-secondary small">${s.enabled ? 'Enabled' : 'Disabled'}</label>
        </div>
      </div>
    `
      )
      .join('');

    document.querySelectorAll('.section-toggle-switch').forEach((sw) => {
      sw.addEventListener('change', async (e) => {
        const id = e.target.getAttribute('data-id');
        const enabled = e.target.checked;
        await ApiClient.adminUpdate('sections', id, { enabled });
        showToast(`Section visibility updated!`, 'success');
      });
    });
  } catch (err) {
    console.error('Failed section tab load:', err);
  }
}

function initSectionDragAndDrop() {
  const listContainer = document.getElementById('sections-drag-list');
  if (!listContainer) return;

  let draggedItem = null;

  listContainer.addEventListener('dragstart', (e) => {
    draggedItem = e.target.closest('.section-drag-item');
    if (draggedItem) draggedItem.classList.add('opacity-50');
  });

  listContainer.addEventListener('dragend', async (e) => {
    if (draggedItem) draggedItem.classList.remove('opacity-50');
    draggedItem = null;

    const items = listContainer.querySelectorAll('.section-drag-item');
    const updatedArray = Array.from(items).map((el, idx) => ({
      id: el.getAttribute('data-id'),
      order: idx + 1,
    }));

    try {
      await ApiClient.reorderSections(updatedArray);
      showToast('Homepage section order saved!', 'success');
    } catch (err) {
      showToast('Failed to save section order', 'danger');
    }
  });

  listContainer.addEventListener('dragover', (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(listContainer, e.clientY);
    if (afterElement == null) {
      listContainer.appendChild(draggedItem);
    } else {
      listContainer.insertBefore(draggedItem, afterElement);
    }
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.section-drag-item:not(.opacity-50)')];

  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    },
    { offset: Number.NEGATIVE_INFINITY }
  ).element;
}

// 4. Projects CRUD Tab
async function loadProjectsTab() {
  try {
    const res = await ApiClient.adminGetAll('projects');
    const projects = res.data || [];
    const tbody = document.getElementById('projects-table-body');
    if (!tbody) return;

    tbody.innerHTML = projects
      .map(
        (p) => `
      <tr>
        <td class="font-weight-bold text-primary">${p.title}</td>
        <td><span class="badge ${p.status === 'Completed' ? 'bg-success' : 'bg-warning'} bg-opacity-25 ${p.status === 'Completed' ? 'text-success' : 'text-warning'}">${p.status}</span></td>
        <td>${(p.category || []).join(', ')}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger delete-project-btn" data-id="${p._id}"><i class="bi bi-trash"></i> Delete</button>
        </td>
      </tr>
    `
      )
      .join('');

    document.querySelectorAll('.delete-project-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Are you sure you want to delete this project?')) {
          await ApiClient.adminDelete('projects', id);
          showToast('Project deleted successfully', 'success');
          loadProjectsTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed projects tab load:', err);
  }
}

// 5. Skills CRUD Tab
async function loadSkillsTab() {
  try {
    const res = await ApiClient.adminGetAll('skills');
    const skills = res.data || [];
    const tbody = document.getElementById('skills-table-body');
    if (!tbody) return;

    tbody.innerHTML = skills
      .map(
        (s) => `
      <tr>
        <td><i class="bi ${s.icon || 'bi-code-slash'} me-2 text-accent"></i><strong>${s.name}</strong></td>
        <td><span class="badge bg-secondary bg-opacity-25 text-primary">${s.category}</span></td>
        <td>${s.years || '2+ yrs'}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger delete-skill-btn" data-id="${s._id}"><i class="bi bi-trash"></i> Delete</button>
        </td>
      </tr>
    `
      )
      .join('');

    document.querySelectorAll('.delete-skill-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete this skill?')) {
          await ApiClient.adminDelete('skills', id);
          showToast('Skill deleted', 'success');
          loadSkillsTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed skills tab load:', err);
  }
}

// 6. Experience CRUD Tab
async function loadExperienceTab() {
  try {
    const res = await ApiClient.adminGetAll('experience');
    const items = res.data || [];
    const tbody = document.getElementById('experience-table-body');
    if (!tbody) return;

    tbody.innerHTML = items.map((e) => `
      <tr>
        <td><strong class="text-primary">${e.title}</strong></td>
        <td>${e.organization}</td>
        <td><small class="text-muted">${e.startDate} – ${e.endDate}</small></td>
        <td><button class="btn btn-sm btn-outline-danger delete-exp-btn" data-id="${e._id}"><i class="bi bi-trash"></i></button></td>
      </tr>
    `).join('');

    document.querySelectorAll('.delete-exp-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete experience entry?')) {
          await ApiClient.adminDelete('experience', id);
          showToast('Experience deleted', 'success');
          loadExperienceTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed experience tab load:', err);
  }
}

// 7. Education CRUD Tab
async function loadEducationTab() {
  try {
    const res = await ApiClient.adminGetAll('education');
    const items = res.data || [];
    const tbody = document.getElementById('education-table-body');
    if (!tbody) return;

    tbody.innerHTML = items.map((e) => `
      <tr>
        <td><strong class="text-primary">${e.degree}</strong></td>
        <td>${e.institution}</td>
        <td><small class="text-muted">${e.startDate} – ${e.endDate}</small></td>
        <td><button class="btn btn-sm btn-outline-danger delete-edu-btn" data-id="${e._id}"><i class="bi bi-trash"></i></button></td>
      </tr>
    `).join('');

    document.querySelectorAll('.delete-edu-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete education record?')) {
          await ApiClient.adminDelete('education', id);
          showToast('Education deleted', 'success');
          loadEducationTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed education tab load:', err);
  }
}

// 8. Achievements CRUD Tab
async function loadAchievementsTab() {
  try {
    const res = await ApiClient.adminGetAll('achievements');
    const items = res.data || [];
    const tbody = document.getElementById('achievements-table-body');
    if (!tbody) return;

    tbody.innerHTML = items.map((a) => `
      <tr>
        <td><strong class="text-primary">${a.title}</strong></td>
        <td>${a.issuer}</td>
        <td><small class="text-muted">${a.date || ''}</small></td>
        <td><button class="btn btn-sm btn-outline-danger delete-achieve-btn" data-id="${a._id}"><i class="bi bi-trash"></i></button></td>
      </tr>
    `).join('');

    document.querySelectorAll('.delete-achieve-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete achievement record?')) {
          await ApiClient.adminDelete('achievements', id);
          showToast('Achievement deleted', 'success');
          loadAchievementsTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed achievements tab load:', err);
  }
}

// 9. Hackathons CRUD Tab
async function loadHackathonsTab() {
  try {
    const res = await ApiClient.adminGetAll('hackathons');
    const items = res.data || [];
    const tbody = document.getElementById('hackathons-table-body');
    if (!tbody) return;

    tbody.innerHTML = items.map((h) => `
      <tr>
        <td><strong class="text-primary">${h.name}</strong></td>
        <td>${h.organizer} (${h.location})</td>
        <td><span class="badge bg-warning text-dark">${h.position}</span></td>
        <td><button class="btn btn-sm btn-outline-danger delete-hack-btn" data-id="${h._id}"><i class="bi bi-trash"></i></button></td>
      </tr>
    `).join('');

    document.querySelectorAll('.delete-hack-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete hackathon record?')) {
          await ApiClient.adminDelete('hackathons', id);
          showToast('Hackathon deleted', 'success');
          loadHackathonsTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed hackathons tab load:', err);
  }
}

// 10. Contact Messages Inbox Tab
async function loadMessagesTab() {
  try {
    const res = await ApiClient.request('/contact/admin/all');
    const messages = res.data || [];
    const tbody = document.getElementById('messages-table-body');
    if (!tbody) return;

    tbody.innerHTML = messages
      .map(
        (m) => `
      <tr class="${m.read ? 'opacity-75' : 'table-active font-weight-bold'}">
        <td>${m.name} <br><small class="text-muted">${m.email}</small></td>
        <td><strong>${m.subject}</strong><br><small class="text-secondary">${m.message.slice(0, 80)}...</small></td>
        <td><small class="text-muted">${new Date(m.createdAt).toLocaleDateString()}</small></td>
        <td>
          <button class="btn btn-sm btn-outline-danger delete-msg-btn" data-id="${m._id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>
    `
      )
      .join('');

    document.querySelectorAll('.delete-msg-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete message?')) {
          await ApiClient.request(`/contact/admin/${id}`, { method: 'DELETE' });
          showToast('Message deleted', 'success');
          loadMessagesTab();
        }
      });
    });
  } catch (err) {
    console.error('Failed messages load:', err);
  }
}

// 11. Global Settings Tab
async function loadSettingsTab() {
  try {
    const res = await ApiClient.getSettings();
    const s = res.data || {};

    document.getElementById('admin-site-title').value = s.siteTitle || '';
    document.getElementById('admin-meta-desc').value = s.metaDescription || '';

    const form = document.getElementById('settings-form');
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const updated = {
          siteTitle: document.getElementById('admin-site-title').value,
          metaDescription: document.getElementById('admin-meta-desc').value,
        };
        await ApiClient.updateSettings(updated);
        showToast('Site settings updated!', 'success');
      };
    }
  } catch (err) {
    console.error('Failed settings load:', err);
  }
}

// Add Item Forms
function initAddForms() {
  const projForm = document.getElementById('add-project-form');
  if (projForm) {
    projForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('new-proj-title').value;
      const status = document.getElementById('new-proj-status').value;
      const shortDescription = document.getElementById('new-proj-desc').value;
      const tech = document.getElementById('new-proj-tech').value.split(',').map((t) => t.trim()).filter(Boolean);
      const cat = document.getElementById('new-proj-cat').value.split(',').map((c) => c.trim()).filter(Boolean);

      try {
        await ApiClient.adminCreate('projects', {
          title,
          status,
          shortDescription,
          technologies: tech,
          category: cat.length ? cat : ['Full Stack'],
        });
        showToast('Project created successfully!', 'success');
        projForm.reset();
        loadProjectsTab();
      } catch (err) {
        showToast(err.message || 'Failed to create project', 'danger');
      }
    });
  }

  const skillForm = document.getElementById('add-skill-form');
  if (skillForm) {
    skillForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('new-skill-name').value;
      const category = document.getElementById('new-skill-cat').value;
      const years = document.getElementById('new-skill-years').value || '2+ years';

      try {
        await ApiClient.adminCreate('skills', { name, category, years });
        showToast('Skill created successfully!', 'success');
        skillForm.reset();
        loadSkillsTab();
      } catch (err) {
        showToast(err.message || 'Failed to create skill', 'danger');
      }
    });
  }
}
