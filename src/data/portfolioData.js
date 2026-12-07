import GrailifyImg from '../assets/Grailify.jpg';
import CarShroomImg from '../assets/CarShroom.jpg';
import FutbolImg from '../assets/futbol.jpg';
import MuzikImg from '../assets/Muzik.jpg';
import PlanifyImg from '../assets/Planify.jpg';
import CoinLensImg from '../assets/CoinLens.jpg';
import BoxQImg from '../assets/BoxQ.jpeg';
import AtelierImg from '../assets/atelier.png';

import HashMicroSolutionImg from '../assets/HashMicro-SolutionPage.jpeg';
import HashMicroProductImg from '../assets/HashMicro-ProductPage.jpeg';
import HashMicroAiImg from '../assets/HashMicro-AiAgentPage.jpeg';
import HashMicroHomeImg from '../assets/HashMicro-Homepage.jpeg';
import TotalERPHomeImg from '../assets/TotalERP-Homepage.jpeg';
import TotalERPProductImg from '../assets/TotalERP-ProductPage.jpeg';
import EquipProductImg from '../assets/EQUIP-ProductPage.jpeg';
import EquipIndustryImg from '../assets/EQUIP-IndustryPage.jpeg';

import ScaleOceanHomeImg from '../assets/homepage-scaleocean.jpeg';
import HomepageAboutUsImg from '../assets/homepage-about-us-scaleocean.jpeg';
import AboutUsSect2Img from '../assets/about-us-sect2.jpeg';
import IndustryBentoImg from '../assets/industry-bento.jpeg';
import SolusiRadarImg from '../assets/solusi-radar.jpeg';
import ScalemindAiImg from '../assets/Scalemind-AI.jpeg';
import BlogHomeImg from '../assets/blog-homepage.jpeg';
import ArticleBlogImg from '../assets/article-blog-scaleocean.jpeg';
import ProfilePicImg from '../assets/profile-pic.jpeg';

export const PROFILE = {
  name: 'Darren Anthony Beltham',
  shortName: 'Darren Anthony Beltham',
  role: 'Full-Stack Web Developer',
  location: 'Jakarta, Indonesia',
  email: 'darrenanthonybeltham@gmail.com',
  githubUrl: 'https://github.com/DarrenAnthonyBeltham/',
  linkedinUrl: 'https://www.linkedin.com/in/darrenanthonybeltham',
  resumeUrl: '/resume.pdf',
  portrait: ProfilePicImg,
  education: {
    institution: 'BINUS University',
    degree: 'B.Sc. in Computer Science',
    gpa: '3.62 / 4.00',
    location: 'Jakarta, Indonesia',
  },
  honors: {
    title: 'IO-Fest Untar UI/UX Competition',
    result: 'Top 15 Semifinalist',
    detail: 'Recognized for user research, wireframing, and high-fidelity prototyping.',
  },
  languages: 'Bahasa Indonesia (Native) · English (Professional Fluency)',
};

export const HERO_METRICS = [
  {
    value: '200K+',
    label: 'Monthly Active Visitors',
    detail: 'Supported across SEA production platforms',
  },
  {
    value: '+30 pts',
    label: 'Lighthouse Score Lift',
    detail: 'LCP improved from ~4.0s+ to ~1.8s',
  },
  {
    value: '+80%',
    label: 'Organic Search Growth',
    detail: 'Via site architecture & custom SEO tooling',
  },
  {
    value: '5 Markets',
    label: 'Regional Footprint',
    detail: 'ID · SG · MY · PH · TH web properties',
  },
];

