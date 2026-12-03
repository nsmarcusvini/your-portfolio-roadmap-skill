# Teste de ponta a ponta: roadmap de frontend

Este é o registro do teste que gerou o roadmap de exemplo (`src/data/studies.ts`, cópia aqui em `studies.ts`). A pessoa é fictícia.

**Como foi feito:** quem escreveu a skill seguiu o `SKILL.md` passo a passo, como faria um agente novo, com as respostas abaixo dadas de uma vez no início (a regra 3 da skill manda usar respostas já dadas e não perguntar de novo). Não foi uma sessão independente do Claude Code rodando a skill sozinha: isso ainda vale a pena fazer (veja "O que não foi testado").

## Respostas da pessoa fictícia

| Pergunta da skill | Resposta |
| --- | --- |
| Portfólio, roadmap ou os dois? | Os dois (o portfólio fica com os dados de exemplo do Alex) |
| Objetivo | Sair de dev web júnior de agência para frontend pleno em produto |
| Trilha | Frontend |
| Destrinchar | Quer acessibilidade, performance e design system; não quer mobile nativo; animação só como extra |
| Nível atual (0 a 5) | HTML 3, CSS 2, JavaScript 2, TypeScript 0, React 1, testes 0, acessibilidade 1, performance 1, CI/deploy 1, design system 0 |
| Horas por semana | 8 |
| Prazo | 12 meses (não aparece na página) |
| Certificações | "Talvez uma de acessibilidade" |
| Buscar vagas reais? | Não, por enquanto |

## O que a skill fez, passo a passo

1. **Passo 0.** `site.config.ts` com o Alex: primeira vez, tudo pode ser trocado. Sem `roadmap.lock.json`: não há progresso a proteger.
2. **B2, dimensionar.** 8 h × ~52 semanas ≈ 416 h. Plano: 60 tópicos × ~2,5 h ≈ 150 h e 6 projetos principais × ~30 h ≈ 180 h, total ≈ 330 h, com folga para atrasos e para o projeto opcional.
3. **B2, certificação.** A busca na página oficial do IAAP mostrou que o WAS exige de 3 a 5 anos de experiência: não serve para uma pessoa júnior. O CPACC (nível de entrada, conceitual) entrou em `certs`, fora do caminho. A página do emissor é montada por JavaScript: a ferramenta de fetch recebeu a página vazia e foi preciso ler pelo navegador. As duas descobertas viraram instruções na skill.
4. **B3.** Pulado (a pessoa não quis pesquisa de vagas). Nenhuma afirmação sobre mercado entrou na página.
5. **B4 e B5, esqueleto e tópicos.** 4 fases: plataforma web → aplicações → qualidade → entrega e escala. 16 módulos (um opcional: animação) e 60 tópicos.
6. **B6, projetos encadeados.** `vanilla-store` → `store-app` → `store-quality` → `ship-store` → `store-ssr` → `ui-kit`, mais `motion-pass` (opcional). Cada um parte de uma dor, mede o antes, tem diagrama, custo (todos `free`) e caminho gratuito, e termina em `publish`.
7. **B7.** Os quatro arrays escritos em `studies.ts`; `npm run validate` passou na primeira rodada, sem erro e sem aviso.
8. **B8, referências.** 62 URLs candidatas conferidas, 60 usadas (uma por tópico). Quando havia redirecionamento, ficou a URL final. `npm run check-refs`: 60 de 60 responderam HTTP 200.
9. **B9.** `npm run build` passou no projeto (modo `both`). Numa cópia temporária do projeto, `astro build` também passou nos modos `roadmap` (Estudos na raiz, sem menu, as outras páginas redirecionam) e `portfolio` (sem Estudos no menu, `/studies/` redireciona), com tema escuro como padrão e com o e-mail vazio (nenhum link `mailto:`). Na mesma cópia, `npm run lock-ids` gerou a trava e, depois, inserir um tópico no meio de um módulo fez o validador acusar os ids que mudaram de sentido.
10. **Conferência visual.** Página de Estudos em `/pt/estudos/` sem erros no console, os 7 diagramas renderizados (o do `store-quality` conferido na tela), a Home com a foto de exemplo marcada como pendente, o botão de tema alternando claro e escuro, e o `/admin` sem `.env` mostrando o aviso de variáveis faltando.
11. **Supabase fora do ar.** Com `SUPABASE_URL` apontando para um endereço inválido, o build falha de propósito (em vez de publicar a página com o progresso vazio).

## O que não foi testado

- **Uma sessão nova do Claude Code rodando a skill sozinha**, com uma pessoa de verdade respondendo em rodadas. É o próximo teste que vale fazer: clonar o repositório, abrir no Claude Code e chamar `/portfolio-roadmap`.
- **O fluxo de portfólio com um CV real** (leitura de PDF e DOCX, briefing visual, direções de arte, restyle das páginas). O portfólio do Alex foi escrito à mão como exemplo, sem passar pela entrevista.
- **A skill no Cursor e no GitHub Copilot.** A compatibilidade se apoia na documentação de cada um (os dois listam `.claude/skills/`); nada foi rodado neles.
- **A pesquisa de vagas** (B3).
- **O admin com Supabase.** O código e as migrations são os do portfólio de referência, sem mudança de lógica, mas não foram rodados contra um projeto Supabase novo.
