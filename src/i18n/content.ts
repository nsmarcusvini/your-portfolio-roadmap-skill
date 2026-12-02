// All site copy lives here, EN and PT side by side (pt is typed as `typeof en`,
// so a missing key in one language is a type error).
//
// The career text (summary, roles, updates, education, certifications) should be
// copied LITERALLY from the owner's CV. The skill does that for you; if you edit by
// hand, edit the CV first and mirror it here.
//
// Everything below describes a FICTIONAL example person ("Alex Exemplo"), so the
// template builds out of the box. Replace all of it.
import { site } from '../site.config';

export type Lang = 'en' | 'pt';
export type PageKey = 'home' | 'career' | 'studies' | 'lab';

// In 'roadmap' mode the Studies page is the home page.
const studiesAtRoot = site.mode === 'roadmap';
export const routes: Record<Lang, Record<PageKey, string>> = {
  en: { home: '/', career: '/career/', studies: studiesAtRoot ? '/' : '/studies/', lab: '/lab/' },
  pt: { home: '/pt/', career: '/pt/carreira/', studies: studiesAtRoot ? '/pt/' : '/pt/estudos/', lab: '/pt/lab/' },
};

// Shared timeline data. Months are inclusive "YYYY-MM"; end null = current.
// One entry per role in `roles` below, same id.
export const timeline: { id: string; start: string; end: string | null; short: string }[] = [
  { id: 'agency', start: '2021-03', end: '2023-05', short: 'Estúdio Exemplo' },
  { id: 'store', start: '2023-06', end: null, short: 'Loja Fictícia' },
];

type Update = { label?: string; text: string };
type Role = {
  id: string;
  title: string;
  company: string;
  note?: string;
  org: string;
  period: string;
  summary?: string;
  updates: Update[];
};