export const PROJECTS = [
  {
    id: 'scaleocean-platform',
    index: '01',
    title: 'ScaleOcean Platform',
    tagline: 'Multi-locale enterprise ERP storefront & decoupled Headless CMS',
    category: 'Production',
    domain: 'Enterprise ERP · i18n',
    year: '2026',
    featured: true,
    archiveSection: true,
    slug: 'scaleocean / production-revamp',
    image: ScaleOceanHomeImg,
    summary:
      'Complete from-scratch platform and blog rebuild engineered with Next.js 16 App Router, React 19, and a decoupled Headless WordPress PHP REST pipeline serving Indonesia, Singapore, and Philippines.',
    challenge:
      'Legacy monolithic pages struggled with multi-market localization, marketing attribution visibility, and Core Web Vitals across three Southeast Asian markets.',
    architecture:
      'Next.js 16 App Router and React 19 frontend with multi-locale i18n routing, backed by a decoupled Headless WordPress CMS, custom sanitized PHP REST APIs, Docker, and GTM attribution.',
    highlights: [
      'Architected multi-locale i18n routing across Indonesia, Singapore, and Philippines markets.',
      'Engineered custom PHP REST APIs with strict sanitization bridging Headless WordPress to Next.js.',
      'Built a tailored lead-capture and GTM attribution flow with aggressive asset optimization for SEO.',
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Headless WP', 'PHP', 'i18n', 'Docker', 'GTM'],
    liveUrl: 'https://scaleocean.com',
  },
  {
    id: 'atelierdex',
    index: '02',
    title: 'AtelierDex',
    tagline: '3D multiplayer Pokémon TCG stadium & real-time ranked arena',
    category: 'Full-Stack',
    domain: '3D Multiplayer · WebGL',
    year: '2026',
    featured: true,
    image: AtelierImg,
    summary:
      'Full-stack real-time multiplayer Pokémon TCG web arena pairing Three.js 3D combat VFX, GSAP choreography, and procedural Web Audio SFX with server-authoritative 1v1 rooms, adaptive AI Gym Leaders, and a global ELO ladder.',
    challenge:
      'Browser-based card games often feel flat and static while remaining vulnerable to client-side tampering—such as DevTools hand-peeking or spoofed RNG—without a tactile tabletop feel or strict server authority.',
    architecture:
      'Next.js App Router, React, TypeScript, and Tailwind CSS frontend enhanced with Three.js, GSAP, and Web Audio API, backed by serverless Node.js API routes, Redis state and ELO sorted sets, Pusher Channels WebSockets, and TCGdex + PokéAPI.',
    highlights: [
      'Engineered server-authoritative combat with hand/deck redaction, crypto.randomInt RNG, scrypt auth, HMAC-SHA256 httpOnly sessions, and Redis rate limiting.',
      'Built real-time 1v1 rooms with 5-letter stadium codes, seat locking, spectator camera-flip, live chat via Pusher Channels, and three-tier solo AI Gym Leaders.',
      'Crafted Three.js 3D elemental VFX, spinning 3D coin flips, interactive holographic card tilt physics, GSAP motion choreography, and procedural Web Audio SFX.',
      'Implemented a multi-slot Deck Forge with TCGdex/PokéAPI dossiers, 10-element matchup mechanics, 8 tactical Trainer cards, and a Redis Sorted Set ELO leaderboard.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'Redis', 'Pusher', 'Web Audio API'],
    liveUrl: 'https://atelier-dex.vercel.app/',
  },
  {
    id: 'boxq',
    index: '03',
    title: 'BoxQ',
    tagline: 'AI-assisted enterprise procurement & disbursement platform',
    category: 'Full-Stack',
    domain: 'Enterprise Procurement',
    year: '2026',
    featured: true,
    image: BoxQImg,
    summary:
      'End-to-end procurement workspace automating vendor requisitions, AI invoice extraction, multi-tier approvals, and payment disbursements.',
    challenge:
      'Manual invoice entry and fragmented approval chains slowed finance teams down and introduced compliance gaps across multi-department purchasing.',
    architecture:
      'Vue.js + TypeScript operational dashboard backed by Laravel REST services and MongoDB, integrating Mindee AI OCR for invoice parsing and Xendit for automated disbursement tracking.',
    highlights: [
      'Automated invoice line-item capture via Mindee AI OCR to cut manual data entry.',
      'Built role-based multi-tier approval routing with full audit trail visibility.',
      'Integrated Xendit payment workflows with real-time reconciliation statuses.',
    ],
    tech: ['Vue.js', 'TypeScript', 'Laravel', 'MongoDB', 'Mindee AI', 'Xendit'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/boxq',
  },
  {
    id: 'grailify',
    index: '04',
    title: 'Grailify',
    tagline: 'Curated sneaker, apparel & collectible marketplace',
    category: 'Full-Stack',
    domain: 'E-Commerce Marketplace',
    year: '2025',
    featured: true,
    image: GrailifyImg,
    summary:
      'Two-sided commerce storefront pairing a clean Next.js browsing experience with a Go REST API, relational catalog filtering, and JWT authentication.',
    challenge:
      'Collectible marketplaces require fast catalog filtering across sizes and categories alongside reliable transactional integrity for buyers and sellers.',
    architecture:
      'Next.js and TypeScript frontend communicating with a structured Go backend, MySQL relational schema, and stateless JWT session security.',
    highlights: [
      'Designed category, brand, and search filtering for high-intent product discovery.',
      'Implemented JWT-protected seller listings, cart state, and order workflows in Go.',
      'Modeled normalized MySQL tables for inventory variants and user transactions.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Go', 'MySQL', 'JWT'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/Grailify',
  },
  {
    id: 'coinlens',
    index: '05',
    title: 'CoinLens',
    tagline: 'Real-time cryptocurrency analytics & watchlist terminal',
    category: 'Frontend',
    domain: 'Fintech & Market Data',
    year: '2025',
    featured: true,
    image: CoinLensImg,
    summary:
      'Responsive market intelligence dashboard tracking live token valuations, historical price curves, and personalized asset watchlists.',
    challenge:
      'Dense financial dashboards often overwhelm users with noisy chrome and sluggish chart updates across viewports.',
    architecture:
      'Next.js and TypeScript interface engineered with modular data-fetching hooks, clean typographic hierarchy, and responsive Tailwind CSS layouts.',
    highlights: [
      'Live market snapshots with interactive trend inspection across timeframes.',
      'Persistent personal watchlists for rapid asset comparison.',
      'High-contrast tabular metrics tuned for rapid scanning on desktop and mobile.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/coinlens',
    liveUrl: 'https://coinlens-phi.vercel.app/',
  },
  {
    id: 'planify',
    index: '06',
    title: 'Planify',
    tagline: 'Kanban workspace & collaborative task tracker',
    category: 'Full-Stack',
    domain: 'Productivity SaaS',
    year: '2025',
    featured: false,
    image: PlanifyImg,
    summary:
      'Streamlined project management SaaS featuring drag-and-drop Kanban boards, team assignments, and persistent Go/MySQL state.',
    challenge:
      'Teams needed lightweight board interactions without sacrificing reliable server synchronization and role authentication.',
    architecture:
      'Next.js TypeScript client paired with Go REST endpoints, MySQL persistence, and JWT authentication.',
    highlights: [
      'Fluid drag-and-drop column transitions across project stages.',
      'Authenticated workspace APIs built in Go with MySQL backing.',
      'Clean board overview balancing density with readability.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Go', 'MySQL', 'JWT'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/planify',
  },
  {
    id: 'carshroom',
    index: '07',
    title: 'CarShroom',
    tagline: 'Luxury & performance automotive dealership platform',
    category: 'Full-Stack',
    domain: 'Automotive Retail',
    year: '2024',
    featured: false,
    image: CarShroomImg,
    summary:
      'Editorial dealership showcase and inventory management platform combining a responsive catalog frontend with Go and PHP backend services.',
    challenge:
      'High-ticket vehicle showcases demand crisp photography framing alongside structured inventory management.',
    architecture:
      'Custom HTML5/CSS3 storefront integrated with Go and PHP backend endpoints for vehicle catalog operations.',
    highlights: [
      'Structured vehicle detail views with performance specification breakdowns.',
      'Backend inventory API handling listing updates and inquiries.',
      'Responsive grid presentation tailored for automotive photography.',
    ],
    tech: ['Go', 'PHP', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/CarShroom',
  },
  {
    id: 'futbol',
    index: '08',
    title: 'Futbol',
    tagline: 'Interactive football tactics & formation builder',
    category: 'Frontend',
    domain: 'Sports Analytics',
    year: '2024',
    featured: false,
    image: FutbolImg,
    summary:
      'Interactive tactical board enabling coaches and analysts to configure formations, inspect lineups, and explore detailed player statistics.',
    challenge:
      'Translating pitch coordinates and squad data into an intuitive browser-based builder across screen sizes.',
    architecture:
      'Component-driven React.js application styled with Tailwind CSS for fluid tactical layout interactions.',
    highlights: [
      'Interactive pitch formation builder with real-time lineup adjustments.',
      'Structured player profile and statistical comparison views.',
      'Deployed live on Vercel for instant browser access.',
    ],
    tech: ['React', 'Tailwind CSS'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/futbol',
    liveUrl: 'https://futbol-dar.vercel.app/',
  },
  {
    id: 'muzik',
    index: '09',
    title: 'Muzik',
    tagline: 'Artist discography & synced lyrics explorer',
    category: 'Frontend',
    domain: 'Music & Media',
    year: '2024',
    featured: false,
    image: MuzikImg,
    summary:
      'Minimalist music discovery client allowing listeners to search artists, browse discographies, and read formatted lyrics via the Genius API.',
    challenge:
      'Presenting search results, album metadata, and long-form lyrics without visual clutter.',
    architecture:
      'React and TypeScript single-page application consuming the Genius API with Tailwind CSS typography.',
    highlights: [
      'Instant artist and track search powered by Genius API integration.',
      'Clean distraction-free reading layout for track lyrics.',
      'Type-safe React components deployed on Vercel.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Genius API'],
    repoUrl: 'https://github.com/DarrenAnthonyBeltham/muzik',
    liveUrl: 'https://muzik-lyrics.vercel.app/',
  },
];

export const EXPERIENCE = [
  {
    id: 'scaleocean',
    company: 'ScaleOcean',
    role: 'Web Developer',
    period: 'Apr 2026 – Present',
    location: 'Jakarta, Indonesia',
    current: true,
    summary:
      'Leading frontend architecture and headless CMS engineering for a multi-market enterprise ERP web platform.',
    bullets: [
      'Spearheaded the complete from-scratch revamp of the ScaleOcean platform and blog using Next.js 16 App Router and React 19.',
      'Engineered a decoupled Headless WordPress CMS with custom PHP REST APIs, establishing a secure content pipeline and strict data sanitization.',
      'Architected a multi-locale internationalization (i18n) system serving Indonesia, Singapore, and Philippines markets.',
      'Built a tailored lead capture engine with marketing attribution and Google Tag Manager tracking to measure campaign ROI.',
      'Implemented aggressive asset compression and modern rendering strategies to maximize load speed and organic search visibility.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Headless WP', 'PHP', 'i18n', 'Docker', 'GTM', 'SEO'],
  },
  {
    id: 'hashmicro',
    company: 'HashMicro',
    role: 'Frontend Web Developer',
    period: 'Feb 2025 – Feb 2026',
    location: 'Jakarta, Indonesia',
    current: false,
    summary:
      'Owned frontend performance, regional web applications, and SEO engineering across Southeast Asian ERP properties.',
    bullets: [
      'Maintained high-traffic moneysites and 3 official blogs across 4 Southeast Asian regions supporting 200,000+ monthly active visitors at 99.9% uptime.',
      'Boosted Google Lighthouse performance scores by +30 points and reduced page load latency by 20% across mobile and desktop.',
      'Standardized the "Hashy" navigation bar across all regional properties and resolved 150+ critical redirect and configuration issues monthly across ID, SG, MY, and PH domains.',
    ],
    stack: ['WordPress', 'PHP', 'JavaScript', 'MySQL', 'HTML5', 'CSS3', 'Core Web Vitals', 'SEO Ops'],
  },
];

export const PERFORMANCE_METRICS = [
  {
    metric: 'Largest Contentful Paint (LCP)',
    before: '~4.0s+',
    after: '~1.8s',
    delta: '55% faster',
  },
  {
    metric: 'Cumulative Layout Shift (CLS)',
    before: '~0.20+',
    after: '<0.05',
    delta: 'Stable layout',
  },
  {
    metric: 'Lighthouse Performance',
    before: '60 – 70',
    after: '90+',
    delta: '+30 points',
  },
  {
    metric: 'Page Load Latency',
    before: 'Baseline',
    after: '-20%',
    delta: 'Mobile & Desktop',
  },
];

export const ARCHIVE_CATEGORIES = [
  {
    id: 'scaleocean',
    title: 'ScaleOcean',
    subtitle: 'Next.js 16 + Headless WordPress revamp across Indonesia, Singapore & Philippines',
    items: [
      { src: ScaleOceanHomeImg, label: 'Homepage Hero & Navigation', tag: 'Landing', aspect: 'landscape' },
      { src: HomepageAboutUsImg, label: 'Company Overview Band', tag: 'Editorial', aspect: 'landscape' },
      { src: AboutUsSect2Img, label: 'Platform Architecture Narrative', tag: 'Brand', aspect: 'landscape' },
      { src: SolusiRadarImg, label: 'Interactive Solution Radar', tag: 'Interactive', aspect: 'landscape' },
      { src: ArticleBlogImg, label: 'Headless CMS Article Reader', tag: 'Blog / SEO', aspect: 'landscape' },
      { src: ScalemindAiImg, label: 'ScaleMind AI Showcase', tag: 'AI Product', aspect: 'portrait' },
      { src: IndustryBentoImg, label: 'Industry Capabilities Bento', tag: 'Layout', aspect: 'portrait' },
      { src: BlogHomeImg, label: 'Multi-Locale Blog Index', tag: 'CMS Feed', aspect: 'portrait' },
    ],
  },
  {
    id: 'hashmicro',
    title: 'HashMicro',
    subtitle: 'High-traffic regional moneysites serving 200K+ monthly active visitors',
    items: [
      { src: HashMicroHomeImg, label: 'Regional ERP Homepage', tag: 'Homepage', aspect: 'landscape' },
      { src: HashMicroProductImg, label: 'Product Suite Page', tag: 'Product', aspect: 'landscape' },
      { src: HashMicroSolutionImg, label: 'Industry Solutions Hub', tag: 'Solutions', aspect: 'landscape' },
      { src: HashMicroAiImg, label: 'AI Agent Landing Page', tag: 'AI Suite', aspect: 'landscape' },
    ],
  },
  {
    id: 'wp-platforms',
    title: 'TotalERP & EQUIP',
    subtitle: 'Multi-brand WordPress platforms & regional ERP conversion funnels',
    docsLink: 'https://docs.google.com/document/d/1GStjjdS5DLBruSzykAdbTUv-J3NPsT3w2HrOLNM2YUg/edit?usp=sharing',
    items: [
      { src: TotalERPHomeImg, label: 'TotalERP Homepage', tag: 'Brand Web', aspect: 'landscape' },
      { src: TotalERPProductImg, label: 'TotalERP Product Page', tag: 'Product', aspect: 'landscape' },
      { src: EquipProductImg, label: 'EQUIP Product System', tag: 'Product', aspect: 'landscape' },
      { src: EquipIndustryImg, label: 'EQUIP Industry Solutions', tag: 'Verticals', aspect: 'landscape' },
    ],
  },
];

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Frontend Architecture & UI Craft',
    description:
      'Building accessible, high-clarity interfaces in React, Next.js App Router, and Vue.js with disciplined component systems, responsive typography, and intentional motion.',
    deliverables: ['Design Systems', 'Next.js App Router', 'Interactive Dashboards'],
  },
  {
    index: '02',
    title: 'Full-Stack & API Engineering',
    description:
      'Architecting dependable REST APIs, relational and document data models, authentication flows, and business automation tools with Go, Laravel, PHP, and Java.',
    deliverables: ['Go & Laravel APIs', 'MySQL & MongoDB', 'Internal Tools & SaaS'],
  },
  {
    index: '03',
    title: 'Performance, SEO & Multi-Region Delivery',
    description:
      'Optimizing Core Web Vitals, decoupled Headless WordPress pipelines, multi-locale i18n routing, and GTM attribution systems across Southeast Asian markets.',
    deliverables: ['Core Web Vitals', 'Headless WP + i18n', 'Technical SEO & Analytics'],
  },
];

export const TECH_LEDGER = [
  {
    category: 'Frontend',
    items: ['React 19', 'Next.js 16', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend & Data',
    items: ['Go (Golang)', 'PHP', 'Laravel', 'Java', 'Spring Boot', 'Redis', 'MySQL', 'MongoDB', 'Supabase'],
  },
  {
    category: 'CMS & Integrations',
    items: ['Headless WordPress', 'Custom REST APIs', 'Pusher Channels', 'i18n Routing', 'Mindee AI OCR', 'Xendit', 'GTM'],
  },
  {
    category: 'Tooling & Craft',
    items: ['Docker', 'Git', 'Figma', 'Lighthouse / CWV', 'Technical SEO', 'Webpack'],
  },
];

export const INTERACTIVE_TECH_NODES = [
  {
    id: 'nextjs',
    label: 'Next.js',
    shortLabel: 'Next.js',
    badge: '16',
    category: 'Frontend',
    gridPos: [-1, 1],
    pairs: ['react', 'ts', 'tailwind', 'php'],
    matchTerms: ['Next.js'],
    projects: 'ScaleOcean · AtelierDex · Grailify · CoinLens',
    detail: 'App Router SSR/ISR & multi-locale i18n storefront architecture.',
  },
  {
    id: 'react',
    label: 'React',
    shortLabel: 'React',
    badge: '19',
    category: 'Frontend',
    gridPos: [0, 1],
    pairs: ['nextjs', 'ts', 'tailwind'],
    matchTerms: ['React'],
    projects: 'ScaleOcean · AtelierDex · Futbol · Muzik',
    detail: 'Component systems, custom hooks, and interactive UI state.',
  },
  {
    id: 'vue',
    label: 'Vue.js',
    shortLabel: 'Vue.js',
    badge: 'UI',
    category: 'Frontend',
    gridPos: [1, 1],
    pairs: ['ts', 'laravel', 'mysql'],
    matchTerms: ['Vue'],
    projects: 'BoxQ Procurement',
    detail: 'Operational enterprise dashboards with AI OCR invoice flows.',
  },
  {
    id: 'ts',
    label: 'TypeScript',
    shortLabel: 'TS',
    badge: 'TS',
    category: 'Language',
    gridPos: [-1, 0],
    pairs: ['nextjs', 'react', 'vue', 'tailwind'],
    matchTerms: ['TypeScript'],
    projects: 'ScaleOcean · AtelierDex · BoxQ · Grailify',
    detail: 'End-to-end type safety across UI components and API contracts.',
  },
  {
    id: 'tailwind',
    label: 'Tailwind',
    shortLabel: 'Tailwind',
    badge: 'CSS',
    category: 'Styling',
    gridPos: [0, 0],
    pairs: ['nextjs', 'react', 'ts'],
    matchTerms: ['Tailwind'],
    projects: 'ScaleOcean · AtelierDex · Grailify · CoinLens',
    detail: 'Design-system tokens, responsive Swiss grids, and lean CSS bundles.',
  },
  {
    id: 'go',
    label: 'Go',
    shortLabel: 'Go',
    badge: 'API',
    category: 'Backend',
    gridPos: [1, 0],
    pairs: ['nextjs', 'mysql'],
    matchTerms: ['Go'],
    projects: 'Grailify · Planify · CarShroom',
    detail: 'High-throughput REST APIs, JWT auth, and relational services.',
  },
  {
    id: 'laravel',
    label: 'Laravel',
    shortLabel: 'Laravel',
    badge: 'PHP',
    category: 'Backend',
    gridPos: [-1, -1],
    pairs: ['vue', 'php', 'mysql'],
    matchTerms: ['Laravel'],
    projects: 'BoxQ Procurement',
    detail: 'Multi-tier approval engines, Mindee AI OCR, and Xendit payouts.',
  },
  {
    id: 'php',
    label: 'PHP / WP',
    shortLabel: 'PHP/WP',
    badge: 'CMS',
    category: 'Platform',
    gridPos: [0, -1],
    pairs: ['nextjs', 'laravel', 'mysql'],
    matchTerms: ['PHP', 'Headless WP'],
    projects: 'ScaleOcean · HashMicro · TotalERP',
    detail: 'Headless WordPress REST APIs & high-traffic SEA sites (200K+ MAU).',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    shortLabel: 'MySQL',
    badge: 'DB',
    category: 'Data & Ops',
    gridPos: [1, -1],
    pairs: ['go', 'laravel', 'php'],
    matchTerms: ['MySQL'],
    projects: 'HashMicro · Grailify · Planify',
    detail: 'Normalized relational schemas, Docker workflows, and query tuning.',
  },
];

export const STACK_LAYERS = [
  {
    id: 'frontend',
    index: '03',
    shortLabel: 'Frontend',
    title: 'Frontend & Edge Presentation',
    stack: 'Next.js 16 · React 19 · Vue.js · TypeScript · Tailwind CSS',
    detail: 'App Router SSR/ISR, i18n routing, and Core Web Vitals optimization (LCP ~1.8s).',
  },
  {
    id: 'api',
    index: '02',
    shortLabel: 'API & CMS',
    title: 'API Services & Headless CMS',
    stack: 'Go (Golang) · Laravel · Headless WordPress REST · PHP · JWT',
    detail: 'Decoupled content pipelines, custom REST endpoints, and Mindee AI / Xendit integrations.',
  },
  {
    id: 'data',
    index: '01',
    shortLabel: 'Data & Ops',
    title: 'Data Persistence & Attribution',
    stack: 'MySQL · MongoDB · Supabase · Docker · GTM',
    detail: 'Normalized schemas, containerization, and granular marketing attribution telemetry.',
  },
];
