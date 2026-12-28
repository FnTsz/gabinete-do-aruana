// Utilidades do site: montagem de URL com o caminho base do GitHub Pages
// e formatação de datas em pt-BR, fuso America/Sao_Paulo.

const BASE = import.meta.env.BASE_URL; // "/" localmente, "/repo/" no Pages

/** Monta um href respeitando o caminho base configurado em astro.config.mjs. */
export function href(caminho: string): string {
  const base = BASE.endsWith("/") ? BASE.slice(0, -1) : BASE;
  const p = caminho.startsWith("/") ? caminho : "/" + caminho;
  return base + p || "/";
}

const fmtLongo = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

const fmtCurto = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

/** "2099-01-01" -> "qua · 1 jan 2099" (com dia da semana). */
export function dataLonga(iso: string): string {
  const d = new Date(iso + "T12:00:00-03:00");
  return fmtLongo.format(d).replace(",", " ·").replace(".", "");
}

/** "2099-01-01" -> "1 jan 2099". */
export function dataCurta(iso: string): string {
  const d = new Date(iso + "T12:00:00-03:00");
  return fmtCurto.format(d).replace(".", "");
}

/** Mês e ano para agrupar o arquivo: "2099-01-01" -> "janeiro de 2099". */
export function mesAno(iso: string): string {
  const d = new Date(iso + "T12:00:00-03:00");
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(d);
}

/** Cor (variável CSS) de cada tipo de ficha, para os pontinhos do sumário. */
export const corTipo: Record<string, string> = {
  animal: "var(--folha)",
  peixe: "var(--mar)",
  dino: "var(--ambar)",
};

export const rotuloTipo: Record<string, string> = {
  animal: "Animal",
  peixe: "Peixe",
  dino: "Dinossauro",
};
