const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

// All portfolio content preserved from the original site
export const personalInfo = {
  name: 'Lokesh Patil',
  role: 'Full Stack Developer',
  email: 'lokeshpatil5527@gmail.com',
  phone: '9322970317',
  linkedin: 'https://www.linkedin.com/in/lokesh-patil-7a19532b5',
  github: 'https://github.com/Iml0kesh18',
  liveDemo: 'https://artexhibition.onrender.com',
  resume: asset('Lokesh_Patil_Resume.pdf'),
  javascriptCertificate: asset('Javascript_Certificate.pdf'),
  profileImage: asset('profile.jpg'),
  heroDescription:
    "I enjoy building useful web applications and learning the parts of development that make a product feel polished, reliable, and easy to use.",
  typingPhrases: ['Full Stack Developer', 'Java & Spring Boot', 'React & MySQL', 'Problem Solver'],
};

export const projects = [
  {
    id: 1,
    title: 'Art Exhibition Platform',
    description:
      'A web-based exhibition platform for displaying artists, events, and gallery content in a simple and engaging way.',
    category: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Python', 'Django', 'MySQL'],
    image: asset('art-exhibit.png'),
    github: '#',
    live: personalInfo.liveDemo,
    accent: ['#5691ff', '#d17cff'],
  },
  {
    id: 2,
    title: 'Student Management System',
    description:
      'A Java-based system for managing student records, academic activity, and basic institutional workflows.',
    category: 'java',
    tags: ['Java', 'MySQL'],
    image: asset('student-management.jpg'),
    github: '#',
    live: '#',
    accent: ['#58b0ff', '#6b6dff'],
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description:
      'A personal portfolio site designed to present my work clearly, with a modern layout and a focus on smooth user experience.',
    category: 'web',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?fit=crop&w=900&q=80',
    github: '#',
    live: '#',
    accent: ['#6b6dff', '#d17cff'],
  },
  {
    id: 4,
    title: 'E-Commerce Website',
    description:
      'An online shopping experience built with React and a backend API flow designed to feel practical and responsive.',
    category: 'react',
    tags: ['React', 'Spring Boot'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?fit=crop&w=900&q=80',
    github: '#',
    live: '#',
    accent: ['#d17cff', '#ff7eb3'],
  },
];

export const skillGroups = [
  {
    id: 'languages',
    label: 'Programming Languages',
    skills: [
      { name: 'Java', progress: 90, description: 'Strong command of Java with solid backend development skills.' },
      { name: 'JavaScript', progress: 98, description: 'Client-side logic, DOM interaction, and interactive web experiences.' },
      { name: 'HTML5', progress: 100, description: 'Semantic structure, accessibility, and standards-compliant markup.' },
      { name: 'CSS3', progress: 100, description: 'Responsive design, flexbox, grid, and modern visual effects.' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    skills: [
      { name: 'Bootstrap', progress: 100, description: 'Responsive grid system and pre-built component library.' },
      { name: 'React', progress: 100, description: 'Component-driven development and interactive user interfaces.' },
      { name: 'Angular', progress: 100, description: 'Modern frontend framework development with TypeScript.' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    skills: [
      { name: 'Java', progress: 90, description: 'Reliable backend logic and object-oriented application development.' },
      { name: 'Spring Boot', progress: 89, description: 'REST APIs and scalable backend services with Spring Boot.' },
      { name: 'MySQL', progress: 90, description: 'Database design, queries, and relational data modeling.' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: [
      { name: 'Git', progress: 92, description: 'Version control, branching, and release workflows.' },
      { name: 'GitHub', progress: 90, description: 'Repository management and developer collaboration.' },
      { name: 'VS Code', progress: 94, description: 'Modern coding environment and productivity tooling.' },
      { name: 'AI Tools', progress: 70, description: 'Experienced with ChatGPT, Claude AI, and Gemini prompts for development, debugging, and idea generation.' },
    ],
  },
];

export const education = [
  {
    year: '10th',
    title: 'Secondary Education',
    subtitle: '10th Standard',
    detail: 'G S HighSchool Amalaner',
  },
  {
    year: '12th',
    title: 'Higher Secondary Education',
    subtitle: '12th Standard',
    detail: 'Jay Yogeswar Science College',
  },
  {
    year: '2026',
    title: 'Bachelor of Technology in Computer Engineering',
    subtitle: 'Computer Engineering',
    detail: 'Graduation Year: 2026',
  },
];

export const certifications = [
  {
    icon: 'IT',
    title: 'IT Vedant Java Full Stack Development Course Completion',
    description: 'Completed Java full stack development training.',
    link: '#',
  },
  {
    icon: 'JS',
    title: 'JavaScript Certification',
    description: 'HackerRank JavaScript certification.',
    link: personalInfo.javascriptCertificate,
  },
];

export const stats = [
  { value: '4', label: 'Projects' },
  { value: '2026', label: 'Graduate' },
  { value: 'Full Stack', label: 'Developer' },
  { value: 'Problem', label: 'Solver' },
];

export const aboutCards = [
  {
    title: 'Academic Projects',
    text: 'Hands-on coursework and personal web applications built with Java, Spring Boot, React, and MySQL.',
  },
  {
    title: 'Projects',
    text: '4 completed projects are showcased here, covering web development and full stack implementation.',
  },
  {
    title: 'Technologies',
    text: 'Java, Spring Boot, React, MySQL, HTML, CSS, JavaScript, Git and modern web tooling.',
  },
];
