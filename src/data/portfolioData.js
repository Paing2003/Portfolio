export const profileData = {
  name: 'Paing Lin Hein',
  initials: 'PLH',
  role: 'Web Developer · WordPress, React & PHP',
  tagline:
    'Building reliable WordPress websites, custom PHP solutions, and modern React interfaces.',
  bio:
    'Web Developer with 1+ year of hands-on experience as a WordPress Developer, backed by NCC Level 4 & Level 5 Diplomas in Computing. I work across WordPress, PHP, JavaScript, React.js, and MySQL to deliver fast, responsive, and maintainable web solutions.',
  availability: 'Open for Web Developer Roles & Collaborations',
  location: 'Myanmar · Remote Friendly',
  timezone: 'MMT (UTC+6:30)',
  email: 'painglinhein.dev@gmail.com',
  // Résumé file stored in /public (regenerate with `npm run generate-resume`).
  // Rename this to match your own PDF file if you replace it.
  resumeFileName: 'Paing-Lin-Hein-Resume.pdf',
  socials: {
    github: 'https://github.com/painglinhein',
    linkedin: 'https://linkedin.com/in/painglinhein',
    email: 'mailto:painglinhein.dev@gmail.com',
  },
};

export const statsData = [
  {
    value: '1+',
    label: 'Year Experience',
    detail: 'WordPress & Web Development',
    accent: 'from-sky-400 to-cyan-300',
  },
  {
    value: '4+',
    label: 'Live Projects',
    detail: 'Production WordPress & web builds',
    accent: 'from-emerald-400 to-teal-300',
  },
  {
    value: 'L4 & L5',
    label: 'NCC Diplomas',
    detail: 'UK-regulated Computing Diplomas',
    accent: 'from-indigo-400 to-sky-300',
  },
  {
    value: '100%',
    label: 'Responsive & Clean',
    detail: 'Maintainable code & smooth UI',
    accent: 'from-violet-400 to-indigo-300',
  },
];

export const skillCategories = ['All', 'WordPress & CMS', 'Frontend', 'Backend & Tools'];

export const coreSkills = [
  {
    name: 'WordPress',
    category: 'WordPress & CMS',
    level: '1+ Yr Production',
    proficiency: 92,
    summary:
      'Custom theme styling, Elementor & Gutenberg page builds, ACF custom fields, WooCommerce setup, and live site maintenance.',
    tags: ['Custom Themes', 'Elementor / Gutenberg', 'ACF', 'WooCommerce'],
  },
  {
    name: 'React.js',
    category: 'Frontend',
    level: 'Modern UI',
    proficiency: 82,
    summary:
      'Component-driven user interfaces, React Hooks, responsive single-page apps, and clean state & API integration.',
    tags: ['React Hooks', 'Vite', 'Component UI', 'SPA'],
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    level: 'Core Web',
    proficiency: 85,
    summary:
      'Interactive UI behaviors, DOM manipulation, async API fetching, form validation, and modular client-side scripts.',
    tags: ['ES6+', 'DOM & Events', 'Fetch / REST', 'Async/Await'],
  },
  {
    name: 'HTML5, CSS3 & Tailwind',
    category: 'Frontend',
    level: 'Responsive UI',
    proficiency: 94,
    summary:
      'Semantic HTML, mobile-first layouts, Tailwind CSS utility architecture, modern animations, and cross-browser polish.',
    tags: ['Tailwind CSS', 'CSS Grid / Flex', 'Responsive Design', 'Accessibility'],
  },
  {
    name: 'PHP & MySQL',
    category: 'Backend & Tools',
    level: 'CMS & Server',
    proficiency: 82,
    summary:
      'WordPress hooks, custom post types, template hierarchy overrides, PHP customization, and relational MySQL databases.',
    tags: ['PHP 8', 'WordPress Hooks', 'Custom Templates', 'MySQL'],
  },
  {
    name: 'Performance & SEO',
    category: 'WordPress & CMS',
    level: 'Optimization',
    proficiency: 88,
    summary:
      'Caching strategy, asset optimization, Core Web Vitals tuning, technical on-page SEO, backups, and security hardening.',
    tags: ['Core Web Vitals', 'Technical SEO', 'Caching', 'Security & Backups'],
  },
];

export const toolDock = [
  'Git & GitHub',
  'Elementor / Gutenberg',
  'ACF / CPT',
  'WooCommerce',
  'MySQL / phpMyAdmin',
  'WP-CLI',
  'cPanel & Hosting',
  'Yoast / RankMath',
  'npm & Vite',
  'Figma to Code',
];

