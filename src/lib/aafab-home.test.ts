import { describe, expect, it } from "vitest";
import { isAafabOrigin, requestedPath } from "./aafab-home";

const id = "03a9d15b-6b3a-4711-8759-30006f9acd59";

describe("pedidos da página da AAFAB", () => {
  it("aceita só os endereços da AAFAB e o computador de desenvolvimento", () => {
    expect(isAafabOrigin("https://aafab.com.br")).toBe(true);
    expect(isAafabOrigin("https://www.aafab.com.br")).toBe(true);
    expect(isAafabOrigin("http://localhost:3000")).toBe(true);
    expect(isAafabOrigin("http://aafab.com.br")).toBe(false);
    expect(isAafabOrigin("https://aafab.com.br.exemplo.com")).toBe(false);
  });

  it("abre a capa ou uma notícia, e recusa qualquer outro caminho", () => {
    expect(requestedPath({ type: "aafab:abrir", id: null })).toBe("/");
    expect(requestedPath({ type: "aafab:abrir", id })).toBe(`/noticia/${id}`);
    expect(requestedPath({ type: "aafab:abrir", id: "../admin" })).toBeNull();
    expect(requestedPath({ type: "outro", id })).toBeNull();
    expect(requestedPath(null)).toBeNull();
  });
});
