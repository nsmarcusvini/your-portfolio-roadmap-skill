// Reference copy of the example roadmap (frontend track, fictional person). The live file is src/data/studies.ts.
// The study roadmap, as a roadmap.sh-style topic tree: phases -> modules -> topics, then projects.
// Study phases hold the fundamentals (ideas and readings); the practice lives in the projects.
// No dates on purpose: the order matters, the pace is the owner's.
//
// `roadmap` is the plan (rarely changes). `progress` is what gets marked while
// studying; it is kept separate so it can come from a live source (Supabase)
// without touching the plan.
//
// The model and its rules: .claude/skills/portfolio-roadmap/references/data-model.md
// Checked by: npm run validate (also runs before every build).
//
// Topic and deliverable ids are the keys saved progress is stored under:
// once progress exists, only APPEND. Never rename, remove or reorder.
import type { Lang } from '../../src/i18n/content';

export type T = Record<Lang, string>;
export type Status = 'planned' | 'active' | 'done';
export type CertStatus = 'planned' | 'scheduled' | 'passed';

const t = (en: string, pt: string): T => ({ en, pt });
const same = (s: string): T => ({ en: s, pt: s });

export type Topic = { id: string; title: T };
export type Module = {
  id: string;
  title: T;
  desc: T;
  topics: Topic[];
  /** Deeper branch: shown dashed, not counted in the main path. */
  optional?: boolean;
};
export type Phase = { id: number; title: T; goal: T; modules: Module[]; sre: T };

// Build topics with stable ids from the module id + position.
const tp = (mid: string, items: (string | T)[]): Topic[] =>
  items.map((x, i) => ({ id: `${mid}.${i + 1}`, title: typeof x === 'string' ? same(x) : x }));

const m = (id: string, title: T, desc: T, topics: (string | T)[], extra: Partial<Module> = {}): Module => ({
  id,
  title,
  desc,
  topics: tp(id, topics),
  ...extra,
});

// Example roadmap of a FICTIONAL person (frontend track). Replace it with your own.
export const roadmap: Phase[] = [
  // Phase 0 --------------------------------------------------------------
  {
    id: 0,
    title: t('The web platform', 'A plataforma web'),
    goal: t(
      'What every framework stands on: semantic HTML, CSS layout, the JavaScript language and how the browser turns a page into pixels. Study the ideas here; the hands-on practice is in the project.',
      'O que todo framework tem por baixo: HTML semântico, layout com CSS, a linguagem JavaScript e como o navegador transforma uma página em pixels. Estude as ideias aqui; a prática fica no projeto.',
    ),
    modules: [
      m('f-html', t('Semantic HTML', 'HTML semântico'),
        t('The structure a browser, a search engine and a screen reader can all understand.', 'A estrutura que navegador, buscador e leitor de tela conseguem entender.'),
        [t('Document structure, headings and landmarks', 'Estrutura do documento, títulos e landmarks'), t('Text, links and lists', 'Texto, links e listas'), t('Forms and native controls', 'Formulários e controles nativos'), t('Images and responsive media', 'Imagens e mídia responsiva')]),
      m('f-css', t('CSS and layout', 'CSS e layout'),
        t('Why a rule wins, how boxes flow, and the two layout systems that replaced the hacks.', 'Por que uma regra vence, como as caixas fluem e os dois sistemas de layout que substituíram as gambiarras.'),
        [t('The cascade, specificity and inheritance', 'Cascata, especificidade e herança'), t('The box model and normal flow', 'Box model e fluxo normal'), same('Flexbox'), same('CSS Grid'), t('Responsive design', 'Design responsivo')]),
      m('f-js', t('JavaScript, the language', 'JavaScript, a linguagem'),
        t('The language itself, before any library: functions, modules and asynchronous code.', 'A linguagem em si, antes de qualquer biblioteca: funções, módulos e código assíncrono.'),
        [t('Values, types and functions', 'Valores, tipos e funções'), t('Modules', 'Módulos'), t('Promises and async/await', 'Promises e async/await'), t('The event loop', 'O event loop')]),
      m('f-browser', t('The browser', 'O navegador'),
        t('The APIs a page talks to and the work the browser does to show it.', 'As APIs com que a página conversa e o trabalho que o navegador faz para mostrá-la.'),
        [t('The DOM', 'O DOM'), t('Events', 'Eventos'), t('fetch and HTTP', 'fetch e HTTP'), t('How a browser renders a page', 'Como o navegador renderiza uma página')]),
    ],
    sre: t(
      'Before you call a page done, use it with the keyboard only and at 320 px wide.',
      'Antes de dizer que uma página está pronta, use-a só com o teclado e com 320 px de largura.',
    ),
  },

  // Phase 1 --------------------------------------------------------------
  {
    id: 1,
    title: t('Building applications', 'Construindo aplicações'),
    goal: t(
      'From pages to applications: types that catch mistakes early, components, where state lives, data from a server and the URL as part of the interface.',
      'De páginas a aplicações: tipos que pegam erros cedo, componentes, onde o estado mora, dados vindos de um servidor e a URL como parte da interface.',
    ),
    modules: [
      m('f-ts', same('TypeScript'),
        t('Types as documentation the compiler checks for you.', 'Tipos como documentação que o compilador confere por você.'),
        [t('Everyday types and inference', 'Tipos do dia a dia e inferência'), t('Unions and narrowing', 'Unions e narrowing'), t('Generics', 'Generics'), t('Strict mode and tsconfig', 'Modo strict e tsconfig')]),
      m('f-react', t('React components', 'Componentes React'),
        t('Thinking in components: props in, UI out, and as few effects as possible.', 'Pensar em componentes: props entram, interface sai, e o mínimo possível de efeitos.'),
        [t('Components and props', 'Componentes e props'), t('State and events', 'Estado e eventos'), t('Effects, and when you do not need one', 'Efeitos, e quando você não precisa de um'), t('Custom hooks and composition', 'Hooks customizados e composição')]),
      m('f-data', t('State and server data', 'Estado e dados do servidor'),
        t('Keep each piece of state in one place, and treat server data as a cache, not as state.', 'Manter cada estado em um lugar só, e tratar dado do servidor como cache, não como estado.'),
        [t('Where state lives: lifting it and sharing it', 'Onde o estado mora: subir e compartilhar'), t('Loading, empty and error states', 'Estados de carregando, vazio e erro'), t('Caching server data', 'Cache de dados do servidor'), t('Forms and validation', 'Formulários e validação')]),
      m('f-routing', t('Routing and the URL', 'Rotas e a URL'),
        t('Pages inside an app, and the URL as state a user can share.', 'Páginas dentro de um app, e a URL como estado que dá para compartilhar.'),
        [t('Client-side routing', 'Roteamento no cliente'), t('The URL as state: search params', 'A URL como estado: search params'), t('Code splitting and lazy routes', 'Code splitting e rotas sob demanda')]),
    ],
    sre: t(
      'No `any`: if you cannot type it yet, you do not understand it yet.',
      'Nada de `any`: se você ainda não consegue tipar, ainda não entendeu.',
    ),
  },

  // Phase 2 --------------------------------------------------------------
  {
    id: 2,
    title: t('Quality', 'Qualidade'),
    goal: t(
      'Tests, accessibility and performance as part of the work, not a final polish: what to test, how people with disabilities use the web, and how to measure speed the way users feel it.',
      'Testes, acessibilidade e performance como parte do trabalho, não um acabamento no fim: o que testar, como pessoas com deficiência usam a web e como medir velocidade do jeito que quem usa sente.',
    ),
    modules: [
      m('q-testing', t('Testing', 'Testes'),
        t('Tests that resemble how the software is used, so they break for the right reasons.', 'Testes que se parecem com o uso real, para quebrarem pelos motivos certos.'),
        [t('What to test: the testing trophy', 'O que testar: o testing trophy'), t('Unit tests with Vitest', 'Testes unitários com Vitest'), t('Component tests with Testing Library', 'Testes de componente com Testing Library'), t('End-to-end tests with Playwright', 'Testes ponta a ponta com Playwright')]),
      m('q-a11y', t('Accessibility', 'Acessibilidade'),
        t('Build for keyboards, screen readers and every kind of user, and know how to check it.', 'Construir para teclado, leitor de tela e todo tipo de pessoa, e saber conferir.'),
        [t('WCAG and its principles', 'A WCAG e seus princípios'), t('Semantics first, ARIA second', 'Semântica primeiro, ARIA depois'), t('Keyboard and focus management', 'Teclado e gestão de foco'), t('Testing with a screen reader', 'Testar com leitor de tela')]),
      m('q-perf', same('Performance'),
        t('Speed measured the way users feel it, and the usual fixes.', 'Velocidade medida do jeito que a pessoa sente, e as correções de sempre.'),
        [same('Core Web Vitals'), t('Loading: images, fonts and bundles', 'Carregamento: imagens, fontes e bundles'), t('Long tasks and responsiveness', 'Tarefas longas e responsividade'), t('Lab data and field data', 'Dados de laboratório e de campo')]),
    ],
    sre: t(
      'A bug fixed without a test comes back, and a number you did not measure did not improve.',
      'Bug corrigido sem teste volta, e número que você não mediu não melhorou.',
    ),
  },

  // Phase 3 --------------------------------------------------------------
  {
    id: 3,
    title: t('Shipping and scaling', 'Entrega e escala'),
    goal: t(
      'Make quality automatic and the work reusable: tooling, a pipeline that runs every check, rendering strategies for faster pages, and a design system other screens are built from.',
      'Tornar a qualidade automática e o trabalho reutilizável: ferramentas, um pipeline que roda toda checagem, estratégias de renderização para páginas mais rápidas e um design system do qual as outras telas são feitas.',
    ),
    modules: [
      m('e-tooling', t('Build tooling', 'Ferramentas de build'),
        t('What happens between your source files and what the browser downloads.', 'O que acontece entre os seus arquivos e o que o navegador baixa.'),
        [t('Bundlers and dev servers (Vite)', 'Bundlers e servidores de desenvolvimento (Vite)'), t('Linting and formatting', 'Lint e formatação'), t('Packages and semantic versioning', 'Pacotes e versionamento semântico')]),
      m('e-ci', t('CI and deployment', 'CI e deploy'),
        t('Every check runs on every pull request, and every pull request gets a link to try it.', 'Toda checagem roda em todo pull request, e todo pull request ganha um link para testar.'),
        [t('A pipeline on every pull request', 'Um pipeline em todo pull request'), t('Preview and production deploys', 'Deploys de preview e de produção'), t('Performance budgets in CI', 'Orçamentos de performance no CI')]),
      m('e-render', t('Rendering strategies', 'Estratégias de renderização'),
        t('Where and when the HTML is made, and what it costs the user.', 'Onde e quando o HTML é gerado, e quanto isso custa para quem usa.'),
        [t('Client, server and static rendering', 'Renderização no cliente, no servidor e estática'), t('Hydration and islands', 'Hidratação e ilhas'), t('A meta-framework (Next.js or Astro)', 'Um meta-framework (Next.js ou Astro)')]),
      m('e-ds', t('Design systems', 'Design systems'),
        t('One source for colors, type and components, so every screen is built from the same parts.', 'Uma fonte só para cores, tipografia e componentes, para toda tela ser feita das mesmas peças.'),
        [same('Design tokens'), t('Accessible component patterns', 'Padrões de componentes acessíveis'), t('Documenting components with Storybook', 'Documentar componentes com Storybook'), t('Publishing a versioned package', 'Publicar um pacote versionado')]),
      m('e-motion', t('Motion (optional)', 'Animação (opcional)'),
        t('A deepening: motion that explains a change, stays smooth and respects people who need less of it.', 'Um aprofundamento: movimento que explica uma mudança, fica fluido e respeita quem precisa de menos.'),
        [t('CSS transitions and animations', 'Transições e animações em CSS'), t('Animating without jank', 'Animar sem travar'), t('Reduced motion', 'Movimento reduzido')],
        { optional: true }),
    ],
    sre: t(
      'If a check matters, the pipeline runs it, not your memory.',
      'Se uma checagem importa, quem roda é o pipeline, não a sua memória.',
    ),
  },
];

