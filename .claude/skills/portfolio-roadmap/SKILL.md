---
name: portfolio-roadmap
description: Monta, junto com a pessoa e em rodadas curtas de perguntas, o portfólio bilíngue dela (Astro, com Home, Carreira, Estudos e Lab), o roadmap de estudos dela (fases de fundamentos, projetos encadeados, referências verificadas), ou os dois, neste template. Use quando a pessoa chamar /portfolio-roadmap ou pedir algo como "monta meu portfólio", "cria meu roadmap de estudos", "quero um roadmap de frontend / IA / backend / DevOps / dados", "troca o exemplo pelos meus dados" ou "adiciona uma fase ao meu roadmap" dentro deste repositório.
---

# Portfólio e roadmap de estudos

Este repositório é um site em Astro que já funciona com dados de uma pessoa fictícia (Alex Exemplo, dev frontend). Seu trabalho é trocar o exemplo pela pessoa real: o portfólio dela, o roadmap dela, ou os dois. Você pergunta, propõe, ela decide, e vocês constroem juntos.

## Mapa do repositório

| Arquivo | O que é |
| --- | --- |
| `src/site.config.ts` | Modo do site (`both`, `portfolio`, `roadmap`), nome, e-mail, links, fuso, tema padrão |
| `src/i18n/content.ts` | Todo o texto do site em EN e PT (o `pt` tem o tipo de `en`: chave faltando é erro) |
| `src/styles/global.css` | Tokens de cor, tipo, espaço e movimento, e o comentário da direção de arte |
| `src/components/HomePage.astro`, `CareerPage.astro`, `LabPage.astro`, `Header.astro`, `Footer.astro`, `Contact.astro` | O portfólio |
| `src/assets/photo.jpg`, `public/og.jpg`, `public/favicon.svg` | Foto, imagem de compartilhamento, ícone |
| `src/data/studies.ts` | O roadmap: fases → módulos → tópicos, projetos, certificações, habilidades, progresso |
| `src/data/study-refs.ts` | Uma referência por tópico |
| `src/components/StudiesPage.astro`, `TrailHero.astro`, `ArchDiagram.astro`, `src/lib/trail.ts` | A página de Estudos (não precisa mexer para trocar o roadmap) |
| `scripts/validate-roadmap.mts` | O validador (`npm run validate`, `npm run check-refs`, `npm run lock-ids`) |
| `src/admin/admin.astro`, `supabase/` | Opcional: admin local para marcar progresso, salvo no Supabase |
| `examples/frontend/` | Cópia do roadmap de exemplo, para consultar o formato |

Leia sob demanda, não tudo de uma vez:
- `references/data-model.md`: o modelo do roadmap campo a campo e as regras. **Leia antes de escrever qualquer coisa em `studies.ts`.**
- `references/tracks.md`: esqueletos de trilha (IA, backend, frontend, DevOps/SRE, plataforma, MLOps, dados) e como combinar.
- `references/refs-and-market.md`: como escolher e verificar referências, e como pesquisar vagas com fonte.
- `references/portfolio.md`: CV, foto, idiomas, direção de arte e o que mexer em cada arquivo.
- `references/supabase.md`: o admin local e o progresso salvo (opcional).

## Regras que valem o tempo todo

1. **Rodadas curtas.** No máximo 3 perguntas por vez. Pergunte, pare, espere. Pergunta de escolha (2 a 4 opções): se a sua ferramenta tiver perguntas com opções clicáveis, use-as; se não tiver, numere as opções no texto e aceite o número como resposta. Pergunta aberta (CV, referências, objetivo) vai em texto.
2. **Reaja antes de seguir.** Uma frase sobre o que a resposta muda ("então o foco é vaga júnior, não freela: a Home precisa abrir com stack e projetos").
3. **Não pergunte o que já foi dito.** Se a pessoa já deu respostas no pedido (ou num arquivo de respostas), use-as e pergunte só o que falta. Se ela disser "decide você", decida, diga o que decidiu e siga.
4. **O conteúdo da pessoa é sagrado.** Texto do CV entra literalmente: não melhore, não encurte, não arredonde número. Nunca invente cargo, resultado, métrica, certificação ou depoimento. Se faltar, pergunte ou deixe a seção de fora. Placeholder só se for visivelmente marcado ("foto pendente").
5. **Sem datas na página.** O prazo serve para dimensionar o plano, não aparece no site.
6. **Ids são para sempre.** Os ids de tópicos (`f-css.2`), projetos e entregáveis são as chaves do progresso salvo. Depois que existir `roadmap.lock.json` ou progresso no Supabase: só acrescente no fim (novo tópico no fim do módulo, novo entregável antes do `publish`), nunca renomeie, remova ou reordene. Para tirar algo do caminho, marque `optional: true`.
7. **Toda referência é verificada** com `npm run check-refs` (HTTP 200) antes de ficar.
8. **Afirmação sobre mercado de trabalho só com fonte**, data da busca e ressalvas (amostra, local, senioridade). Sem fonte, não afirme.
9. **Nada sai do computador sem pedir.** Não faça commit, push, deploy, nem crie repositório ou projeto no Supabase/Vercel sem a pessoa dizer sim. Nunca use, peça ou grave a chave `service_role`.
10. **Dados pessoais ficam nos arquivos do site**, nunca em URL de busca, query string ou serviço de terceiros.

