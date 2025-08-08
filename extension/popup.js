// Al cargar el popup, muestra el estado actual y el token si ya existe
window.onload = async () => {
  const { bloqueoActivo, sitiosBloqueados, token } = await chrome.storage.local.get(['bloqueoActivo', 'sitiosBloqueados', 'token']);
  document.getElementById('estado').textContent = bloqueoActivo
    ? `Bloqueo activo (${sitiosBloqueados ? sitiosBloqueados.length : 0} sitios)`
    : "Bloqueo desactivado.";
  if (token) document.getElementById('jwt').value = token;
};

document.getElementById('iniciar').onclick = async () => {
  const token = document.getElementById('jwt').value.trim();
  if (!token) {
    document.getElementById('estado').textContent = "Pega tu JWT.";
    return;
  }
  // Guarda el token
  await chrome.storage.local.set({ token });
  // Obtén los sitios bloqueados del backend
  const resp = await fetch('http://localhost:3001/api/sitios', {
    headers: { "Authorization": "Bearer " + token }
  });
  if (!resp.ok) {
    document.getElementById('estado').textContent = "Token inválido.";
    return;
  }
  const sitiosBloqueados = (await resp.json()).map(s => s.url);
  // Guarda los sitios y activa el bloqueo
  await chrome.storage.local.set({ sitiosBloqueados, bloqueoActivo: true });
  document.getElementById('estado').textContent = `Bloqueo activo (${sitiosBloqueados.length} sitios)`;
};

document.getElementById('detener').onclick = async () => {
  await chrome.storage.local.set({ bloqueoActivo: false });
  document.getElementById('estado').textContent = "Bloqueo desactivado.";
};
