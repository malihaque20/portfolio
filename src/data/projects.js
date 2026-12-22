export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web & Front-end' },
  { id: 'ux', label: 'UX / HCI' },
  { id: 'media', label: 'Media & Design' },
  { id: 'xr-health', label: 'Health & XR' }
]

export const projects = [
  {
    id: 'thesismanager',
    order: 1,
    title: 'ThesisManager',
    year: 'Apr – Jul 2026',
    shortLine: 'A central Single-Page Application (SPA) designed to digitize and optimize the entire bachelor\'s thesis workflow.',
    tags: ['web', 'ux'],
    status: 'done',
    featured: true,
    image: 'images/b5-logo.jpg',
    imageAlt: 'ThesisManager project logo',
    overview: 'Developed from April to July 2026 at HTW Berlin (B5 – Practical Project), ThesisManager is a Single-Page Application (SPA) digitizing the bachelor\'s thesis workflow from application to colloquium. Built by a team of five using Scrum, sprints, and structured project management, it replaces scattered emails and spreadsheets with a role-based platform. Though not rolled out due to security requirements, it was rated with 1.3 as the best Bachelor\'s project for implementation at IMI Showtime (featuring Bachelor\'s and Master\'s projects).',
    keyFeatures: [
      'Single Sign-On (SSO) & Smart Routing: Automatic HTW login with role detection for students, supervisors, examination board members, and administration.',
      'Role-Specific Dashboards: Clear views for transparent status tracking and request management.',
      'Automated Email Notifications: System updates for status changes, approvals, and deadlines.',
      'Dynamic PDF Export: Automated forms and colloquium minutes generated from live data.',
      'Excel Export (SheetJS): Export of application data for local archiving and processing.'
    ],
    contributions: [
      'Logo design and front-end development for the welcome screen, login, and application form.',
      'Repository management, documentation, and presentation support.',
      'Building and setting up the exhibition booth for the final Showtime presentation.'
    ],
    cardStack: 'Vue 3 · Vite · Tailwind CSS',
    techStackTitle: 'Tech Stack & Process',
    techStack: [
      'Frontend (Selected Views & UI): Vue 3 · Vue Router · Vite · Tailwind CSS · Branding & UI',
      'Backend & Deployment (Team): PocketBase · OIDC / OAuth2 · Docker · CI/CD (HTW Linux Server)',
      'Process: Scrum · Agile Sprints · Project Management'
    ],
    images: [
      { path: 'images/b5-logo.jpg', caption: 'Official Project Logo & Branding' },
      { path: 'images/welcome-screen.png', caption: 'Welcome Screen & Landing View' },
      { path: 'images/login-screen.png', caption: 'Secure Authentication & SSO' },
      { path: 'images/student-view-before.png', caption: 'Student Dashboard (Initial State)' },
      { path: 'images/student-view-after.png', caption: 'Student Dashboard (Application Submitted)' },
      { path: 'images/pdf-ansicht.png', caption: 'Dynamic PDF Generator View' },
      { path: 'images/sachbearbeiter-view.png', caption: 'Administration / Management Dashboard' }
    ],
    document: { path: 'docs/b5-showtime.pdf', title: 'Official Presentation & Documentation (PDF)' },
    links: {
      live: { label: 'IMI Showtime Project Page', url: 'https://showtime.f4.htw-berlin.de/ss26/bachelor/b5-digitalisierung-abschlussarbeitsmanagement/' },
      repo: { label: 'GitLab Repository — private university repo, access on request', url: 'https://gitlab.htw-berlin.de/s0594623/b5' }
    }
  },
  {
    id: 'anatomxr',
    order: 6,
    title: 'AnatoXR',
    shortLine: 'WebXR 3D anatomy learning board for Meta Quest and smartphone AR.',
    tags: ['xr-health', 'web'],
    status: 'wip',
    statusNote: 'Work in progress - concept stage, Dec 2026',
    featured: true,
    imageAlt: 'AnatoXR preview coming soon',
    overview: 'TODO: Describe the AnatoXR concept and learning experience.',
    keyFeatures: ['TODO: Add confirmed AnatoXR features.'],
    contributions: ['Pair development with a fellow student. TODO: Add confirmed personal contributions.'],
    techStack: ['A-Frame', 'Three.js', 'three-mesh-ui', 'Meta Quest', 'smartphone AR'],
    credits: '3D brain model source and licence: TODO',
    images: [],
    links: {}
  },
  {
    id: '115-ki-chatbot',
    order: 5,
    title: '115-KI-Chatbot - Human-AI interaction evaluation',
    year: '2026',
    shortLine: 'Evaluation of Berlin’s public service AI chatbot against the 18 Microsoft HAX guidelines, paired with concrete UX redesign sketches.',
    tags: ['ux'],
    status: 'done',
    featured: true,
    imageAlt: '115-KI-Chatbot HAX evaluation preview',
    overview: 'Conducted as a group project in Human-AI Interaction at HTW Berlin, this evaluation examines the 115-KI-Chatbot across all 18 Microsoft HAX guidelines and interaction phases. The goal was to assess reliability, transparency, error handling, and civic usability in a public-sector context and propose practical interface and prompt-level improvements.',
    keyFeatures: [
      'Systematic audit across all 18 Microsoft HAX guidelines (Initially, During Interaction, When Wrong, Over Time) with ratings and concrete test dialogues.',
      'Identification of reactive vs. proactive behavior: strong session context retention and data minimization, but hidden entry points and unclear upfront capabilities.',
      'Redesign sketches for entry visibility, topic tiles, progressive disclosure, disambiguation quick-replies, and clearer scope/version transparency.',
      'Cross-group comparison and synthesis of recurring UX patterns across public administration chatbots.'
    ],
    contributions: ['Group project at HTW Berlin. I analyzed guidelines G1 (Make clear what the system can do), G7 (Support efficient invocation), and G12 (Remember recent interactions) with test cases, rationales, and HAX pattern proposals, and contributed to the presentation and overall synthesis.'],
    techStack: ['Microsoft HAX Guidelines', 'UX Evaluation', 'Interaction Design', 'Wireframe / UI Sketches'],
    images: [
      { path: null, caption: 'Core Diagnosis: Reactive vs. Proactive Behavior' },
      { path: null, caption: 'Entry Point & Capability Clarity (G1 & G7)' },
      { path: null, caption: 'Session Context Retention Example (G12)' },
      { path: null, caption: 'Proposed Solution: Start Widget & Topic Tiles' },
      { path: null, caption: 'Proposed Solution: Disambiguation & Progressive Disclosure' }
    ],
    document: { path: 'docs/115-berlin-b-presentation.pdf', title: 'Presentation Summary (PDF)' },
    links: {}
  },
  {
    id: 'chromatic-bodies',
    order: 2,
    title: 'Chromatic Bodies',
    year: 'Dec 2025 – Feb 2026',
    shortLine: 'Self-conceived fashion editorial magazine with a four-stage color narrative. Made with Affinity Suite.',
    tags: ['media'],
    status: 'done',
    featured: true,
    image: 'images/magazine-cover.png',
    imageAlt: 'Cover of the Chromatic Bodies fashion editorial magazine',
    overview: 'Self-conceptualized fashion and lifestyle editorial created for an elective course at HTW Berlin (Winter 2025/26), inspired by Vogue, Dazed, and i-D. Uses a four-part color system to guide the visual narrative from closeness to essence. Graded with 1.0.',
    keyFeatures: [
      'RED — Presence: Closeness, pulse, physicality, and intense tension.',
      'WARMTH — In Light: Transition toward light, openness, skin, and warmth.',
      'BLUE — Distance: Withdrawal, coldness, and observation.',
      'MONOCHROME — Form: Reduction to structure and silhouette, leaving the body as an abstract form.'
    ],
    contributions: [
      'Developed the editorial concept, color-meaning system, and visual storytelling.',
      'Curated, edited, and retouched imagery in Affinity Photo.',
      'Illustrated symbolic vectors (hands, body, Red String motif) bridging realism and symbolism.',
      'Built the final layout in Affinity Publisher using grids, paragraph styles, and typography.'
    ],
    techStackTitle: 'Tools',
    techStack: ['Affinity Photo', 'Affinity Designer', 'Affinity Publisher'],
    document: { path: 'docs/magazin-chromatic-bodies.pdf', title: 'Complete Magazine / Editorial Booklet (PDF)' },
    images: [
      { path: 'images/pixel-original.jpg', caption: 'The unedited picture before using Affinity Photo' },
      { path: 'images/pixel-final.jpg', caption: 'The final edited picture using Affinity Photo' },
      { path: 'images/screenshot-vektor-body.png', caption: 'Making of the vector graphic "body", used in the cover' },
      { path: 'images/screenshot-vektor-hands.png', caption: 'Making of the vector graphic "hands", used in blue' },
      { path: 'images/screenshot-vektor-red-string.png', caption: 'Making of the vector graphic "red string", used in blue' }
    ],
    links: {
      live: { label: 'View project on LinkedIn', url: 'https://www.linkedin.com/in/maliha-haque-dev/' }
    }
  },
  {
    id: 'buddoo',
    order: 3,
    title: 'Buddoo',
    year: '2025',
    shortLine: 'A calm, minimalist student productivity space combining notes, tasks, focus timers, and scheduling.',
    tags: ['web'],
    status: 'done',
    featured: false,
    image: 'images/b-home-screen.jpeg',
    imageAlt: 'Buddoo home screen showing the workspace overview',
    overview: 'Built in a three-person team, Buddoo was my first real web project. I keep it in my portfolio to document my early learning curve in front-end structure, auth flows, and client-side integration.',
    keyFeatures: [
      'Account registration and sign-in.',
      'Notes: create, save, delete, custom categories with filtering, and PDF export.',
      'Daily to-do lists split by time block with status tracking.',
      'Customizable Pomodoro timer.',
      'Calendar for deadlines and assignments.'
    ],
    contributions: [
      'Initial front-end architecture and file organization after a tech-stack change.',
      'Homepage structure, animated hero section, and main navigation.',
      'Notes module (HTML, CSS, JS, responsive layout, and backend integration).'
    ],
    cardStack: 'HTML · CSS3 · JavaScript · Responsive Design · localStorage',
    techStack: ['HTML', 'CSS3', 'JavaScript', 'Flexbox & Grid', 'Responsive Design', 'localStorage', 'JSON'],
    document: { path: 'docs/buddoo-project-doc.pdf', title: 'Full Project Documentation' },
    images: [
      { path: 'images/b-home-screen.jpeg', caption: 'Home page after login: overview and access to the main features' },
      { path: 'images/b-login.jpeg', caption: 'Login interface where users enter their credentials' },
      { path: 'images/b-nav-main.jpeg', caption: 'Main navigation bar for moving between sections' },
      { path: 'images/b-nav-small.jpeg', caption: 'Responsive navigation bar (small screen)' },
      { path: 'images/b-notes.jpeg', caption: 'Notes section: categories, text styles (bold / italic / larger font) and PDF export' },
      { path: 'images/b-pomodoro.jpeg', caption: 'Pomodoro timer to support time management and focus during study sessions' },
      { path: 'images/b-events.jpeg', caption: 'Events and calendar section for appointments and assignments' }
    ],
    links: {
      repo: { label: 'GitHub Repository', url: 'https://github.com/Sophy408/BuddooWebApplication' }
    }
  },
  {
    id: 'personal-portfolio',
    order: 4,
    title: 'Personal Portfolio',
    year: 'Live since Dec 2026',
    shortLine: 'An evolving space built to reflect my work, design taste, and personality, moving from a Canva concept to a Vue 3 front-end.',
    tags: ['web', 'media'],
    status: 'done',
    featured: false,
    image: 'images/inspo-whoami.png',
    imageAlt: 'Original Canva visual direction for the personal portfolio',
    overview: 'Started casually in October 2026 and built intensively and launched in December 2026, this is a living project I continuously refine and expand. I wanted a site that goes beyond a standard CV to reflect both my work and my personality.',
    keyFeatures: [
      'Original Canva drafts documented alongside the live site to show the design-to-code evolution.',
      'Responsive gallery, category filters, and expandable project modals with embedded PDFs.',
      'Custom interaction flow, including the lotus entry animation and fanned skillcard deck.'
    ],
    contributions: [
      'Conceived the full visual system, section order, interaction concepts, and animations in Canva.',
      'Built the core front-end structure and made all final design and technical decisions.',
      'Used GitHub Copilot (VS Code), Claude, and Gemini as iterative partners to explore options and debug, reviewing and testing every adopted suggestion.'
    ],
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Canva', 'GitHub Copilot', 'Claude', 'Gemini'],
    images: [
      { path: 'images/canva-welcome-page.png', caption: 'Welcome Page editor view: lotus concept and entry interaction' },
      { path: 'images/canva-hero-page.png', caption: 'Hero Section editor view: zine layout and section flow' },
      { path: 'images/canva-skillcards.png', caption: 'Skillcards overview: fanned card deck and layer structure' },
      { path: 'images/canva-skillcard-code.png', caption: 'Skillcard detail: individual card concept for Code' }
    ],
    links: {
      repo: { label: 'GitHub Repository', url: 'https://github.com/malihaque20/portfolio' }
    }
  },
  {
    id: 'medical-data',
    order: 7,
    title: 'Medical Data',
    shortLine: 'University module exploring Python data visualisation and bioinformatics basics.',
    tags: ['xr-health'],
    status: 'wip',
    statusNote: 'In progress',
    featured: false,
    imageAlt: 'Medical Data project preview coming soon',
    overview: 'TODO: Add a description of the university module and its goals.',
    keyFeatures: ['TODO: Add confirmed module features or outcomes.'],
    contributions: ['TODO: Add confirmed personal contributions.'],
    techStack: ['Python', 'Data visualisation', 'Bioinformatics (basics)'],
    images: [],
    links: {}
  }
]

