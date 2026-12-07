const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://madix-studio.onrender.com/api'
).replace(/\/+$/, '');

async function postJson(endpoint, payload) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.success === false) {
    throw new Error(
      data.error || data.message || `Request failed with status ${response.status}`
    );
  }

  return data;
}

export async function submitContactForm(formData) {
  return postJson('/contact', formData);
}

export async function submitQuoteRequest(quoteData) {
  return postJson('/quotes', quoteData);
}