import GrailifyImg from '../assets/Grailify.webp';
import GrailifySmImg from '../assets/Grailify-sm.webp';
import GrailifyXsImg from '../assets/Grailify-xs.webp';
import CarShroomImg from '../assets/CarShroom.webp';
import CarShroomSmImg from '../assets/CarShroom-sm.webp';
import CarShroomXsImg from '../assets/CarShroom-xs.webp';
import FutbolImg from '../assets/futbol.webp';
import FutbolSmImg from '../assets/futbol-sm.webp';
import FutbolXsImg from '../assets/futbol-xs.webp';
import MuzikImg from '../assets/Muzik.webp';
import MuzikSmImg from '../assets/Muzik-sm.webp';
import MuzikXsImg from '../assets/Muzik-xs.webp';
import PlanifyImg from '../assets/Planify.webp';
import PlanifySmImg from '../assets/Planify-sm.webp';
import PlanifyXsImg from '../assets/Planify-xs.webp';
import CoinLensImg from '../assets/CoinLens.webp';
import CoinLensSmImg from '../assets/CoinLens-sm.webp';
import CoinLensXsImg from '../assets/CoinLens-xs.webp';
import BoxQImg from '../assets/BoxQ.webp';
import BoxQSmImg from '../assets/BoxQ-sm.webp';
import BoxQXsImg from '../assets/BoxQ-xs.webp';
import AtelierImg from '../assets/atelier.webp';
import AtelierSmImg from '../assets/atelier-sm.webp';
import AtelierXsImg from '../assets/atelier-xs.webp';
import ToolSchoolImg from '../assets/Tool-School.webp';
import ToolSchoolSmImg from '../assets/Tool-School-sm.webp';
import ToolSchoolXsImg from '../assets/Tool-School-xs.webp';
import LocalKitImg from '../assets/LocalKit.webp';
import LocalKitSmImg from '../assets/LocalKit-sm.webp';
import LocalKitXsImg from '../assets/LocalKit-xs.webp';

import HashMicroSolutionImg from '../assets/HashMicro-SolutionPage.webp';
import HashMicroProductImg from '../assets/HashMicro-ProductPage.webp';
import HashMicroAiImg from '../assets/HashMicro-AiAgentPage.webp';
import HashMicroHomeImg from '../assets/HashMicro-Homepage.webp';
import TotalERPHomeImg from '../assets/TotalERP-Homepage.webp';
import TotalERPProductImg from '../assets/TotalERP-ProductPage.webp';
import EquipProductImg from '../assets/EQUIP-ProductPage.webp';
import EquipIndustryImg from '../assets/EQUIP-IndustryPage.webp';