// Certifications are tracked on their own: not tied to any phase or date.
export const certs: { id: string; name: string; code: string; issuer: string; covers: T }[] = [
  {
    id: 'cpacc',
    name: 'Certified Professional in Accessibility Core Competencies',
    code: 'CPACC',
    issuer: 'IAAP',
    covers: t('Disabilities, accessibility and universal design, and accessibility standards, laws and management', 'Deficiências, acessibilidade e desenho universal, e normas, leis e gestão de acessibilidade'),
  },
];

// Projects ---------------------------------------------------------------
// Each project sits right after the study modules it uses and builds on the
// projects before it, so together they grow into one system. Rules (checked
// by a script): a project may only use modules and projects from its own phase
// or earlier; core projects never build on optional ones; every core module is
// used by at least one project. Deliverable ids are explicit slugs: they are
// the keys progress is stored under, so never rename or reorder by position.
// Architecture diagram of the final deliverable: tools as boxes on a small grid
// (col 0..3, row 0..3), arrows that always point right or down/up inside a column,
// and a short label saying how two tools relate. Hand-placed on purpose, so each
// diagram stays simple and readable. Kinds: actor (person/system outside the
// platform), tool, data (a store), ext (managed or external service).
export type NodeKind = 'actor' | 'tool' | 'data' | 'ext';
export type DiagramNode = { id: string; col: number; row: number; label: T; kind: NodeKind; hero?: boolean };
export type DiagramEdge = { from: string; to: string; label?: T };
export type Diagram = { nodes: DiagramNode[]; edges: DiagramEdge[] };
const nd = (id: string, col: number, row: number, en: string, kind: NodeKind = 'tool', o: { pt?: string; hero?: boolean } = {}): DiagramNode => ({
  id,
  col,
  row,
  label: { en, pt: o.pt ?? en },
  kind,
  hero: o.hero,
});
const ed = (from: string, to: string, en?: string, pt?: string): DiagramEdge => ({ from, to, label: en ? { en, pt: pt ?? en } : undefined });

