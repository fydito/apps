(() => {
  const button = document.getElementById('installApp');
  let promptEvent;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); promptEvent = event; button.hidden = false;
  });
  button.addEventListener('click', async () => {
    if (!promptEvent) return;
    const event = promptEvent; promptEvent = null; button.hidden = true;
    try { await event.prompt(); await event.userChoice; } catch (error) { console.warn(error); }
  });
  window.addEventListener('appinstalled', () => { button.hidden = true; promptEvent = null; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);
})();
