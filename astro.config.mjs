import { defineConfig } from "astro/config";

// ===========================================================================
// CAMINHO BASE DO GITHUB PAGES — leia isto antes de publicar.
// ---------------------------------------------------------------------------
// Rodando localmente, o site vive na raiz ("/"), que é o default abaixo.
//
// No GitHub Pages de PROJETO a URL fica em:
//     https://USUARIO.github.io/NOME-DO-REPOSITORIO/
// Nesse caso o `base` precisa ser "/NOME-DO-REPOSITORIO/".
//
// Como o nome do repositório AINDA NÃO foi definido, deixamos configurável:
//   - Default local: base "/" e site "http://localhost".
//   - Para publicar: defina as variáveis de ambiente abaixo (na etapa de
//     automação / GitHub Actions). Nada de código precisa mudar.
//
//       SITE_BASE=/nome-do-repositorio/
//       SITE_URL=https://usuario.github.io
//
//   Em GitHub Pages de USUÁRIO/ORG (usuario.github.io) o base fica "/".
//
// Se preferir fixar no código em vez de usar env, troque os dois valores
// `??` logo abaixo. É o único lugar a mexer.
// ===========================================================================

const SITE_BASE = process.env.SITE_BASE ?? "/";
const SITE_URL = process.env.SITE_URL ?? "http://localhost:4321";

export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  // Content Layer API (glob loader lendo de conteudo/). Experimental nesta
  // versão do Astro; estável a partir do Astro 5.
  experimental: {
    contentLayer: true,
  },
});