export type Deliverable = { id: string; title: T };
export type Project = {
  id: string;
  phase: number;
  optional?: boolean;
  name: T;
  goal: T;
  done: T;
  /** The problem, as a common situation on platform teams: never a claim about a past employer. */
  pain: T;
  /** The one artifact someone else could use or see. */
  delivery: T;
  /** Before and after on the pain itself; targets are suggestions. */
  metric: T;
  /** What you learn by building it. */
  learn: T[];
  /** A simple architecture overview of the final deliverable. */
  diagram: Diagram;
  /** Free text, but only tools from modules studied in this phase or earlier. */
  stack: string[];
  /** Where the money goes: nothing, pay-per-use API calls, or real cloud resources. */
  cost: 'free' | 'small' | 'paid';
  /** How to do the lab for free (or as cheaply as possible), written plainly. */
  freePath: T;
  /** Module ids this project exercises. */
  uses: string[];
  /** Earlier projects this one extends. */
  buildsOn: string[];
  deliverables: Deliverable[];
};

const dv = (id: string, en: string, pt: string): Deliverable => ({ id, title: t(en, pt) });

export const projects: Project[] = [
  // Phase 0 ---------------------------------------------------------------
  {
    id: 'vanilla-store',
    phase: 0,
    name: t('vanilla-store: a product page with no framework, usable by everyone', 'vanilla-store: uma página de produto sem framework, usável por todo mundo'),
    goal: t(
      'A product page in plain HTML, CSS and JavaScript: semantic structure, a responsive layout, a gallery, tabs and add-to-cart that work with the keyboard, and products loaded with fetch.',
      'Uma página de produto em HTML, CSS e JavaScript puros: estrutura semântica, layout responsivo, galeria, abas e adicionar ao carrinho que funcionam pelo teclado, e produtos carregados com fetch.',
    ),
    pain: t(
      'A product page built from divs and click handlers: it looks fine with a mouse, but with the keyboard you cannot buy anything, a screen reader reads a pile of “clickable”, and the layout breaks on a phone.',
      'Uma página de produto feita de divs e handlers de clique: parece ok com mouse, mas pelo teclado não dá para comprar nada, o leitor de tela lê uma pilha de “clicável” e o layout quebra no celular.',
    ),
    delivery: t(
      'A published product page with landmarks, headings and a real form, a flexbox and grid layout from 320 px to desktop, a keyboard-usable gallery, tabs and add-to-cart in vanilla JavaScript, and products loaded from a JSON file with loading and error states.',
      'Uma página de produto publicada com landmarks, títulos e um formulário de verdade, layout com flexbox e grid de 320 px ao desktop, galeria, abas e adicionar ao carrinho em JavaScript puro usáveis pelo teclado, e produtos carregados de um JSON com estados de carregando e erro.',
    ),
    metric: t(
      'Tasks you can finish with the keyboard only (baseline: the div page; suggested goal: all of them), the Lighthouse accessibility score (suggested goal: 100) and the narrowest width that still works (suggested goal: 320 px).',
      'Tarefas que você termina só com o teclado (baseline: a página de divs; meta sugerida: todas), a nota de acessibilidade do Lighthouse (meta sugerida: 100) e a menor largura que ainda funciona (meta sugerida: 320 px).',
    ),
    learn: [
      t('How much a native element (button, link, form) gives you for free, and how much a div makes you rebuild.', 'Quanto um elemento nativo (botão, link, formulário) entrega de graça, e quanto uma div obriga você a reconstruir.'),
      t('Why flexbox and grid solve different problems, and when to reach for each.', 'Por que flexbox e grid resolvem problemas diferentes, e quando usar cada um.'),
      t('What the browser does between fetch and pixels, so a slow page has a cause you can find.', 'O que o navegador faz entre o fetch e os pixels, para uma página lenta ter uma causa que você encontra.'),
    ],
    done: t('You can find, read and add a product to the cart with only the keyboard, at 320 px, and Lighthouse accessibility shows 100', 'Você acha, lê e adiciona um produto ao carrinho só com o teclado, a 320 px, e o Lighthouse mostra 100 em acessibilidade'),
    diagram: {
      nodes: [
        nd('visitor', 0, 1, 'Visitor', 'actor', { pt: 'Visitante' }),
        nd('page', 1, 1, 'Product page', 'tool', { pt: 'Página de produto', hero: true }),
        nd('data', 2, 1, 'products.json', 'data'),
        nd('host', 2, 0, 'GitHub Pages', 'ext'),
        nd('audit', 1, 2, 'Lighthouse', 'tool'),
      ],
      edges: [
        ed('visitor', 'page', 'opens', 'abre'),
        ed('page', 'data', 'fetches', 'busca'),
        ed('page', 'host', 'published on', 'publicada no'),
        ed('audit', 'page', 'audits', 'audita'),
      ],
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'fetch', 'Chrome DevTools and Lighthouse', 'GitHub Pages'],
    cost: 'free',
    freePath: t(
      'Everything is free: a code editor, a browser and GitHub Pages to publish.',
      'Tudo é gratuito: um editor de código, um navegador e o GitHub Pages para publicar.',
    ),
    uses: ['f-html', 'f-css', 'f-js', 'f-browser'],
    buildsOn: [],
    deliverables: [
      dv('baseline', 'Before: use a div-only product page with the keyboard and a screen reader, write down what you cannot do and record its Lighthouse scores', 'Antes: use uma página de produto só de divs com o teclado e um leitor de tela, anote o que não dá para fazer e registre as notas do Lighthouse'),
      dv('semantic', 'The page in semantic HTML: landmarks, one heading outline and a real form', 'A página em HTML semântico: landmarks, uma hierarquia de títulos e um formulário de verdade'),
      dv('layout', 'A responsive layout with flexbox and grid that works from 320 px to desktop', 'Um layout responsivo com flexbox e grid que funciona de 320 px ao desktop'),
      dv('widgets', 'Gallery, tabs and add-to-cart in vanilla JavaScript, all usable with the keyboard', 'Galeria, abas e adicionar ao carrinho em JavaScript puro, tudo usável pelo teclado'),
      dv('data', 'Products loaded with fetch from a JSON file, with loading and error states', 'Produtos carregados com fetch de um JSON, com estados de carregando e erro'),
      dv('publish', 'The page on GitHub Pages and a short post with the before and after', 'A página no GitHub Pages e um post curto com o antes e o depois'),
    ],
  },

  // Phase 1 ---------------------------------------------------------------
  {
    id: 'store-app',
    phase: 1,
    name: t('store-app: the store as a typed React app, with the URL as state', 'store-app: a loja como um app React tipado, com a URL como estado'),
    goal: t(
      'Rebuild vanilla-store as a React and TypeScript app: a catalog and product pages, filters and search kept in the URL, a cart that survives a refresh and a checkout form with validation, against a free fake API.',
      'Reconstruir o vanilla-store como um app React com TypeScript: catálogo e páginas de produto, filtros e busca guardados na URL, um carrinho que sobrevive ao refresh e um formulário de checkout com validação, contra uma API fictícia gratuita.',
    ),
    pain: t(
      'The vanilla page grew into a store: state lives in the DOM, every new filter means touching five places, and a refresh loses the cart and the search.',
      'A página em JavaScript puro virou uma loja: o estado mora no DOM, cada filtro novo exige mexer em cinco lugares e um refresh perde o carrinho e a busca.',
    ),
    delivery: t(
      'A Vite, React and TypeScript (strict) app with list and detail routes, search, filters and sorting in the URL, server data cached with TanStack Query, a cart saved in the browser and a validated checkout form.',
      'Um app com Vite, React e TypeScript (strict) com rotas de lista e detalhe, busca, filtros e ordenação na URL, dados do servidor em cache com TanStack Query, um carrinho salvo no navegador e um checkout com validação.',
    ),
    metric: t(
      'Time and places touched to add one new filter (baseline: in vanilla-store; suggested goal: one component, under 30 minutes) and what a refresh loses (suggested goal: nothing).',
      'Tempo e lugares alterados para adicionar um filtro novo (baseline: no vanilla-store; meta sugerida: um componente, menos de 30 minutos) e o que um refresh perde (meta sugerida: nada).',
    ),
    learn: [
      t('Why state kept in one place makes a feature one change instead of five.', 'Por que estado guardado num lugar só transforma uma funcionalidade em uma mudança, e não em cinco.'),
      t('The difference between state you own and server data you only cache.', 'A diferença entre o estado que é seu e o dado do servidor que você só guarda em cache.'),
      t('How strict types turn a whole class of runtime bugs into editor errors.', 'Como tipos estritos transformam uma classe inteira de bugs em erros no editor.'),
    ],
    done: t('A shared link opens the same filtered view, a refresh keeps the cart, and adding a filter is one component', 'Um link compartilhado abre a mesma visão filtrada, o refresh mantém o carrinho e adicionar um filtro é um componente só'),
    diagram: {
      nodes: [
        nd('shopper', 0, 1, 'Shopper', 'actor', { pt: 'Pessoa compradora' }),
        nd('app', 1, 1, 'React app', 'tool', { pt: 'App React', hero: true }),
        nd('query', 2, 1, 'TanStack Query', 'tool'),
        nd('api', 3, 1, 'Fake store API', 'ext', { pt: 'API de loja fictícia' }),
        nd('router', 1, 2, 'Router and URL state', 'tool', { pt: 'Rotas e estado na URL' }),
        nd('cart', 2, 2, 'Saved cart', 'data', { pt: 'Carrinho salvo' }),
      ],
      edges: [
        ed('shopper', 'app', 'uses', 'usa'),
        ed('app', 'query', 'asks', 'pede'),
        ed('query', 'api', 'fetches', 'busca'),
        ed('app', 'router', 'reads the URL', 'lê a URL'),
        ed('app', 'cart', 'saves', 'salva'),
      ],
    },
    stack: ['TypeScript', 'React', 'Vite', 'React Router', 'TanStack Query', 'DummyJSON (free fake API)'],
    cost: 'free',
    freePath: t(
      'Free: open-source libraries, a free fake store API (DummyJSON) and the same free hosting as before.',
      'Gratuito: bibliotecas open source, uma API de loja fictícia gratuita (DummyJSON) e a mesma hospedagem gratuita de antes.',
    ),
    uses: ['f-ts', 'f-react', 'f-data', 'f-routing'],
    buildsOn: ['vanilla-store'],
    deliverables: [
      dv('baseline', 'Before: add a price-range filter to vanilla-store, time it and count every place you had to change', 'Antes: adicione um filtro de faixa de preço ao vanilla-store, meça o tempo e conte cada lugar que precisou mudar'),
      dv('scaffold', 'A Vite, React and TypeScript project in strict mode, with no `any`', 'Um projeto Vite, React e TypeScript em modo strict, sem `any`'),
      dv('catalog', 'List and product pages with loading, empty and error states', 'Páginas de lista e de produto com estados de carregando, vazio e erro'),
      dv('url-state', 'Search, filters and sorting kept in the URL, so a link reproduces the view', 'Busca, filtros e ordenação guardados na URL, para um link reproduzir a visão'),
      dv('cart', 'A cart that survives a refresh, and a checkout form with validation', 'Um carrinho que sobrevive ao refresh, e um checkout com validação'),
      dv('publish', 'A public repository, the app online and a short post with the filter timing before and after', 'Um repositório público, o app no ar e um post curto com o tempo do filtro antes e depois'),
    ],
  },

  // Phase 2 ---------------------------------------------------------------
  {
    id: 'store-quality',
    phase: 2,
    name: t('store-quality: tests, accessibility and a performance budget for the store', 'store-quality: testes, acessibilidade e um orçamento de performance para a loja'),
    goal: t(
      'Give store-app a test suite, zero automatic accessibility violations, a checkout that works with a screen reader, and a performance budget for the Core Web Vitals with the fixes that meet it.',
      'Dar ao store-app uma suíte de testes, zero violações automáticas de acessibilidade, um checkout que funciona com leitor de tela e um orçamento de performance para as Core Web Vitals com as correções que o cumprem.',
    ),
    pain: t(
      'Every release breaks something nobody clicked through, a screen reader user cannot finish checkout, and the catalog takes seconds to show on a mid-range phone. Nobody knows, because nothing measures it.',
      'Toda release quebra algo que ninguém clicou, quem usa leitor de tela não consegue terminar o checkout e o catálogo leva segundos para aparecer num celular intermediário. Ninguém sabe, porque nada mede.',
    ),
    delivery: t(
      'store-app with unit and component tests for the cart and filters, an end-to-end checkout test, zero axe violations, focus handled on route changes, a recorded screen-reader pass of the checkout, and LCP, INP and CLS within a written budget.',
      'O store-app com testes unitários e de componente para o carrinho e os filtros, um teste ponta a ponta do checkout, zero violações no axe, foco tratado na troca de rota, uma passada gravada do checkout com leitor de tela e LCP, INP e CLS dentro de um orçamento escrito.',
    ),
    metric: t(
      'axe violations (baseline: today’s count; suggested goal: zero), LCP on a throttled mobile profile (suggested goal: under 2.5 s) and the checkout covered end to end (suggested goal: a broken checkout fails a test).',
      'Violações no axe (baseline: a contagem de hoje; meta sugerida: zero), LCP num perfil móvel com throttling (meta sugerida: menos de 2,5 s) e o checkout coberto ponta a ponta (meta sugerida: um checkout quebrado falha um teste).',
    ),
    learn: [
      t('Which tests give the most confidence per minute, and why testing behavior beats testing implementation.', 'Quais testes dão mais confiança por minuto, e por que testar comportamento vence testar implementação.'),
      t('What an automatic audit cannot see, and what you only learn using a screen reader yourself.', 'O que uma auditoria automática não enxerga, e o que você só aprende usando um leitor de tela.'),
      t('How to find what makes a page slow instead of guessing.', 'Como achar o que deixa uma página lenta em vez de chutar.'),
    ],
    done: t('A broken checkout fails a test, axe shows zero violations, and the budget is met on a throttled mobile profile', 'Um checkout quebrado falha um teste, o axe mostra zero violações e o orçamento é cumprido num perfil móvel com throttling'),
    diagram: {
      nodes: [
        nd('dev', 0, 1, 'Developer', 'actor', { pt: 'Pessoa dev' }),
        nd('unit', 1, 0, 'Vitest and Testing Library', 'tool', { pt: 'Vitest e Testing Library' }),
        nd('e2e', 1, 1, 'Playwright', 'tool'),
        nd('axe', 1, 2, 'axe', 'tool'),
        nd('app', 2, 1, 'store-app', 'tool', { hero: true }),
        nd('report', 3, 1, 'Quality report', 'data', { pt: 'Relatório de qualidade', hero: true }),
      ],
      edges: [
        ed('dev', 'unit', 'runs', 'roda'),
        ed('dev', 'e2e', 'runs', 'roda'),
        ed('dev', 'axe', 'runs', 'roda'),
        ed('unit', 'app', 'tests', 'testa'),
        ed('e2e', 'app', 'drives', 'controla'),
        ed('axe', 'app', 'audits', 'audita'),
        ed('app', 'report', 'scores', 'notas'),
      ],
    },
    stack: ['Vitest', 'Testing Library', 'Playwright', 'axe DevTools', 'NVDA or VoiceOver', 'Lighthouse', 'store-app'],
    cost: 'free',
    freePath: t(
      'Free: all the test tools are open source, NVDA is a free screen reader on Windows and VoiceOver comes with macOS and iOS.',
      'Gratuito: todas as ferramentas de teste são open source, o NVDA é um leitor de tela gratuito no Windows e o VoiceOver vem no macOS e no iOS.',
    ),
    uses: ['q-testing', 'q-a11y', 'q-perf'],
    buildsOn: ['store-app'],
    deliverables: [
      dv('baseline', 'Before: record Lighthouse scores, the axe violation count and LCP on a throttled mobile profile, and note that there are zero tests', 'Antes: registre as notas do Lighthouse, a contagem de violações do axe e o LCP num perfil móvel com throttling, e anote que há zero testes'),
      dv('unit', 'Unit and component tests for the cart and the filters', 'Testes unitários e de componente para o carrinho e os filtros'),
      dv('e2e', 'An end-to-end checkout test, seen failing on purpose once', 'Um teste ponta a ponta do checkout, visto falhando de propósito uma vez'),
      dv('a11y', 'Zero axe violations, focus managed on route changes, and the checkout completed with a screen reader', 'Zero violações no axe, foco tratado na troca de rota e o checkout concluído com leitor de tela'),
      dv('perf', 'A written budget for LCP, INP and CLS, met with image, font and bundle fixes', 'Um orçamento escrito para LCP, INP e CLS, cumprido com correções de imagem, fonte e bundle'),
      dv('publish', 'A public before-and-after write-up with the numbers', 'Um artigo público de antes e depois com os números'),
    ],
  },

  // Phase 3 ---------------------------------------------------------------
  {
    id: 'ship-store',
    phase: 3,
    name: t('ship-store: every check on every pull request, and a link to try it', 'ship-store: toda checagem em todo pull request, e um link para testar'),
    goal: t(
      'A pipeline for store-app that runs lint, types, tests and the performance and accessibility budget on every pull request, deploys a preview with its link in the PR, and ships to production on merge.',
      'Um pipeline para o store-app que roda lint, tipos, testes e o orçamento de performance e acessibilidade em todo pull request, publica um preview com o link no PR e vai para produção no merge.',
    ),
    pain: t(
      'The tests exist but run only when someone remembers. Style arguments happen in review, and a slow page or a missing label reaches production because nobody re-ran Lighthouse.',
      'Os testes existem mas só rodam quando alguém lembra. Discussão de estilo acontece no review, e uma página lenta ou um label faltando chega à produção porque ninguém rodou o Lighthouse de novo.',
    ),
    delivery: t(
      'A GitHub Actions workflow with lint, type check, unit and end-to-end tests, Lighthouse CI enforcing the store-quality budget, preview deploys linked in each PR and production deploys on merge.',
      'Um workflow no GitHub Actions com lint, checagem de tipos, testes unitários e ponta a ponta, Lighthouse CI cobrando o orçamento do store-quality, deploys de preview com link em cada PR e deploy de produção no merge.',
    ),
    metric: t(
      'Time from opening a PR to a link someone can review (baseline: your manual release; suggested goal: under 10 minutes, no manual step) and budget regressions merged (suggested goal: none: show one PR blocked by the budget).',
      'Tempo entre abrir um PR e ter um link para revisar (baseline: a sua release manual; meta sugerida: menos de 10 minutos, sem passo manual) e regressões de orçamento que entraram (meta sugerida: nenhuma: mostre um PR barrado pelo orçamento).',
    ),
    learn: [
      t('Why a check that is not automatic is a check that will be skipped.', 'Por que uma checagem que não é automática é uma checagem que vai ser pulada.'),
      t('How a preview link changes code review from reading code to using the change.', 'Como um link de preview muda o code review de ler código para usar a mudança.'),
      t('How to set a budget strict enough to matter and loose enough not to be ignored.', 'Como definir um orçamento rígido o bastante para importar e folgado o bastante para não ser ignorado.'),
    ],
    done: t('A pull request that breaks the budget or a test cannot be merged, and every PR has a working preview link', 'Um pull request que quebra o orçamento ou um teste não entra, e todo PR tem um link de preview funcionando'),
    diagram: {
      nodes: [
        nd('dev', 0, 1, 'Developer', 'actor', { pt: 'Pessoa dev' }),
        nd('ci', 1, 1, 'GitHub Actions', 'tool', { hero: true }),
        nd('checks', 1, 2, 'Lint, types and tests', 'tool', { pt: 'Lint, tipos e testes' }),
        nd('lhci', 2, 2, 'Lighthouse CI', 'tool'),
        nd('preview', 2, 1, 'Preview deploy', 'ext', { pt: 'Deploy de preview' }),
        nd('prod', 3, 1, 'Production', 'ext', { pt: 'Produção' }),
      ],
      edges: [
        ed('dev', 'ci', 'opens a PR', 'abre um PR'),
        ed('ci', 'checks', 'runs', 'roda'),
        ed('checks', 'lhci', 'then', 'depois'),
        ed('ci', 'preview', 'deploys', 'publica'),
        ed('preview', 'prod', 'on merge', 'no merge'),
      ],
    },
    stack: ['GitHub Actions', 'Vite', 'ESLint', 'Prettier', 'Lighthouse CI', 'Vercel or Netlify (free tier)', 'store-quality'],
    cost: 'free',
    freePath: t(
      'Free for a public repository: GitHub Actions minutes, Lighthouse CI and the free tier of Vercel (Hobby, non-commercial) or Netlify for previews.',
      'Gratuito para repositório público: minutos do GitHub Actions, Lighthouse CI e o plano gratuito da Vercel (Hobby, não comercial) ou da Netlify para os previews.',
    ),
    uses: ['e-tooling', 'e-ci'],
    buildsOn: ['store-quality'],
    deliverables: [
      dv('baseline', 'Before: time one manual release of store-app from PR to production and list every check you skipped', 'Antes: meça uma release manual do store-app do PR até a produção e liste cada checagem que você pulou'),
      dv('lint', 'ESLint and Prettier with a shared config, and the code fixed to pass', 'ESLint e Prettier com uma configuração compartilhada, e o código corrigido para passar'),
      dv('pipeline', 'A workflow on every PR: lint, type check, unit and end-to-end tests', 'Um workflow em todo PR: lint, checagem de tipos, testes unitários e ponta a ponta'),
      dv('budget', 'Lighthouse CI enforcing the performance and accessibility budget', 'Lighthouse CI cobrando o orçamento de performance e acessibilidade'),
      dv('deploys', 'Preview deploys linked in each PR, and production on merge', 'Deploys de preview com link em cada PR, e produção no merge'),
      dv('publish', 'A public repository with one PR blocked by the budget, and a short post', 'Um repositório público com um PR barrado pelo orçamento, e um post curto'),
    ],
  },
  {
    id: 'store-ssr',
    phase: 3,
    name: t('store-ssr: the catalog rendered ahead of time, with islands for the rest', 'store-ssr: o catálogo renderizado antes, com ilhas para o resto'),
    goal: t(
      'Move the catalog and product pages of store-app to a meta-framework that renders them ahead of time, keep the cart and filters as interactive islands, and measure the difference.',
      'Levar o catálogo e as páginas de produto do store-app para um meta-framework que as renderiza antes, manter carrinho e filtros como ilhas interativas e medir a diferença.',
    ),
    pain: t(
      'The catalog is a blank page until the JavaScript loads: slow on a weak phone, empty in link previews, and close to empty for search engines.',
      'O catálogo é uma página em branco até o JavaScript carregar: lento num celular fraco, vazio na prévia de link e quase vazio para buscadores.',
    ),
    delivery: t(
      'Catalog and product pages generated at build time with Astro or Next.js, the cart and filters as the only client-side parts, real titles and link previews per product, and a side-by-side comparison with the client-rendered version.',
      'Catálogo e páginas de produto gerados no build com Astro ou Next.js, carrinho e filtros como as únicas partes no cliente, títulos e prévias de link reais por produto e uma comparação lado a lado com a versão renderizada no cliente.',
    ),
    metric: t(
      'LCP and JavaScript shipped on the product page (baseline: store-app, client-rendered; suggested goal: LCP under 1.5 s on a throttled mobile profile and less than half the JavaScript).',
      'LCP e JavaScript enviado na página de produto (baseline: o store-app renderizado no cliente; meta sugerida: LCP abaixo de 1,5 s num perfil móvel com throttling e menos da metade do JavaScript).',
    ),
    learn: [
      t('What each rendering strategy costs the user, the server and the build.', 'Quanto cada estratégia de renderização custa para quem usa, para o servidor e para o build.'),
      t('Why shipping less JavaScript is often the biggest performance win.', 'Por que enviar menos JavaScript costuma ser o maior ganho de performance.'),
    ],
    done: t('The product page shows content before any JavaScript runs, and the comparison table shows the gain in numbers', 'A página de produto mostra conteúdo antes de qualquer JavaScript rodar, e a tabela de comparação mostra o ganho em números'),
    diagram: {
      nodes: [
        nd('visitor', 0, 1, 'Visitor', 'actor', { pt: 'Visitante' }),
        nd('cdn', 1, 1, 'CDN', 'ext'),
        nd('pages', 2, 1, 'Pre-rendered pages', 'tool', { pt: 'Páginas pré-renderizadas', hero: true }),
        nd('island', 3, 1, 'Cart island', 'tool', { pt: 'Ilha do carrinho' }),
        nd('build', 2, 0, 'Meta-framework build', 'tool', { pt: 'Build do meta-framework' }),
        nd('api', 3, 0, 'Fake store API', 'ext', { pt: 'API de loja fictícia' }),
      ],
      edges: [
        ed('visitor', 'cdn', 'requests', 'pede'),
        ed('cdn', 'pages', 'serves', 'entrega'),
        ed('pages', 'island', 'hydrates', 'hidrata'),
        ed('build', 'pages', 'generates', 'gera'),
        ed('build', 'api', 'reads at build', 'lê no build'),
      ],
    },
    stack: ['Astro or Next.js', 'React (islands)', 'Lighthouse CI', 'Vercel or Netlify (free tier)', 'ship-store'],
    cost: 'free',
    freePath: t(
      'Free: static pages on the same free hosting, with the same pipeline from ship-store.',
      'Gratuito: páginas estáticas na mesma hospedagem gratuita, com o mesmo pipeline do ship-store.',
    ),
    uses: ['e-render'],
    buildsOn: ['ship-store'],
    deliverables: [
      dv('baseline', 'Before: measure LCP, INP and the JavaScript size of the store-app product page on a throttled mobile profile', 'Antes: meça LCP, INP e o tamanho do JavaScript da página de produto do store-app num perfil móvel com throttling'),
      dv('port', 'Catalog and product pages rendered at build time with Astro or Next.js', 'Catálogo e páginas de produto renderizados no build com Astro ou Next.js'),
      dv('islands', 'The cart and filters as the only client-side parts', 'Carrinho e filtros como as únicas partes no cliente'),
      dv('meta', 'Real titles, descriptions and link previews on every product page', 'Títulos, descrições e prévias de link reais em toda página de produto'),
      dv('compare', 'A table comparing both versions on the same pages', 'Uma tabela comparando as duas versões nas mesmas páginas'),
      dv('publish', 'A public post with the comparison and when each strategy is worth it', 'Um post público com a comparação e quando cada estratégia vale a pena'),
    ],
  },
  {
    id: 'ui-kit',
    phase: 3,
    name: t('ui-kit: a small design system the store is built from', 'ui-kit: um design system pequeno do qual a loja é feita'),
    goal: t(
      'Extract the store’s look and components into a design system: tokens in one source, accessible components following the APG patterns, documented in Storybook and published as a versioned package that store-ssr installs.',
      'Extrair o visual e os componentes da loja para um design system: tokens numa fonte só, componentes acessíveis seguindo os padrões do APG, documentados no Storybook e publicados como um pacote versionado que o store-ssr instala.',
    ),
    pain: t(
      'The same button exists in four versions, colors are copied hex by hex, and every new screen solves focus and keyboard behavior again from scratch.',
      'O mesmo botão existe em quatro versões, as cores são copiadas hex por hex e toda tela nova resolve de novo, do zero, foco e comportamento de teclado.',
    ),
    delivery: t(
      'Design tokens for color, type and spacing that generate CSS custom properties for light and dark themes; button, text field, dialog and tabs with keyboard tests; a Storybook with the accessibility addon passing; and an npm package with a changelog, used by store-ssr.',
      'Design tokens de cor, tipografia e espaçamento que geram custom properties de CSS para os temas claro e escuro; botão, campo de texto, diálogo e abas com testes de teclado; um Storybook com o addon de acessibilidade passando; e um pacote npm com changelog, usado pelo store-ssr.',
    ),
    metric: t(
      'Distinct button and color variants in the store (baseline: count them; suggested goal: one token source and one button) and time to build a new screen (baseline: before the kit; suggested goal: measurably faster with it).',
      'Variações distintas de botão e de cor na loja (baseline: conte; meta sugerida: uma fonte de tokens e um botão) e tempo para montar uma tela nova (baseline: antes do kit; meta sugerida: mensuravelmente mais rápido com ele).',
    ),
    learn: [
      t('How to design a component API that is hard to misuse.', 'Como desenhar a API de um componente que é difícil de usar errado.'),
      t('Why accessibility solved once in a component is solved for every screen.', 'Por que acessibilidade resolvida uma vez no componente fica resolvida em toda tela.'),
      t('What semantic versioning promises the people who install your package.', 'O que o versionamento semântico promete a quem instala o seu pacote.'),
    ],
    done: t('store-ssr installs the package, uses only its tokens and components, and Storybook’s accessibility checks pass', 'O store-ssr instala o pacote, usa só os tokens e componentes dele, e as checagens de acessibilidade do Storybook passam'),
    diagram: {
      nodes: [
        nd('designer', 0, 0, 'Designer', 'actor'),
        nd('tokens', 0, 1, 'Design tokens', 'data'),
        nd('comps', 1, 1, 'Components', 'tool', { pt: 'Componentes', hero: true }),
        nd('docs', 1, 2, 'Storybook', 'tool'),
        nd('pkg', 2, 1, 'npm package', 'ext', { pt: 'Pacote npm', hero: true }),
        nd('app', 3, 1, 'store-ssr', 'tool'),
      ],
      edges: [
        ed('designer', 'tokens', 'defines', 'define'),
        ed('tokens', 'comps', 'style', 'estilizam'),
        ed('comps', 'docs', 'documented in', 'documentados no'),
        ed('comps', 'pkg', 'published as', 'publicados como'),
        ed('pkg', 'app', 'used by', 'usado pelo'),
      ],
    },
    stack: ['Design tokens (JSON)', 'React', 'TypeScript', 'Storybook', 'Testing Library', 'npm', 'store-ssr'],
    cost: 'free',
    freePath: t(
      'Free: Storybook is open source and can be published on the same free hosting; public npm packages are free.',
      'Gratuito: o Storybook é open source e pode ser publicado na mesma hospedagem gratuita; pacotes públicos no npm são gratuitos.',
    ),
    uses: ['q-a11y', 'e-ds'],
    buildsOn: ['store-ssr'],
    deliverables: [
      dv('baseline', 'Before: count the button, color and spacing variants in store-ssr, and time building one new screen', 'Antes: conte as variações de botão, cor e espaçamento no store-ssr, e meça o tempo para montar uma tela nova'),
      dv('tokens', 'Design tokens in one source, generating CSS custom properties for light and dark themes', 'Design tokens numa fonte só, gerando custom properties de CSS para os temas claro e escuro'),
      dv('components', 'Button, text field, dialog and tabs following the APG patterns, with keyboard tests', 'Botão, campo de texto, diálogo e abas seguindo os padrões do APG, com testes de teclado'),
      dv('docs', 'Storybook with every component and state, and the accessibility addon passing', 'Storybook com todo componente e estado, e o addon de acessibilidade passando'),
      dv('release', 'A versioned npm package with a changelog, installed in store-ssr', 'Um pacote npm versionado com changelog, instalado no store-ssr'),
      dv('publish', 'The public Storybook, the package and a post on what changed in the store', 'O Storybook público, o pacote e um post sobre o que mudou na loja'),
    ],
  },
  {
    id: 'motion-pass',
    phase: 3,
    optional: true,
    name: t('motion-pass (optional): motion for the ui-kit that stays smooth and can be turned off', 'motion-pass (opcional): animação no ui-kit que fica fluida e pode ser desligada'),
    goal: t(
      'Optional. Add motion tokens to the ui-kit and transitions to the dialog, tabs and cart, animating only transform and opacity, all turned off under prefers-reduced-motion.',
      'Opcional. Acrescentar tokens de movimento ao ui-kit e transições no diálogo, nas abas e no carrinho, animando só transform e opacity, tudo desligado com prefers-reduced-motion.',
    ),
    pain: t(
      'Interfaces that snap between states feel broken, and the usual fix, animating everything, makes them stutter and can make people sensitive to motion feel sick.',
      'Interfaces que pulam de um estado a outro parecem quebradas, e a correção de sempre, animar tudo, faz travar e pode fazer mal a quem é sensível a movimento.',
    ),
    delivery: t(
      'Motion tokens (durations and easings) in the ui-kit, transitions on the dialog, tabs and cart using only transform and opacity, and a tested reduced-motion mode.',
      'Tokens de movimento (durações e curvas) no ui-kit, transições no diálogo, nas abas e no carrinho usando só transform e opacity, e um modo de movimento reduzido testado.',
    ),
    metric: t(
      'Dropped frames while the cart opens on a throttled CPU (baseline: a version that animates height; suggested goal: none) and motion left with reduced motion on (suggested goal: none).',
      'Quadros perdidos enquanto o carrinho abre com a CPU limitada (baseline: uma versão que anima a altura; meta sugerida: nenhum) e movimento restante com o modo reduzido ligado (meta sugerida: nenhum).',
    ),
    learn: [
      t('Which properties the browser can animate cheaply, and why.', 'Quais propriedades o navegador anima com pouco custo, e por quê.'),
      t('How to make motion explain a change instead of decorating it.', 'Como fazer o movimento explicar uma mudança em vez de enfeitá-la.'),
    ],
    done: t('The cart opens without dropped frames on a throttled CPU, and nothing moves with reduced motion on', 'O carrinho abre sem perder quadros com a CPU limitada, e nada se mexe com o movimento reduzido ligado'),
    diagram: {
      nodes: [
        nd('tokens', 0, 1, 'Motion tokens', 'data', { pt: 'Tokens de movimento' }),
        nd('css', 1, 1, 'CSS transitions', 'tool', { pt: 'Transições em CSS', hero: true }),
        nd('kit', 2, 1, 'ui-kit', 'tool'),
        nd('reduce', 1, 2, 'prefers-reduced-motion', 'tool'),
        nd('perf', 2, 2, 'Performance panel', 'tool', { pt: 'Painel Performance' }),
      ],
      edges: [
        ed('tokens', 'css', 'drive', 'definem'),
        ed('css', 'kit', 'ship in', 'entram no'),
        ed('reduce', 'css', 'turns off', 'desliga'),
        ed('perf', 'kit', 'measures', 'mede'),
      ],
    },
    stack: ['CSS transitions', 'Chrome DevTools Performance panel', 'ui-kit'],
    cost: 'free',
    freePath: t('Free: CSS and the browser’s developer tools.', 'Gratuito: CSS e as ferramentas de desenvolvedor do navegador.'),
    uses: ['e-motion'],
    buildsOn: ['ui-kit'],
    deliverables: [
      dv('baseline', 'Before: animate the cart opening by height and record dropped frames on a throttled CPU', 'Antes: anime a abertura do carrinho pela altura e registre os quadros perdidos com a CPU limitada'),
      dv('tokens', 'Motion tokens in the ui-kit', 'Tokens de movimento no ui-kit'),
      dv('transitions', 'Transitions on dialog, tabs and cart using only transform and opacity', 'Transições no diálogo, nas abas e no carrinho usando só transform e opacity'),
      dv('reduced', 'Everything turned off under prefers-reduced-motion, with a test', 'Tudo desligado com prefers-reduced-motion, com um teste'),
      dv('publish', 'A short post with the before-and-after frame recording', 'Um post curto com a gravação de quadros antes e depois'),
    ],
  },
];

