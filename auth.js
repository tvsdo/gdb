const Auth = {
  saveSession(token, user) {
    sessionStorage.setItem('mgf_session_token', token);
    sessionStorage.setItem('mgf_user_display', JSON.stringify({
      memberId: user.memberId || '',
      fullName: user.fullName || ''
    }));
  },
  getToken() {
    return sessionStorage.getItem('mgf_session_token') || '';
  },
  getDisplayUser() {
    try {
      return JSON.parse(sessionStorage.getItem('mgf_user_display') || '{}');
    } catch (_) {
      return {};
    }
  },
  async logout() {
    try { await ApiClient.request('logout'); } catch (_) {}
    sessionStorage.removeItem('mgf_session_token');
    sessionStorage.removeItem('mgf_user_display');
    window.location.href = 'login.html';
  },
  requireLogin() {
    if (!this.getToken()) window.location.href = 'login.html';
  }
};
