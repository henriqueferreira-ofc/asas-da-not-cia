import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isAafabOrigin, requestedPath, tellAafab } from "@/lib/aafab-home";

/**
 * Dentro da página da AAFAB, o blog fica carregado antes do clique. Aqui ele recebe
 * qual notícia abrir e avisa quando ela está na tela. Fora dela, não faz nada.
 */
export function AafabBridge({ onReady }: { onReady?: () => void }) {
  const navigate = useNavigate();
  const { key } = useLocation();

  useEffect(() => {
    if (window.parent === window) return;
    onReady?.();
    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent || !isAafabOrigin(event.origin)) return;
      const path = requestedPath(event.data);
      if (!path) return;
      navigate(path, { replace: true });
      window.scrollTo(0, 0);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate, onReady]);

  useEffect(() => tellAafab("aberto"), [key]);

  return null;
}