export const skills: { id: string; name: T; start: number; target: number }[] = [
  { id: 'ss-html', name: t('Semantic HTML', 'HTML semântico'), start: 3, target: 5 },
  { id: 'ss-css', name: t('CSS and layout', 'CSS e layout'), start: 2, target: 4 },
  { id: 'ss-js', name: t('JavaScript', 'JavaScript'), start: 2, target: 4 },
  { id: 'ss-ts', name: same('TypeScript'), start: 0, target: 4 },
  { id: 'ss-react', name: same('React'), start: 1, target: 4 },
  { id: 'ss-testing', name: t('Testing', 'Testes'), start: 0, target: 3 },
  { id: 'ss-a11y', name: t('Accessibility', 'Acessibilidade'), start: 1, target: 4 },
  { id: 'ss-perf', name: same('Performance'), start: 1, target: 4 },
  { id: 'ss-delivery', name: t('CI and deployment', 'CI e deploy'), start: 1, target: 3 },
  { id: 'ss-ds', name: t('Design systems', 'Design systems'), start: 0, target: 3 },
];

// ---------------------------------------------------------------------------
// Progress: starts empty and is filled from Supabase by loadProgress() (below).
// Keys are topic ids, e.g. 'f-css.1' (first topic of the module 'f-css').
// ---------------------------------------------------------------------------
// Evidence log ("Registro"): links, screenshots and anything else that proves
// what you built. Entries are shown newest first, in the order they are added
// (newest at the end of the array). No dates are shown.
//   id       stable slug, e.g. 'ui-kit-storybook' (also the #log-<id> anchor)
//   project  optional project id, e.g. 'ui-kit'
//   topic    optional study-module id, e.g. 'f-css'
//   links    repositories, articles, posts
//   images   screenshots: put the file in public/evidence/ and use '/evidence/name.png'
//            (or any https URL); alt text is required.
export type Evidence = {
  id: string;
  title: T;
  note?: T;
  project?: string;
  topic?: string;
  links?: { label: string; href: string }[];
  images?: { src: string; alt: T }[];
};

