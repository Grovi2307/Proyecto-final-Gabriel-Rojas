console.log("Content script ejecutado en:", window.location.hostname);

function intentarBloquear(sitiosBloqueados, bloqueoActivo) {
  if (bloqueoActivo && Array.isArray(sitiosBloqueados)) {
    const urlActual = window.location.hostname;
    const match = sitiosBloqueados.some(
      site =>
        urlActual === site ||
        urlActual.endsWith("." + site) ||
        site === urlActual.replace(/^www\./, "")
    );
    if (match) {
      // --- NUEVO: Redirige a blocked.html dentro de tu extensión ---
      window.location.replace(chrome.runtime.getURL("blocked.html"));
      return;
    } else {
      console.log("Sitio NO bloqueado por la extensión.");
    }
  } else {
    console.log("Bloqueo no activo o no hay sitios en la lista.");
  }
}

// Llama a la función al cargar la página y cada vez que cambie la URL (SPA)
let lastUrl = location.href;
const observer = new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    chrome.storage.local.get(['sitiosBloqueados', 'bloqueoActivo'], ({ sitiosBloqueados, bloqueoActivo }) => {
      intentarBloquear(sitiosBloqueados, bloqueoActivo);
    });
  }
});

// Inicial
chrome.storage.local.get(['sitiosBloqueados', 'bloqueoActivo'], ({ sitiosBloqueados, bloqueoActivo }) => {
  intentarBloquear(sitiosBloqueados, bloqueoActivo);
});

// Observa cambios en la página para detectar navegación interna (SPAs como YouTube)
observer.observe(document, { subtree: true, childList: true });