## Passo 0: entender o estado

Antes de perguntar qualquer coisa, olhe:
- `src/site.config.ts` ainda diz `Alex Exemplo`? Então é a primeira vez: tudo pode ser trocado.
- Existe `roadmap.lock.json`, ou `.env` com Supabase? Então já há progresso salvo: o roadmap está em **modo de edição** e a regra 6 manda.
- Rode `npm run validate` para saber de onde está partindo.

## Passo 1: o que a pessoa quer

Primeira pergunta, sozinha: **só portfólio, só roadmap, ou os dois?** Grave em `site.mode` (`portfolio`, `roadmap` ou `both`).

Na mesma rodada, se fizer sentido: qual o objetivo agora (vaga nova, transição de área, freelas, só organizar os estudos) e para quem é o site (recrutador, cliente, a própria pessoa). Isso orienta tudo o que vem depois.

Depois siga o fluxo A, o B, ou os dois (nessa ordem quando forem os dois: o portfólio define o visual, o roadmap herda os tokens).

---

## Fluxo A: o portfólio

Detalhes em `references/portfolio.md`. Se a skill `sites-incriveis` estiver disponível na sua ferramenta, siga também o processo dela para a parte visual; o que está abaixo é o mesmo espírito, resumido.

**Portão:** não escreva código de interface antes de ter (a) o inventário de conteúdo confirmado, (b) o briefing confirmado e (c) uma direção de arte escolhida.

**A1. Material.** Peça, em uma rodada:
- o CV (PDF ou DOCX; caminho do arquivo) e, se existir, a versão no outro idioma;
- a foto (caminho do arquivo; retrato, de preferência vertical);
- os idiomas do site: o padrão é EN na raiz e PT-BR em `/pt/`. Outro par de idiomas dá trabalho manual (veja `references/portfolio.md`): avise antes de prometer.

Pergunte também e-mail público, links (LinkedIn, GitHub, outros) e cidade. Se a pessoa não quiser o e-mail no site, `site.email = ''`.

**A2. Inventário.** Leia o CV (como abrir PDF e DOCX: veja `references/portfolio.md`). Monte e mostre o inventário: resumo, cargos (título, empresa, período, conquistas), formação, certificações, idiomas, habilidades, resultados com número. Pergunte o que entra, o que sai, e se existe texto que ela quer reescrever (quem reescreve é ela, você sugere).

**A3. Briefing visual**, em rodadas de até 3 perguntas:
- referências: 2 ou 3 sites que ela acha bonitos (link), ou o que ela não quer parecer;
- **paleta de cores**: cores que ela gosta ou que são "dela"; uma cor de acento;
- **estilo do design**: sóbrio, editorial, brutalista, minimalista de luxo, técnico/futurista, ou outro, com exemplo concreto;
- **tema claro ou escuro**: qual é o padrão e se terá o botão de alternar;
- movimento: discreto, presente ou protagonista;
- teto de ousadia: o recrutador precisa reconhecer o formato, ou pode ser algo que ele nunca viu?

**A4. Briefing consolidado.** Devolva em poucas linhas (objetivo, público, ação principal, paleta, estilo, tema, movimento, ousadia, idiomas, o que falta) e peça confirmação.

**A5. Direções.** Proponha 2 ou 3 direções de arte com nome, cada uma em ~4 linhas: conceito, tipografia, paleta, movimento e o "momento" que faz a pessoa parar. Diferentes de verdade entre si. Diga qual recomenda e por quê. A pessoa escolhe ou mistura.

**A6. Construir.** Mantenha o esqueleto (Home, Carreira, Estudos, Lab; rotas EN e `/pt/`), troque forma e conteúdo:
- `src/site.config.ts`: nome, e-mail, links, fuso, tema padrão, `themeToggle`, `themeColor` igual ao `--bg` de cada tema.
- `src/i18n/content.ts`: textos do CV, literais. Se o CV só existe num idioma, traduza fielmente o outro e diga que a tradução precisa de revisão dela. `timeline` com o mês de início e fim de cada cargo.
- Foto em `src/assets/photo.jpg`; `public/og.jpg` 1200×630; `public/favicon.svg` com as iniciais e as cores dela.
- `src/styles/global.css`: tokens da direção escolhida e o comentário do topo explicando o sistema.
- Componentes do portfólio: reescreva a estrutura visual o quanto a direção pedir. A página de Estudos é uma página de trabalho: ela herda os tokens, não ganha efeitos.
- Se `site.mode` for `roadmap`, pule este fluxo inteiro (só nome, links e tema no `site.config.ts`).