export const progress: {
  topics: Record<string, Status>;
  certs: Record<string, { status: CertStatus; credentialUrl?: string }>;
  /** status is optional: when absent it is derived from the deliverables. */
  projects: Record<string, { status?: Status; url?: string }>;
  /** Keyed 'projectId/deliverableId', e.g. 'ui-kit/baseline'. */
  deliverables: Record<string, boolean>;
  skills: Record<string, number>;
  hours: number;
  log: Evidence[];
} = {
  topics: {},
  certs: {},
  projects: {},
  deliverables: {},
  skills: {},
  hours: 0,
  log: [],
};

// Live progress (Supabase) -------------------------------------------------
// Fills `progress` in place at build time from the public, read-only REST API
// (tables in supabase/migrations). Without SUPABASE_URL / SUPABASE_ANON_KEY the page builds
// with an empty progress; with them, a failed fetch fails the build, so a bad
// deploy never replaces the live page with an empty one.
type Row = Record<string, any>;
let loading: Promise<void> | undefined;

export const loadProgress = (): Promise<void> => (loading ??= fetchProgress());

async function fetchProgress(): Promise<void> {
  // Build-time only. On Vercel use the unprefixed names (not exposed to the browser);
  // the PUBLIC_ ones are the local .env names the dev-only admin needs.
  const url = import.meta.env.SUPABASE_URL ?? import.meta.env.PUBLIC_SUPABASE_URL;
  const key = import.meta.env.SUPABASE_ANON_KEY ?? import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.warn('[studies] SUPABASE_URL / SUPABASE_ANON_KEY not set: progress stays empty.');
    return;
  }
  const get = async (table: string): Promise<Row[]> => {
    const res = await fetch(`${url}/rest/v1/${table}?select=*`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (!res.ok) throw new Error(`[studies] Supabase ${table}: HTTP ${res.status} ${await res.text()}`);
    return res.json();
  };
  const [topics, certRows, projectRows, deliverables, skillRows, hours] = await Promise.all([
    get('topic_progress'),
    get('cert_progress'),
    get('project_progress'),
    get('deliverable_progress'),
    get('skill_current'),
    get('study_hours'),
  ]);

  progress.topics = Object.fromEntries(topics.map((r) => [r.topic_id, r.status]));
  progress.certs = Object.fromEntries(
    certRows.map((r) => [r.cert_id, { status: r.status, ...(r.credential_url && { credentialUrl: r.credential_url }) }]),
  );
  progress.projects = Object.fromEntries(
    projectRows.map((r) => [r.project_id, { ...(r.status && { status: r.status }), ...(r.url && { url: r.url }) }]),
  );
  progress.deliverables = Object.fromEntries(deliverables.map((r) => [`${r.project_id}/${r.deliverable_id}`, r.done === true]));
  progress.skills = Object.fromEntries(skillRows.map((r) => [r.skill_id, r.level]));
  progress.hours = Number(hours[0]?.hours ?? 0);
}

