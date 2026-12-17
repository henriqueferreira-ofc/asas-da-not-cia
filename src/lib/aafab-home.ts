import type { MouseEvent } from "react";

export const AAFAB_HOME_URL = "https://aafab.com.br/";

/**
 * Aberto dentro da página da AAFAB (iframe), o blog só avisa a página, que volta
 * sem recarregar. Aberto direto, o link leva normalmente a aafab.com.br.
 */
export function backToAafab(event: MouseEvent) {
  if (window.parent === window) return;
  event.preventDefault();
  window.parent.postMessage({ type: "aafab:voltar" }, "*");
}
