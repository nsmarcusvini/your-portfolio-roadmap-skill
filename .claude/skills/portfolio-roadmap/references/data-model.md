# O modelo do roadmap (`src/data/studies.ts`)

O roadmap é código, não banco: o plano fica em `studies.ts` e muda pouco; o progresso (o que já foi estudado) fica separado em `progress`, preenchido pelo Supabase no build quando existe. A página `/studies/` (`/pt/estudos/`) lê tudo daqui. Não mude os tipos nem os helpers: mude só os dados.

Consulte `examples/frontend/studies.ts` para ver um roadmap completo neste formato.

## A ideia

- **Fases** guardam os fundamentos: ideias, conceitos e leituras. Nada de "faça um app" dentro de uma fase.
- **Projetos** guardam a prática. Cada um vem logo depois dos módulos que usa, constrói sobre o anterior, parte de uma dor, mede o antes e o depois e termina em algo público.
- **Certificações** ficam fora do caminho. A pessoa decide quando tirar cada uma.
- **Sem datas.** A ordem importa; o ritmo é da pessoa.

## Helpers (já existem no arquivo)

```ts
t(en, pt)                       // texto nos dois idiomas
same(s)                          // mesmo texto nos dois (nome próprio, sigla)
m(id, title, desc, topics[], { optional? })   // módulo; os tópicos ganham id `${id}.1`, `${id}.2`…
nd(id, col, row, enLabel, kind, { pt?, hero? }) // nó do diagrama
ed(from, to, en?, pt?)          // seta do diagrama, com rótulo opcional
dv(id, en, pt)                   // entregável
```

## Fases

```ts
{
  id: 0,                      // 0, 1, 2… em ordem, sem buracos
  title: t('…', '…'),
  goal: t('…', '…'),          // o que a fase dá e por quê; afirmação sobre vagas só com fonte
  modules: [ m(…), m(…) ],
  sre: t('…', '…'),           // "hábito da fase": uma regra prática curta (o nome do campo é histórico, mantenha)
}
```

## Módulos e tópicos

```ts
m('f-css', t('CSS layout', 'Layout com CSS'),
  t('Uma linha: para que serve este bloco.', '…'),
  [t('Box model e fluxo normal', '…'), t('Flexbox', '…'), t('Grid', '…')],
  { optional: true })         // opcional: ramo tracejado, fora da contagem do caminho principal
```

- Id do módulo: slug curto com prefixo da fase ou da área (`b-`, `f-`, `q-`…), único no roadmap.
- De 3 a 6 tópicos por módulo, na ordem de estudo. O id do tópico é o id do módulo mais a posição (`f-css.2`): **é a chave do progresso salvo**.
- Módulo opcional = aprofundamento. Projeto principal nunca usa módulo opcional.

## Projetos

```ts
{
  id: 'tokens-kit',            // slug, único
  phase: 2,                    // a fase em que ele aparece
  optional?: true,             // projeto de aprofundamento (pode usar módulos opcionais)
  name: t('tokens-kit: …', '…'),
  goal: t('…', '…'),           // o que é construído, em uma ou duas frases
  pain: t('…', '…'),           // a dor: uma situação comum no trabalho, nunca algo sobre um empregador real
  delivery: t('…', '…'),       // a entrega: o artefato que outra pessoa usa ou vê
  metric: t('…', '…'),         // antes e depois na própria dor: "(baseline: …; meta sugerida: …)"
  learn: [t('…','…'), …],      // 2 a 4 aprendizados que só vêm construindo
  done: t('…', '…'),           // "pronto quando": uma frase verificável
  diagram: { nodes: [nd(…)], edges: [ed(…)] },
  stack: ['React', 'Vite', …], // só ferramentas de módulos estudados até esta fase (ou projetos anteriores)
  cost: 'free',                // 'free' | 'small' (centavos a poucos dólares por uso) | 'paid' (recurso de verdade na nuvem)
  freePath: t('…', '…'),       // como fazer de graça, ou o mais barato possível, em palavras simples
  uses: ['f-css', 'f-a11y'],   // ids de módulos que o projeto exercita
  buildsOn: ['ui-kit'],        // projetos anteriores que ele estende
  deliverables: [
    dv('baseline', 'Before: …measure the pain…', 'Antes: …meça a dor…'),
    dv('…', '…', '…'),
    dv('publish', 'A public repository and a short post …', 'Um repositório público e um post curto …'),
  ],
}
```

