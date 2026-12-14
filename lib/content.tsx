export type Lang = 'es' | 'en'

export const NAV_SECTIONS = [
  { id: 'about', es: 'Sobre mí', en: 'About' },
  { id: 'skills', es: 'Habilidades', en: 'Skills' },
  { id: 'projects', es: 'Proyectos', en: 'Projects' },
  { id: 'certifications', es: 'Certificaciones', en: 'Certifications' },
  { id: 'contact', es: 'Contacto', en: 'Contact' },
] as const

export type SkillLevel = 'advanced' | 'intermediate' | 'learning' | 'basic'

export const LEVEL_LABEL: Record<SkillLevel, { es: string; en: string }> = {
  advanced: { es: 'Avanzado', en: 'Advanced' },
  intermediate: { es: 'Intermedio', en: 'Intermediate' },
  learning: { es: 'Aprendiendo', en: 'Learning' },
  basic: { es: 'Básico', en: 'Basic' },
}

export const TECH_STACK: {
  name: string
  logo: string
  level: SkillLevel
}[] = [
    { name: 'JavaScript', logo: '/logos/javascript.svg', level: 'advanced' },
    { name: 'HTML5', logo: '/logos/html5.svg', level: 'advanced' },
    { name: 'CSS3', logo: '/logos/css3.svg', level: 'advanced' },
    { name: 'GitHub', logo: '/logos/github.svg', level: 'advanced' },
    { name: 'VS Code', logo: '/logos/vscode.svg', level: 'advanced' },
    { name: 'React', logo: '/logos/react.svg', level: 'intermediate' },
    { name: 'Java', logo: '/logos/java.svg', level: 'intermediate' },
    { name: 'Spring Boot', logo: '/logos/spring.svg', level: 'intermediate' },
    { name: 'PostgreSQL', logo: '/logos/postgresql.svg', level: 'intermediate' },
    { name: 'Excel', logo: '/logos/excel.svg', level: 'intermediate' },
    { name: 'Git', logo: '/logos/git.svg', level: 'intermediate' },
    { name: 'MySQL', logo: '/logos/mysql.svg', level: 'intermediate' },
    { name: 'Bootstrap', logo: '/logos/bootstrap.svg', level: 'intermediate' },
    { name: 'Vite', logo: '/logos/vite.svg', level: 'intermediate' },
    { name: 'Postman', logo: '/logos/postman.svg', level: 'intermediate' },
    { name: 'TypeScript', logo: '/logos/typescript.svg', level: 'learning' },
    { name: 'Node.js', logo: '/logos/nodejs.svg', level: 'learning' },
    { name: 'Next.js', logo: '/logos/nextjs.svg', level: 'learning' },
    { name: 'Power BI', logo: '/logos/powerbi.svg', level: 'basic' },
    { name: 'Python', logo: '/logos/python.svg', level: 'basic' },
    { name: 'Supabase', logo: '/logos/supabase.svg', level: 'intermediate' },
  ]

export const FOCUS_AREAS = [
  {
    icon: 'network',
    es: {
      title: 'Fundamentos de Redes',
      desc: 'Modelos TCP/IP y OSI, direccionamiento, protocolos y conceptos base de infraestructura de red.',
    },
    en: {
      title: 'Networking Fundamentals',
      desc: 'TCP/IP and OSI models, addressing, protocols and core network infrastructure concepts.',
    },
  },
  {
    icon: 'server',
    es: { title: 'Arquitectura de Software', desc: 'Diseño por capas, patrón DAO y APIs REST para construir sistemas mantenibles y escalables.' },
    en: { title: 'Software Architecture', desc: 'Layered design, DAO pattern and REST APIs to build maintainable, scalable systems.' }
  },
  {
    icon: 'database',
    es: {
      title: 'Big Data',
      desc: 'Fundamentos del procesamiento y análisis de grandes volúmenes de datos para la toma de decisiones',
    },
    en: {
      title: 'Big Data',
      desc: 'Foundations of processing and analyzing large data volumes to support decision making.',
    },
  },
  {
    icon: 'shield',
    es: {
      title: 'Ethical Hacking',
      desc: 'Principios de ciberseguridad ofensiva y defensiva, análisis de vulnerabilidades y buenas prácticas."',
    },
    en: {
      title: 'Ethical Hacking',
      desc: 'Offensive and defensive cybersecurity principles, vulnerability analysis and best practices.',
    },
  },
] as const

