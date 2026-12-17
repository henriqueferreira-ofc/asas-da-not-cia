import type { MouseEvent } from "react";

export const AAFAB_HOME_URL = "https://aafab.com.br/";

const embedded = () => window.parent !== window;

/** Páginas que podem pedir ao blog para abrir uma notícia. */
export const isAafabOrigin = (origin: string) =>
  /^https:\/\/(www\.)?aafab\.com\.br$/.test(origin) || /^http:\/\/localhost:\d+$/.test(origin);

/** Avisa a página da AAFAB, quando o blog está dentro dela. */
export function tellAafab(type: "pronto" | "aberto" | "voltar" | "portal") {
  if (embedded()) window.parent.postMessage({ type: `aafab:${type}` }, "*");
}

/** Caminho pedido pela página da AAFAB, ou null se o pedido não for válido. */
export function requestedPath(data: unknown): string | null {
  const message = data as { type?: unknown; id?: unknown } | null;
  if (message?.type !== "aafab:abrir") return null;
  if (message.id === null || message.id === undefined) return "/";
  return typeof message.id === "string" && /^[0-9a-f-]{36}$/i.test(message.id)
    ? `/noticia/${message.id}`
    : null;
}

/**
 * Aberto dentro da página da AAFAB (iframe), o blog só avisa a página, que troca de
 * tela sem recarregar. Aberto direto, o link funciona normalmente.
 */
const insideAafab = (type: "voltar" | "portal") => (event: MouseEvent) => {
  if (!embedded()) return;
  event.preventDefault();
  tellAafab(type);
};

export const backToAafab = insideAafab("voltar");
export const openPortal = insideAafab("portal");
