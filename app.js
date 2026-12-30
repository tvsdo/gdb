function showToast(message) {
  let el = document.getElementById('mgf-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'mgf-toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3400);
}

window.addEventListener('online', () => {
  const b = document.getElementById('offline-banner');
  if (b) b.style.display = 'none';
});
window.addEventListener('offline', () => {
  const b = document.getElementById('offline-banner');
  if (b) b.style.display = 'block';
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  });
}