export const TIMELINE = [
  {
    es: { org: 'ONPE', role: 'Coordinación', desc: 'Coordinación operativa en procesos electorales, trabajo bajo presión y liderazgo de equipo.' },
    en: { org: 'ONPE', role: 'Coordination', desc: 'Operational coordination in electoral processes, teamwork under pressure and leadership.' },
  },
  {
    es: { org: 'PIXEL', role: 'Producción', desc: 'Producción y logística de eventos, gestión de tiempos y resolución de imprevistos.' },
    en: { org: 'PIXEL', role: 'Production', desc: 'Event production and logistics, time management and problem solving.' },
  },
  {
    es: { org: 'Soporte Operativo', role: 'Soporte', desc: 'Atención y soporte operativo, orientación al detalle y responsabilidad.' },
    en: { org: 'Operational Support', role: 'Support', desc: 'Operational support and assistance, attention to detail and responsibility.' },
  },
]

export const PROJECTS = [
  {
    id: 'perubus',
    stack: ['React', 'Spring Boot', 'CSS', 'Java', 'PostgreSQL', 'REST API', 'Docker', 'Git'],
    accent: 'from-sky-500/20 to-primary/20',
    image: '/capturas/perubus.png',
    es: {
      title: 'PeruBus Cargo - Sistema de Gestión Logística',
      desc: 'Sistema web para la gestión logística y trazabilidad de encomiendas de PeruBus S.A. Permite registrar y cotizar envíos, emitir comprobantes y etiquetas QR, crear manifiestos de carga por bus y ruta, actualizar estados logísticos y ofrecer a los clientes un portal de autogestión para seguir sus encomiendas.'
    },
    en: {
      title: 'PeruBus Cargo - Logistics Management System',
      desc: 'Web-based logistics and parcel-tracking system for PeruBus S.A. It supports shipment registration and quotes, receipt and QR-label generation, load manifests by bus and route, logistics status updates, and a self-service portal where customers can track their shipments.'
    },
    code: 'https://github.com/adro322/perubus-system',
    demo: 'https://perubus-frontend.vercel.app/',
  },
  {
    id: 'barberia',
    stack: ['React.js', 'Vite', 'Tailwind CSS','Spring Boot', 'Java','PostgreSQL', 'JWT'],
    accent: 'from-amber-500/20 to-primary/20',
    image: '/capturas/barberia.png',
    es: { 
      title: 'Barber Ves - Sistema de Control Interno',
      desc: 'Sistema web Full Stack MVC para la gestión operativa y financiera de una barbería, con autenticación JWT, control por roles, inventario automático y reportes en Excel.' 
    },
    en: { 
      title: 'Barber Ves - Internal Control System',
      desc: 'Full Stack MVC web system for barbershop operational and financial management, featuring JWT authentication, role-based access, automated inventory, and Excel reports.' 
    },
    code: 'https://github.com/adro322/barber-system',
    demo: 'https://barberves-deko451s-projects.vercel.app/',
  },
  {
    id: 'spotify',
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Spotify API', 'Recharts', 'Axios'],
    accent: 'from-primary/25 to-cyan-500/20',
    image: '/capturas/spotify.png', 
    es: { 
      title: 'Spotify Favs - Music Analytics Dashboard',
      desc: 'Dashboard interactivo de análisis musical que consume la API de Spotify para procesar y visualizar estadísticas de reproducción en tiempo real, incluyendo canciones principales, artistas favoritos y géneros musicales por períodos de tiempo.' 
    },
    en: { 
      title: 'Spotify Favs - Music Analytics Dashboard',
      desc: 'Interactive music analytics dashboard consuming the Spotify API to process and visualize real-time playback statistics, featuring top tracks, favorite artists, and genre breakdowns across time periods.' 
    },
    code: 'https://github.com/adro322/spotify-favs',
    demo: 'https://spotify-favs-iota.vercel.app/',
  },
  {
    id: 'minimarket',
    stack: ['Java', 'Spring Boot', 'Supabase', 'PostgreSQL', 'JavaScript', 'HTML/CSS','Bootstrap'],
    accent: 'from-emerald-500/20 to-primary/20',
    image: '/capturas/minimarket.png', 
    es: { 
      title: 'Minimarket System - E-commerce & Admin Dashboard',
      desc: 'Plataforma web Full Stack multi-página (Inicio, Tienda, Carrito, Admin) con Spring Boot y Supabase. Incluye sistema de autenticación, control de inventario CRUD, carrito de compras y panel de métricas y reportes de ventas históricas.' 
    },
    en: { 
      title: 'Minimarket System - E-commerce & Admin Dashboard',
      desc: 'Multi-page Full Stack web platform (Home, Store, Cart, Admin) built with Spring Boot and Supabase. Features authentication, CRUD inventory control, shopping cart, and historical sales analytics dashboard.' 
    },
    code: 'https://github.com/adro322/minimarket-system',
    demo: '', 
  },
  {
    id: 'academie',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    accent: 'from-rose-500/20 to-orange-500/20',
    image: '/capturas/academie.png', 
    es: { 
      title: 'Académie Culinaire de Lima',
      desc: 'Sitio web responsivo desarrollado como proyecto académico. Presenta una academia culinaria ficticia con un catálogo de cursos interactivo y un simulador de registro de alumnos.' 
    },
    en: { 
      title: 'Culinary Academy of Lima',
      desc: 'Responsive website developed as an academic project. Features a fictitious culinary academy with an interactive course catalog and a student registration simulator.' 
    },
    code: 'https://github.com/adro322/curso-cocina-paginaweb.git', 
    demo: 'https://adro322.github.io/curso-cocina-paginaweb/', 
  },

]

