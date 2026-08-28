/**
 * PIYUSH KUMAR SINGH PORTFOLIO - PROJECT DEEP DIVE PAGE
 */

document.addEventListener('DOMContentLoaded', async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get('slug');

  if (!slug) {
    window.location.href = '/#projects';
    return;
  }

  try {
    const res = await ApiClient.getProjectBySlug(slug);
    const p = res.data;
    if (!p) {
      document.getElementById('project-container').innerHTML = '<div class="alert alert-danger">Project not found</div>';
      return;
    }

    renderProjectDetail(p);
  } catch (err) {
    document.getElementById('project-container').innerHTML = `<div class="alert alert-danger">Error loading project details: ${err.message}</div>`;
  }
});

function renderProjectDetail(p) {
  document.title = `${p.title} | Piyush Kumar Singh`;

  const container = document.getElementById('project-container');
  if (!container) return;

  const html = `
    <div class="mb-4">
      <a href="/#projects" class="text-accent text-decoration-none font-weight-bold"><i class="bi bi-arrow-left me-1"></i> Back to Projects</a>
    </div>

    <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
      <span class="badge ${p.status === 'Completed' ? 'bg-success' : 'bg-warning'} bg-opacity-25 ${p.status === 'Completed' ? 'text-success' : 'text-warning'} px-3 py-1 rounded-pill">${p.status}</span>
      <span class="text-muted">${p.year}</span>
      <span class="text-accent font-weight-bold">${p.role || 'Team Lead'} — ${p.team || 'Team Technovative'}</span>
    </div>

    <h1 class="display-5 font-weight-bold text-gradient mb-3">${p.title}</h1>
    <p class="lead text-secondary mb-5">${p.shortDescription}</p>

    <!-- Metrics Cards -->
    ${p.metrics && p.metrics.length ? `
      <div class="row g-3 mb-5">
        ${p.metrics.map(m => `
          <div class="col-md">
            <div class="glass-card p-3 border-start border-3 border-info">
              <i class="bi bi-graph-up-arrow text-accent me-2"></i>
              <strong class="text-primary">${m}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="row g-5">
      <div class="col-lg-8">
        ${p.problem ? `
          <div class="glass-card p-4 mb-4">
            <h4 class="text-accent mb-3"><i class="bi bi-exclamation-triangle me-2"></i>Problem Statement</h4>
            <p class="text-secondary mb-0">${p.problem}</p>
          </div>
        ` : ''}

        ${p.solution ? `
          <div class="glass-card p-4 mb-4">
            <h4 class="text-accent mb-3"><i class="bi bi-lightbulb me-2"></i>Engineering Solution</h4>
            <p class="text-secondary mb-0">${p.solution}</p>
          </div>
        ` : ''}

        ${p.architecture ? `
          <div class="glass-card p-4 mb-4">
            <h4 class="text-accent mb-3"><i class="bi bi-diagram-3 me-2"></i>System Architecture</h4>
            <p class="text-secondary mb-0">${p.architecture}</p>
          </div>
        ` : ''}

        ${p.features && p.features.length ? `
          <div class="glass-card p-4 mb-4">
            <h4 class="text-accent mb-3"><i class="bi bi-check-circle me-2"></i>Key Features</h4>
            <ul class="text-secondary mb-0">
              ${p.features.map(f => `<li class="mb-2">${f}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        ${p.challenges && p.challenges.length ? `
          <div class="glass-card p-4 mb-4">
            <h4 class="text-accent mb-3"><i class="bi bi-shield-slash me-2"></i>Technical Challenges & Solutions</h4>
            <div class="row g-3">
              <div class="col-md-6">
                <h6 class="text-danger">Challenges</h6>
                <ul class="text-secondary small">
                  ${p.challenges.map(c => `<li class="mb-1">${c}</li>`).join('')}
                </ul>
              </div>
              <div class="col-md-6">
                <h6 class="text-success">Architectural Solutions</h6>
                <ul class="text-secondary small">
                  ${(p.solutions || []).map(s => `<li class="mb-1">${s}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        ` : ''}

        ${p.lessonsLearned && p.lessonsLearned.length ? `
          <div class="glass-card p-4">
            <h4 class="text-accent mb-3"><i class="bi bi-journal-bookmark me-2"></i>Lessons Learned</h4>
            <ul class="text-secondary mb-0">
              ${p.lessonsLearned.map(l => `<li class="mb-1">${l}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>

      <div class="col-lg-4">
        <div class="glass-card p-4 sticky-top" style="top: 100px;">
          <h5 class="text-primary font-weight-bold mb-4">Project Overview</h5>

          <h6 class="text-muted small text-uppercase font-weight-bold mb-2">Technologies Used</h6>
          <div class="d-flex flex-wrap gap-2 mb-4">
            ${(p.technologies || []).map(t => `<span class="badge bg-secondary bg-opacity-25 text-primary p-2">${t}</span>`).join('')}
          </div>

          <h6 class="text-muted small text-uppercase font-weight-bold mb-2">Categories</h6>
          <div class="d-flex flex-wrap gap-1 mb-4">
            ${(p.category || []).map(c => `<span class="badge bg-info bg-opacity-10 text-accent">${c}</span>`).join('')}
          </div>

          <div class="d-grid gap-2">
            ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" class="btn btn-outline-custom justify-content-center"><i class="bi bi-github me-2"></i> View GitHub Repository</a>` : ''}
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" class="btn btn-primary-custom justify-content-center"><i class="bi bi-box-arrow-up-right me-2"></i> Live Product Demo</a>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = html;
}
