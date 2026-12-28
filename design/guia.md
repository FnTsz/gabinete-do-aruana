# Guia de design — Briefing do Daniel

Este é o guia visual do site. Ele explica **o que usar** e, principalmente,
**por quê**. Os valores concretos (cores, tamanhos, espaços) moram em
`design/tokens.css`. Aqui está a lógica; lá está a fonte da verdade.

Quem implementa é o `dev-site`. Use sempre os tokens semânticos
(`--cor-texto`, `--cor-fundo`, …), nunca a paleta crua direto nos componentes.

---

## 1. A ideia em uma frase

**Caderno de campo de naturalista encontrando revista bem editada.** Papel
creme, tinta escura, acentos de folha e mar, rótulos em versalete como legenda
de ilustração científica. As **fichas de bicho são a assinatura** — elas
parecem recortadas de um diário de observação. O resto do site é calmo e
editorial para deixar o texto respirar.

A prioridade número um é **ler bem no celular, de manhã cedo**: texto grande,
linha curta, bastante espaço entre blocos, contraste alto, sem firula que
atrapalhe quem está acordando.

---

## 2. Cores

### Por que creme e não branco puro
Branco `#fff` às 6h da manhã é agressivo e "clínico". O creme (`--papel-00`,
`#faf6ee`) remete a papel de caderno, cansa menos a vista e dá o tom de diário
de campo logo de cara. O escuro não é preto puro: é um carvão amarronzado
(`--noite-00`, `#15130f`), que combina com o creme e evita o "buraco preto"
que estoura em tela OLED.

### Tinta, não cinza
O texto principal é um marrom quase preto (`--tinta-90`), não cinza neutro.
Dá calor de nanquim e mantém contraste alto sobre o creme.

### Acentos com significado
Cada acento tem função, não é decoração:

| Token | Cor | Onde aparece | Motivo |
|---|---|---|---|
| `--folha` | verde-folha | ficha de **animal**, acento geral | natureza, "campo" |
| `--mar` | azul-mar | ficha de **peixe** | água |
| `--ambar` | âmbar/terra | ficha de **dinossauro** | fóssil, âmbar, sedimento |
| `--sepia` | sépia | **links** e detalhes | tinta antiga; distingue link sem ser azul genérico |

As três cores de tipo colorem só uma faixa lateral e o rótulo da ficha — nunca
o fundo inteiro. Assim o leitor **reconhece o tipo pela cor** antes de ler.

### Nada de degradê roxo
Proibido por briefing e por princípio: degradê roxo é o visual genérico de
template. Aqui tudo é cor chapada sobre papel. Zero gradiente decorativo.

### Status IUCN tem cor própria
Três níveis (`--iucn-pouco`, `--iucn-ameaca`, `--iucn-critico`), do verde ao
vermelho-tijolo. A cor **reforça** o texto, nunca o substitui — o rótulo
sempre traz a sigla escrita (LC, VU, CR…), para não depender de quem enxerga
cor.

### Contraste (WCAG AA)
A paleta foi escolhida para passar **AA** (4.5:1 em texto normal, 3:1 em texto
grande e em bordas/ícones) nos dois temas. Texto principal sobre fundo fica
bem acima disso. Ao criar combinação nova, **conferir o contraste** antes de
subir. Como não há navegador aqui, o `dev-site` deve validar no renderizado.

---

## 3. Tipografia

Três famílias, cada uma com um papel claro. Todas têm fallback de sistema, para
o site nunca ficar "pelado" se o Google Fonts falhar — e nada exige build.

| Variável | Família (1ª opção) | Papel |
|---|---|---|
| `--fonte-leitura` | **Source Serif 4** | corpo de texto e títulos. É uma serifa feita para tela, elegante e muito legível em corpo grande. |
| `--fonte-interface` | **Inter** | rótulos, navegação, botões, chips. Sem-serifa limpa para elementos funcionais. |
| `--fonte-mono` | **IBM Plex Mono** | metadados da ficha (nº, data) e a escala de tamanho. Dá o ar de "registro de catálogo". |

### Por que serifa no corpo
Leitura longa e confortável pede serifa de boa qualidade. Reforça o tom
"revista / diário" e separa visualmente do visual de app genérico (que é quase
sempre sans).

### Tamanhos grandes e linha curta
- Corpo base cresce com `clamp()`, de ~1.08rem no celular a ~1.22rem no
  desktop, **sem media query**.
- `--medida-leitura: 62ch` e `--largura-pagina: 46rem` mantêm a linha curta.
  Linha longa cansa e faz perder o lugar — péssimo meio acordado.
- `--altura-linha-leitura: 1.65`: bastante respiro entre linhas.

### Versalete nos rótulos
Rótulos de ficha ("ONDE VIVE", "O QUE COME") usam Inter em maiúsculas pequenas
com `letter-spacing` (`--espaco-letra-versalete`). É a cara de legenda de prancha
científica e separa claramente rótulo de conteúdo.

### Emoji
Quase zero. No máximo um marcador discreto. Briefing pede evitar excesso de
emoji; o tom é editorial, não de rede social.

---

## 4. Espaçamento e layout

