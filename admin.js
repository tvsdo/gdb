const AdminPortal = {
  init() {
    Auth.requireLogin();
  },
  statusBadge(status) {
    const s = String(status || '').toUpperCase();
    if (['VERIFIED', 'APPROVED', 'ACTIVE', 'DISBURSED', 'PAID', 'COMPLETED'].includes(s)) return 'badge-success';
    if (['REJECTED', 'SUSPENDED', 'OVERDUE', 'FAILED'].includes(s)) return 'badge-danger';
    return 'badge-warning';
  }
};
AdminPortal.init();
