# Seu portfólio e seu roadmap de estudos

Um template de site pessoal em [Astro](https://astro.build) com uma skill que monta, conversando com você, o seu **portfólio**, o seu **roadmap de estudos**, ou **os dois**.

- **Portfólio** em inglês e português (Home, Carreira, Estudos e Lab), feito a partir do seu CV, com o visual que você escolher.
- **Roadmap de estudos** no estilo [roadmap.sh](https://roadmap.sh): fases, projetos práticos encadeados e uma referência por tópico.

Funciona com Claude Code, [Cursor](https://cursor.com/docs/skills) ou [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills): os três leem a pasta `.claude/skills/`, segundo a documentação de cada um. **Testado só com o Claude.**

> Só os **5 passos** abaixo são necessários. Tudo o que está marcado como **(opcional)** pode ser ignorado.

## Começar

### 1. Instale

- [Node.js](https://nodejs.org) 22.23.4 ou mais novo
- [Git](https://git-scm.com)
- Uma destas ferramentas: [Claude Code](https://claude.com/claude-code), [Cursor](https://cursor.com) ou [GitHub Copilot](https://github.com/features/copilot)

### 2. Baixe o projeto

```bash
git clone https://github.com/nsmarcusvini/your-portfolio-roadmap-skill.git meu-site
cd meu-site
npm install
```

### 3. Chame a skill

Abra a pasta `meu-site` na sua ferramenta.

| Ferramenta | O que fazer |
| --- | --- |
| Claude Code | digite `/portfolio-roadmap` |
| Cursor | no chat do Agent, digite `/` e escolha `portfolio-roadmap` |
| GitHub Copilot | no modo agente ou no Copilot CLI, escreva `Use a skill /portfolio-roadmap` |

A skill não apareceu? Escreva: `siga .claude/skills/portfolio-roadmap/SKILL.md`. No Copilot, o suporte a skills depende da versão.

### 4. Responda as perguntas

São no máximo três por vez. A primeira é: **só portfólio, só roadmap, ou os dois?**

| Se você escolher | Tenha em mãos | Pode pular **(opcional)** |
| --- | --- | --- |
| Portfólio | seu CV (PDF ou DOCX) e seus links | foto (fica marcada como pendente), e-mail no site, sites de referência |
| Roadmap | a área que quer estudar, seu nível, horas por semana e prazo | certificações, busca de vagas reais |

Nas escolhas de visual você pode responder "decide você". O texto do seu CV entra como está: nada é inventado.

### 5. Veja o resultado

```bash
npm run dev
```

Abra http://localhost:4321. Para conferir se está tudo certo para publicar:

```bash
npm run build
```

Pronto. O site está no seu computador.

---

## Publicar na internet (opcional)

1. Crie um repositório **vazio** no seu GitHub. Pode ser privado.
2. Envie o projeto para ele (depois do `git clone`, o `origin` ainda aponta para este template):
   ```bash
   git remote set-url origin https://github.com/<voce>/<seu-repositorio>.git
   git add -A
   git commit -m "Meu portfólio"
   git push -u origin main
   ```
3. Na [Vercel](https://vercel.com), entre com o GitHub, clique em **Add New → Project** e escolha o repositório. Não precisa configurar nada. Cada `git push` publica de novo.

## Extras (todos opcionais)

| Extra | Quando vale a pena | Como |
| --- | --- | --- |
| Ver o exemplo antes | quer conhecer o site antes de responder qualquer coisa | `npm run dev` logo depois do passo 2 (o exemplo é de uma pessoa fictícia, Alex Exemplo) |
| Conferir os links do roadmap | de tempos em tempos, porque links quebram | `npm run check-refs` |
| Conferir só o roadmap | editou o roadmap à mão (o `npm run build` já faz isso) | `npm run validate` |
| Endereço completo no compartilhamento | já publicou e quer links e imagem de prévia corretos | na Vercel, crie a variável `SITE_URL` com o endereço do site |
| Domínio próprio | quer `seunome.com` | compre num registrador e adicione na Vercel |
| Marcar progresso | quer registrar o que já estudou | veja abaixo |

### Marcar progresso com o Supabase (opcional)

Sem isso o site funciona normalmente, só com o progresso zerado. Com isso, você marca tópicos e projetos num admin em `/admin`, que existe apenas no `npm run dev`, salvo num banco [Supabase](https://supabase.com).

Peça à skill "quero marcar meu progresso" ou siga o [passo a passo](.claude/skills/portfolio-roadmap/references/supabase.md). Antes de marcar o primeiro item, rode `npm run lock-ids`.

**Nunca** use a chave `service_role` neste projeto, nem no `.env` nem na Vercel.

### Editar à mão (opcional)

| Arquivo | O que muda |
| --- | --- |
| `src/site.config.ts` | tipo de site, nome, contato, tema |
| `src/i18n/content.ts` | textos em inglês e português |
| `src/styles/global.css` | cores, fontes, espaçamento |
| `src/data/studies.ts` e `src/data/study-refs.ts` | o roadmap e as referências |

O `npm run build` recusa um roadmap quebrado (por exemplo, um texto sem um dos idiomas ou um tópico sem referência). As regras completas estão no [modelo de dados](.claude/skills/portfolio-roadmap/references/data-model.md).

## Quanto custa

| Item | Necessário? | Custo |
| --- | --- | --- |
| Este template, Node.js e Git | sim | grátis |
| Claude Code, Cursor **ou** GitHub Copilot | sim, uma delas | Claude Code é pago (plano do Claude ou créditos na API, veja os [planos](https://claude.com/pricing)). Veja também os planos do [Cursor](https://cursor.com/pricing) e do [Copilot](https://github.com/features/copilot/plans) |
| GitHub e Vercel | opcional (publicar) | grátis para projeto pessoal (Vercel, plano Hobby) |
| Supabase | opcional (progresso) | plano Free; projetos parados são pausados |
| Domínio próprio | opcional | pago, por ano |
| Projetos e certificações do roadmap | opcional | cada projeto mostra o custo e um caminho gratuito ou mais barato; provas costumam ser pagas |

## Licença

[MIT](LICENSE): você pode usar, copiar e mudar este template, desde que mantenha o arquivo `LICENSE`. Os textos, a foto e o CV que você colocar continuam seus.

## In English

A personal-site template (Astro) with an agent skill that builds your bilingual portfolio (EN and PT-BR), your study roadmap, or both.

1. Install Node.js 22.23.4+, Git, and Claude Code, Cursor or GitHub Copilot.
2. `git clone https://github.com/nsmarcusvini/your-portfolio-roadmap-skill.git my-site`, `cd my-site`, `npm install`
3. Open the folder in your tool and call the `portfolio-roadmap` skill (`/portfolio-roadmap` in Claude Code).
4. Answer the questions.
5. `npm run dev` to preview, `npm run build` to check.

Publishing (Vercel) and progress tracking (Supabase, never with the `service_role` key) are optional. Only tested with Claude so far. License: [MIT](LICENSE).
