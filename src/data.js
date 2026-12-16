// Todo o conteúdo do site fica aqui. Para atualizar o portfólio, edite só este arquivo.

export const perfil = {
  nome: 'Gabriella Baldoni',
  titulo: 'Desenvolvimento de Sistemas · UI/UX · Testes · Gestão de Projetos',
  resumo:
    'Técnica em Desenvolvimento de Sistemas pelo SENAI e graduanda em Sistemas de Informação. ' +
    'Tenho experiência na Robert Bosch com soluções digitais, APIs e automação, e gosto de atuar ' +
    'de ponta a ponta: do Figma ao código, dos testes à organização do time.',
  cidade: 'Campinas – SP',
  email: 'esturrarigabi@gmail.com',
  github: 'https://github.com/ESTURRARI',
  linkedin: 'https://www.linkedin.com/in/gabriella-esturrari/',
}

export const habilidades = [
  { area: 'Front-end', itens: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind', 'HTML', 'CSS'] },
  { area: 'Back-end', itens: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'SQLite', 'APIs REST'] },
  { area: 'Testes', itens: ['Selenium', 'Pytest', 'Postman', 'Bruno'] },
  { area: 'UI/UX e 3D', itens: ['Figma', 'Blender', 'Unity (C#)', 'Meta Quest'] },
  { area: 'Ferramentas', itens: ['Git/GitHub', 'Docker', 'VS Code', 'Pandas'] },
  { area: 'Gestão', itens: ['Gestão de Projetos', 'Metodologias ágeis', 'Análise de requisitos', 'Documentação'] },
]

// Projetos com código aberto no GitHub
export const projetos = [
  {
    nome: 'API de Tarefas',
    categoria: 'Back-end',
    descricao: 'API REST para gerenciar tarefas com filtros por status e prioridade, documentação automática e testes.',
    tecnologias: ['Python', 'FastAPI', 'PostgreSQL', 'Pytest', 'Docker'],
    link: 'https://github.com/ESTURRARI/api-tarefas',
  },
  {
    nome: 'Agenda Fácil',
    categoria: 'Full-stack',
    descricao: 'Sistema de agendamento de horários: o cliente escolhe serviço, dia e horário e o sistema evita conflitos.',
    tecnologias: ['React', 'Vite', 'Tailwind', 'Django', 'Docker'],
    link: 'https://github.com/ESTURRARI/agenda-facil',
  },
  {
    nome: 'Testes do Portfólio',
    categoria: 'Testes',
    descricao: 'Testes automatizados de interface com Selenium que validam este site a cada atualização no GitHub.',
    tecnologias: ['Python', 'Selenium', 'Pytest', 'GitHub Actions'],
    link: 'https://github.com/ESTURRARI/testes-portfolio',
  },
  {
    nome: 'Este portfólio',
    categoria: 'Front-end',
    descricao: 'Site responsivo com filtro de projetos, feito com componentes React e conteúdo separado em um único arquivo.',
    tecnologias: ['React', 'Vite', 'Tailwind', 'GitHub Pages'],
    link: 'https://github.com/ESTURRARI/portfolio',
  },
]

// Projetos da Bosch: só descrição e protótipo (o código é interno)
export const estudosDeCaso = [
  {
    nome: 'Vision',
    contexto: 'TCC · Robert Bosch · 2026',
    problema: 'O treinamento de montagem de uma furadeira dependia de material estático e acompanhamento presencial.',
    solucao: 'Treinamento totalmente em realidade aumentada no Meta Quest, com um website para acesso à documentação, postos e linhas.',
    papel: 'Desenvolvimento e documentação do projeto, em equipe.',
    tecnologias: ['Unity (C#)', 'Blender', 'Meta Quest', 'Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    figma: '', // coloque aqui o link do Figma, se puder mostrar
  },
  {
    nome: 'Salus',
    contexto: 'Hackathon · 3º lugar · 2026',
    problema: 'O agendamento dos exames periódicos dos colaboradores era manual e difícil de acompanhar.',
    solucao: 'Sistema web feito em equipe em duas semanas para agendar e acompanhar os exames periódicos.',
    papel: 'Front-end e back-end.',
    tecnologias: ['React', 'Vite', 'Tailwind', 'Django', 'Pandas', 'SQLite'],
    figma: '',
  },
  {
    nome: 'Logitter',
    contexto: 'Projeto de área · 2026',
    problema: 'Um sistema de documentos lento e pouco usável: as pessoas não conseguiam localizar os arquivos.',
    solucao: 'Redesign completo da interface com foco em usabilidade, e um perfil de administrador para adicionar, excluir e gerenciar arquivos.',
    papel: 'Redesign da interface (UI/UX) e desenvolvimento.',
    tecnologias: ['Figma', 'HTML', 'CSS', 'Python'],
    figma: '',
  },
]
