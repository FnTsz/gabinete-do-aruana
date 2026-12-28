// Acesso ao conteúdo das edições. Centraliza as regras de coleção para as
// páginas não precisarem repetir filtros.
import { getCollection } from "astro:content";

/** Edições diárias (index.md), da mais nova para a mais antiga. */
export async function edicoesDiarias() {
  const todas = await getCollection("diario");
  return todas
    .filter((e) => e.data.tipoArquivo === "edicao")
    .sort((a, b) => b.data.data.localeCompare(a.data.data));
}

/** Edições semanais (index.md), da mais nova para a mais antiga. */
export async function edicoesSemanais() {
  const todas = await getCollection("semanal");
  return todas
    .filter((e) => e.data.tipoArquivo === "edicao")
    .sort((a, b) => b.data.data.localeCompare(a.data.data));
}

/** Fichas de bicho de uma data (do bichos.md daquela edição). */
export async function fichasDe(data: string) {
  const todas = await getCollection("diario");
  const bichos = todas.find(
    (e) => e.data.tipoArquivo === "bichos" && e.data.data === data
  );
  return bichos?.data.fichas ?? [];
}

/** Arquivo-fonte de uma seção da diária (medicina.md ou mundo.md) por data. */
export async function fonteDiaria(data: string, tipo: "medicina" | "mundo") {
  const todas = await getCollection("diario");
  return todas.find((e) => e.data.tipoArquivo === tipo && e.data.data === data);
}

/**
 * Textos de uma edição semanal. O editor pode escrevê-los no artigos.md;
 * se não houver, caímos para os textos embutidos no próprio index.md.
 */
export async function textosSemanaisDe(data: string, fallback?: any[]) {
  const todas = await getCollection("semanal");
  const artigos = todas.find(
    (e) => e.data.tipoArquivo === "artigos" && e.data.data === data
  );
  return artigos?.data.textos ?? fallback ?? [];
}

export const ordemCategoriaSemanal = [
  "medicina-atual",
  "curiosidade-medica",
  "filosofia-medicina",
] as const;

export const rotuloCategoria: Record<string, string> = {
  "medicina-atual": "medicina atual",
  "curiosidade-medica": "curiosidade médica",
  "filosofia-medicina": "filosofia da medicina",
};