O lugar do projeto na árvore é o **último módulo que ele usa da própria fase** (`projectAnchor`). Por isso todo projeto usa pelo menos um módulo da própria fase, e a lista `projects` fica na ordem do caminho (fase, depois posição do módulo âncora).

### Entregáveis

- O primeiro é sempre `baseline`: medir a dor antes de mudar qualquer coisa.
- O último é sempre `publish`: repositório público, post, demo gravada, algo que outra pessoa vê.
- No meio, de 3 a 6 passos concretos e verificáveis. Ids em slug, únicos no projeto: **chave do progresso salvo** (`projeto/entregavel`).

### Diagrama

Visão de arquitetura da entrega final, desenhada à mão numa grade pequena:

- **4 a 9 nós**, `col` e `row` de 0 a 3, **um nó por célula**.
- Setas só **para a direita** (`col` de destino maior) ou **para cima/baixo dentro da mesma coluna**. Nunca para a esquerda. Uma seta reta não pode atravessar outro nó.
- Tipos: `actor` (pessoa ou sistema de fora, pílula), `tool` (ferramenta, caixa), `data` (armazenamento, cilindro), `ext` (serviço gerenciado, tracejado).
- Marque com `hero: true` o que é a entrega (um ou dois nós).
- Rótulos curtos (cabem em duas linhas de ~17 caracteres). Rótulo de seta: um verbo ("chama", "publica").

Um jeito que funciona: quem usa na coluna 0, a entrega nas colunas 1 e 2, onde roda ou guarda na coluna 3; o que mede ou observa na linha de baixo.

```
row 1:  [Dev]  →  [Storybook]  →  [Pacote npm]  →  [App]
row 2:            [Testes a11y]   [Tokens JSON]
```

## Certificações, habilidades, progresso

```ts
export const certs = [
  { id: 'meta-fe', name: '…', code: '…', issuer: '…', covers: t('…', '…') },
];
export const skills = [
  { id: 'ss-css', name: t('CSS and layout', 'CSS e layout'), start: 2, target: 4 }, // 0..5, start ≤ target
];
```

`progress` começa vazio e é preenchido pelo Supabase (`loadProgress`). Não escreva progresso à mão no arquivo.

## Regras que o validador confere (`npm run validate`)

1. Nenhum projeto usa módulo de fase posterior nem constrói sobre projeto que vem depois; projeto principal não usa módulo opcional nem constrói sobre projeto opcional.
2. Todo módulo principal é usado por pelo menos um projeto principal.
3. Todo projeto começa em `baseline` e termina em `publish`.
4. Diagramas dentro da grade, 4 a 9 nós, um por célula, setas para a direita ou na coluna, sem atravessar nó.
5. Todo campo traduzível tem EN e PT (também em `content.ts`, chave por chave).
6. Todo tópico tem exatamente uma referência, e toda referência pertence a um tópico.
7. Com `roadmap.lock.json`: nenhum id travado some nem muda de título.

Avisos (não quebram o build): módulo com menos de 3 ou mais de 6 tópicos, `learn` fora de 2 a 4 itens, projeto sem nó `hero`, nó sem seta, lista de projetos fora da ordem do caminho, URL repetida.

## Ids: o que nunca fazer depois que há progresso

- Inserir tópico no meio de um módulo (todos os ids seguintes mudam de sentido). Acrescente no fim.
- Renomear id de módulo, projeto ou entregável.
- Apagar um tópico ou entregável. Para tirar do caminho, mova o módulo para opcional ou deixe o entregável e ajuste o texto.
- Correção de texto (sem mudar o sentido) é permitida: `npm run lock-ids` aceita o novo título.
