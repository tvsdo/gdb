const MemberPortal = {
  async loadProfileHeader() {
    Auth.requireLogin();
    const res = await ApiClient.request('getProfile', {}, 'GET');
    const p = res.profile || {};
    const badge = document.getElementById('member-id-badge');
    if (badge) badge.textContent = p.memberId || 'Pending';
    return p;
  },
  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(new Error('No file selected'));
      if (file.size > 3 * 1024 * 1024) return reject(new Error('File size must be under 3 MB'));
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }
};