export const CERTIFICATIONS = [
  {
    id: 'excel',
    issuer: 'CTIC UNI',
    link: 'https://drive.google.com/file/d/1mTqSKaqUS-axoFSGtiA3EnivWVtGeXQj/view?usp=sharing',
    previewImage: '/certificados/excel.png',
    es: { title: 'Análisis de Datos con Excel 9na Edición', desc: 'Formación en análisis y visualización de datos con Excel avanzado, tablas dinámicas y dashboards.' },
    en: { title: 'Data Analysis with Excel 9th Edition', desc: 'Training in data analysis and visualization with advanced Excel, pivot tables and dashboards.' },
  },
  {
    id: 'bigdata',
    issuer: 'CTIC UNI',
    link: 'https://drive.google.com/file/d/1oBiK0jMlqnkh4V0SJHCN_qzvYePp9MFD/view?usp=drive_link',
    previewImage: '/certificados/bigdata.png',

    es: { 
      title: 'Ciencia de Datos 2: Big Data 9na Edición', 
      desc: 'Formación avanzada en procesamiento, análisis y gestión de grandes volúmenes de datos (Big Data).' 
    },
    en: { 
      title: 'Data Science 2: Big Data 9th Edition', 
      desc: 'Advanced training in processing, analysis, and management of large data volumes (Big Data).' 
    },
  },
  {
    id: 'ethical',
    issuer: 'CTIC UNI',
    link: 'https://drive.google.com/file/d/1IM5xjIGTTQMgxDqA3wH0S6T-6dVxpvGN/view?usp=sharing',
    previewImage: '/certificados/ethicalhacking.png',
    es: { 
      title: 'Ciberseguridad: Ethical Hacking (C|EH) 9na Edición', 
      desc: 'Fundamentos de ciberseguridad ofensiva, pruebas de penetración y protección de sistemas.' 
    },
    en: { 
      title: 'Cybersecurity: Ethical Hacking (C|EH) 9th Edition', 
      desc: 'Fundamentals of offensive cybersecurity, penetration testing and system protection.' 
    },
  },
  {
    id: 'powerbi',
    issuer: 'Netzun / Dionisio Romero University',
    link: 'https://drive.google.com/file/d/1Vrkg6IOya9Yp4MeUlgvms7pZHTYAuj7f/view?usp=sharing',
    previewImage: '/certificados/powerbi.png',
    es: { title: 'Power BI Básico', desc: 'Introducción al análisis de datos y creación de informes interactivos mediante Power BI.' },
    en: { title: 'Basic Power BI', desc: 'Introduction to data analysis and creation of interactive reports using Power BI.' },
  },
  {
    id: 'cyber-intro',
    issuer: 'Cisco Networking Academy',
    link: 'https://drive.google.com/file/d/1Ax7AkMFR2UD2WQIq5TwcI97HaOwgyk_K/view?usp=sharing',
    previewImage: '/certificados/cyber-intro.png',
    es: { title: 'Introducción a Ciberseguridad', desc: 'Fundamentos de ciberseguridad, identificación de amenazas comunes y buenas prácticas de protección digital.' },
    en: { title: 'Introduction to Cybersecurity', desc: 'Foundations of cybersecurity, identification of common threats, and digital protection best practices.' },
  },
  {
    id: 'endpoint-security',
    issuer: 'Cisco Networking Academy',
    link: 'https://drive.google.com/file/d/1IWbccGYLk1uc8V1C23AFjxeR3cxtVZGA/view?usp=sharing',
    previewImage: '/certificados/endpoint-security.png',
    es: { title: 'Seguridad de Endpoints', desc: 'Seguridad en terminales y dispositivos, mitigación de amenazas de red y evaluación de vulnerabilidades.' },
    en: { title: 'Endpoint Security', desc: 'Endpoint and device security, network threat mitigation, and vulnerability assessment.' },
  },
  {
    id: 'network-defense',
    issuer: 'Cisco Networking Academy',
    link: 'https://drive.google.com/file/d/1VUbX9sf75JIwlzQGLEO3Dt5gXcBMqKSp/view?usp=sharing',
    previewImage: '/certificados/network-defense.png',
    es: { title: 'Defensa de Redes', desc: 'Defensa de redes, configuración de medidas de seguridad en dispositivos y gestión de infraestructura.' },
    en: { title: 'Network Defense', desc: 'Network defense, configuration of security measures on devices, and infrastructure management.' },
  },
  {
    id: 'cyber-threat',
    issuer: 'Cisco Networking Academy',
    link: 'https://drive.google.com/file/d/1GeOMLw19cUfpY9yjBZZBr0cvmnptwmt4/view?usp=sharing',
    previewImage: '/certificados/cyber-threat.png',
    es: { title: 'Gestión de Ciberamenazas', desc: 'Gestión y análisis de ciberamenazas, marcos de cumplimiento normativo y respuesta a incidentes.' },
    en: { title: 'Cyber Threat Management', desc: 'Cyber threat management and analysis, compliance frameworks, and incident response.' },
  },
]