const en = {
  meta: {
    title: 'Alex Exemplo — Frontend Developer',
    description: 'Example portfolio of a fictional frontend developer. Replace this text with your own.',
    careerTitle: 'Career history — Alex Exemplo',
    labTitle: 'Lab — Alex Exemplo',
    studiesTitle: 'Studies — Alex Exemplo',
  },
  ui: {
    skip: 'Skip to content',
    nav: { home: 'Home', career: 'Career', studies: 'Studies', lab: 'Lab' },
    soon: 'soon',
    langLabel: 'Language',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    localTime: 'local time',
  },
  name: ['Alex', 'Exemplo'],
  role: 'Frontend Developer',
  focus: 'Interfaces, accessibility & performance',
  location: 'Somewhere, Brazil',
  photoAlt: 'Placeholder for the portrait photo',
  intro:
    'Example text. Frontend developer who builds fast, accessible interfaces for online stores. This paragraph is the first thing a visitor reads: one or two sentences, taken from the summary of your CV.',
  summary:
    'Example text. Frontend developer with a few years of experience building interfaces for online stores and agency clients. In the real site this paragraph is the professional summary of your CV, copied word for word.',
  cta: { email: 'Email me', career: 'See career history' },
  results: {
    title: 'Results',
    items: [
      { value: '−40%', label: 'example: checkout load time', source: 'Loja Fictícia' },
      { value: '100%', label: 'example: pages passing an accessibility audit', source: 'Loja Fictícia' },
      { value: '12', label: 'example: client sites shipped', source: 'Estúdio Exemplo' },
    ],
  },
  experience: { title: 'Experience', all: 'Full career history' },
  stack: {
    title: 'Technical skills',
    groups: [
      { name: 'Languages', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'] },
      { name: 'Frameworks', items: ['React', 'Astro'] },
      { name: 'Quality', items: ['Testing Library', 'Playwright', 'Lighthouse'] },
    ],
  },
  credentials: {
    title: 'Certifications',
    items: ['Example certification (replace or remove)'],
    languagesTitle: 'Languages',
    languages: 'Portuguese (native) · English (intermediate)',
  },
  contactBlock: {
    title: 'Get in touch',
    text: 'The fastest way to reach me is email.',
  },
  footer: { built: 'Built with Astro. Hosted on Vercel.' },
  career: {
    title: 'Career',
    lede: 'Every role, newest first.',
    summaryTitle: 'Professional summary',
    educationTitle: 'Education',
  },
  roles: [
    {
      id: 'store',
      title: 'Frontend Developer',
      company: 'Loja Fictícia',
      note: 'example company',
      org: 'Remote',
      period: 'Jun 2023 – Present',
      summary: 'Example role. In the real site, each role is copied from the CV exactly as written.',
      updates: [
        { label: 'Performance', text: 'Example achievement: rebuilt the product page and cut its load time.' },
        { label: 'Accessibility', text: 'Example achievement: fixed keyboard navigation and contrast across the checkout.' },
      ],
    },
    {
      id: 'agency',
      title: 'Junior Web Developer',
      company: 'Estúdio Exemplo',
      org: 'São Paulo, Brazil',
      period: 'Mar 2021 – May 2023',
      updates: [{ text: 'Example achievement: built and maintained marketing sites for small businesses.' }],
    },
  ] as Role[],
  education: [{ id: 'degree', degree: 'Example degree, Systems Analysis and Development', school: 'Example College', period: '2019 – 2021', short: 'Example' }],
  studies: {
    title: 'Studies',
    summaryTitle: 'Summary',
    sectionsTitle: 'Sections',
    topicsTitle: 'Study topics',
    overviewTitle: 'Overview',
    backToSummary: 'Back to summary',
    logTitle: 'Log',
    logEmpty: "Nothing here yet. I'll add links, screenshots and other evidence of what I build, one entry at a time.",
    evidenceLabel: 'Evidence',
    trailCaption: '{done} of {total} steps done (topics and deliverables) · {pct}%',
    trailAria: 'Progress on the trail: {done} of {total} steps done, counting study topics and project deliverables',
    collapsePhase: 'Collapse phase',
    archLabel: 'Architecture overview',
    archHint: 'Swipe sideways to see the whole diagram.',
    archLegend: 'Pill: person or outside system · Box: tool · Cylinder: data · Dashed: managed service · Accent outline: the deliverable · Arrows: how the tools relate',
    openInPath: 'Open the phase in the path',
    projectsCount: (n: number) => `${n} ${n === 1 ? 'project' : 'projects'}`,
    optional: 'Optional',
    optionalNote: 'Dashed branches are optional deep dives: they are not counted in the main path.',
    track: 'From the web platform to a design system',
    lede: 'Example roadmap of a fictional frontend developer. I study the fundamentals in the phases and practice in the projects. No deadlines: I mark each topic here as I go.',
    thesis:
      'The web platform holds everything up; a framework comes after the basics, not instead of them; and quality (tests, accessibility, performance) is part of the job, not a final polish.',
    stats: { topics: 'Topics done', certs: 'Certifications', projects: 'Projects shipped', hours: 'Hours studied' },
    nowTitle: 'Studying now',
    nowEmpty: (first: string) => `Nothing in progress yet. The path starts at ${first}.`,
    phasesTitle: 'The path',
    phasesLede: 'Main topics run down the middle; subtopics branch to the sides. Select a topic to see what it covers.',
    phase: 'Phase',
    sre: 'Habit of the phase',
    project: 'Project',
    topicsCount: (n: number) => `${n} topics`,
    status: { planned: 'Not started', active: 'In progress', done: 'Done' },
    certStatus: { planned: 'Not scheduled', scheduled: 'Scheduled', passed: 'Passed' },
    certsTitle: 'Certifications',
    certsLede: 'Tracked on their own, outside the study path. I decide when each one makes sense.',
    credential: 'View credential',
    projectsTitle: 'Projects',
    projectsLede: 'Each project comes right after the study blocks it uses and builds on the one before it, so together they grow into one system. Each one starts from a real pain, ends in one delivery you can show, and teaches you along the way.',
    painLabel: 'The pain',
    deliveryLabel: 'The delivery',
    metricLabel: 'How you know it worked',
    learnLabel: 'What you learn by building it',
    stack: 'Stack',
    usesLabel: 'Uses what you studied in',
    buildsOn: 'Builds on',
    deliverables: 'Deliverables',
    deliverablesShort: 'deliverables',
    usedBy: 'Projects that use this block',
    doneWhen: 'Done when',
    skillsTitle: 'Skills',
    skillsLede: 'Self-assessment from 0 to 5. Filled dot: today. Ring: where I want to get.',
    now: 'Now',
    goal: 'Goal',
    close: 'Close',
    refKind: { docs: 'Docs', article: 'Article', video: 'Video' },
    freePathLabel: 'Free path',
    costLabels: { free: 'Free', small: 'Small cost', paid: 'Costs money' },
    opensNew: 'opens in a new tab',
  },
  lab: {
    title: 'Coming soon',
    lede: 'New things are on the way. This page fills up as they ship.',
    tba: 'To be announced',
    items: [
      { name: 'Side projects', text: 'Small products and experiments.' },
      { name: 'Notes', text: 'What I learn along the way.' },
    ],
    follow: 'Follow for updates',
  },
};

const pt: typeof en = {
  meta: {
    title: 'Alex Exemplo — Desenvolvedor Frontend',
    description: 'Portfólio de exemplo de uma pessoa desenvolvedora frontend fictícia. Troque este texto pelo seu.',
    careerTitle: 'Carreira — Alex Exemplo',
    labTitle: 'Lab — Alex Exemplo',
    studiesTitle: 'Estudos — Alex Exemplo',
  },
  ui: {
    skip: 'Pular para o conteúdo',
    nav: { home: 'Início', career: 'Carreira', studies: 'Estudos', lab: 'Lab' },
    soon: 'em breve',
    langLabel: 'Idioma',
    themeToDark: 'Mudar para o tema escuro',
    themeToLight: 'Mudar para o tema claro',
    localTime: 'horário local',
  },
  name: ['Alex', 'Exemplo'],
  role: 'Desenvolvedor Frontend',
  focus: 'Interfaces, acessibilidade e performance',
  location: 'Algum lugar, Brasil',
  photoAlt: 'Espaço reservado para a foto de retrato',
  intro:
    'Texto de exemplo. Desenvolvedor frontend que constrói interfaces rápidas e acessíveis para lojas online. Este parágrafo é a primeira coisa que a visita lê: uma ou duas frases, tiradas do resumo do seu CV.',
  summary:
    'Texto de exemplo. Desenvolvedor frontend com alguns anos de experiência construindo interfaces para lojas online e clientes de agência. No site de verdade, este parágrafo é o resumo profissional do seu CV, copiado palavra por palavra.',
  cta: { email: 'Enviar e-mail', career: 'Ver carreira completa' },
  results: {
    title: 'Resultados',
    items: [
      { value: '−40%', label: 'exemplo: tempo de carregamento do checkout', source: 'Loja Fictícia' },
      { value: '100%', label: 'exemplo: páginas aprovadas numa auditoria de acessibilidade', source: 'Loja Fictícia' },
      { value: '12', label: 'exemplo: sites de clientes entregues', source: 'Estúdio Exemplo' },
    ],
  },
  experience: { title: 'Experiência', all: 'Carreira completa' },
  stack: {
    title: 'Competências técnicas',
    groups: [
      { name: 'Linguagens', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'] },
      { name: 'Frameworks', items: ['React', 'Astro'] },
      { name: 'Qualidade', items: ['Testing Library', 'Playwright', 'Lighthouse'] },
    ],
  },
  credentials: {
    title: 'Certificações',
    items: ['Certificação de exemplo (troque ou remova)'],
    languagesTitle: 'Idiomas',
    languages: 'Português (nativo) · Inglês (intermediário)',
  },
  contactBlock: {
    title: 'Vamos conversar',
    text: 'O jeito mais rápido de falar comigo é por e-mail.',
  },
  footer: { built: 'Feito com Astro. Hospedado na Vercel.' },
  career: {
    title: 'Carreira',
    lede: 'Todos os cargos, do mais recente ao mais antigo.',
    summaryTitle: 'Resumo profissional',
    educationTitle: 'Formação acadêmica',
  },
  roles: [
    {
      id: 'store',
      title: 'Desenvolvedor Frontend',
      company: 'Loja Fictícia',
      note: 'empresa de exemplo',
      org: 'Remoto',
      period: 'jun/2023 – atual',
      summary: 'Cargo de exemplo. No site de verdade, cada cargo é copiado do CV exatamente como está escrito.',
      updates: [
        { label: 'Performance', text: 'Conquista de exemplo: reconstruí a página de produto e reduzi o tempo de carregamento.' },
        { label: 'Acessibilidade', text: 'Conquista de exemplo: corrigi a navegação por teclado e o contraste em todo o checkout.' },
      ],
    },
    {
      id: 'agency',
      title: 'Desenvolvedor Web Júnior',
      company: 'Estúdio Exemplo',
      org: 'São Paulo, Brasil',
      period: 'mar/2021 – mai/2023',
      updates: [{ text: 'Conquista de exemplo: construí e mantive sites institucionais para pequenos negócios.' }],
    },
  ],
  education: [{ id: 'degree', degree: 'Formação de exemplo, Análise e Desenvolvimento de Sistemas', school: 'Faculdade Exemplo', period: '2019 – 2021', short: 'Exemplo' }],
  studies: {
    title: 'Estudos',
    summaryTitle: 'Sumário',
    sectionsTitle: 'Seções',
    topicsTitle: 'Tópicos de estudo',
    overviewTitle: 'Visão geral',
    backToSummary: 'Voltar ao sumário',
    logTitle: 'Registro',
    logEmpty: 'Nada aqui ainda. Vou adicionar links, prints e outras evidências do que eu construir, uma entrada por vez.',
    evidenceLabel: 'Evidências',
    trailCaption: '{done} de {total} etapas concluídas (tópicos e entregáveis) · {pct}%',
    trailAria: 'Progresso na trilha: {done} de {total} etapas concluídas, contando tópicos de estudo e entregáveis dos projetos',
    collapsePhase: 'Recolher fase',
    archLabel: 'Visão arquitetural',
    archHint: 'Deslize para o lado para ver o diagrama inteiro.',
    archLegend: 'Pílula: pessoa ou sistema de fora · Caixa: ferramenta · Cilindro: dados · Tracejado: serviço gerenciado · Contorno de destaque: a entrega · Setas: como as ferramentas se relacionam',
    openInPath: 'Abrir a fase no caminho',
    projectsCount: (n: number) => `${n} ${n === 1 ? 'projeto' : 'projetos'}`,
    optional: 'Opcional',
    optionalNote: 'Ramos tracejados são aprofundamentos opcionais: não contam no caminho principal.',
    track: 'Da plataforma web a um design system',
    lede: 'Roadmap de exemplo de uma pessoa desenvolvedora frontend fictícia. Estudo os fundamentos nas fases e pratico nos projetos. Sem prazos: marco cada tópico aqui conforme avanço.',
    thesis:
      'A plataforma web sustenta tudo; o framework vem depois da base, não no lugar dela; e qualidade (testes, acessibilidade, performance) é parte do trabalho, não um acabamento no fim.',
    stats: { topics: 'Tópicos concluídos', certs: 'Certificações', projects: 'Projetos entregues', hours: 'Horas estudadas' },
    nowTitle: 'Estudando agora',
    nowEmpty: (first: string) => `Nada em andamento ainda. O caminho começa por ${first}.`,
    phasesTitle: 'O caminho',
    phasesLede: 'Os tópicos principais descem pelo meio; os subtópicos saem para os lados. Selecione um tópico para ver o que ele cobre.',
    phase: 'Fase',
    sre: 'Hábito da fase',
    project: 'Projeto',
    topicsCount: (n: number) => `${n} tópicos`,
    status: { planned: 'Não iniciado', active: 'Estudando', done: 'Concluído' },
    certStatus: { planned: 'Não agendada', scheduled: 'Agendada', passed: 'Aprovado' },
    certsTitle: 'Certificações',
    certsLede: 'Acompanhadas à parte, fora do caminho de estudos. Eu decido a hora certa de cada uma.',
    credential: 'Ver credencial',
    projectsTitle: 'Projetos',
    projectsLede: 'Cada projeto vem logo depois dos blocos de estudo que ele usa e se apoia no anterior, e juntos formam um sistema só. Cada um parte de uma dor real, termina numa entrega que você pode mostrar, e ensina enquanto você constrói.',
    painLabel: 'A dor',
    deliveryLabel: 'A entrega',
    metricLabel: 'Como saber que resolveu',
    learnLabel: 'O que você aprende construindo',
    stack: 'Stack',
    usesLabel: 'Usa o que você estudou em',
    buildsOn: 'Constrói sobre',
    deliverables: 'Entregáveis',
    deliverablesShort: 'entregáveis',
    usedBy: 'Projetos que usam este bloco',
    doneWhen: 'Pronto quando',
    skillsTitle: 'Habilidades',
    skillsLede: 'Autoavaliação de 0 a 5. Ponto cheio: hoje. Anel: onde quero chegar.',
    now: 'Hoje',
    goal: 'Meta',
    close: 'Fechar',
    refKind: { docs: 'Docs', article: 'Artigo', video: 'Vídeo' },
    freePathLabel: 'Caminho gratuito',
    costLabels: { free: 'Gratuito', small: 'Custo pequeno', paid: 'Pago' },
    opensNew: 'abre em uma nova aba',
  },
  lab: {
    title: 'Em breve',
    lede: 'Coisas novas a caminho. Esta página vai sendo preenchida conforme forem lançadas.',
    tba: 'A definir',
    items: [
      { name: 'Projetos paralelos', text: 'Produtos pequenos e experimentos.' },
      { name: 'Notas', text: 'O que eu aprendo pelo caminho.' },
    ],
    follow: 'Acompanhe as novidades',
  },
};

export const content = { en, pt };
export type Content = typeof en;

// Month helpers ----------------------------------------------------------
export const toIndex = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
export const nowIndex = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};
/** Year of the first role, for the "Experience 20XX – today" heading. */
export const firstYear = () => timeline.map((x) => x.start).sort()[0]?.slice(0, 4) ?? '';
