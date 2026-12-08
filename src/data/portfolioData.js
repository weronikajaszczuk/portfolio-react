export const navLinks = [
  { label: 'O mnie', href: '#o-mnie' },
  { label: 'Umiejętności', href: '#skille' },
  { label: 'Projekty', href: '#projekty' },
];

export const heroData = {
  greeting: 'Cześć, jestem Weronika!',
  description:
    'Szukam możliwości by stawiać swoje pierwsze kroki w branży IT. Poniżej znajdziecie więcej o mnie.',
  ctaText: 'Zobacz moje prace',
  ctaLink: '#projekty',
};

export const aboutData = {
  title: 'O mnie',
  content:
    'Aktualnie uczę się i jestem na 3 roku studiów inżynierskich na Politechnice Lubelskiej. Poza moją techniczną stroną jestem również bardzo kreatywna co staram się wykorzystywać w moim kierunku kształcenia. Poza tym swoją kreatywność wykorzystuje również w wolnych chwilach grając na gitarze czy malując.',
};

export const skillsData = [
  {
    id: 1,
    title: 'Pakiet MS Office',
    category: 'Narzędzia',
    description: 'Biegła obsługa programów takich jak Word, Excel i PowerPoint.',
  },
  {
    id: 2,
    title: 'Modelowanie Systemów',
    category: 'Analiza i IT',
    description:
      'Projektowanie architektury informacji oraz tworzenie diagramów przepływu danych i przypadków użycia.',
  },
  {
    id: 3,
    title: 'Język Angielski',
    category: 'Komunikacja',
    description:
      'Poziom komunikatywny – swobodne czytanie dokumentacji technicznej oraz komunikacja.',
  },
];

export const projectsData = [
  {
    id: 1,
    title: 'Moje Portfolio (wersja HTML/CSS/JS)',
    description:
      'Projekt zaliczeniowy z wykorzystaniem HTML, CSS i JS. W pełni responsywna strona z obsługą motywów i nowoczesnym układem.',
    details:
      'Pierwsza wersja portfolio obejmująca ręczne manipulacje drzewem DOM, zmienne CSS dla trybu ciemnego oraz responsywne menu mobilne.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/weronikajaszczuk/portfolio.git',
  },
  {
    id: 2,
    title: 'Portfolio w React + CI/CD',
    description:
      'Rozwinięcie projektu poprzez migrację do architektury komponentowej React oraz automatyzację wdrożeń na GitHub Pages.',
    details:
      'Aplikacja zbudowana w Vite z podziałem na 7 komponentów, zarządzaniem stanem (useState) oraz potokiem GitHub Actions.',
    technologies: ['React', 'Vite', 'CSS3', 'GitHub Actions'],
    githubUrl: 'https://github.com/weronikajaszczuk/portfolio-react',
  },
];

export const footerData = {
  author: 'Weronika Jaszczuk',
  year: 2026,
  email: 'weronika.j@int.pl',
};