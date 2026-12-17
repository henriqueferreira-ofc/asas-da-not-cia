import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Depois de uma atualização, a página aberta pode pedir um arquivo que já foi apagado.
// Recarrega uma vez para pegar a versão nova, em vez de deixar a tela vazia.
window.addEventListener("vite:preloadError", (event) => {
  const key = "blog-recarregado-em";
  try {
    if (Date.now() - Number(sessionStorage.getItem(key) || 0) < 60_000) return;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
