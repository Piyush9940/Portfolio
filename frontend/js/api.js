/**
 * PIYUSH KUMAR SINGH PORTFOLIO - API CLIENT SERVICE
 */
const API_BASE_URL = window.location.origin + '/api';

class ApiClient {
  static getAuthToken() {
    return localStorage.getItem('admin_token') || '';
  }

  static async request(endpoint, options = {}) {
    const token = this.getAuthToken();
    const headers = {
      ...options.headers,
    };

    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Fetch Error [${endpoint}]:`, error);
      throw error;
    }
  }

  // Public Endpoints
  static async getProfile() { return this.request('/profile'); }
  static async getSections() { return this.request('/sections'); }
  static async getStatistics() { return this.request('/statistics'); }
  static async getSkills() { return this.request('/skills'); }
  static async getExperiences() { return this.request('/experience'); }
  static async getEducation() { return this.request('/education'); }
  static async getProjects(query = '') { return this.request(`/projects${query}`); }
  static async getProjectBySlug(slug) { return this.request(`/projects/${slug}`); }
  static async getAchievements() { return this.request('/achievements'); }
  static async getHackathons() { return this.request('/hackathons'); }
  static async getCertifications() { return this.request('/certifications'); }
  static async getBlogs() { return this.request('/blogs'); }
  static async getBlogBySlug(slug) { return this.request(`/blogs/${slug}`); }
  static async getServices() { return this.request('/services'); }
  static async getResearch() { return this.request('/research'); }
  static async getOpenSource() { return this.request('/opensource'); }
  static async getTestimonials() { return this.request('/testimonials'); }
  static async getSocialLinks() { return this.request('/social-links'); }
  static async getActiveResume() { return this.request('/upload/resume'); }
  static async getSettings() { return this.request('/settings'); }
  static async search(query) { return this.request(`/search?q=${encodeURIComponent(query)}`); }
  static async submitContact(formData) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  }

  // Auth & Admin Endpoints
  static async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  static async getMe() { return this.request('/auth/me'); }

  // Generic Admin CRUD Helpers
  static async adminGetAll(resource) { return this.request(`/${resource}/admin/all`); }
  static async adminCreate(resource, data) {
    return this.request(`/${resource}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
  static async adminUpdate(resource, id, data) {
    return this.request(`/${resource}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
  static async adminDelete(resource, id) {
    return this.request(`/${resource}/${id}`, { method: 'DELETE' });
  }

  // Section Reorder & Settings Update
  static async reorderSections(sectionsArray) {
    return this.request('/sections/reorder', {
      method: 'PUT',
      body: JSON.stringify({ sections: sectionsArray }),
    });
  }
  static async updateSettings(data) {
    return this.request('/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // File Upload
  static async uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);
    return this.request('/upload', {
      method: 'POST',
      body: formData,
    });
  }

  static async uploadResume(file) {
    const formData = new FormData();
    formData.append('resume', file);
    return this.request('/upload/resume', {
      method: 'POST',
      body: formData,
    });
  }
}
