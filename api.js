const MGF_CONFIG = Object.freeze({
  APP_NAME: 'MAA GOURI FOUNDATION',
  ORG_LOCATION: 'Uttar Harishchandrapur, Malda, West Bengal',
  HELPLINE: '9733322375',
  // Public Google Apps Script Web App URL (zero secrets in frontend)
  API_URL: 'https://script.google.com/macros/s/AKfycbzP9JbCjhQW4GF33pZQ9A9RM-EHfxkoYNBvu-q7vgIkAwP8ZnPyOHGcIEH6LRQ9jPY5xg/exec'
});

const ApiClient = {
  async request(action, payload = {}, method = 'POST') {
    const token = sessionStorage.getItem('mgf_session_token') || '';
    const url = method === 'GET'
      ? `${MGF_CONFIG.API_URL}?action=${encodeURIComponent(action)}&token=${encodeURIComponent(token)}`
      : `${MGF_CONFIG.API_URL}`;

    const options = method === 'GET'
      ? { method: 'GET' }
      : {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action, token, data: payload })
        };

    const res = await fetch(url, options);
    const json = await res.json();
    if (!res.ok || json.ok === false) {
      throw new Error(json.error || 'Request failed');
    }
    return json;
  },
  escapeHtml(str = '') {
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }
};