import ScaleOceanHomeImg from '../assets/homepage-scaleocean.webp';
import ScaleOceanHomeSmImg from '../assets/homepage-scaleocean-sm.webp';
import ScaleOceanHomeXsImg from '../assets/homepage-scaleocean-xs.webp';
import HomepageAboutUsImg from '../assets/homepage-about-us-scaleocean.webp';
import AboutUsSect2Img from '../assets/about-us-sect2.webp';
import IndustryBentoImg from '../assets/industry-bento.webp';
import SolusiRadarImg from '../assets/solusi-radar.webp';
import ScalemindAiImg from '../assets/Scalemind-AI.webp';
import BlogHomeImg from '../assets/blog-homepage.webp';
import ArticleBlogImg from '../assets/article-blog-scaleocean.webp';
import ProfilePicImg from '../assets/profile-pic.webp';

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
    trackCode: 'A1',
    impact: '0-to-1 Multi-Market Rebuild · ID / SG / PH',
    title: 'ScaleOcean Platform',
    tagline: 'Multi-locale enterprise ERP storefront & decoupled Headless CMS',
    category: 'Production',
    domain: 'Enterprise ERP · i18n',
    year: '2026',
    featured: true,
    archiveSection: true,
    slug: 'scaleocean / production-revamp',
    image: ScaleOceanHomeImg,
    imageSm: ScaleOceanHomeSmImg,
    imageXs: ScaleOceanHomeXsImg,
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
    id: 'tool-school',
    index: '02',
    trackCode: 'A2',
    impact: 'Course-Scoped pgvector RAG · Full Monorepo',
    title: 'Tool School',
    tagline: 'Full-stack technical course platform with a course-scoped AI tutor',
    category: 'Full-Stack',
    domain: 'EdTech · Course-Scoped RAG',
    year: '2026',
    featured: true,
    slug: 'toolschool / ai-course-platform',
    image: ToolSchoolImg,
    imageSm: ToolSchoolSmImg,
    imageXs: ToolSchoolXsImg,
    summary:
      'Full-stack technical course platform combining long-form Markdown chapters, retrieval-augmented AI guidance grounded exclusively in each enrolled course, structured auto-quizzes, a creator studio, and Midtrans/Stripe billing.',
    challenge:
      'AI study assistants often leak cross-course context or hallucinate outside material, while multi-role course platforms require strict server-side price recalculation, ACID payment webhook handling, and non-blocking PDF indexing.',
    architecture:
      'Strict TypeScript monorepo (pnpm workspaces + Turborepo) isolating Next.js 15 App Router & React 19 web from a Hono Node.js API, PostgreSQL 16 with pgvector HNSW (1536d) and Drizzle ORM, Redis + BullMQ async queues, S3/R2 storage, and Better Auth RBAC.',
    highlights: [
      'Engineered course-scoped RAG with Vercel AI SDK & OpenRouter, filtering pgvector HNSW embeddings by course ID before similarity ranking and binding tool arguments to verified server sessions.',
      'Built Creator Studio pipelines with direct-to-storage presigned PDF uploads, immediate-return BullMQ background chunk indexing, Markdown editing, and revenue analytics.',
      'Implemented Better Auth RBAC (STUDENT, CREATOR, ADMIN), Redis rate limits with monthly AI quotas, and constant-time verified Midtrans Snap & Stripe Checkout webhooks in single PostgreSQL ACID transactions.',
      'Shipped structured chapter summaries and auto-quizzes alongside Pino logging, Sentry observability, health probes, and a CI suite covering Vitest, AI evals, and Playwright E2E.',
    ],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Hono', 'PostgreSQL', 'pgvector', 'Drizzle ORM', 'Redis', 'BullMQ', 'Better Auth', 'Vercel AI SDK', 'Stripe', 'Midtrans', 'Docker'],
  },
  {
    id: 'localkit',
    index: '03',
    trackCode: 'A3',
    impact: '18 Zero-Upload Utilities · 100% In-Browser',
    title: 'LocalKit',
    tagline: 'Local-first privacy workbench of 18 zero-upload browser utilities',
    category: 'Frontend',
    domain: 'Local-First · Browser Tools',
    year: '2026',
    featured: true,
    slug: 'localkit / local-first-workbench',
    image: LocalKitImg,
    imageSm: LocalKitSmImg,
    imageXs: LocalKitXsImg,
    summary:
      'Privacy-first suite of 18 client-side utilities spanning Documents, Work, Study, and Dev—built in a Swiss utilitarian workbench interface where image compression, PDF editing, form detection, invoices, and study tools run 100% in browser memory.',
    challenge:
      'Conventional file utilities upload sensitive PDFs, resumes, contracts, and receipts to remote servers, while standalone browser tools lack unified navigation, OS file handling, and seamless cross-tool workflows.',
    architecture:
      'Astro, React 19, TypeScript, and Tailwind CSS v4 workbench powered by Web Workers, Canvas / OffscreenCanvas, pdfjs-dist and pdf-lib, IndexedDB persistence, PWA OS file_handlers, and dual Vercel / Cloudflare Pages Gumroad license verification.',
    highlights: [
      'Built 18 zero-upload workspaces including Web Worker JPEG/WebP/UPNG compression, binary-search PDF target sizing, AcroForm & flat-layout form auto-detection, vector PDF invoicing, ATS resume scoring, and SM-2 flashcards.',
      'Designed a central tool registry powering grouped category navigation, a ⌘K / Ctrl+K Command Palette, universal drag-and-drop routing, and PWA OS Launch Queue file handlers.',
      'Implemented typed IndexedDB cross-tool handoffs (Image Compressor → Invoice Logo, Timesheet → Invoice, ATS Resume → Cover Letter) and a Local Vault inspector with JSON backup and selective wipe.',
      'Added optional Pro license verification backed by Gumroad using shared server logic across Vercel Functions and Cloudflare Pages Functions.',
    ],
    tech: ['Astro', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Web Workers', 'IndexedDB', 'pdf-lib', 'pdfjs-dist', 'PWA', 'Cloudflare Pages', 'Vercel'],
    liveUrl: 'https://localkit-seven.vercel.app/',
  },
  {
    id: 'atelierdex',
    index: '04',
    trackCode: 'A4',
    impact: 'Server-Authoritative 3D Multiplayer · Live ELO',
    title: 'AtelierDex',
    tagline: '3D multiplayer Pokémon TCG stadium & real-time ranked arena',
    category: 'Full-Stack',
    domain: '3D Multiplayer · WebGL',
    year: '2026',
    featured: true,
    image: AtelierImg,
    imageSm: AtelierSmImg,
    imageXs: AtelierXsImg,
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
    index: '05',
    trackCode: 'A5',
    impact: 'AI OCR Invoice Extraction · Multi-Tier Approvals',
    title: 'BoxQ',
    tagline: 'AI-assisted enterprise procurement & disbursement platform',
    category: 'Full-Stack',
    domain: 'Enterprise Procurement',
    year: '2026',
    featured: true,
    image: BoxQImg,
    imageSm: BoxQSmImg,
    imageXs: BoxQXsImg,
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
    index: '06',
    trackCode: 'A6',
    impact: 'Go REST Commerce API · Normalized MySQL Schema',
    title: 'Grailify',
    tagline: 'Curated sneaker, apparel & collectible marketplace',
    category: 'Full-Stack',
    domain: 'E-Commerce Marketplace',
    year: '2025',
    featured: true,
    image: GrailifyImg,
    imageSm: GrailifySmImg,
    imageXs: GrailifyXsImg,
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
    index: '07',
    trackCode: 'A7',
    impact: 'Live Crypto Valuations · Persistent Watchlists',
    title: 'CoinLens',
    tagline: 'Real-time cryptocurrency analytics & watchlist terminal',
    category: 'Frontend',
    domain: 'Fintech & Market Data',
    year: '2025',
    featured: true,
    image: CoinLensImg,
    imageSm: CoinLensSmImg,
    imageXs: CoinLensXsImg,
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
    index: '08',
    trackCode: 'B1',
    impact: 'Drag-and-Drop Kanban · Go & MySQL Sync',
    title: 'Planify',
    tagline: 'Kanban workspace & collaborative task tracker',
    category: 'Full-Stack',
    domain: 'Productivity SaaS',
    year: '2025',
    featured: false,
    image: PlanifyImg,
    imageSm: PlanifySmImg,
    imageXs: PlanifyXsImg,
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
    index: '09',
    trackCode: 'B2',
    impact: 'Dealership Catalog · Go & PHP Inventory API',
    title: 'CarShroom',
    tagline: 'Luxury & performance automotive dealership platform',
    category: 'Full-Stack',
    domain: 'Automotive Retail',
    year: '2024',
    featured: false,
    image: CarShroomImg,
    imageSm: CarShroomSmImg,
    imageXs: CarShroomXsImg,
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
    index: '10',
    trackCode: 'B3',
    impact: 'Interactive Pitch Builder · Lineup Analytics',
    title: 'Futbol',
    tagline: 'Interactive football tactics & formation builder',
    category: 'Frontend',
    domain: 'Sports Analytics',
    year: '2024',
    featured: false,
    image: FutbolImg,
    imageSm: FutbolSmImg,
    imageXs: FutbolXsImg,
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
    index: '11',
    trackCode: 'B4',
    impact: 'Genius API Explorer · Distraction-Free Lyrics',
    title: 'Muzik',
    tagline: 'Artist discography & synced lyrics explorer',
    category: 'Frontend',
    domain: 'Music & Media',
    year: '2024',
    featured: false,
    image: MuzikImg,
    imageSm: MuzikSmImg,
    imageXs: MuzikXsImg,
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
    period: 'Apr 2026 – Dec 2026',
    location: 'Jakarta, Indonesia',
    current: false,
    summary:
      'Led frontend architecture and headless CMS engineering for a multi-market enterprise ERP web platform.',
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
      'Building accessible, high-clarity interfaces in React, Next.js App Router, Astro, and Vue.js with disciplined component systems, Web Worker client engines, responsive typography, and intentional motion.',
    deliverables: ['Design Systems', 'Next.js & Astro', 'Local-First Web Apps'],
  },
  {
    index: '02',
    title: 'Full-Stack, AI & API Engineering',
    description:
      'Architecting dependable APIs, pgvector RAG pipelines, relational and document schemas, async queues, RBAC auth, and payment integrations with Hono, Node.js, Go, Laravel, PostgreSQL, and Redis.',
    deliverables: ['Hono, Go & Laravel', 'PostgreSQL + pgvector', 'RAG & Billing Systems'],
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
    items: ['React 19', 'Next.js 15 / 16', 'Astro', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS v4', 'Three.js', 'GSAP', 'Web Workers', 'PWA', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend & Data',
    items: ['Hono (Node.js)', 'Go (Golang)', 'PHP', 'Laravel', 'Java', 'Spring Boot', 'PostgreSQL', 'pgvector', 'Drizzle ORM', 'Redis', 'BullMQ', 'MySQL', 'MongoDB', 'IndexedDB', 'Supabase'],
  },
  {
    category: 'AI, CMS & Integrations',
    items: ['Vercel AI SDK', 'OpenRouter', 'Better Auth', 'Stripe', 'Midtrans', 'S3 / R2 / MinIO', 'Headless WordPress', 'Custom REST APIs', 'Pusher Channels', 'i18n Routing', 'Mindee AI OCR', 'Xendit', 'GTM'],
  },
  {
    category: 'Tooling & Craft',
    items: ['Turborepo', 'pnpm Workspaces', 'Docker', 'Vitest', 'Playwright', 'Sentry', 'Pino', 'Cloudflare Pages', 'Vercel', 'Git', 'Figma', 'Lighthouse / CWV', 'Technical SEO', 'Webpack'],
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
    projects: 'ScaleOcean · Tool School · AtelierDex · Grailify',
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
    projects: 'ScaleOcean · Tool School · LocalKit · AtelierDex',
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
    projects: 'ScaleOcean · Tool School · LocalKit · AtelierDex',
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
    projects: 'ScaleOcean · Tool School · LocalKit · AtelierDex',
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
    title: 'Frontend & Client-Side Engines',
    stack: 'Next.js 15/16 · React 19 · Astro · Vue.js · TypeScript · Tailwind CSS',
    detail: 'App Router SSR/ISR, Web Worker file pipelines, i18n routing, and Core Web Vitals (LCP ~1.8s).',
  },
  {
    id: 'api',
    index: '02',
    shortLabel: 'API & AI',
    title: 'API Services, RAG & Headless CMS',
    stack: 'Hono · Go · Laravel · Headless WP REST · Vercel AI SDK · Better Auth',
    detail: 'Course-scoped RAG, async BullMQ workers, Stripe/Midtrans/Xendit webhooks, and sanitized REST APIs.',
  },
  {
    id: 'data',
    index: '01',
    shortLabel: 'Data & Ops',
    title: 'Data Persistence & Infrastructure',
    stack: 'PostgreSQL + pgvector · Redis · Drizzle · MySQL · IndexedDB · Docker',
    detail: 'HNSW vector indexes, normalized relational schemas, local-first vaults, and containerized ops.',
  },
];

export const TURNTABLE_TRACKS = [
  {
    id: 'track-scaleocean',
    projectId: 'scaleocean-platform',
    trackNo: 'A1',
    shortLabel: 'A1 · ScaleOcean',
    title: 'ScaleOcean Platform',
    subtitle: '0-to-1 Multi-Market Next.js 16 & Headless WP Rebuild',
    bpm: '33 RPM · ID/SG/PH',
    grooveRadius: 1.56,
    armAngle: -0.34,
    accentNote: 'Production Flagship · Enterprise ERP Storefront',
  },
  {
    id: 'track-toolschool',
    projectId: 'tool-school',
    trackNo: 'A2',
    shortLabel: 'A2 · Tool School',
    title: 'Tool School',
    subtitle: 'Course-Scoped pgvector RAG · Hono + BullMQ Monorepo',
    bpm: '33 RPM · EdTech AI',
    grooveRadius: 1.32,
    armAngle: -0.44,
    accentNote: 'Full-Stack Flagship · Strict TypeScript Monorepo',
  },
  {
    id: 'track-localkit',
    projectId: 'localkit',
    trackNo: 'A3',
    shortLabel: 'A3 · LocalKit',
    title: 'LocalKit Workbench',
    subtitle: '18 Zero-Upload Browser Utilities · Astro + React 19',
    bpm: '45 RPM · Local-First',
    grooveRadius: 1.08,
    armAngle: -0.54,
    accentNote: 'Client-Side Systems · Web Workers & IndexedDB',
  },
  {
    id: 'track-atelierdex',
    projectId: 'atelierdex',
    trackNo: 'A4',
    shortLabel: 'A4 · AtelierDex',
    title: 'AtelierDex Stadium',
    subtitle: 'Server-Authoritative 3D Multiplayer TCG · Redis ELO',
    bpm: '45 RPM · WebGL 3D',
    grooveRadius: 0.85,
    armAngle: -0.64,
    accentNote: 'Interactive 3D · Three.js, GSAP & Pusher Channels',
  },
];
