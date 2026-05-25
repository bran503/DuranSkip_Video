document.getElementById('skipBtn').addEventListener('click', async () => {
  const status = document.getElementById('status');
  const btn = document.getElementById('skipBtn');
  btn.disabled = true;
  status.style.color = '#f9c74f';
  status.textContent = 'Buscando video...';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },  // allFrames = busca en iframes tambien
      func: skipVideo
    });

    // Revisar si algun frame encontro el video
    const found = results.some(r => r.result === true);

    if (found) {
      status.style.color = '#78c87a';
      status.textContent = '✅ Video saltado al final!';
    } else {
      status.style.color = '#ff6b6b';
      status.textContent = '⚠️ No se encontró video en esta página.';
    }
  } catch (e) {
    status.style.color = '#ff6b6b';
    status.textContent = 'Error: ' + e.message;
  }

  btn.disabled = false;
});

// Esta funcion se ejecuta DENTRO de la pagina (y cada iframe)
function skipVideo() {
  const v = document.querySelector('video');
  if (v && v.duration > 0) {
    v.currentTime = Math.max(0, v.duration - 3);
    v.play();
    return true;
  }
  return false;
}
