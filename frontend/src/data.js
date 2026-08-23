export const profile = {
  name: 'Praveen Kumar',
  role: 'Full-stack developer',
  location: 'India / Remote',
  intro: 'I build clear, durable digital products at the intersection of thoughtful interfaces and dependable systems.',
  about: 'I am a full-stack developer focused on turning complex requirements into calm, usable software. My work moves comfortably from React interfaces to Node services, PostgreSQL data, and cloud infrastructure. I care about the small decisions that make products feel obvious: good defaults, readable code, honest feedback, and performance that stays out of the way.',
  philosophy: 'Technology should reduce friction. I prefer simple architecture, direct communication, and shipping in small, testable steps.',
  email: 'praveen.dev@example.com',
  links: {
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
  },
};

export const skills = [
  { label: 'Frontend', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'Supabase'] },
  { label: 'Cloud / AWS', items: ['AWS EC2', 'AWS S3', 'IAM', 'Cloud deployment'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Agile delivery'] },
];

export const projects = [
  {
    number: '01',
    title: 'Portfolio platform',
    description: 'A focused personal portfolio with a responsive React frontend, Express contact API, and Supabase persistence.',
    stack: 'React · Node · Express · Supabase',
    link: '#contact',
  },
  {
    number: '02',
    title: 'Workflow dashboard',
    description: 'A data-rich workspace that turns recurring team operations into fast, scannable actions and clear status.',
    stack: 'React · REST APIs · PostgreSQL',
    link: '#projects',
  },
  {
    number: '03',
    title: 'Cloud-ready service',
    description: 'A modular backend foundation designed for predictable deployments, secure configuration, and easy observability.',
    stack: 'Node · Express · AWS · Git',
    link: '#skills',
  },
];
