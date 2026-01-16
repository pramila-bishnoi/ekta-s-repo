// Client-side API functions for the frontend

const API_BASE_URL = '/api';

class APIClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log(url);

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`API Error: ${response.status} - ${error}`);
    }

    return response.json();
  }

  // Hackathon endpoints
  async getHackathons(filters = {}) {
    const params = new URLSearchParams();

    if (filters.search) params.append('search', filters.search);
    if (filters.status) params.append('status', filters.status);
    if (filters.type) params.append('type', filters.type);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    const queryString = params.toString();
    const endpoint = `/hackathons${queryString ? `?${queryString}` : ''}`;

    return this.request(endpoint);
  }

  async getHackathon(id) {
    return this.request(`/hackathons/${id}`);
  }

  async getHackathonStats() {
    return this.request('/hackathons/stats');
  }

  // Source endpoints (admin)
  async getSources() {
    return this.request('/sources');
  }

  async createSource(source) {
    return this.request('/sources', {
      method: 'POST',
      body: JSON.stringify(source),
    });
  }

  async updateSource(provider, updates) {
    return this.request(`/sources/${provider}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async deleteSource(provider) {
    return this.request(`/sources/${provider}`, {
      method: 'DELETE',
    });
  }

  async fetchFromSource(provider) {
    return this.request(`/sources/${provider}/fetch`, {
      method: 'POST',
    });
  }
}

export const apiClient = new APIClient();
