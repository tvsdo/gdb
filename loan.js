const LoanModule = {
  async loadAccountSummary() {
    Auth.requireLogin();
    return await ApiClient.request('getAccount', {}, 'GET');
  },
  async loadApplications() {
    Auth.requireLogin();
    return await ApiClient.request('getApplication', {}, 'GET');
  }
};