// Add a GitHub repo link (githubUrl) to any project whenever you want to show a GitHub button too.
export const projectsData = [
  {
    title: 'Oh Good',
    domain: 'oh-good.net',
    category: 'WordPress',
    status: 'Live Website',
    summary:
      'Influencer marketing platform operated by Oh-Good Co., Ltd. connecting brands and advertisers with content creators for digital campaigns, built and maintained with WordPress.',
    stack: ['WordPress', 'PHP', 'CSS3', 'JavaScript', 'Responsive UI'],
    liveUrl: 'https://oh-good.net/',
    githubUrl: '',
  },
  {
    title: 'Son-Coop',
    domain: 'son-coop.kr',
    category: 'WordPress',
    status: 'Live Website',
    summary:
      'Responsive WordPress website featuring structured CMS content management, tailored page layouts, and cross-device optimization for smooth browsing.',
    stack: ['WordPress', 'PHP', 'CSS3', 'ACF', 'SEO'],
    liveUrl: 'https://son-coop.kr/',
    githubUrl: '',
  },
  {
    title: 'Art Bridge',
    domain: 'art-bridge.kr',
    category: 'WordPress',
    status: 'Live Website',
    summary:
      'WordPress website designed for clean visual presentation, easy editorial updates, and fast mobile-first loading performance.',
    stack: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'Responsive UI'],
    liveUrl: 'https://art-bridge.kr/',
    githubUrl: '',
  },
  {
    title: 'PT Wardrobe',
    domain: 'ptwardrobe.vercel.app',
    category: 'Web Project',
    status: 'Live on Vercel',
    summary:
      'Modern responsive web project deployed on Vercel, crafted for clean visual layout, intuitive navigation, and smooth desktop and mobile experiences.',
    stack: ['React.js', 'JavaScript', 'CSS3', 'Vercel'],
    liveUrl: 'https://ptwardrobe.vercel.app/',
    githubUrl: '',
  },
];

export const experienceData = [
  {
    period: '1+ Year Experience',
    role: 'WordPress & Web Developer',
    company: 'Web Development Role',
    type: 'Production Web & CMS Delivery',
    current: true,
    summary:
      'Hands-on production experience designing, customizing, and maintaining live WordPress websites and responsive front-end web projects.',
    highlights: [
      'Built, customized, and maintained live WordPress websites including oh-good.net, son-coop.kr, and art-bridge.kr with responsive layouts across desktop and mobile.',
      'Configured Custom Post Types, ACF fields, and custom PHP snippets so teams can manage pages and content cleanly.',
      'Optimized mobile responsiveness, page loading speed, technical on-page SEO structure, and regular site backups/security checks.',
      'Used JavaScript (ES6+), React.js, HTML5, CSS3, and Tailwind CSS to build modern web interfaces and deployed projects such as ptwardrobe.vercel.app.',
    ],
    stack: ['WordPress', 'PHP', 'JavaScript', 'React.js', 'HTML5', 'CSS3', 'MySQL'],
  },
];

export const servicesData = [
  {
    id: 'wordpress',
    title: 'WordPress Website Development',
    description:
      'Responsive business websites, theme customization, Elementor/Gutenberg layouts, and ACF-powered CMS structures built for easy editing.',
    deliverables: ['Theme Customization', 'ACF & Custom Post Types', 'Mobile-First Layouts'],
  },
  {
    id: 'cms',
    title: 'Custom PHP & CMS Enhancements',
    description:
      'Tailored WordPress template overrides, hooks, WooCommerce storefront adjustments, and MySQL-backed content workflows for real teams.',
    deliverables: ['WordPress Hooks & PHP', 'WooCommerce Setup', 'Custom Page Templates'],
  },
  {
    id: 'frontend',
    title: 'React.js & Modern Frontend UI',
    description:
      'Fast, interactive interfaces crafted with React.js, JavaScript (ES6+), and Tailwind CSS with smooth responsiveness across devices.',
    deliverables: ['React + Tailwind UI', 'Interactive Components', 'Figma-to-Code Builds'],
  },
  {
    id: 'optimization',
    title: 'Speed, SEO & Maintenance',
    description:
      'Improve site load performance, fix responsive or plugin issues, set up backups, and keep live WordPress and web projects healthy.',
    deliverables: ['Performance Tuning', 'Bug Fixes & Updates', 'Security & Backups'],
  },
];

export const educationData = [
  {
    period: 'NCC Education (UK)',
    title: 'Level 5 Diploma in Computing (L5DC)',
    institution: 'NCC Education Accredited Centre',
    status: 'Level 5 Diploma',
    description:
      'Higher-level computing diploma focused on full-stack web engineering, software development lifecycles, database systems, and agile project delivery.',
    coursework: [
      'Dynamic Websites & Web Dev',
      'Agile Software Development',
      'Database Design & Development',
      'Information Systems Analysis',
    ],
  },
  {
    period: 'NCC Education (UK)',
    title: 'Level 4 Diploma in Computing (L4DC)',
    institution: 'NCC Education Accredited Centre',
    status: 'Level 4 Diploma',
    description:
      'Core computing foundation covering website design and development, object-oriented programming, relational databases, and computer systems.',
    coursework: [
      'Designing & Developing a Website',
      'Object-Oriented Programming',
      'Relational Databases (SQL)',
      'Computer Systems & Networks',
    ],
  },
];