// Helpers ------------------------------------------------------------------
export const topicStatus = (id: string): Status => progress.topics[id] ?? 'planned';
export const moduleStatus = (mod: Module): Status => {
  const s = mod.topics.map((x) => topicStatus(x.id));
  if (s.every((x) => x === 'done')) return 'done';
  if (s.some((x) => x !== 'planned')) return 'active';
  return 'planned';
};
export const allTopics = () => roadmap.flatMap((p) => p.modules.flatMap((mod) => mod.topics));
/** Topics on the main path (optional branches excluded): what the counters measure. */
export const coreTopics = () => roadmap.flatMap((p) => p.modules.filter((mod) => !mod.optional).flatMap((mod) => mod.topics));

// Project helpers ----------------------------------------------------------
const dkey = (pid: string, did: string) => pid + '/' + did;
export const projectById = (id: string) => projects.find((p) => p.id === id)!;
export const deliverableDone = (pid: string, did: string) => progress.deliverables[dkey(pid, did)] === true;
export const deliverablesDone = (p: Project) => p.deliverables.filter((d) => deliverableDone(p.id, d.id)).length;
/** Derived from the deliverables, unless a status is set by hand in progress.projects. */
export const projectStatus = (p: Project): Status => {
  const manual = progress.projects[p.id]?.status;
  if (manual) return manual;
  const n = deliverablesDone(p);
  if (n === 0) return 'planned';
  return n === p.deliverables.length ? 'done' : 'active';
};
/** The module whose node carries the project in the tree: the last module it uses in its own phase. */
export const projectAnchor = (p: Project): string => {
  const ids = roadmap.find((ph) => ph.id === p.phase)!.modules.map((mod) => mod.id);
  const own = p.uses.filter((u) => ids.includes(u)).sort((a, b) => ids.indexOf(a) - ids.indexOf(b));
  return own[own.length - 1];
};
export const projectsAt = (moduleId: string) => projects.filter((p) => projectAnchor(p) === moduleId);
export const projectsUsing = (moduleId: string) => projects.filter((p) => p.uses.includes(moduleId));
export const coreProjects = () => projects.filter((p) => !p.optional);
export const evidenceFor = (projectId: string) => progress.log.filter((e) => e.project === projectId);