**A7. Conferir.** `npm run build` tem que passar. Abra com `npm run dev` e olhe as quatro páginas nos dois idiomas, nos dois temas e no celular (largura 375). Contraste AA no texto, foco visível no teclado, `alt` na foto, `prefers-reduced-motion` desligando a animação.

Entregue curto: nome da direção, as 3 decisões mais ousadas, o que ficou pendente e duas alavancas de ajuste.

---

## Fluxo B: o roadmap

Leia `references/data-model.md` antes de começar e `references/tracks.md` quando for montar as fases.

**B1. Trilha.** Ofereça as trilhas (pode escolher mais de uma): IA aplicada, backend, frontend, DevOps/SRE, plataforma, MLOps, dados, ou uma combinação. Depois deixe a pessoa destrinchar: dentro da trilha, o que interessa mais e o que ela quer evitar (ex.: frontend → "design system e acessibilidade, nada de mobile nativo"). Pergunte o cargo ou vaga que ela mira, se houver.

**B2. Ponto de partida e ritmo**, numa rodada:
- nível atual em cada área da trilha (0 a 5; vira o `start` das habilidades);
- horas por semana e prazo (para dimensionar; não vão para a página);
- certificações que ela quer (ficam em `certs`, fora do caminho; ela decide quando tirar). Confira na página oficial o nome, o código e **os pré-requisitos**: há exames que exigem anos de experiência e não servem para quem está começando.

Dimensione: horas × semanas = orçamento. Conte de 2 a 4 h por tópico e de 15 a 40 h por projeto. Se não couber, corte escopo (menos módulos, marque aprofundamentos como `optional`) e diga isso, em vez de espremer.

**B3. Vagas (só se a pessoa quiser).** Pergunte se ela quer que você busque vagas reais para justificar as escolhas. Se sim, siga `references/refs-and-market.md`: fontes com link, data, contagem, ressalvas, num arquivo `docs/roadmap-<trilha>.md`. Afirmações na página (`goal` das fases, por exemplo) só com o que a pesquisa sustenta.

**B4. Esqueleto.** Proponha as fases e os módulos só com título e uma linha cada, mais a conta de horas. Fase 0 é a base; a especialização vem por último; cada fase guarda **ideias e leituras** (os fundamentos), a prática fica nos projetos. Ajuste até ela aprovar.

**B5. Tópicos.** De 3 a 6 tópicos por módulo, na ordem em que se estuda. Mostre por fase e ajuste.

**B6. Projetos encadeados.** Um ou dois por fase, cada um logo depois dos módulos que usa e construindo sobre o anterior, até formarem um sistema só. Para cada projeto: a dor (uma situação comum, nunca algo sobre um empregador real), a entrega, a métrica com o antes (`baseline`) e o depois, o que se aprende, o diagrama, a stack (só ferramentas já estudadas até ali), o custo (`free`, `small`, `paid`) e o caminho gratuito, e os entregáveis (o primeiro é `baseline`, o último é `publish`). Mostre um quadro resumo (projeto, fase, dor, entrega, custo) e ajuste antes de escrever os detalhes.

**B7. Escrever.** Em `src/data/studies.ts`, troque só os quatro arrays de dados (`roadmap`, `certs`, `projects`, `skills`) e mantenha tipos, helpers (`t`, `same`, `m`, `nd`, `ed`, `dv`), `progress` e as funções do fim do arquivo. Siga o modelo à risca. Rode `npm run validate` a cada fase escrita, não só no fim: o erro aparece perto de onde nasceu. Preencha `skills` (com `start` de B2 e um `target` realista), `certs` e, em `content.ts`, os textos de `studies` (`title`, `track`, `lede`, `thesis`). O `sre` de cada fase é o "hábito da fase": uma regra prática curta.

**B8. Referências.** Uma por tópico em `src/data/study-refs.ts` (docs oficiais primeiro, depois artigo, depois vídeo). Rode `npm run check-refs` e troque toda URL que não responder 200.

**B9. Validar.** `npm run validate` até passar sem erro (avisos: leia e decida). Depois `npm run build`. Quando a pessoa aprovar o roadmap e for começar a marcar progresso, rode `npm run lock-ids` (e explique: a partir dali, só acrescentar).

**Modo de edição** (já existe progresso): mostre o que muda e garanta que nenhum id antigo some ou muda de sentido; `npm run validate` compara com `roadmap.lock.json`.

---

## Opcional: marcar progresso com o Supabase

Ofereça no fim, sem empurrar: dá para marcar tópicos e entregáveis num admin que só existe no `npm run dev`, salvo num Supabase gratuito e lido no build. Se a pessoa quiser, siga `references/supabase.md` passo a passo: ela cria a conta e o projeto, você explica e prepara os arquivos. Se não quiser, o site funciona com o progresso vazio.

## Fechamento

Termine com:
- o que foi criado ou trocado (arquivos);
- o que ficou pendente (fotos, textos a confirmar, traduções a revisar);
- como rodar (`npm run dev`), validar (`npm run validate`) e publicar (README, seção Vercel);
- a pergunta sobre commit: só faça se ela disser sim.