- Escala de espaçamento em múltiplos de 4px (`--esp-1` a `--esp-9`). Usar só a
  escala, nunca números soltos — mantém o ritmo vertical consistente.
- **Celular primeiro.** Tudo é uma coluna única por padrão. As grades (duas
  colunas) só entram a partir de ~720px.
- Bastante espaço **entre blocos** (`--esp-6`/`--esp-7`): cada seção da edição
  (animal, peixe, dino, curiosidade, notícia, medicina) respira.
- Largura de leitura limitada a `--largura-pagina`; grades de arquivo/índice
  podem ir até `--largura-larga`.

---

## 5. Componentes

### 5.1 Cabeçalho e navegação
Enxuto: nome do site + 4 links (Início, Hoje, Semana, Arquivo) + botão de tema.
No celular os links viram uma barra rolável ou um menu simples — decisão do
`dev-site`, mas **sempre com alvo de toque ≥ 44px** e foco visível.

### 5.2 Botão de alternância de tema
Três estados lógicos: claro, escuro, automático (segue o sistema). O protótipo
usa `data-theme` no `<html>`. Guardar a escolha em `localStorage`; sem escolha,
`prefers-color-scheme` manda (já tratado no `tokens.css`).

### 5.3 Cartão de destaque (home)
A home abre com a **edição de hoje em destaque** e, abaixo, a **última
semanal**. O destaque de hoje é um bloco maior, com data em mono, título em
`--txt-t1`/`--txt-t2` e um resumo do que tem na edição. A semanal vem como
cartão secundário com o índice dos 5 textos.

> Regra anti-genérico: os cartões **não são todos iguais**. Hoje é grande e
> editorial; semanal é lista indexada; fichas têm layout próprio. Hierarquia
> clara em vez de uma grade de cartões idênticos.

### 5.4 Ficha de bicho — a assinatura
Parece recortada de um caderno de campo:

- **Faixa lateral** colorida pelo tipo (verde/azul/âmbar) e **rótulo do tipo**
  no topo (ANIMAL / PEIXE / DINOSSAURO).
- **Cabeçalho**: número e data em mono (ex.: `Nº 128 · 26 dez 2026`), nome
  popular grande, nome científico **em itálico** logo abaixo.
- **Barra de escala** para o tamanho: trilho fino com uma barra preenchida e a
  medida escrita ao lado (ex.: "1,2 m"). Dá noção visual sem depender de imagem.
- **Linhas de campo** (rótulo em versalete + valor): "ONDE VIVE", "O QUE COME",
  "CURIOSIDADE". Layout de "ficha de catálogo".
- **Status IUCN** como tag no rodapé, com cor por nível e a sigla escrita.

**Dinossauro** troca dois campos:
- "ONDE VIVE" → **"FÓSSEIS ENCONTRADOS EM"**
- Status IUCN → **"PERÍODO"** (ex.: Cretáceo Superior). Sem tag de ameaça.

**Funciona sem imagem** — este é o caso padrão. O layout nasce completo só com
texto, escala e cor de tipo. Se houver imagem, ela entra no topo da ficha,
**só com licença livre e crédito visível** (fonte + autor + licença) em
`--txt-legenda` logo abaixo.

### 5.5 Índice da semanal
Lista numerada dos 5 textos (medicina atual, curiosidade médica, filosofia da
medicina, etc.), cada item com título clicável e uma linha de resumo. Nada de
cartões pesados — é um sumário de revista.

### 5.6 Arquivo
Edições por data, mais recente no topo, com campo de busca. Agrupar por mês.
Cada entrada: data em mono + título + o que a edição trouxe.

### 5.7 Links e foco
- Links: cor sépia, sublinhado discreto; no hover escurecem.
- **Foco de teclado sempre visível**: anel `--sombra-foco` (azul-mar) em tudo
  que é focável. Nunca remover o outline sem repor um foco claro.

---

## 6. Acessibilidade (não é opcional)

1. **Contraste AA** em texto, bordas e ícones, nos dois temas.
2. **Foco visível** no teclado em todo elemento interativo.
3. `prefers-reduced-motion`: transições vão a 0ms (já no `tokens.css`).
   Nenhuma animação essencial para entender o conteúdo.
4. Cor **nunca** é o único sinal: IUCN e tipo sempre trazem texto.
5. Alvos de toque ≥ 44×44px.
6. HTML semântico: `<header> <nav> <main> <article> <footer>`, uma `<h1>` por
   página, hierarquia de títulos correta. Imagem sempre com `alt`.
7. Tamanho de fonte em `rem` — respeita o zoom e o tamanho do sistema do leitor.

---

## 7. O que NÃO fazer

- Degradê roxo, ou qualquer degradê decorativo.
- Todos os cartões iguais numa grade uniforme.
- Excesso de emoji.
- Branco puro de fundo no tema claro / preto puro no escuro.
- Remover outline de foco.
- Fontes que exijam etapa de build.
- Cor como único indicador de estado.

---

## 8. Arquivos deste pacote

- `design/guia.md` — este guia (o porquê).
- `design/tokens.css` — variáveis CSS, fonte da verdade (o quê).
- `design/prototipo.html` — demonstração: página inicial + uma ficha de cada
  tipo, com alternância de tema e responsivo. Conteúdo fictício.
