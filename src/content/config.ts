import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// ===========================================================================
// Validação de frontmatter (cabeçalho) no BUILD.
// Se um .md tiver cabeçalho malformado, o build FALHA cedo — de propósito.
// ---------------------------------------------------------------------------
// Convenção de data: AAAA-MM-DD, fuso America/Sao_Paulo (ver CLAUDE.md).
// Só index.md das edições e os textos viram página. candidatos.md e
// conteudo/historico/ NÃO são publicados (não entram em nenhuma coleção).
// ===========================================================================

const regexData = /^\d{4}-\d{2}-\d{2}$/;

// Ficha de bicho — a assinatura visual. Campos conforme design/guia.md.
const fichaBicho = z.object({
  tipo: z.enum(["animal", "peixe", "dino"]),
  nomePopular: z.string(),
  nomeCientifico: z.string(),
  // Classificação: classe · ordem · família (dino: grupo · clado). Linha única.
  classificacao: z.string().optional(), // ex.: "Mamífero · Carnivora · Felidae"
  // Escala de tamanho (barra): valor exibido + proporção da barra (0–100).
  tamanho: z.string(), // ex.: "1,8 cm"
  escalaPct: z.number().min(0).max(100),
  escalaRef: z.string(), // ex.: "em relação a 12 cm (mão fechada)"
  peso: z.string().optional(), // ex.: "9 a 13 kg" (use "estimado" quando for)
  ondeVive: z.string(), // para dino, vira "fósseis encontrados em"
  habitat: z.string().optional(), // habitat e distribuição, com mais contexto
  oQueCome: z.string(),
  comportamento: z.string().optional(), // hábitos (diurno/noturno, social etc.)
  expectativaVida: z.string().optional(), // ex.: "até 13 anos na natureza"
  ameacas: z.string().optional(), // ameaças / conservação, além da sigla IUCN
  curiosidade: z.string(),
  // IUCN para animal/peixe; período para dino.
  iucn: z
    .object({
      sigla: z.string(), // LC, NT, VU, EN, CR...
      nivel: z.enum(["pouco", "ameaca", "critico"]),
      texto: z.string(), // ex.: "pouco preocupante"
    })
    .optional(),
  periodo: z.string().optional(), // ex.: "Cretáceo Superior · ~80 milhões de anos"
  // Imagem opcional — só com licença livre e crédito visível.
  imagem: z
    .object({
      src: z.string(),
      alt: z.string(),
      credito: z.string(),
    })
    .optional(),
});

// ---- Edição diária -------------------------------------------------------
// A pasta é conteudo/diario/AAAA-MM-DD/. O index.md é a edição (montada pelo
// editor). medicina.md / mundo.md / bichos.md são as fontes de texto.
const diario = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./conteudo/diario" }),
  schema: z.object({
    tipoArquivo: z.enum(["edicao", "medicina", "mundo", "bichos"]),
    data: z.string().regex(regexData, "data deve ser AAAA-MM-DD"),
    titulo: z.string(),
    numero: z.number().int().optional(),
    resumo: z.string().optional(),
    exemplo: z.boolean().default(false),
    // bichos.md carrega as fichas no cabeçalho (dados estruturados).
    fichas: z.array(fichaBicho).optional(),
    // index.md (edição) carrega as outras seções da diária.
    curiosidade: z
      .object({ titulo: z.string(), texto: z.string() })
      .optional(),
    noticiaMundo: z
      .object({ titulo: z.string(), texto: z.string(), fonte: z.string().optional() })
      .optional(),
    medicina: z
      .object({ titulo: z.string(), texto: z.string(), fonte: z.string().optional() })
      .optional(),
  }),
});

// ---- Edição semanal ------------------------------------------------------
// Pasta conteudo/semanal/AAAA-MM-DD/. index.md é a edição; artigos.md traz os
// 5 textos. candidatos.md NÃO entra (filtrado pelo padrão do glob abaixo).
const textoSemanal = z.object({
  titulo: z.string(), // título em português
  categoria: z.enum(["medicina-atual", "curiosidade-medica", "filosofia-medicina"]),
  resumo: z.string(),
  tituloOriginal: z.string().optional(), // título original do artigo/verbete
  veiculo: z.string().optional(), // revista/fonte, ex.: "NEJM", "SEP"
  dataPub: z.string().optional(), // data de publicação, texto livre
  tipoEstudo: z.string().optional(), // ex.: "ensaio clínico randomizado"
  tempoLeitura: z.string().optional(), // ex.: "8 min"
  corpo: z.string().optional(), // texto completo (parágrafos separados por linha em branco)
  fonte: z.string().optional(), // URL
});

const semanal = defineCollection({
  // Só index.md e artigos.md viram conteúdo; candidatos.md fica de fora.
  loader: glob({
    pattern: "**/{index,artigos}.md",
    base: "./conteudo/semanal",
  }),
  schema: z.object({
    tipoArquivo: z.enum(["edicao", "artigos"]),
    data: z.string().regex(regexData, "data deve ser AAAA-MM-DD"),
    titulo: z.string(),
    numeroSemana: z.number().int().optional(),
    periodo: z.string().optional(), // ex.: "21–27 dez 2026"
    resumo: z.string().optional(),
    exemplo: z.boolean().default(false),
    textos: z.array(textoSemanal).optional(),
  }),
});

export const collections = { diario, semanal };
