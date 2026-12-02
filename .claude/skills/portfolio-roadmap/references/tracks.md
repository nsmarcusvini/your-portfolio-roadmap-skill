# Trilhas: pontos de partida

Estes esqueletos são **sugestões para começar a conversa**, não o roadmap pronto. Mostre o da trilha escolhida, deixe a pessoa cortar, trocar e destrinchar, e ajuste ao nível, às horas e ao objetivo dela. Os prefixos de id são só convenção.

Regras de montagem que valem para todas:
- Fase 0 é a base que a trilha pressupõe. Se a pessoa já domina, ela vira curta (ou some, e as fases renumeram a partir de 0 antes de existir progresso).
- 3 a 5 fases; 3 a 6 módulos por fase; 3 a 6 tópicos por módulo.
- A especialização vem por último. Fundamentos amplos antes de ferramentas específicas.
- 1 ou 2 projetos por fase, encadeados: o projeto da fase 2 estende o da fase 1, e assim por diante, até virar um sistema só que a pessoa mostra numa entrevista.
- Módulo de nicho (útil para poucas vagas) entra como `optional`.
- Ferramenta é exemplo, não dogma: se a pessoa já usa outra equivalente, use a dela.

## Frontend

| Fase | Módulos sugeridos |
| --- | --- |
| 0 · Plataforma web | HTML semântico; CSS e layout; JavaScript da linguagem; o navegador (DOM, eventos, rede) |
| 1 · Aplicações | TypeScript; um framework de componentes (React, Vue ou Svelte); estado e dados remotos; roteamento e formulários |
| 2 · Qualidade | Testes (unidade, componente, ponta a ponta); acessibilidade (WCAG, leitor de tela); performance (Core Web Vitals) |
| 3 · Entrega e escala | Build e empacotamento; CI e deploy; renderização (SSR, SSG, ilhas); design system; *opcional:* animação, mobile web |

Projetos que costumam encadear bem: um componente acessível sem framework → um app com dados reais → o mesmo app com testes e métricas de performance → um kit de componentes publicado e usado pelo app.

## Backend

| Fase | Módulos sugeridos |
| --- | --- |
| 0 · Base | Uma linguagem a fundo (Go, Java, Python, Node, C#); HTTP e redes; Git e testes; Linux e terminal |
| 1 · Serviços | APIs (REST, gRPC); bancos relacionais e SQL; modelagem de dados; autenticação e autorização |
| 2 · Produção | Containers; observabilidade (logs, métricas, traces); cache e filas; confiabilidade (timeouts, retries, idempotência) |
| 3 · Escala | Arquitetura (monólito modular, serviços, eventos); performance e capacidade; segurança (OWASP); *opcional:* busca, streaming |

Encadeamento típico: uma API com testes → a mesma API com banco e auth → em container, observável, com fila → um segundo serviço por eventos com um teste de carga.

## DevOps / SRE

| Fase | Módulos sugeridos |
| --- | --- |
| 0 · Bases | Linux; redes; scripts e código para operações |
| 1 · DevOps | CI/CD; containers; infraestrutura como código; nuvem (uma, com mapa para as outras); Kubernetes para quem roda serviços |
| 2 · SRE | SLOs e error budgets; monitoramento e observabilidade; gestão de incidentes; engenharia de confiabilidade; toil e custo |
| 3 · Especialização | a escolher: plataforma, segurança, FinOps, ou IA aplicada a operações |

Encadeamento típico: um host recriado por script → pipeline com rollback → infra como código → serviço no Kubernetes com GitOps → SLO e alertas → incidente simulado e postmortem.

## Plataforma (Platform Engineering)

Base de DevOps/SRE (fases 0 a 2 acima, mais enxutas) e então:

| Fase | Módulos sugeridos |
| --- | --- |
| 3 · Plataforma como produto | golden paths e templates; portal do desenvolvedor (ex.: Backstage); multi-tenancy e cotas; políticas como código; medir a plataforma (adoção, DORA) |

Projeto final típico: um template self-service que cria serviço, pipeline, infra e dashboards, testado com "times" fictícios onboardados só pela documentação.

## IA aplicada (AI engineering)

| Fase | Módulos sugeridos |
| --- | --- |
| 0 · Base | Python ou TypeScript para produção; APIs HTTP; dados (JSON, SQL básico) |
| 1 · LLMs | Como LLMs funcionam (tokens, contexto, sampling); construir com APIs (mensagens, saída estruturada, tool calling); custo, latência e limites |
| 2 · Sistemas | Busca e RAG; avaliação (conjuntos de teste, LLM-as-judge, análise de erro); agentes e ferramentas (incluindo MCP) |
| 3 · Produção | Segurança (prompt injection, dados pessoais); observabilidade de LLM; operar em produção; *opcional:* fine-tuning, modelos abertos |

Encadeamento típico: um script que chama um modelo com saída estruturada → RAG sobre documentos reais com citações → um conjunto de avaliação que barra regressões → um agente com ferramentas e aprovação humana.

## MLOps

Base curta de DevOps (containers, CI/CD, nuvem, Kubernetes) e de ML (o ciclo de vida, métricas de modelo), e então:

| Fase | Módulos sugeridos |
| --- | --- |
| N · MLOps | tracking e registry de experimentos; pipelines e orquestração; implantação de modelos com portão e rollback; monitoramento (drift, rótulos atrasados); LLMOps (gateway, custo, guardrails); *opcional:* inferência em GPU |

Encadeamento típico: experimento rastreado e registrado → pipeline de retreino com validação de dados → rollout canário com portão de avaliação → monitoramento de drift que dispara o retreino.

## Dados (engenharia de dados)

| Fase | Módulos sugeridos |
| --- | --- |
| 0 · Base | SQL a fundo; Python para dados; modelagem (dimensional, normalização) |
| 1 · Pipelines | ingestão (batch e incremental); orquestração (ex.: Airflow, Dagster); transformação (ex.: dbt); qualidade de dados e testes |
| 2 · Plataforma | armazenamento (data lake, lakehouse, formatos colunares); um warehouse; streaming (ex.: Kafka); custo |
| 3 · Uso | governança e catálogo; servir dados para BI e ML; *opcional:* processamento distribuído (Spark) |

Encadeamento típico: um pipeline local com testes → orquestrado com reprocessamento → num warehouse com modelos dbt → com contrato de dados e alertas de qualidade.

## Combinações

Quando a pessoa escolher duas ou mais trilhas (ex.: "DevOps e IA", "backend e dados"):
1. Junte as fases 0 e tire o que se repete.
2. A trilha que ela já domina vira a base (fases mais curtas); a nova vira a especialização (por último).
3. Entre as duas, um módulo ponte que aplica uma na outra (ex.: "IA no trabalho de operações", "dados para o backend").
4. Os projetos atravessam a junção: o projeto da especialização estende o sistema construído na base.

Exemplo: uma pessoa de SRE indo para MLOps teria DevOps e SRE como base, IA aplicada no meio (porque já usa no trabalho) e MLOps por último, com os projetos de MLOps rodando sobre o cluster e a observabilidade construídos antes.

## Certificações por trilha

Não sugira certificações de memória como se fossem atuais: códigos, conteúdos e preços mudam. Se a pessoa quiser certificações, pergunte quais ela já considera; se pedir sugestão, busque na página oficial do emissor e confira o nome, o código vigente e os pré-requisitos de experiência (no teste desta skill, uma certificação de acessibilidade pedia de 3 a 5 anos de experiência e saiu da lista de uma pessoa júnior; a de nível de entrada do mesmo emissor ficou). Elas vão em `certs`, fora das fases.
