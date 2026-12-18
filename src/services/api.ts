/**
 * Frontend REST API Client
 *
 * Connects the React frontend to our Express.js backend endpoints:
 *  - GET /api/projects
 *  - POST /api/contact
 *  - GET /api/health
 */

import type {
  ContactApiResponse,
  ContactFormData,
  ProjectsApiResponse,
} from '../types/portfolio';

/**
 * Fetches portfolio projects from the backend REST API.
 * Optionally filters by project category.
 */
export async function fetchProjects(category = 'All'): Promise<ProjectsApiResponse> {
  const params = new URLSearchParams();
  if (category && category !== 'All') {
    params.set('category', category);
  }

  const queryString = params.toString();
  const endpoint = queryString ? `/api/projects?${queryString}` : '/api/projects';

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    throw new Error(
      errorPayload?.error || `Failed to load projects (HTTP ${response.status}).`
    );
  }

  return response.json();
}

/**
 * Submits a contact message to POST /api/contact so the backend
 * can validate and save it in MongoDB.
 */
export async function submitContactForm(
  formData: ContactFormData
): Promise<ContactApiResponse> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(formData),
  });

  const payload: ContactApiResponse = await response.json().catch(() => ({
    success: false,
    error: 'Received an unexpected response from the server.',
  }));

  if (!response.ok) {
    return {
      ...payload,
      success: false,
      error: payload.error || `Request failed with status ${response.status}.`,
    };
  }

  return payload;
}