export const CONTACTS = {
  email: 'aazuloagaaybar@gmail.com',
  phone: '+51 944 940 122',
  linkedin: 'https://www.linkedin.com/in/adrianozuloaga',
  github: 'https://github.com/adro322 ',
}

export const T = {
  es: {
    nav: { resume: 'Descargar CV' },
    hero: {
      badge: 'Disponible para prácticas',
      subtitle:
        'Estudiante de Ingeniería de Sistemas | Software, Datos & Tecnología',
      desc: 'Estudiante de 8vo ciclo (Quinto/Décimo Superior). Bases sólidas en desarrollo de software, expandiendo mi perfil hacia infraestructura, ciberseguridad y análisis de datos. Autodidacta y responsable.',
      viewProjects: 'Ver Proyectos',
      downloadCv: 'Descargar CV',
    },
    about: {
      tag: 'Sobre mí',
      title: 'Formación & Experiencia',
      p1: 'Curso mis estudios de Ingeniería de Sistemas en la Universidad Tecnológica del Perú (UTP), manteniendo un desempeño de Quinto/Décimo Superior. Me apasiona construir software sólido y, a la par, expandir mi perfil hacia datos, redes y ciberseguridad.',
      p2: 'Mi objetivo es convertirme en un ingeniero integral capaz de moverse entre el desarrollo, la infraestructura y el análisis de datos.',
      timelineTitle: 'Experiencia (Habilidades blandas)',
    },
    skills: {
      tag: 'Habilidades',
      title: 'Áreas & Stack Tecnológico',
      areasTitle: 'Áreas en exploración',
      stackTitle: 'Stack Tecnológico',
    },
    projects: {
      tag: 'Proyectos',
      title: 'Cosas que he construido',
      code: 'Ver Código',
      demo: 'Demo',
      prev: 'Anterior',
      next: 'Siguiente',
    },
    certs: {
      tag: 'Certificaciones',
      title: 'Aprendizaje continuo',
      preview: 'Vista previa del diploma',
      viewCertificate: 'Ver certificado',
      prev: 'Anterior',
      next: 'Siguiente',
    },
    contact: {
      tag: 'Contacto',
      title: 'Trabajemos juntos',
      desc: 'Abierto a prácticas y oportunidades. ¡Conversemos!',
      email: 'Email',
      phone: 'Teléfono',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    nav: { resume: 'Download CV' },
    hero: {
      badge: 'Available for internships',
      subtitle:
        'Systems Engineering Student | Software, Data & Technology',
      desc: '8th-semester student (Fifth/Tenth Decile). Solid foundations in software development, expanding my profile toward infrastructure, cybersecurity and data analysis. Self-taught and responsible.',
      viewProjects: 'View Projects',
      downloadCv: 'Download CV',
    },
    about: {
      tag: 'About me',
      title: 'Education & Experience',
      p1: 'I am studying Systems Engineering at Universidad Tecnológica del Perú (UTP), keeping a fifth/tenth decile performance. I am passionate about building solid software while expanding my profile toward data, networking and cybersecurity.',
      p2: 'My goal is to become a well-rounded engineer able to move between development, infrastructure and data analysis.',
      timelineTitle: 'Experience (Soft skills)',
    },
    skills: {
      tag: 'Skills',
      title: 'Areas & Tech Stack',
      areasTitle: 'Areas in exploration',
      stackTitle: 'Tech Stack',
    },
    projects: {
      tag: 'Projects',
      title: 'Things I have built',
      code: 'View Code',
      demo: 'Demo',
      prev: 'Previous',
      next: 'Next',
    },
    certs: {
      tag: 'Certifications',
      title: 'Continuous learning',
      preview: 'Diploma preview',
      viewCertificate: 'View certificate',
      prev: 'Previous',
      next: 'Next',
    },
    contact: {
      tag: 'Contact',
      title: "Let's work together",
      desc: 'Open to internships and opportunities. Let us talk!',
      email: 'Email',
      phone: 'Phone',
      rights: 'All rights reserved.',
    },
  },
} as const
