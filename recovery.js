'use strict';
(function () {
  const button = document.getElementById('repair');
  const status = document.getElementById('repair-status');
  const link = document.getElementById('return');
  button.disabled = false;
  status.textContent = 'Prêt. Tes données personnelles seront conservées.';
  button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = 'Réparation du cache…';
    try {
      if (!navigator.onLine) throw new Error('Connexion Internet requise.');
      const scope = new URL('./', location.href).href;
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
          if (registration.scope === scope && !await registration.unregister()) throw new Error('Impossible de désactiver le service worker. Ferme les autres fenêtres Sprog.');
        }
      }
      if ('caches' in window) {
        for (const key of await window.caches.keys()) {
          if (/^sprog-v[0-9]+$/.test(key)) await window.caches.delete(key);
        }
      }
      link.href = './?recovery=' + Date.now();
      status.textContent = 'Cache réparé. Clique sur Retour à Sprog. Tes données locales n’ont pas été effacées.';
    } catch (error) {
      status.textContent = 'Réparation impossible : ' + (error.message || 'réessaie dans Chrome.');
    } finally { button.disabled = false; }
  });
}());
