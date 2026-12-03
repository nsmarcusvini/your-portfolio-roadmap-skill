# O portfólio

## Ler o CV

- **PDF:** leia o arquivo direto, se a sua ferramenta abrir PDF. Se não abrir, use um extrator de texto que já esteja instalado (por exemplo `pdftotext`); se não houver, peça a versão em DOCX ou que a pessoa cole o texto do CV na conversa. Nunca monte o inventário a partir de um arquivo que você não conseguiu ler.
- **DOCX:** um `.docx` é um zip. Extraia o texto sem instalar nada:
  - Windows (PowerShell):
    ```powershell
    Copy-Item "C:\caminho\cv.docx" "$env:TEMP\cv.zip"; Expand-Archive "$env:TEMP\cv.zip" "$env:TEMP\cv-docx" -Force
    ```
    e leia `$env:TEMP\cv-docx\word\document.xml` (o texto está nas tags `<w:t>`).
  - macOS / Linux: `unzip -p cv.docx word/document.xml | sed -e 's/<\/w:p>/\n/g; s/<[^>]*>//g'`
  - Se ficar ilegível, peça um PDF exportado do Word ou o texto colado na conversa.
- Se existir CV nos dois idiomas, cada idioma do site copia o seu. Se só existir em um, traduza o outro com fidelidade (sem enfeitar) e avise que a tradução precisa da revisão da pessoa.
- Não invente nada que não está no CV. Resultado sem número fica sem número.

## Onde cada coisa entra em `src/i18n/content.ts`

| Do CV | Campo |
| --- | --- |
| Nome | `name: ['Primeiro', 'Sobrenome']` (e `site.name` em `site.config.ts`) |
| Cargo atual / título | `role`, e o foco em `focus` |
| Cidade | `location` |
| Uma ou duas frases do resumo | `intro` (Home) |
| Resumo completo | `summary` (Carreira) |
| Resultados com número | `results.items` (`value`, `label`, `source` = empresa) |
| Cargos | `roles[]` (`id`, `title`, `company`, `note?`, `org`, `period`, `summary?`, `updates[]`) e `timeline[]` com o mesmo `id` e os meses `YYYY-MM` |
| Formação | `education[]` |
| Habilidades técnicas | `stack.groups[]` |
| Certificações já obtidas | `credentials.items` (as que ela ainda vai tirar vão no roadmap, em `certs`) |
| Idiomas falados | `credentials.languages` |
| Títulos de página | `meta.*` |

E em `src/site.config.ts`: `name`, `email`, `links`, `followLink`, `timeZone`, `theme`, `themeToggle`, `themeColor`.

## Idiomas do site

O template é EN (na raiz `/`) + PT-BR (em `/pt/`). Os textos ficam lado a lado em `content.ts` e nos `t(en, pt)` do roadmap.

- **EN + PT-BR:** é o padrão, nada a fazer.
- **Outro par** (ex.: PT + ES) ou **PT na raiz:** é trabalho manual e toca vários arquivos: o tipo `Lang` e `routes` em `content.ts`, as pastas em `src/pages/`, o seletor de idioma em `Header.astro`, o `hreflang` em `Base.astro`, as chaves `en`/`pt` de todo `t()` em `studies.ts` e o `LANGS` do validador. Avise a pessoa do tamanho antes e só faça se ela confirmar.
- **Um idioma só:** dá para esconder o seletor de idioma no `Header.astro`, mas o modelo continua pedindo os dois textos. Sugira manter os dois.

## Imagens

Com o caminho da foto em mãos:

```bash
node scripts/prepare-images.mjs --photo "<arquivo>" --name "<Nome>" --role "<Cargo>" --bg "<--bg>" --ink "<--ink>" --accent "<--accent>"
```

Gera `src/assets/photo.jpg`, `public/og.jpg` (1200×630) e `public/favicon.svg`. Escreva um `photoAlt` que descreva a foto de verdade, nos dois idiomas. Sem foto: deixe o placeholder marcado e liste como pendente.

## Direção de arte

O processo é o da skill `sites-incriveis` (use-a se estiver instalada), resumido:

**Antes do código:** inventário confirmado, briefing confirmado, direção escolhida. A entrevista é metade do trabalho.

**Direções:** 2 ou 3, com nome, diferentes de verdade, cada uma com conceito, tipografia, paleta, movimento e o "momento" de cada página. Recomende uma.

**A régua:**
- Tipografia é a maior parte do resultado. No máximo 2 famílias: uma com personalidade no título, uma neutra e ótima no corpo. Escala com contraste forte usando `clamp()`. Título grande com `letter-spacing` negativo e `line-height` curto; corpo com 1.5 a 1.7 e 60 a 75 caracteres por linha.
- Espaço generoso entre seções. Um elemento sozinho vale mais que seis empilhados.
- Grid com intenção: assimetria, alinhamentos deslocados. Três cards iguais lado a lado é o layout que ninguém lembra.
- Paleta com temperatura: off-white e off-black, um acento usado com parcimônia, uma cor de apoio. Nada de degradê roxo-azul genérico, salvo pedido.
- Movimento com curva própria (`cubic-bezier(0.16, 1, 0.3, 1)` e parentes), revelações com `IntersectionObserver`, `transform` e `opacity` apenas. `prefers-reduced-motion: reduce` desliga tudo.
- Escolha 3 ou 4 detalhes (grão sutil, linhas finas, sublinhado que cresce, número de seção em mono) e execute bem.

**Inegociáveis:** contraste AA, mobile de verdade (não desktop espremido), foco visível, HTML semântico, `alt` em tudo, sem layout shift, fonte com fallback, tokens em `:root`, e com tema claro/escuro o `background` explícito no `body` e o `themeColor` igual ao `--bg`.

**Anti-padrões (refaça se aparecer):** hero centralizado com dois botões pill, três cards com ícone, degradê roxo-azul, sombra cinza padrão, emoji como ícone, borda arredondada em tudo, carrossel automático, animação em todo elemento.

## O que mexer

- `src/styles/global.css`: tokens (`--bg`, `--surface`, `--ink`, `--ink-2`, `--line`, `--accent`, fontes, escala `--step-*`, `--ease`) para o tema claro em `:root` e o escuro em `:root[data-theme='dark']`, e o comentário do topo explicando a direção.
- Fontes: instale com `npm install @fontsource-variable/<fonte>` e importe em `src/layouts/Base.astro` (e no `src/admin/admin.astro`). Não use fonte de CDN de terceiros.
- `HomePage.astro`, `CareerPage.astro`, `LabPage.astro`, `Header.astro`, `Footer.astro`, `Contact.astro`: estrutura e estilo de cada página. Pode reescrever o markup; mantenha os dados vindo de `content.ts` e `site.config.ts`.
- `StudiesPage.astro`: só tokens. É uma página de trabalho; funcionalidade antes de efeito.
- Lab: se a pessoa não tem nada para mostrar ainda, mantenha o "em breve" com textos dela, ou tire a página do menu em `Header.astro`.

## Conferir

`npm run build`, depois `npm run dev` e olhe `/`, `/career/`, `/studies/`, `/lab/` e as versões `/pt/`, nos dois temas e com largura de 375 px. Se você tiver como controlar um navegador, use-o para tirar prints e conferir contraste e foco. Se não tiver, calcule o contraste a partir das cores do `global.css`, confira o foco no CSS e peça à pessoa que abra as páginas e mande prints.
