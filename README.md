# Seu portfólio e seu roadmap de estudos, com Claude Code, Cursor ou GitHub Copilot

Um template de site pessoal em [Astro](https://astro.build) com uma **skill** (no formato aberto [Agent Skills](https://agentskills.io)) que monta, conversando com você, o seu **portfólio**, o seu **roadmap de estudos**, ou **os dois**.

- **Portfólio bilíngue** (inglês na raiz, português em `/pt/`) com Home, Carreira, Estudos e Lab. A skill lê o seu CV, pede a sua foto, pergunta paleta de cores, estilo e tema claro ou escuro, propõe direções de arte e constrói o site com o seu conteúdo, sem inventar nada.
- **Roadmap de estudos** no estilo [roadmap.sh](https://roadmap.sh): fases de fundamentos, projetos práticos encadeados (cada um parte de uma dor real, mede o antes e o depois e termina em algo público), uma referência verificada por tópico, certificações à parte e um bonequinho que anda na trilha conforme você avança. Trilhas de partida: IA, backend, frontend, DevOps/SRE, plataforma, MLOps, dados, ou uma combinação.
- **Opcional:** um admin local para marcar o progresso, salvo num banco Supabase gratuito.

O repositório já vem com uma pessoa fictícia (Alex Exemplo, dev frontend) para você ver tudo funcionando antes de trocar pelos seus dados.

A skill fica em `.claude/skills/`, pasta que o Claude Code, o [Cursor](https://cursor.com/docs/skills) e o [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) leem, segundo a documentação de cada um. **Foi testada só com o Claude**; no Cursor e no Copilot a compatibilidade ainda não foi testada na prática.

## Passo a passo

### 1. O que você precisa

- [Node.js](https://nodejs.org) 22.23.4 ou mais novo (o Astro exige; a versão LTS atual serve) e [Git](https://git-scm.com).
- Uma destas ferramentas: [Claude Code](https://claude.com/claude-code), [Cursor](https://cursor.com) ou [GitHub Copilot](https://github.com/features/copilot).

### 2. Clonar e instalar

```bash
git clone https://github.com/<usuario>/<repositorio>.git meu-site
cd meu-site
npm install
```

### 3. Ver o exemplo rodando (opcional)

```bash
npm run dev
```

Abra http://localhost:4321 (e http://localhost:4321/studies/ para o roadmap).

### 4. Abrir o projeto na sua ferramenta e chamar a skill

**Claude Code:** dentro da pasta do projeto, abra o Claude Code (`claude` no terminal, ou abra a pasta no app) e digite:

```text
/portfolio-roadmap
```

**Cursor:** abra a pasta do projeto, vá ao chat do Agent, digite `/` e escolha `portfolio-roadmap`.

**GitHub Copilot:** abra a pasta do projeto, use o modo agente (no editor ou no Copilot CLI) e escreva:

```text
Use a skill /portfolio-roadmap.
```

O suporte a skills depende da versão do editor e da extensão. Se a skill não aparecer, peça assim mesmo: o arquivo `AGENTS.md` na raiz manda o agente ler a skill. Você também pode apontar o arquivo: "siga `.claude/skills/portfolio-roadmap/SKILL.md`".

Nas três ferramentas, também funciona pedir com as suas palavras: "monta meu portfólio", "quero um roadmap de backend".

### 5. Responder as perguntas

A skill pergunta pouco de cada vez (no máximo três perguntas por rodada) e mostra o que entendeu antes de seguir:

1. **Só portfólio, só roadmap, ou os dois?**
2. **Portfólio:** o caminho do seu CV (PDF ou DOCX) e da sua foto, os idiomas, seus links, e depois o visual: referências de sites que você acha bonitos, paleta, estilo, tema claro ou escuro, quanto movimento. Ela fecha um briefing, propõe duas ou três direções de arte com nome e só então constrói. O texto do CV entra como está: nada é inventado.
3. **Roadmap:** a trilha e o que você quer dentro dela, seu nível atual em cada área, quantas horas por semana e em quanto tempo (isso só dimensiona o plano: a página não mostra datas) e as certificações que você quer. Se você quiser, ela busca vagas reais para justificar as escolhas, sempre com link e data. Depois propõe as fases, os tópicos e os projetos para você ajustar.

Se você já sabe as respostas, pode mandar tudo de uma vez no primeiro pedido: a skill usa o que você deu e só pergunta o que falta.

### 6. Rodar e conferir

```bash
npm run dev          # o site em http://localhost:4321
npm run validate     # confere as regras do roadmap (também roda antes de todo build)
npm run check-refs   # confere se cada link de referência responde
npm run build        # gera o site em dist/
```

### 7. Publicar na Vercel

1. Coloque o projeto num repositório **seu** no GitHub. Depois do `git clone`, o `origin` ainda aponta para este template, então escolha um caminho:
   - crie um repositório vazio no GitHub e aponte o projeto para ele:
     ```bash
     git remote set-url origin https://github.com/<voce>/<seu-repositorio>.git
     git add -A
     git commit -m "Meu portfólio"
     git push -u origin main
     ```
   - ou, antes de clonar, use o botão **Use this template** na página deste repositório no GitHub e clone a cópia que ele cria na sua conta.
2. Em [vercel.com](https://vercel.com), entre com o GitHub e clique em **Add New → Project**, escolhendo o repositório. A Vercel reconhece o Astro sozinha (build `npm run build`, saída `dist`).
3. Opcional: em **Settings → Environment Variables**, crie `SITE_URL` com o endereço final (ex.: `https://seu-nome.vercel.app`) para os links canônicos e a imagem de compartilhamento usarem a URL completa.
4. Cada `git push` publica de novo.

### 8. Marcar o progresso com o Supabase (opcional)

Sem isso, a página de Estudos mostra o plano com o progresso zerado, e está tudo certo. Com isso, você marca tópicos, entregáveis, certificações, habilidades e horas num admin em http://localhost:4321/admin, que só existe quando você roda `npm run dev` (ele nunca vai para o site publicado). O site lê o progresso a cada publicação.

Em resumo (a skill guia passo a passo; detalhes em `.claude/skills/portfolio-roadmap/references/supabase.md`):

1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. No **SQL Editor**, rode os dois arquivos de `supabase/migrations/`, em ordem.
3. Em **Authentication**, crie o seu usuário, desligue novos cadastros e adicione `http://localhost:4321/admin` nas Redirect URLs.
4. Registre-se como dono (troque o e-mail):
   ```sql
   insert into private.site_owner (user_id)
   select id from auth.users where email = 'seu-email@exemplo.com';
   ```
5. Copie `.env.example` para `.env` e preencha a URL do projeto e a chave **anon / publishable**.
6. Na Vercel, crie `SUPABASE_URL` e `SUPABASE_ANON_KEY` com os mesmos valores.
7. Antes de marcar o primeiro progresso, rode `npm run lock-ids`.

**Nunca** use a chave `service_role` neste projeto, nem no `.env` nem na Vercel. Quem protege a escrita são as regras do banco (RLS): só o usuário dono consegue gravar.

## O que é opcional e o que custa dinheiro

| Item | Precisa? | Custo |
| --- | --- | --- |
| Este template e a skill | sim | grátis |
| Node.js, Git, Astro e as bibliotecas | sim | grátis |
| Claude Code, Cursor **ou** GitHub Copilot | sim, uma delas, para usar a skill | cada uma tem os seus planos. O Claude Code precisa de um plano pago do Claude ou de créditos na API da Anthropic ([planos](https://claude.com/pricing)). Para as outras, veja os planos atuais do [Cursor](https://cursor.com/pricing) e do [GitHub Copilot](https://github.com/features/copilot/plans) |
| GitHub | para publicar | grátis |
| Vercel | para publicar | grátis no plano Hobby, pensado para projetos pessoais (veja as regras de uso no site da Vercel) |
| Domínio próprio (`seunome.com`) | não | pago, por ano, no registrador que você escolher; sem ele o site fica em `seu-projeto.vercel.app` |
| Supabase (progresso) | não | grátis no plano Free. Projetos gratuitos parados por 1 semana são pausados (dá para reativar no painel) e o limite é de 2 projetos ativos |
| Projetos do roadmap | não | cada projeto mostra o custo: **Gratuito**, **Custo pequeno** (centavos a poucos dólares de uso de API) ou **Pago** (recurso de verdade na nuvem), e sempre um **caminho gratuito** ou o mais barato possível |
| Certificações | não | as provas costumam ser pagas; elas ficam fora do caminho de estudos e você decide se e quando fazer |

## As regras do roadmap

O validador (`npm run validate`) roda antes de todo build e confere que:

- nenhum projeto usa algo que só é estudado depois dele;
- todo módulo principal é usado por algum projeto;
- todo projeto começa medindo o antes (`baseline`) e termina em algo público (`publish`);
- os diagramas cabem numa grade 4×4, com 4 a 9 nós e setas só para a direita ou dentro da coluna;
- todo texto existe nos dois idiomas;
- todo tópico tem exatamente uma referência.

Os ids de tópicos e entregáveis são as chaves do progresso salvo. Depois de `npm run lock-ids`, o validador barra qualquer mudança que apagaria ou trocaria o sentido de um id: para crescer o roadmap, acrescente no fim.

## Onde fica cada coisa

| Arquivo | O que é |
| --- | --- |
| `.claude/skills/portfolio-roadmap/` | A skill e as referências dela |
| `AGENTS.md` | Aponta a skill para ferramentas ou versões que não a carregam sozinhas |
| `src/site.config.ts` | Modo do site (portfólio, roadmap ou os dois), nome, contato, tema |
| `src/i18n/content.ts` | Todos os textos, em inglês e português |
| `src/data/studies.ts` | O roadmap |
| `src/data/study-refs.ts` | Uma referência por tópico |
| `src/styles/global.css` | Cores, tipografia, espaçamento e movimento |
| `scripts/validate-roadmap.mts` | O validador |
| `scripts/prepare-images.mjs` | Gera a foto, a imagem de compartilhamento e o ícone a partir da sua foto |
| `supabase/migrations/` | As tabelas do progresso (opcional) |
| `examples/frontend/` | O roadmap de exemplo e o registro do teste da skill |

---

## In English, briefly

An Astro personal-site template plus an **agent skill** that interviews you and builds your **bilingual portfolio** (EN at `/`, PT-BR at `/pt/`), your **study roadmap** (roadmap.sh-style phases, chained hands-on projects with a measured baseline and a public deliverable, one verified reference per topic), or both.

1. `git clone …`, `cd`, `npm install`
2. Open the folder in your tool and call the skill: type `/portfolio-roadmap` in Claude Code; in Cursor, type `/` in the Agent chat and pick it; in GitHub Copilot agent mode or CLI, put `/portfolio-roadmap` in your prompt (support depends on the version; `AGENTS.md` is the fallback)
3. Answer the questions (short rounds; it never invents CV content)
4. `npm run dev` to preview, `npm run validate` to check the roadmap rules, `npm run build`
5. Deploy on Vercel (free Hobby plan). Optional: track progress in a free Supabase project through a local-only admin (`/admin` under `npm run dev`). Never use the `service_role` key.

Per their docs, all three tools read `.claude/skills/`; it has only been tested with Claude so far. Each tool has its own plans (Claude Code requires a paid Claude plan or Anthropic API credits); everything else can stay free.
