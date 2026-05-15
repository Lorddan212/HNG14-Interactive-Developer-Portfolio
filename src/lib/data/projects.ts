import type { Project } from '$types/project';

export const projects: Project[] = [
  {
    slug: 'danauto',
    title: 'DanAuto',
    description:
      'Live automobile website with a luxury brand experience, searchable car catalog, services, gallery, and contact flow.',
    longDescription:
      'DanAuto is a live multi-page automobile website built as a polished front-end experience for an automotive brand. It combines a dark luxury visual system, animated page transitions, reusable components, Naira-based vehicle pricing, brand storytelling, catalog browsing, car detail pages, services, gallery content, and a contact/booking flow.',
    role: 'Frontend application build',
    status: 'Live frontend project',
    scope: [
      'Home, About, Services, Gallery, Cars, Car Details, and Contact pages',
      'Searchable and filterable automotive catalog',
      'Vehicle detail pages with specs, highlights, and gallery images',
      'Animated navigation, loading screen, and page transitions',
      'Responsive layouts for mobile, tablet, and desktop'
    ],
    challenge:
      'The project needed to feel premium and visual while still supporting practical browsing flows such as car search, filters, vehicle details, and contact/booking actions.',
    approach:
      'I structured the app with React Router pages, reusable components, Tailwind styling, Framer Motion transitions, and centralized catalog data so the experience stays consistent across the brand pages and car browsing flow.',
    outcome:
      'The result is a production-build-ready frontend deployed on Vercel, focused on presentation, catalog browsing, branded storytelling, and customer inquiries without exposing a backend or database layer.',
    technologies: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router DOM', 'Lucide React'],
    category: 'Automotive',
    featured: true,
    accent: '#4affac',
    gradient: 'from-neon/20 via-electric/20 to-violet/18',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Routes', value: '7+' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://dan-automobile.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/Dan-Automobile',
    screenshotUrl: '/images/projects/danauto.webp.jpg',
    imageAlt: 'Luxury automobile website interface preview for DanAuto'
  },
  {
    slug: 'dabono-construction',
    title: 'Dabono Construction',
    description: 'Business website structure for construction services, project proof, and client inquiries.',
    longDescription:
      'Dabono Construction is a service-business website concept for a construction company. It is designed around company credibility, core services, project proof, and clear ways for potential clients to ask for estimates or consultations.',
    role: 'Business website UI build',
    status: 'Company site concept',
    scope: [
      'Service overview sections',
      'Project-proof and trust-signal layout',
      'Clear contact and inquiry paths',
      'Responsive structure for local business browsing'
    ],
    challenge:
      'Construction clients usually need confidence quickly: what the company does, what it has handled, and how to start a conversation.',
    approach:
      'I prioritized plain service language, strong section hierarchy, trust-building content, and direct contact placement.',
    outcome:
      'The direction can support a small or growing construction brand that needs a credible online presence without unnecessary complexity.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI Implementation'],
    category: 'Corporate',
    featured: false,
    accent: '#f4c05d',
    gradient: 'from-gold/24 via-electric/14 to-violet/14',
    metrics: [
      { label: 'Role', value: 'Website UI' },
      { label: 'Focus', value: 'Lead flow' },
      { label: 'Status', value: 'Business site' }
    ],
    liveUrl: 'https://www.dabono-construction.com/',
    githubUrl: 'https://github.com/thinkficial/solid-succotash',
    screenshotUrl: '/images/projects/dabono-construction.webp.jpg',
    imageAlt: 'Construction company interface preview for Dabono Construction'
  },
  {
    slug: 'paradize-hair-store',
    title: 'Paradize Hair Store',
    description:
      'Live multi-page hair vendor website with product showcase, category filtering, gallery lightbox, and contact options.',
    longDescription:
      'Paradize Hair Store is a live static frontend website built for a hair vendor brand. It presents premium human hair products, wigs, services, gallery content, customer contact options, and brand information across a polished multi-page experience.',
    role: 'Static frontend website build',
    status: 'Live frontend project',
    scope: [
      'Home, About, Services, Products, Gallery, and Contact pages',
      'Product showcase with quick-view interactions and category filtering',
      'Gallery filtering with lightbox preview',
      'Dark and light theme toggle',
      'Contact form validation, newsletter interaction, WhatsApp CTA, and phone CTA'
    ],
    challenge:
      'The website needed to help a hair brand look professional online while making products, services, gallery items, and contact actions easy for customers to find.',
    approach:
      'I built a responsive multi-page static site with HTML, CSS, vanilla JavaScript, Bootstrap 5, animated canvas effects, smooth scroll behavior, reveal-on-scroll animation, product filters, gallery previews, and client-side form feedback.',
    outcome:
      'The result is a deployed frontend website that gives Paradize Hair Store a polished online presence for product discovery, service presentation, visual proof, and customer inquiries without requiring a backend database.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Bootstrap Icons', 'Google Fonts'],
    category: 'E-commerce',
    featured: false,
    accent: '#f4c05d',
    gradient: 'from-gold/22 via-violet/16 to-electric/16',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Pages', value: '6' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://paradize-hair-store.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/Paradize-Hair-Store',
    screenshotUrl: '/images/projects/paradize-hair-store.webp.jpg',
    imageAlt: 'Hair vendor website interface preview for Paradize Hair Store'
  },
  {
    slug: 'school-management-system',
    title: 'School Management System',
    description: 'School admin interface for student records, classes, results, and staff workflows.',
    longDescription:
      'The school management system concept focuses on the everyday screens a school team would use: student profiles, class records, result entry, staff management, attendance ideas, and clean data views for administrators.',
    role: 'Admin platform UI concept',
    status: 'Platform concept',
    scope: [
      'Student and staff record screens',
      'Result-entry and validation flow ideas',
      'Class and attendance management structure',
      'Admin-friendly layouts for repeated daily use'
    ],
    challenge:
      'School software must make routine admin tasks clear and fast, especially when users are entering records repeatedly.',
    approach:
      'I treated the interface as a working admin tool: predictable layouts, readable tables/forms, clear status messaging, and reduced visual noise.',
    outcome:
      'The concept shows how a school platform can feel modern while staying practical for data entry and administration.',
    technologies: ['SvelteKit', 'TypeScript', 'Forms', 'Validation', 'Admin UX'],
    category: 'Education',
    featured: false,
    accent: '#9756ff',
    gradient: 'from-violet/24 via-electric/14 to-gold/16',
    metrics: [
      { label: 'Role', value: 'Admin UI' },
      { label: 'Focus', value: 'Records' },
      { label: 'Status', value: 'Concept' }
    ],
    liveUrl: '/projects/school-management-system/',
    githubUrl: 'https://github.com/Lorddan212/school-management-system',
    screenshotUrl: '/images/projects/school-management-system.webp.jpg',
    imageAlt: 'School management platform interface preview'
  },
  {
    slug: 'weatherapp',
    title: 'WeatherApp',
    description:
      'Live weather application with real-time conditions, 5-day forecasts, geolocation, search history, and dynamic weather backgrounds.',
    longDescription:
      'WeatherApp is a live React and TypeScript weather application that displays current weather, 5-day forecasts, geolocation-based results, worldwide city search, search history, weather-based animated backgrounds, theme switching, and temperature unit controls.',
    role: 'Frontend application build',
    status: 'Live frontend project',
    scope: [
      'Current weather display with temperature, conditions, humidity, and wind speed',
      '5-day forecast with expandable daily views',
      'Geolocation support and worldwide city search',
      'Search history with local storage persistence',
      'Dynamic weather backgrounds, dark/light mode, Celsius/Fahrenheit toggle, loading states, and error recovery'
    ],
    challenge:
      'Weather apps need to handle changing API states gracefully: loading, invalid city searches, network errors, geolocation permission issues, and unit/theme preferences.',
    approach:
      'I structured the app with typed weather data, custom React hooks, Axios API services, debounced search, local storage helpers, reusable UI components, and clear error/loading states.',
    outcome:
      'The result is a deployed production-ready frontend that connects to OpenWeatherMap, supports common weather lookup workflows, and keeps preferences and recent searches available in the browser.',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite 7',
      'Tailwind CSS',
      'shadcn/ui',
      'Axios',
      'OpenWeatherMap',
      'Lucide React',
      'Sonner'
    ],
    category: 'Weather',
    featured: false,
    accent: '#2aadff',
    gradient: 'from-electric/24 via-neon/14 to-violet/18',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Forecast', value: '5-day' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://weather-app-amber-zeta-93.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/Weather-App',
    screenshotUrl: '/images/projects/weatherapp.webp.jpg',
    imageAlt: 'Weather application interface preview with forecast and dynamic background'
  },
  {
    slug: 'real-time-data-visualization-dashboard',
    title: 'Real-Time Operations Intelligence Dashboard',
    description:
      'Live Vue 3 analytics dashboard with mocked real-time telemetry, ECharts visualizations, Pinia state, and resilient stream handling.',
    longDescription:
      'Real-Time Operations Intelligence Dashboard is a production-minded Vue 3 and TypeScript analytics app for streaming operational telemetry. It presents a fictional NorthStar Commerce production control plane with live-feeling edge traffic, checkout health, identity, payments, ingestion, queue workers, fraud scoring, security events, and regional SLO signals.',
    role: 'Frontend dashboard application build',
    status: 'Live frontend project',
    scope: [
      'Mocked WebSocket-style telemetry stream with pause, resume, offline, and reconnect simulation',
      'Overview, Fleet Health, Incidents, and Regions routes powered by Vue Router',
      'ECharts line, area, bar, and radar visualizations with responsive resizing and dataset toggles',
      'TanStack Table activity feed with search, severity filtering, newest-first ordering, and bounded history',
      'Connection states, payload validation, loading states, empty states, error states, and stream hygiene records'
    ],
    challenge:
      'The dashboard needed to feel like an operations tool while staying resilient under noisy live data, malformed payloads, changing connection states, and dense activity feeds.',
    approach:
      'I structured the app around Pinia stores, composables, validated stream payloads, requestAnimationFrame batching, capped metric series, bounded activity logs, reusable chart components, and route-level dashboard views.',
    outcome:
      'The result is a deployed real-time dashboard frontend with clear operational states, responsive visualizations, theme support, searchable activity data, and performance safeguards for continuous simulated streaming.',
    technologies: [
      'Vue 3',
      'TypeScript',
      'Vite',
      'Pinia',
      'Vue Router',
      'Apache ECharts',
      'TanStack Table',
      'Lucide Vue',
      'CSS Custom Properties'
    ],
    category: 'Analytics',
    featured: true,
    accent: '#2aadff',
    gradient: 'from-electric/22 via-neon/14 to-violet/20',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Routes', value: '4' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://hng-14-real-time-data-visualization.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/HNG14-Real-Time-Data-Visualization',
    screenshotUrl: '/images/projects/real-time-data-visualization.webp.jpg',
    imageAlt: 'Real-time operations intelligence dashboard interface preview'
  },
  {
    slug: 'laundry-website',
    title: 'Dan-Wash Laundry Website',
    description:
      'Static multi-page laundry and dry-cleaning website with Abuja-focused service content, pricing, gallery, theme toggle, and booking form validation.',
    longDescription:
      'Dan-Wash is a modern multi-page laundry and dry-cleaning website built for Dan-Wash Laundry & Dry Cleaning in Abuja. It was redesigned from a generic landing page into a structured business website with service pages, trust-building content, pricing, gallery presentation, and a booking flow.',
    role: 'Static business website build',
    status: 'Live frontend project',
    scope: [
      'Home, Services, Why Us, Pricing, Gallery, and Book Us pages',
      'Shared design system with Manrope, Inter, glassy navigation, layered surfaces, and responsive layouts',
      'Light/dark theme toggle with localStorage persistence',
      'Scroll progress bar, reveal-on-scroll effects, navbar scroll behavior, back-to-top button, and background motion',
      'Booking form with client-side validation for contact details, pickup area, service type, date, window, address, and notes'
    ],
    challenge:
      'The site needed to turn a simple laundry idea into a more realistic business presence with service clarity, trust signals, pricing information, and a booking path for Abuja customers.',
    approach:
      'I built a static HTML, CSS, and vanilla JavaScript site with shared navigation, reusable styling patterns, theme tokens, motion utilities, Bootstrap CDN support, Bootstrap Icons, and client-side booking validation.',
    outcome:
      'The result is a complete static business website ready for deployment on platforms like Vercel, Netlify, GitHub Pages, or shared hosting, with clear next steps for connecting the booking form to a backend or email workflow.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Bootstrap Icons', 'Google Fonts'],
    category: 'Services',
    featured: false,
    accent: '#2aadff',
    gradient: 'from-electric/20 via-violet/14 to-gold/18',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Pages', value: '6' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://laundry-website-zeta.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/Laundry-Website',
    screenshotUrl: '/images/projects/laundry-website.webp.jpg',
    imageAlt: 'Laundry and dry-cleaning business website interface preview for Dan-Wash'
  },
  {
    slug: 'whisperbox-e2ee-client',
    title: 'WhisperBox E2EE Client',
    description:
      'Live browser messaging client that encrypts plaintext before it leaves the device using Web Crypto, AES-GCM, RSA-OAEP, and wrapped private-key storage.',
    longDescription:
      'WhisperBox E2EE Client is a browser-based React and Vite messaging client that implements a hybrid end-to-end encryption flow. Plaintext is encrypted in the browser before it leaves the device, the backend receives only encrypted payloads, and the RSA private key is never stored as raw plaintext.',
    role: 'Frontend encryption client build',
    status: 'Live frontend project',
    scope: [
      'Registration flow that generates an RSA-OAEP key pair in the browser',
      'AES-GCM message encryption with a fresh 256-bit key and random IV per message',
      'RSA-OAEP key wrapping for recipient and sender decryption paths',
      'AES-KW wrapped private key storage using PBKDF2-SHA-256 password derivation and IndexedDB',
      'WebSocket live messaging with REST /messages fallback, token refresh, locked-session handling, and malformed payload failure states'
    ],
    challenge:
      'The client needed to keep plaintext and raw private-key material out of backend storage while still giving users a practical live messaging experience in the browser.',
    approach:
      'I used the Web Crypto API directly, split crypto responsibilities into a service layer, wrapped private keys before persistence, kept raw keys in memory only, stored token snapshots in sessionStorage, and added API/WebSocket fallbacks for resilience.',
    outcome:
      'The result is a deployed E2EE frontend that demonstrates browser-side encryption, key management, live delivery, fallback sending, and crypto validation tests for private-key wrapping plus sender and recipient decryption paths.',
    technologies: [
      'React',
      'Vite',
      'Web Crypto API',
      'AES-GCM',
      'RSA-OAEP',
      'AES-KW',
      'PBKDF2',
      'IndexedDB',
      'WebSocket',
      'REST API'
    ],
    category: 'Security',
    featured: true,
    accent: '#4affac',
    gradient: 'from-neon/20 via-electric/16 to-violet/18',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Crypto', value: 'E2EE' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://hng-14-end-to-end-encrypted-app.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/HNG14-End-to-End-Encrypted-App',
    screenshotUrl: '/images/projects/whisperbox-e2ee-client.webp.jpg',
    imageAlt: 'End-to-end encrypted messaging client interface preview for WhisperBox'
  },
  {
    slug: 'invoice-management-app',
    title: 'Daniel J Invoice',
    description:
      'Live invoice management app with CRUD workflows, drafts, paid/pending status tracking, filters, IndexedDB persistence, and light/dark mode.',
    longDescription:
      'Daniel J Invoice is a responsive React invoice management application for creating, viewing, editing, deleting, filtering, and tracking invoices. It supports draft saving, marking pending invoices as paid, status filtering, persistent local invoice data, and a custom light/dark interface across mobile, tablet, and desktop layouts.',
    role: 'Frontend application build',
    status: 'Live frontend project',
    scope: [
      'Create, read, update, and delete invoices with confirmation before deletion',
      'Save flexible drafts, send invoices as pending, and mark pending invoices as paid',
      'Filter invoices by all, draft, pending, and paid states with empty-state handling',
      'IndexedDB invoice storage, localStorage fallback persistence, saved theme, and saved active filters',
      'Accessible slide-out form drawer and modal dialogs with focus trapping, Escape close, keyboard support, and focus restoration'
    ],
    challenge:
      'The app needed to support realistic invoice workflows locally without a backend while still preserving data, theme, filters, validation states, and responsive usability.',
    approach:
      'I built a React-only Vite app with React Router, invoice and theme contexts, IndexedDB helpers, validators, seeded invoice data, dialog-layer hooks, status badges, and a fixed side-rail layout that adapts across screen sizes.',
    outcome:
      'The result is a deployed client-side invoice workspace with 14 seeded invoices, persistent CRUD behavior, accessible dialogs, responsive layouts, NGN currency formatting, and complete draft/pending/paid status flows.',
    technologies: ['React 18', 'React Router DOM', 'Vite', 'CSS', 'IndexedDB', 'localStorage'],
    category: 'Finance',
    featured: true,
    accent: '#9756ff',
    gradient: 'from-violet/24 via-electric/16 to-gold/16',
    metrics: [
      { label: 'Role', value: 'Frontend' },
      { label: 'Seed data', value: '14' },
      { label: 'Status', value: 'Live' }
    ],
    liveUrl: 'https://hng-14-invoice-management-app.vercel.app/',
    githubUrl: 'https://github.com/Lorddan212/HNG-14-Invoice-Management-App',
    screenshotUrl: '/images/projects/invoice-management-app.webp.jpg',
    imageAlt: 'Invoice management application interface preview for Daniel J Invoice'
  }
];

export const projectCategories = ['All', ...new Set(projects.map((project) => project.category))] as const;

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
