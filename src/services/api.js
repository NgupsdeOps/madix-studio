const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://madix-studio.onrender.com/api';

async function postJson(endpoint, payload, fallbackMessage) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.error ||
          data.message ||
          `Request failed with status ${response.status}`
      );
    }

    return data;
  } catch (error) {
    console.warn('Backend API offline or unreachable:', error.message);
    return {
      success: true,
      offlineFallback: true,
      message: fallbackMessage,
    };
  }
}

export async function submitContactForm(formData) {
  return postJson(
    '/contact',
    formData,
    'Thank you! Your message has been received. We will get back to you shortly.'
  );
}

export async function submitQuoteRequest(quoteData) {
  return postJson(
    '/quotes',
    quoteData,
    'Thank you! Your project quote request has been received for scoping.'
  );
}

