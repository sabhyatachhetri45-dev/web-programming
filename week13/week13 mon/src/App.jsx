import React, { useState, useEffect, useMemo, useRef, createContext, useContext } from 'react';
import {
  Home,
  User,
  FolderGit2,
  Mail,
  BookOpen,
  Sparkles,
  ExternalLink,
  GitFork,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Terminal,
  Compass,
  Award,
  Layers,
  Code2,
  Palette,
  Camera,
  RotateCcw,
  Menu,
  X,
  Search,
  Check,
  AlertCircle,
  Send,
  GraduationCap,
  Calendar,
  MapPin,
  HelpCircle,
  ChevronRight,
  SlidersHorizontal,
  Lock,
  Unlock,
  History,
  Play,
  FileCode2,
  ListChecks
} from 'lucide-react';

/**
 * ============================================================================
 * EXTERNALIZED DATA MODULE (data.js equivalent)
 * All student profile details, Sunlit Studio color tokens, Sabhyata Chhetri's
 * Web Programming K0126_002 projects, weekly milestones, StudyGuide modules,
 * and SprintQuiz questions live cleanly separated from JSX components.
 * ============================================================================
 */

const STUDIO_PORTRAIT_SRC = 'painting.jpg';

const studentProfile = {
  name: 'Sabhyata Chhetri',
  studentId: '202539478',
  course: 'Web Programming · K0126_002',
  university: 'Gachon University',
  location: 'Seongnam-si, Gyeonggi-do, South Korea',
  githubUrl: 'https://github.com/sabhyatachhetri45-dev',
  liveGardenUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/',
  tagline: 'Cultivating thoughtful web interfaces between studio canvas & clean React architecture.',
  bio: 'Computer Science student at Gachon University passionate about human-centered frontend engineering, accessible semantic HTML, responsive design systems, and state-driven React single-page applications.',
  studioPalette: [
    { name: 'Sunlit Parchment', hex: '#fbf9f4' },
    { name: 'Gallery White', hex: '#ffffff' },
    { name: 'Walnut Ink', hex: '#1c1917' },
    { name: 'Sunflower Ochre', hex: '#d97706' },
    { name: 'Canvas Cerulean', hex: '#0284c7' }
  ],
  coursework: [
    {
      code: 'K0126_002',
      title: 'Web Programming',
      focus: 'Semantic HTML5, Modern CSS Grid/Flex, Vanilla JS DOM, Fetch APIs, React & Router v6 SPA'
    },
    {
      code: 'CS-204',
      title: 'Data Structures & Algorithms',
      focus: 'Trees, Graphs, Hash Maps, Complexity Analysis & Algorithmic Problem Solving'
    },
    {
      code: 'CS-310',
      title: 'Database Management Systems',
      focus: 'Relational Modeling, Normalization, SQL Query Optimization & Transactions'
    },
    {
      code: 'AI-215',
      title: 'Machine Learning Foundations',
      focus: 'Supervised Learning, Feature Engineering, Model Evaluation & Python Scientific Stack'
    }
  ]
};

const projectsData = [
  {
    id: 'seoulmate-planner',
    week: 'Week 10',
    title: 'SeoulMate · Interactive City Guide',
    category: 'Web Design',
    featured: true,
    summary:
      'A mobile-friendly Seoul itinerary planner combining accessible semantic HTML, warm editorial CSS styling, and an interactive day-builder script.',
    description:
      'Designed and deployed for Week 10 of Web Programming, SeoulMate helps first-time visitors organize neighborhood routes across Seoul. Built with progressive enhancement, keyboard-accessible itinerary cards, and responsive viewport adaptation.',
    techStack: ['HTML5', 'CSS Grid', 'Vanilla JavaScript', 'GitHub Pages'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/week10/index.html',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#0284c7',
    highlights: [
      'Interactive Plan-a-Day neighborhood filter with live itinerary summary',
      'WCAG-compliant contrast and keyboard focus states across mobile & desktop',
      'Deployed cleanly via GitHub Pages workflow'
    ]
  },
  {
    id: 'react-forms-hub',
    week: 'Week 13',
    title: 'React Forms Hub & Controlled Validation',
    category: 'React & SPA',
    featured: true,
    summary:
      'A hands-on React workspace featuring a live student profile editor, accessible form validation rules, course feedback capture, and code inspection.',
    description:
      'Created during Week 13 to master controlled React components. Every input is bound to single-source-of-truth React state with real-time validation hints, error summaries, and structured payload logging.',
    techStack: ['React', 'Controlled Inputs', 'Form Validation', 'Tailwind CSS'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/week13/week13%20fri/fri.html',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#d97706',
    highlights: [
      'Zero uncontrolled DOM queries—100% driven by React useState hooks',
      'Accessible aria-invalid and live status regions for assistive screen readers',
      'Interactive preview of structured form submission payloads'
    ]
  },
  {
    id: 'weather-dashboard',
    week: 'Week 12',
    title: 'Open-Meteo Live Weather Dashboard',
    category: 'APIs & Data',
    featured: true,
    summary:
      'A React weather dashboard fetching live Open-Meteo forecasts via useEffect by city search, geographic coordinates, or browser geolocation.',
    description:
      'Explores asynchronous side-effects in React with clean loading skeletons, graceful network error recovery, and temperature unit toggling for cities across South Korea and worldwide.',
    techStack: ['React', 'useEffect', 'Open-Meteo API', 'Async/Await'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/week12/weather/',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#0d9488',
    highlights: [
      'Abort-safe useEffect data fetching with explicit loading and error states',
      'Supports Seongnam, Seoul, Kathmandu, and custom latitude/longitude lookup',
      'Clean forecast cards with wind, humidity, and weather condition badges'
    ]
  },
  {
    id: 'interactive-shopping-cart',
    week: 'Week 12',
    title: 'Market Basket · React Shopping Cart',
    category: 'React & SPA',
    featured: false,
    summary:
      'A reactive storefront and cart drawer with quantity steppers, item removal, and derived subtotal/tax totals computed directly from state.',
    description:
      'Demonstrates immutable array updates in React (`map`, `filter`, reduce) without redundant state variables, keeping badge counts and order totals synchronized automatically.',
    techStack: ['React', 'Derived State', 'CSS Flexbox', 'ES6+'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/week12/',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#b45309',
    highlights: [
      'Derived cart totals calculated cleanly during render without sync bugs',
      'Smooth increment/decrement quantity controls with minimum bounds',
      'Responsive two-column catalog and sticky order summary sidebar'
    ]
  },
  {
    id: 'project-gallery-spa',
    week: 'Week 11',
    title: 'Component-Driven Project Gallery',
    category: 'React & SPA',
    featured: false,
    summary:
      'A responsive React portfolio gallery built with reusable card props, technology tag filtering, and accessible modal previews.',
    description:
      'Marks the transition from multi-page vanilla HTML exercises to modular React component architecture, passing structured project objects through props.',
    techStack: ['React', 'Components & Props', 'Responsive Grid'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/week11/',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#0369a1',
    highlights: [
      'Reusable ProjectCard component driven by externalized array data',
      'Instant category & technology pill filtering with result count feedback',
      'Accessible keyboard escape & focus handling in preview drawers'
    ]
  },
  {
    id: 'open-library-search',
    week: 'Week 07',
    title: 'Open Library Book Explorer',
    category: 'APIs & Data',
    featured: false,
    summary:
      'A six-stage REST API search application querying Open Library covers, authors, and publication years with debounced user input.',
    description:
      'Built across six incremental steps to master `fetch()`, JSON response parsing, dynamic DOM card rendering, and fallback cover artwork.',
    techStack: ['REST API', 'Fetch JSON', 'JavaScript ES6', 'CSS Grid'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/week%207/index.html',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#4f46e5',
    highlights: [
      'Live integration with Open Library Search & Covers endpoints',
      'Graceful empty-state and missing-cover fallbacks',
      'Structured across 6 progressive engineering milestones'
    ]
  },
  {
    id: 'find-the-cookie',
    week: 'Week 05',
    title: 'Find the Cookie · Interactive Mini Game',
    category: 'JS & Games',
    featured: false,
    summary:
      'A playful browser number-guessing and tile-digging game powered by JavaScript state checks, attempt counters, and DOM feedback.',
    description:
      'An interactive browser game that turns conditional logic, random number generation, and DOM class toggling into a tactile garden treasure hunt.',
    techStack: ['JavaScript DOM', 'Game State', 'CSS Animations'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/my%20projects/number%20game.html',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#c2410c',
    highlights: [
      'Interactive tile grid with warm/cold proximity hints and attempt tracking',
      'Instant reset loop without reloading the browser document',
      'Custom CSS micro-animations on tile reveal'
    ]
  },
  {
    id: 'editorial-garden-site',
    week: 'Week 09',
    title: 'Accessible Multi-Page Garden Website',
    category: 'Web Design',
    featured: false,
    summary:
      'A bespoke multi-page website audited for Lighthouse performance, SEO metadata, semantic landmarks, and responsive typography.',
    description:
      'Refined during Week 9 accessibility and performance sessions with skip-to-content links, semantic `<header>/<main>/<nav>/<footer>` landmarks, and optimized assets.',
    techStack: ['Semantic HTML5', 'Accessibility (a11y)', 'SEO & Performance'],
    liveUrl: 'https://sabhyatachhetri45-dev.github.io/web-programming/my%20projects/my%20website.html',
    repoUrl: 'https://github.com/sabhyatachhetri45-dev/web-programming',
    accent: '#15803d',
    highlights: [
      'Audited before & after for Lighthouse Accessibility and SEO scores',
      'Fluid typography and spacing scales across mobile, tablet, and desktop',
      'Clean multi-page navigation architecture'
    ]
  }
];

const weeklyMilestones = [
  { weeks: 'Weeks 02–03', title: 'HTML Semantics & CSS Grid', detail: 'Box model, semantic landmarks, forms & responsive layouts' },
  { weeks: 'Weeks 04–05', title: 'JavaScript & DOM Events', detail: 'Event listeners, game loops, arrays & localStorage' },
  { weeks: 'Weeks 06–07', title: 'REST APIs & Async Fetch', detail: 'Open-Meteo weather, Open Library search & JSON handling' },
  { weeks: 'Weeks 08–10', title: 'Forms, Accessibility & Deployment', detail: 'Validation, Lighthouse audits, Git & SeoulMate launch' },
  { weeks: 'Weeks 11–13', title: 'React Components, State & Router SPA', detail: 'Props, useEffect, controlled forms & React Router v6' }
];

const routerStudyGuide = [
  {
    id: 'sg-1',
    concept: '<BrowserRouter> & Shared <Layout />',
    badge: 'Architecture',
    summary:
      'Wraps the SPA at the root so URL changes update React views without requesting a new HTML document from the server. A shared Layout component renders the persistent <NavLink> header and footer around <Outlet />.',
    snippet: `<BrowserRouter>\n  <Routes>\n    <Route path="/" element={<Layout />}>\n      <Route index element={<Home />} />\n      <Route path="projects" element={<Projects />} />\n      <Route path="projects/:id" element={<ProjectDetail />} />\n    </Route>\n  </Routes>\n</BrowserRouter>`
  },
  {
    id: 'sg-2',
    concept: '<NavLink> vs <Link>',
    badge: 'Navigation',
    summary:
      'Both prevent full-page browser reloads. <NavLink> additionally receives an `{ isActive }` state object so you can style the currently active route and set `aria-current="page"` automatically.',
    snippet: `<NavLink\n  to="/projects"\n  className={({ isActive }) => isActive ? 'nav-active' : 'nav-idle'}\n>\n  Projects\n</NavLink>`
  },
  {
    id: 'sg-3',
    concept: 'Dynamic Routes & useParams()',
    badge: 'Dynamic URLs',
    summary:
      'Defining `path="/projects/:id"` captures the URL segment as a parameter. Inside `ProjectDetail`, `const { id } = useParams()` reads that slug to look up the matching item in `data.js`.',
    snippet: `const { id } = useParams();\nconst project = projectsData.find((item) => item.id === id);\nif (!project) return <NotFoundFallback />;`
  },
  {
    id: 'sg-4',
    concept: 'Imperative Navigation with useNavigate()',
    badge: 'Programmatic',
    summary:
      'Use `const navigate = useNavigate()` when navigation happens as a side-effect of an event—such as clicking a "Back to Gallery" button or redirecting after a controlled form submission.',
    snippet: `const navigate = useNavigate();\nconst handleBack = () => navigate('/projects');`
  },
  {
    id: 'sg-5',
    concept: 'React-Controlled Forms (W13 Mon)',
    badge: 'Forms & State',
    summary:
      'Every input receives `value={form.field}` and `onChange={handleChange}`. Calling `e.preventDefault()` on submit keeps the SPA alive, validates fields, and logs the structured state object.',
    snippet: `const handleSubmit = (e) => {\n  e.preventDefault();\n  console.log('Contact Submission:', formData);\n};`
  }
];

const routerSprintQuiz = [
  {
    id: 'q1',
    question: 'Why should portfolio project objects live in a separate data.js file instead of being hardcoded inside JSX?',
    options: [
      'It separates content from presentation, making projects reusable across cards, filters, and /projects/:id detail routes.',
      'React Router v6 throws a compile error if arrays are declared inside component files.',
      'CSS Grid only works when data is imported from an external JavaScript module.'
    ],
    answerIndex: 0,
    explanation:
      'Decoupling data into data.js keeps JSX clean and lets both ProjectsPage and ProjectDetailPage query the same single source of truth.'
  },
  {
    id: 'q2',
    question: 'What is the key advantage of <NavLink> over a standard HTML <a href="..."> tag in a React SPA?',
    options: [
      'It reloads the entire browser window so CSS styles are freshly downloaded.',
      'It swaps views client-side with zero page reload and exposes `{ isActive }` for active link styling.',
      'It automatically saves form inputs into localStorage.'
    ],
    answerIndex: 1,
    explanation:
      '<NavLink> intercepts clicks for instant client-side routing while providing `isActive` for visual and ARIA active indicators.'
  },
  {
    id: 'q3',
    question: 'How does the ProjectDetail component read `:id` from the route `/projects/:id`?',
    options: [
      'By calling `const { id } = useParams()` inside the detail page component.',
      'By parsing `document.cookie` inside `useEffect`.',
      'By passing `window.alert(id)` in the navbar.'
    ],
    answerIndex: 0,
    explanation:
      '`useParams()` returns an object of key/value pairs matching the dynamic segments declared in the route path.'
  },
  {
    id: 'q4',
    question: 'What makes a React Contact form a "controlled component" (W13 Mon)?',
    options: [
      'The DOM manages input values internally and React reads them with `document.getElementById`.',
      'Each input’s `value` is driven by React state and updated via an `onChange` handler.',
      'The form submits directly to a PHP endpoint with a full page refresh.'
    ],
    answerIndex: 1,
    explanation:
      'In a controlled form, React state is the single source of truth for every input field at all times.'
  },
  {
    id: 'q5',
    question: 'What happens if a user visits `/projects/unknown-slug` when no matching project exists in `projectsData`?',
    options: [
      'The app should render a friendly fallback message with a button/link back to `/projects`.',
      'The browser should crash with an unhandled `undefined.title` TypeError.',
      'The router automatically deletes `data.js`.'
    ],
    answerIndex: 0,
    explanation:
      'Defensive rendering checks `if (!project)` and offers a clear recovery path back to the Projects gallery.'
  },
  {
    id: 'q6',
    question: 'When is `useNavigate()` preferred over `<Link>` in React Router v6?',
    options: [
      'To programmatically redirect after an event, such as clicking a fallback button or completing a workflow.',
      'To declare static CSS variables inside index.html.',
      'To replace `useState` for controlled checkboxes.'
    ],
    answerIndex: 0,
    explanation:
      '`useNavigate()` gives you an imperative function for event handlers where navigation depends on logic rather than a static anchor.'
  },
  {
    id: 'q7',
    question: 'What does `navigate("/success", { replace: true })` do to the browser history stack?',
    options: [
      'It replaces the current history entry instead of pushing a new one, so clicking Back skips the intermediate form/checkout page.',
      'It deletes all cookies and reloads the entire SPA.',
      'It opens `/success` inside a new browser tab.'
    ],
    answerIndex: 0,
    explanation:
      '`{ replace: true }` overwrites the top entry in the history stack—essential after login or form submission so users do not navigate back into a submitted step.'
  },
  {
    id: 'q8',
    question: 'Where do child routes render inside a shared parent `<Layout />` route in React Router v6?',
    options: [
      'Inside the `<Outlet />` placeholder component.',
      'Inside `document.body.innerHTML` automatically.',
      'Inside `<BrowserRouter>` props.'
    ],
    answerIndex: 0,
    explanation:
      '`<Outlet />` acts as the nested viewport slot where matching child routes render while keeping the parent navbar/footer mounted.'
  },
  {
    id: 'q9',
    question: 'How does `useSearchParams()` help when filtering projects on `/projects?category=React`?',
    options: [
      'It reads and updates URL query parameters (`?category=...`) so filtered views are shareable and preserved on back/forward navigation.',
      'It encrypts passwords before sending them to an API.',
      'It replaces `useParams()` for `:id` path segments.'
    ],
    answerIndex: 0,
    explanation:
      '`useSearchParams()` behaves like `useState` synchronized with the URL query string (`location.search`).'
  },
  {
    id: 'q10',
    question: 'How does a `<ProtectedRoute>` auth guard protect `/dashboard` in React Router v6?',
    options: [
      'It checks auth state and returns `<Navigate to="/login" replace />` when unauthenticated, otherwise renders `children` or `<Outlet />`.',
      'It hides CSS elements with `display: none` while still rendering private data.',
      'It blocks the browser back button using `window.confirm()`.'
    ],
    answerIndex: 0,
    explanation:
      'Returning `<Navigate to="/login" replace />` declaratively redirects unauthenticated visitors before protected UI mounts.'
  },
  {
    id: 'q11',
    question: 'What route path acts as a 404 catch-all fallback in React Router v6?',
    options: [
      '`path="*"`',
      '`path="/404-only"`',
      '`path="/*/*"`'
    ],
    answerIndex: 0,
    explanation:
      'A `<Route path="*" element={<NotFound />} />` matches any URL that did not match earlier sibling routes.'
  },
  {
    id: 'q12',
    question: 'What happens when calling `navigate(-1)` on a detail page like `/projects/:id`?',
    options: [
      'It moves one step backward in the browser session history stack—just like clicking the browser Back button.',
      'It navigates to `/projects/-1`.',
      'It resets all React state across the app.'
    ],
    answerIndex: 0,
    explanation:
      'Passing a negative delta like `-1` to `useNavigate()` traverses backward through the history stack.'
  }
];

const week13TasksHub = [
  {
    id: 'task-1',
    badge: 'Homework & Challenge · Slide 28/39',
    title: 'Task 1: 4-Page Portfolio Router App',
    summary:
      'My portfolio as a single page app inside a demo browser: a shared Layout with NavLink + Outlet, filterable projects with useSearchParams, dynamic /projects/:id with useNavigate(-1), a controlled Contact form, and a * 404 route.',
    ctaLabel: 'Open Task 1',
    workbenchTab: 'task1'
  },
  {
    id: 'task-2',
    badge: 'Video Lecture · Slide 13 Challenge',
    title: 'Task 2: Course Catalog Router App',
    summary:
      'Routes for /, /courses (5 courses), /courses/:id with useParams, /about and a * 404 catch-all, with an active NavLink header.',
    ctaLabel: 'Open Task 2',
    workbenchTab: 'task2'
  },
  {
    id: 'task-3',
    badge: 'Study Guide · Exercises 1–4',
    title: 'Task 3: Study Guide Exercises (1–4)',
    summary:
      'Link vs <a href> and lost state, nested params with useParams, navigate("/success", { replace: true }) with a live history stack, and nested layouts with <Outlet />.',
    ctaLabel: 'Open Task 3',
    workbenchTab: 'task3'
  },
  {
    id: 'task-4',
    badge: 'Live Demos & Source · 01–07',
    title: 'Task 4: React Router Interactive Lab',
    summary:
      'Seven core patterns running live next to their source: setup & 404, Link vs NavLink, useParams, useNavigate, nested Outlet, useSearchParams and a ProtectedRoute auth guard.',
    ctaLabel: 'Open Task 4',
    workbenchTab: 'task4'
  },
  {
    id: 'task-5',
    badge: 'Sprint Quiz & Mastery',
    title: 'Task 5: Friday Sprint Quiz & Concepts',
    summary:
      'A 12-question React Router sprint quiz plus 7 lecture concept quizzes, with instant scoring and an explanation for every answer.',
    ctaLabel: 'Open Task 5',
    routeTarget: '/study'
  }
];

const catalogCoursesData = [
  {
    id: 'react302',
    code: 'REACT-302',
    title: 'React Router & Single-Page Architecture',
    instructor: 'Sabhyata Chhetri · K0126_002',
    credits: 3,
    level: 'Week 13.2 Lab',
    description:
      'Client-side routing with BrowserRouter, Routes, Route, NavLink active states, dynamic useParams, useSearchParams, and ProtectedRoute guards.'
  },
  {
    id: 'k0126-web-prog',
    code: 'K0126_002',
    title: 'Web Programming & Frontend Engineering',
    instructor: 'Gachon CS Faculty',
    credits: 3,
    level: 'Core Lab',
    description:
      'Semantic HTML5, CSS Grid/Flexbox, ES6+ JavaScript, Fetch APIs, Controlled Forms, and modern React component design.'
  },
  {
    id: 'cs204-data-struct',
    code: 'CS-204',
    title: 'Data Structures & Algorithms',
    instructor: 'Dept. of Computer Science',
    credits: 3,
    level: 'Core Theory',
    description:
      'Trees, balanced search structures, hash tables, graph traversals, dynamic programming, and asymptotic complexity.'
  },
  {
    id: 'cs310-databases',
    code: 'CS-310',
    title: 'Database Management Systems',
    instructor: 'Dept. of Computer Science',
    credits: 3,
    level: 'Systems',
    description:
      'Entity-Relationship modeling, relational algebra, SQL indexing, ACID transactions, and query execution plans.'
  },
  {
    id: 'ui302-interaction-design',
    code: 'UI-302',
    title: 'Human-Computer Interaction & Accessibility',
    instructor: 'Design & Web Track',
    credits: 3,
    level: 'Studio',
    description:
      'WCAG accessibility standards, keyboard navigation, inclusive typography, and user-centered prototyping.'
  }
];

const labSevenPatterns = [
  {
    id: '01',
    shortTitle: '01 Setup & 404',
    title: 'Setup, Routes & a 404 Page',
    description:
      'BrowserRouter wraps the app, Routes picks the first matching Route, and path="*" catches anything else.',
    defaultPath: '/',
    quickRoutes: ['/', '/about', '/broken-link'],
    code: `// main.jsx
import { BrowserRouter } from 'react-router-dom';
createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// App.jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />  {/* always last */}
</Routes>`
  },
  {
    id: '02',
    shortTitle: '02 Link vs NavLink',
    title: 'Link vs NavLink Active Styling',
    description:
      'Both navigate without a full page reload, while NavLink passes { isActive } so the active route highlights automatically.',
    defaultPath: '/',
    quickRoutes: ['/', '/projects', '/contact'],
    code: `import { Link, NavLink } from 'react-router-dom';

// Standard SPA link
<Link to="/projects">View Projects</Link>

// Active-aware navigation link
<NavLink
  to="/projects"
  className={({ isActive }) => isActive ? 'nav-active' : 'nav-idle'}
>
  Projects
</NavLink>`
  },
  {
    id: '03',
    shortTitle: '03 useParams',
    title: 'Dynamic URL Segments with useParams',
    description:
      'Capture dynamic parameters like /projects/:id or /users/:userId/posts/:postId right inside your component.',
    defaultPath: '/projects/seoulmate-planner',
    quickRoutes: ['/projects/seoulmate-planner', '/projects/react-forms-hub', '/projects/unknown'],
    code: `<Route path="/projects/:id" element={<ProjectDetail />} />

function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);
  if (!project) return <NotFound />;
  return <h2>{project.title}</h2>;
}`
  },
  {
    id: '04',
    shortTitle: '04 useNavigate',
    title: 'Imperative Navigation & History (-1)',
    description:
      'Navigate programmatically after form submissions, button clicks, or step back with navigate(-1).',
    defaultPath: '/checkout',
    quickRoutes: ['/cart', '/checkout', '/success'],
    code: `const navigate = useNavigate();

// Go back one entry in history stack
<button onClick={() => navigate(-1)}>← Back</button>

// Overwrite history entry after payment/submit
navigate('/success', { replace: true });`
  },
  {
    id: '05',
    shortTitle: '05 Nested Outlet',
    title: 'Shared Layout & Nested <Outlet />',
    description:
      'Keep the sidebar or navbar mounted in the parent route while child routes swap inside <Outlet />.',
    defaultPath: '/dashboard',
    quickRoutes: ['/dashboard', '/dashboard/grades', '/dashboard/settings'],
    code: `<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />
  <Route path="grades" element={<Grades />} />
  <Route path="settings" element={<Settings />} />
</Route>

function DashboardLayout() {
  return (
    <div className="shell">
      <Sidebar />
      <Outlet />
    </div>
  );
}`
  },
  {
    id: '06',
    shortTitle: '06 useSearchParams',
    title: 'URL Query Filters with useSearchParams',
    description:
      'Read and update query strings (?tag=React) so filtered views are shareable and preserved on Back/Forward.',
    defaultPath: '/projects?tag=React',
    quickRoutes: ['/projects', '/projects?tag=React', '/projects?tag=API'],
    code: `const [searchParams, setSearchParams] = useSearchParams();
const tag = searchParams.get('tag') || 'All';

<button onClick={() => setSearchParams({ tag: 'React' })}>
  Filter React
</button>`
  },
  {
    id: '07',
    shortTitle: '07 ProtectedRoute',
    title: 'ProtectedRoute Authentication Guard',
    description:
      'Intercept unauthenticated visits and redirect declaratively with <Navigate to="/login" replace />.',
    defaultPath: '/studio-admin',
    quickRoutes: ['/studio-admin', '/login'],
    code: `function ProtectedRoute({ isAuthed, children }) {
  if (!isAuthed) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

<Route
  path="/studio-admin"
  element={
    <ProtectedRoute isAuthed={isAuthed}>
      <StudioAdmin />
    </ProtectedRoute>
  }
/>`
  }
];

const lectureConceptQuizzes = [
  {
    id: 'lc-1',
    topic: 'Concept 1 · SPA vs Multi-Page Reloads',
    prompt: 'Why does `<a href="/about">` reset React `useState` counters while `<Link to="/about">` keeps them?',
    answer: '`<a href>` triggers a full HTTP document reload, destroying the JS heap; `<Link>` intercepts the click and uses `history.pushState`.'
  },
  {
    id: 'lc-2',
    topic: 'Concept 2 · Dynamic `:id` Matching',
    prompt: 'What does `useParams()` return on `/courses/k0126-web-prog` when the route is `/courses/:id`?',
    answer: 'It returns `{ id: "k0126-web-prog" }` as a string property matching the `:id` token.'
  },
  {
    id: 'lc-3',
    topic: 'Concept 3 · Nested `<Outlet />`',
    prompt: 'What happens if a parent `<Route element={<Layout />}>` forgets to render `<Outlet />`?',
    answer: 'The parent header/footer renders, but none of the matched child route elements will appear on screen.'
  },
  {
    id: 'lc-4',
    topic: 'Concept 4 · `{ replace: true }`',
    prompt: 'When should you pass `{ replace: true }` to `navigate()`?',
    answer: 'During login redirects or post-checkout `/success` screens so pressing Back does not return to the login/payment step.'
  },
  {
    id: 'lc-5',
    topic: 'Concept 5 · `useSearchParams`',
    prompt: 'How do you read `?q=react` using `const [searchParams] = useSearchParams()`?',
    answer: 'Call `searchParams.get("q")`, which returns `"react"` (or `null` if absent).'
  },
  {
    id: 'lc-6',
    topic: 'Concept 6 · `*` Wildcard 404',
    prompt: 'Where should `<Route path="*" element={<NotFound />} />` be placed?',
    answer: 'Inside `<Routes>` as a fallback route for any unmatched pathname.'
  },
  {
    id: 'lc-7',
    topic: 'Concept 7 · ProtectedRoute Guard',
    prompt: 'How does `<ProtectedRoute>` block unauthenticated access cleanly?',
    answer: 'It checks `isAuthenticated` and renders `<Navigate to="/login" replace />` instead of the protected children.'
  }
];

/**
 * ============================================================================
 * CLIENT-SIDE REACT ROUTER V6 COMPATIBLE ENGINE
 * Synchronizes routes and query strings (`?category=...&q=...`) with
 * `window.location.hash` so `/`, `/about`, `/projects`, `/projects/:id`,
 * `/tasks`, `/study`, `/contact`, and `*` 404 routes support history,
 * `useSearchParams`, `useNavigate(-1)`, and zero full-page reloads.
 * ============================================================================
 */

const RouterContext = createContext({
  pathname: '/',
  search: '',
  navigate: () => {},
  params: {},
  setSearchQuery: () => {}
});

function parseHashLocation(rawHash) {
  const cleaned = (rawHash || '').replace(/^#/, '');
  if (!cleaned) return { pathname: '/', search: '' };
  const qIndex = cleaned.indexOf('?');
  if (qIndex === -1) {
    return {
      pathname: cleaned.startsWith('/') ? cleaned : `/${cleaned}`,
      search: ''
    };
  }
  const rawPath = cleaned.slice(0, qIndex);
  return {
    pathname: rawPath.startsWith('/') ? rawPath : `/${rawPath}`,
    search: cleaned.slice(qIndex)
  };
}

function BrowserHashRouter({ children }) {
  const [loc, setLoc] = useState(() => parseHashLocation(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setLoc(parseHashLocation(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (to, options = {}) => {
    if (typeof to === 'number') {
      if (window.history.length > 1) {
        window.history.go(to);
      } else {
        window.location.hash = '/projects';
        setLoc({ pathname: '/projects', search: '' });
      }
      return;
    }

    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (options.replace) {
      window.history.replaceState(null, '', `#${normalized}`);
      setLoc(parseHashLocation(`#${normalized}`));
    } else {
      window.location.hash = normalized;
      setLoc(parseHashLocation(`#${normalized}`));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setSearchQuery = (nextParamsObj) => {
    const sp = new URLSearchParams();
    Object.entries(nextParamsObj).forEach(([k, v]) => {
      if (v && v !== 'All') {
        sp.set(k, v);
      }
    });
    const queryStr = sp.toString();
    const nextHash = queryStr ? `${loc.pathname}?${queryStr}` : loc.pathname;
    window.history.replaceState(null, '', `#${nextHash}`);
    setLoc({ pathname: loc.pathname, search: queryStr ? `?${queryStr}` : '' });
  };

  const params = useMemo(() => {
    const match = loc.pathname.match(/^\/projects\/([^/]+)$/);
    if (match) {
      return { id: decodeURIComponent(match[1]) };
    }
    return {};
  }, [loc.pathname]);

  return (
    <RouterContext.Provider
      value={{
        pathname: loc.pathname,
        search: loc.search,
        navigate,
        params,
        setSearchQuery
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

function useNavigate() {
  return useContext(RouterContext).navigate;
}

function useLocation() {
  const { pathname, search } = useContext(RouterContext);
  return { pathname, search };
}

function useParams() {
  return useContext(RouterContext).params;
}

function useSearchParams() {
  const { search, setSearchQuery } = useContext(RouterContext);
  const searchParams = useMemo(() => new URLSearchParams(search), [search]);
  return [searchParams, setSearchQuery];
}

function NavLink({ to, end = false, className, children, onClick }) {
  const { pathname, navigate } = useContext(RouterContext);
  const isActive = end
    ? pathname === to
    : pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));

  const computedClass = typeof className === 'function' ? className({ isActive }) : className;

  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a
      href={`#${to}`}
      onClick={handleClick}
      aria-current={isActive ? 'page' : undefined}
      className={computedClass}
    >
      {children}
    </a>
  );
}

function Link({ to, className, children, onClick }) {
  const { navigate } = useContext(RouterContext);
  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a href={`#${to}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

/**
 * ============================================================================
 * STUDIO PORTRAIT CONTEXT & GALLERY FRAME SHOWCASE
 * Displays Sabhyata Chhetri's studio painting photo (`painting.jpg`) as the
 * default portrait across the Home Hero, About page, and Header Avatar, with
 * frame style toggles ("Gallery Mat", "Arch Window", "Editorial Polaroid"),
 * custom photo uploader, and graceful SVG easel illustration fallback.
 * ============================================================================
 */

const STORAGE_PHOTO_KEY = 'sabhyata_studio_portrait_v1';
const STORAGE_FRAME_KEY = 'sabhyata_studio_frame_v1';

const PhotoContext = createContext({
  photoSrc: STUDIO_PORTRAIT_SRC,
  frameStyle: 'gallery',
  setFrameStyle: () => {},
  handleUploadPhoto: () => {},
  resetToStudioPhoto: () => {},
  isCustomPhoto: false
});

function PhotoProvider({ children }) {
  const [photoSrc, setPhotoSrc] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_PHOTO_KEY) || STUDIO_PORTRAIT_SRC;
    } catch {
      return STUDIO_PORTRAIT_SRC;
    }
  });

  const [frameStyle, setFrameStyleState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_FRAME_KEY) || 'gallery';
    } catch {
      return 'gallery';
    }
  });

  const setFrameStyle = (style) => {
    setFrameStyleState(style);
    try {
      localStorage.setItem(STORAGE_FRAME_KEY, style);
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleUploadPhoto = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result;
      if (typeof dataUrl === 'string') {
        setPhotoSrc(dataUrl);
        try {
          localStorage.setItem(STORAGE_PHOTO_KEY, dataUrl);
        } catch {
          // Ignore storage quota issues
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const resetToStudioPhoto = () => {
    setPhotoSrc(STUDIO_PORTRAIT_SRC);
    try {
      localStorage.removeItem(STORAGE_PHOTO_KEY);
    } catch {
      // Ignore
    }
  };

  const isCustomPhoto = photoSrc !== STUDIO_PORTRAIT_SRC;

  return (
    <PhotoContext.Provider
      value={{
        photoSrc,
        frameStyle,
        setFrameStyle,
        handleUploadPhoto,
        resetToStudioPhoto,
        isCustomPhoto
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
}

function StudioFallbackArtwork() {
  return (
    <svg
      viewBox="0 0 400 480"
      className="h-full w-full object-cover"
      role="img"
      aria-label="Sabhyata Chhetri painting at a sunlit wooden easel with sunflower hairclips"
    >
      <defs>
        <linearGradient id="sunlitWall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9ee" />
          <stop offset="100%" stopColor="#f3ead8" />
        </linearGradient>
        <linearGradient id="ceruleanCanvas" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#sunlitWall)" />
      {/* Studio Window */}
      <rect x="210" y="32" width="160" height="230" rx="10" fill="#e0f2fe" stroke="#92400e" strokeWidth="6" />
      <line x1="290" y1="32" x2="290" y2="262" stroke="#92400e" strokeWidth="5" />
      <line x1="210" y1="145" x2="370" y2="145" stroke="#92400e" strokeWidth="5" />
      {/* Wooden Easel */}
      <line x1="245" y1="95" x2="215" y2="445" stroke="#b45309" strokeWidth="10" strokeLinecap="round" />
      <line x1="265" y1="95" x2="310" y2="445" stroke="#92400e" strokeWidth="10" strokeLinecap="round" />
      <rect x="195" y="140" width="125" height="165" rx="6" fill="#d6b48c" stroke="#92400e" strokeWidth="3" />
      {/* Cerulean Sky Canvas */}
      <rect x="208" y="218" width="94" height="72" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="211" y="221" width="88" height="44" rx="2" fill="url(#ceruleanCanvas)" />
      {/* Artist Silhouette & Sunflower Clips */}
      <circle cx="148" cy="215" r="34" fill="#1c1917" />
      <path d="M114 218 Q105 315 128 380 L175 380 Q178 295 168 235 Z" fill="#1c1917" />
      <path d="M122 268 Q155 258 176 285 L182 355 L118 355 Z" fill="#ffffff" stroke="#e7e5e4" strokeWidth="2" />
      {/* Sunflower Hairclips */}
      <circle cx="152" cy="198" r="9" fill="#facc15" />
      <circle cx="152" cy="198" r="4" fill="#78350f" />
      <circle cx="136" cy="208" r="8" fill="#f59e0b" />
      <circle cx="136" cy="208" r="3.5" fill="#78350f" />
      {/* Botanical Plant */}
      <ellipse cx="336" cy="395" rx="28" ry="22" fill="#c2410c" />
      <path d="M336 375 Q315 335 292 342 M336 375 Q345 325 368 332 M336 375 Q335 320 335 305" stroke="#15803d" strokeWidth="5" fill="none" strokeLinecap="round" />
      <text x="24" y="452" fill="#78716c" fontSize="13" fontFamily="serif" fontStyle="italic">
        Sabhyata Chhetri · Studio Easel &amp; Code
      </text>
    </svg>
  );
}

function StudioImage({ src, alt, className }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return <StudioFallbackArtwork />;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

function StudioPortraitCard({ compact = false }) {
  const {
    photoSrc,
    frameStyle,
    setFrameStyle,
    handleUploadPhoto,
    resetToStudioPhoto,
    isCustomPhoto
  } = useContext(PhotoContext);
  const fileInputRef = useRef(null);

  const frameWrapperClasses = {
    gallery:
      'rounded-3xl p-3 bg-white border border-stone-200/90 shadow-[0_20px_50px_rgba(28,25,23,0.08)]',
    arch:
      'rounded-t-[160px] rounded-b-3xl p-3 bg-gradient-to-b from-amber-50 to-white border-2 border-amber-300/80 shadow-[0_20px_50px_rgba(217,119,6,0.12)]',
    polaroid:
      'rounded-2xl p-3.5 pb-7 bg-white border border-stone-200 shadow-[0_22px_55px_rgba(28,25,23,0.11)] -rotate-1 hover:rotate-0 transition-transform duration-300'
  };

  const innerImageClasses = {
    gallery: 'rounded-2xl',
    arch: 'rounded-t-[148px] rounded-b-2xl',
    polaroid: 'rounded-lg'
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className={frameWrapperClasses[frameStyle] || frameWrapperClasses.gallery}>
        <div
          className={`relative overflow-hidden bg-amber-50/70 ${
            compact ? 'aspect-[4/4.3]' : 'aspect-[4/4.8]'
          } ${innerImageClasses[frameStyle] || innerImageClasses.gallery}`}
        >
          <StudioImage
            src={photoSrc}
            alt="Sabhyata Chhetri painting a cerulean sky on an easel in a sunlit art studio"
            className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />

          {/* Subtle Gallery Placard Overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-2xl bg-white/92 backdrop-blur-md px-3.5 py-2.5 border border-stone-200/80 shadow-sm">
            <div>
              <p className="text-xs font-semibold text-stone-900 tracking-tight">
                {studentProfile.name}
              </p>
              <p className="text-[11px] text-stone-500 flex items-center gap-1">
                <Palette className="w-3 h-3 text-amber-600" />
                Seongnam Studio · Canvas &amp; Code
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 px-2.5 py-1 text-[11px] font-medium text-amber-900 border border-amber-200">
              ID {studentProfile.studentId}
            </span>
          </div>
        </div>

        {/* Frame Switcher & Photo Controls */}
        <div className="mt-3 pt-2.5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1" role="group" aria-label="Portrait frame style">
            {[
              { id: 'gallery', label: 'Gallery Mat' },
              { id: 'arch', label: 'Arch Window' },
              { id: 'polaroid', label: 'Polaroid' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFrameStyle(item.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  frameStyle === item.id
                    ? 'bg-stone-900 text-amber-50'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200/80'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUploadPhoto(file);
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 px-2.5 py-1 text-[11px] font-medium transition-colors"
              title="Preview another portrait photo"
            >
              <Camera className="w-3 h-3" />
              Swap Photo
            </button>
            {isCustomPhoto && (
              <button
                type="button"
                onClick={resetToStudioPhoto}
                className="inline-flex items-center gap-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 px-2.5 py-1 text-[11px] font-medium transition-colors"
                title="Restore studio painting portrait"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SHARED LAYOUT SHELL (Header with NavLink, Route Pill, Drawer & Footer)
 * ============================================================================
 */

function Layout({ children, onOpenCheatSheet }) {
  const { pathname } = useLocation();
  const { photoSrc } = useContext(PhotoContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home', end: true, icon: Home },
    { to: '/about', label: 'About', icon: User },
    { to: '/projects', label: 'Projects', icon: FolderGit2 },
    { to: '/tasks', label: 'Tasks 1–5 Hub', icon: ListChecks },
    { to: '/study', label: 'Study & Quiz', icon: BookOpen },
    { to: '/contact', label: 'Contact', icon: Mail }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f4] text-stone-900 selection:bg-amber-200 selection:text-stone-900">
      {/* Top Studio Announcement Banner */}
      <div className="bg-gradient-to-r from-amber-100/90 via-[#fef6e4] to-sky-100/90 border-b border-amber-200/70 px-4 py-2 text-xs text-stone-700">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 text-white px-2.5 py-0.5 text-[11px] font-semibold tracking-wide">
              <Sparkles className="w-3 h-3" />
              W13.2 SPA
            </span>
            <span className="font-medium text-stone-800">
              {studentProfile.course} · Sunlit Studio Portfolio
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] bg-white/80 px-2.5 py-0.5 rounded-full border border-stone-200/80 text-stone-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              route: {pathname}
            </span>
            <button
              type="button"
              onClick={onOpenCheatSheet}
              className="inline-flex items-center gap-1 font-semibold text-sky-800 hover:text-sky-950 underline decoration-sky-400 underline-offset-2"
            >
              Router v6 Notes
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Glassmorphic Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#fbf9f4]/90 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Identity with Circular Portrait Avatar */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400 shadow-sm bg-amber-100 shrink-0 group-hover:scale-105 transition-transform">
              <StudioImage
                src={photoSrc}
                alt="Sabhyata Chhetri"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg font-bold tracking-tight text-stone-900">
                  {studentProfile.name}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 leading-none">
                Gachon CS · Frontend &amp; React SPA
              </p>
            </div>
          </Link>

          {/* Desktop NavLink Bar */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-stone-900 text-amber-50 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-amber-100/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1.5 shadow-lg">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive
                        ? 'bg-stone-900 text-amber-50'
                        : 'text-stone-700 hover:bg-amber-50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Route Outlet */}
      <main className="flex-1">{children}</main>

      {/* Sunlit Studio Footer */}
      <footer className="border-t border-stone-200/90 bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-base font-bold text-stone-900">
              {studentProfile.name} · Sunlit Studio &amp; Code Gallery
            </p>
            <p className="text-xs text-stone-500 mt-1">
              {studentProfile.university} · Student ID {studentProfile.studentId} ·{' '}
              {studentProfile.course}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href={studentProfile.liveGardenUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-stone-600 hover:text-amber-700 transition-colors"
            >
              Semester Garden Archive
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={studentProfile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-stone-600 hover:text-sky-700 transition-colors"
            >
              <GitFork className="w-3.5 h-3.5" />
              GitHub Profile
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * ============================================================================
 * REUSABLE PROJECT CARD COMPONENT
 * ============================================================================
 */

function ProjectCard({ project }) {
  return (
    <article className="group flex flex-col justify-between rounded-3xl bg-white border border-stone-200/90 p-6 shadow-sm hover:shadow-[0_18px_40px_rgba(28,25,23,0.07)] hover:-translate-y-0.5 transition-all duration-300">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: `${project.accent}14`,
              color: project.accent
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            {project.week} · {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-[11px] font-semibold">
              <Sparkles className="w-3 h-3 text-amber-600" />
              Featured
            </span>
          )}
        </div>

        <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-sky-800 transition-colors">
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-stone-100 text-stone-700 px-2.5 py-1 text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900 hover:text-amber-700 transition-colors"
        >
          View Case Study
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900"
        >
          Live Demo
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}

/**
 * ============================================================================
 * PAGE 1: HOME PAGE (`/`)
 * ============================================================================
 */

function HomePage() {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-20">
      {/* Hero Section: Editorial Typography + Studio Portrait */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 border border-amber-200 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
            <Palette className="w-3.5 h-3.5 text-amber-600" />
            Sunlit Studio &amp; Code Gallery · React Router v6 SPA
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-stone-900 leading-[1.12]">
            Painting clean interfaces with{' '}
            <span className="text-sky-700 underline decoration-amber-400 decoration-4 underline-offset-4">
              React &amp; Semantic Web
            </span>
            .
          </h1>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
            Hello! I&apos;m <strong className="text-stone-900">{studentProfile.name}</strong> (ID:{' '}
            <span className="font-mono text-sm bg-stone-100 px-1.5 py-0.5 rounded">
              {studentProfile.studentId}
            </span>
            ), a Computer Science student at {studentProfile.university}. Explore my 13-week{' '}
            <em>Web Programming</em> journey—from accessible HTML &amp; APIs to dynamic{' '}
            <code className="text-xs font-mono bg-amber-100/80 text-amber-900 px-1.5 py-0.5 rounded">
              /projects/:id
            </code>{' '}
            case studies and controlled forms.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-amber-50 px-6 py-3.5 text-sm font-semibold shadow-sm transition-all"
            >
              Explore All {projectsData.length} Projects
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/study"
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-amber-50 text-stone-900 border border-stone-300 px-5 py-3.5 text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4 text-amber-600" />
              StudyGuide &amp; SprintQuiz
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 px-5 py-3.5 text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Form
            </Link>
          </div>

          {/* Studio Color Palette Bar */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Studio Palette:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {studentProfile.studioPalette.map((swatch) => (
                <div
                  key={swatch.name}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-2.5 py-1 text-[11px] text-stone-600 shadow-2xs"
                >
                  <span
                    className="w-3 h-3 rounded-full border border-stone-300"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  {swatch.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Studio Portrait Showcase */}
        <div className="lg:col-span-5">
          <StudioPortraitCard />
        </div>
      </section>

      {/* Featured Works Exhibition */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              Curated Exhibition
            </p>
            <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">
              Featured Studio &amp; Course Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-sky-950"
          >
            Browse full archive ({projectsData.length})
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Week 13.2 React Router Tasks 1–5 Showcase Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              Week 13.2 · React Router &amp; Navigation Suite
            </p>
            <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">
              Coursework Tasks &amp; Interactive Labs (01–05)
            </h2>
          </div>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-950"
          >
            Launch Interactive Workbench
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {week13TasksHub.map((task) => (
            <div
              key={task.id}
              className="rounded-3xl bg-white border border-stone-200/90 p-6 shadow-2xs flex flex-col justify-between space-y-5 hover:shadow-md transition-shadow"
            >
              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-amber-100/90 text-amber-900 px-3 py-1 text-[11px] font-semibold">
                  {task.badge}
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900">{task.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{task.summary}</p>
              </div>

              <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                <Link
                  to={
                    task.routeTarget
                      ? task.routeTarget
                      : `/tasks?tab=${task.workbenchTab || 'task1'}`
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-sky-950"
                >
                  {task.ctaLabel} ↗
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 13-Week Semester Growth Strip */}
      <section className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              13-Week Web Programming Progression
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              From foundational HTML tags to stateful React Router v6 applications.
            </p>
          </div>
          <a
            href={studentProfile.liveGardenUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-4 py-2 text-xs font-semibold transition-colors"
          >
            Open Original Semester Garden
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {weeklyMilestones.map((step, idx) => (
            <div
              key={step.weeks}
              className="rounded-2xl bg-[#fbf9f4] border border-stone-200/80 p-4 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-mono text-[11px] font-semibold text-sky-800 bg-sky-100/80 px-2 py-0.5 rounded-md">
                  0{idx + 1} · {step.weeks}
                </span>
                <h3 className="font-serif text-base font-bold text-stone-900 mt-2.5">
                  {step.title}
                </h3>
                <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/**
 * ============================================================================
 * PAGE 2: ABOUT PAGE (`/about`)
 * ============================================================================
 */

function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-14">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-semibold text-sky-900">
            <GraduationCap className="w-3.5 h-3.5 text-sky-700" />
            {studentProfile.university} · Student ID {studentProfile.studentId}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
            Where Fine-Art Composition Meets Component Engineering
          </h1>

          <p className="text-base text-stone-600 leading-relaxed">{studentProfile.bio}</p>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Just like layering cerulean sky tones onto a studio canvas, building a modern web
            application starts with semantic structure, balanced visual rhythm, and clean
            unidirectional data flow in React.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-stone-600">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3.5 py-2">
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              {studentProfile.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3.5 py-2">
              <Code2 className="w-3.5 h-3.5 text-sky-700" />
              {studentProfile.course}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <StudioPortraitCard compact />
        </div>
      </section>

      {/* Coursework Matrix */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Academic Foundation
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Computer Science &amp; Web Coursework
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {studentProfile.coursework.map((course) => (
            <div
              key={course.code}
              className="rounded-3xl bg-white border border-stone-200/90 p-6 shadow-2xs space-y-2"
            >
              <span className="inline-block font-mono text-xs font-bold text-sky-800 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-md">
                {course.code}
              </span>
              <h3 className="font-serif text-xl font-bold text-stone-900">{course.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{course.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/**
 * ============================================================================
 * PAGE 3: PROJECTS GALLERY PAGE (`/projects`) WITH `useSearchParams`
 * ============================================================================
 */

function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('q') || '';

  const categories = ['All', 'React & SPA', 'APIs & Data', 'Web Design', 'JS & Games'];

  const handleCategoryChange = (cat) => {
    setSearchParams({ category: cat, q: searchQuery });
  };

  const handleSearchChange = (value) => {
    setSearchParams({ category: selectedCategory, q: value });
  };

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.week.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
            Externalized Data Module (`projectsData`) + `useSearchParams()`
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
            Projects &amp; Semester Works
          </h1>
          <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-2xl">
            Filters synchronize live with URL query parameters via{' '}
            <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">
              useSearchParams()
            </code>
            , and every card routes dynamically to{' '}
            <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">/projects/:id</code>.
          </p>
        </div>
        <span className="text-xs font-semibold text-stone-500 bg-white border border-stone-200 px-3.5 py-2 rounded-full self-start md:self-auto">
          Showing {filteredProjects.length} of {projectsData.length} projects
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl bg-white border border-stone-200 p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-amber-50'
                  : 'bg-stone-100 text-stone-600 hover:bg-amber-100/70 hover:text-stone-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search React, API, SeoulMate..."
            aria-label="Search projects"
            className="w-full pl-9 pr-4 py-2 rounded-full bg-[#fbf9f4] border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-sky-600"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl bg-white border border-stone-200 p-12 text-center space-y-3">
          <p className="font-serif text-xl font-bold text-stone-900">
            No matching sprouts found
          </p>
          <p className="text-sm text-stone-600">
            Try clearing your search keyword or switching back to &ldquo;All&rdquo; categories.
          </p>
          <button
            type="button"
            onClick={() => setSearchParams({ category: 'All', q: '' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 text-white px-4 py-2 text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * PAGE 4: DYNAMIC PROJECT DETAIL PAGE (`/projects/:id`) WITH `useNavigate(-1)`
 * ============================================================================
 */

function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = projectsData.findIndex((p) => p.id === id);
  const project = currentIndex !== -1 ? projectsData[currentIndex] : null;

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-100 text-amber-800">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-stone-900">Project Not Found</h1>
        <p className="text-sm sm:text-base text-stone-600">
          No project matched the route parameter{' '}
          <code className="font-mono bg-stone-100 px-2 py-0.5 rounded text-stone-900">
            /projects/{id}
          </code>
          .
        </p>
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="inline-flex items-center gap-2 rounded-full bg-stone-900 text-amber-50 px-5 py-3 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Projects
        </button>
      </div>
    );
  }

  const prevProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-amber-50 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            navigate(-1) Back
          </button>
          <Link
            to="/projects"
            className="text-xs font-semibold text-sky-800 hover:underline"
          >
            All Projects
          </Link>
        </div>
        <span className="font-mono text-xs text-stone-500 bg-white border border-stone-200 px-3 py-1 rounded-full">
          useParams().id = &quot;{project.id}&quot;
        </span>
      </div>

      <article className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold"
              style={{
                backgroundColor: `${project.accent}15`,
                color: project.accent
              }}
            >
              <Calendar className="w-3.5 h-3.5" />
              {project.week} · {project.category}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Highlights List */}
        <div className="rounded-2xl bg-[#fbf9f4] border border-stone-200/80 p-6 space-y-3">
          <h2 className="font-serif text-lg font-bold text-stone-900">
            Engineering &amp; Design Highlights
          </h2>
          <ul className="space-y-2.5">
            {project.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-stone-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Technologies &amp; Concepts Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl bg-stone-100 text-stone-800 px-3 py-1.5 text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* External Links */}
        <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-amber-50 px-5 py-3 text-sm font-semibold transition-colors"
          >
            Open Live Deployment
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 px-5 py-3 text-sm font-semibold transition-colors"
          >
            <GitFork className="w-4 h-4" />
            View GitHub Repository
          </a>
        </div>
      </article>

      {/* Next / Previous Project Pagination */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to={`/projects/${prevProject.id}`}
          className="rounded-2xl bg-white border border-stone-200 p-4 hover:border-amber-400 transition-colors"
        >
          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            ← Previous Project
          </span>
          <p className="font-serif text-base font-bold text-stone-900 mt-1">
            {prevProject.title}
          </p>
        </Link>

        <Link
          to={`/projects/${nextProject.id}`}
          className="rounded-2xl bg-white border border-stone-200 p-4 text-right hover:border-sky-400 transition-colors"
        >
          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            Next Project →
          </span>
          <p className="font-serif text-base font-bold text-stone-900 mt-1">
            {nextProject.title}
          </p>
        </Link>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * PAGE 5: STUDYGUIDE & SPRINTQUIZ (`/study`)
 * ============================================================================
 */

function StudyAndQuizPage() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const totalQuestions = routerSprintQuiz.length;
  const currentQuestion = routerSprintQuiz[currentQuestionIndex];
  const answeredCount = Object.keys(selectedAnswers).length;
  const score = useMemo(
    () => routerSprintQuiz.reduce((total, question) => total + (selectedAnswers[question.id] === question.answerIndex ? 1 : 0), 0),
    [selectedAnswers]
  );
  const accuracy = Math.round((score / totalQuestions) * 100);
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  const resetQuiz = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setSubmittedQuiz(false);
  };

  const resultTitle = accuracy >= 85 ? 'Excellent work' : accuracy >= 65 ? 'Strong progress' : 'Keep practicing';
  const resultMessage = accuracy >= 85
    ? 'You have a solid grasp of these React Router patterns.'
    : accuracy >= 65
    ? 'You are close. Review the explanations and try another round.'
    : 'Use the study cards below to revisit the key ideas, then try again.';

  return (
    <div className="study-page max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 space-y-12">
      <header className="study-hero">
        <div className="study-hero-copy">
          <span className="study-eyebrow"><BookOpen className="w-4 h-4" /> WEEK 13 · ROUTER STUDY LAB</span>
          <h1>Learn the route.<br /><span>Own the pattern.</span></h1>
          <p>A focused review of React Router, controlled forms, and the patterns behind this portfolio. Learn a concept, then check your understanding.</p>
          <div className="study-metrics" aria-label="Study lab contents">
            <div><strong>{routerStudyGuide.length}</strong><span>core patterns</span></div>
            <div><strong>{totalQuestions}</strong><span>sprint questions</span></div>
            <div><strong>{lectureConceptQuizzes.length}</strong><span>quick checks</span></div>
          </div>
        </div>
        <div className="study-hero-art" aria-hidden="true">
          <div className="study-orbit study-orbit-one" />
          <div className="study-orbit study-orbit-two" />
          <div className="study-hero-stamp"><span>SPRINT</span><strong>13</strong><small>REACT ROUTER</small></div>
          <span className="study-art-label">practice / reflect / repeat</span>
        </div>
      </header>

      <section className="study-guide-section" aria-labelledby="study-guide-title">
        <div className="study-section-heading">
          <div><span className="study-kicker">START WITH THE BASICS</span><h2 id="study-guide-title">Core patterns</h2></div>
          <p>Short notes and code examples to refresh the ideas before the sprint.</p>
        </div>
        <div className="study-guide-grid">
          {routerStudyGuide.map((item, index) => (
            <article key={item.id} className="study-guide-card">
              <div className="study-guide-card-head">
                <span className="study-card-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="study-guide-badge">{item.badge}</span>
              </div>
              <h3>{item.concept}</h3>
              <p>{item.summary}</p>
              <pre><code>{item.snippet}</code></pre>
            </article>
          ))}
        </div>
      </section>

      <section className="sprint-section" aria-labelledby="sprint-title">
        <div className="study-section-heading sprint-heading">
          <div><span className="study-kicker">CHECK WHAT YOU KNOW</span><h2 id="sprint-title">The 12-question sprint</h2></div>
          <p>One question at a time. Your progress saves as you move through the quiz.</p>
        </div>

        <div className="sprint-progress-panel">
          <div className="sprint-progress-copy"><span>YOUR PROGRESS</span><strong>{answeredCount} <small>/ {totalQuestions} answered</small></strong></div>
          <div className="sprint-progress-track" role="progressbar" aria-label="Quiz completion" aria-valuemin={0} aria-valuemax={totalQuestions} aria-valuenow={answeredCount}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="sprint-progress-meta"><span>Question {currentQuestionIndex + 1} of {totalQuestions}</span><span>{progress}% complete</span></div>
        </div>

        {submittedQuiz && (
          <div className="sprint-result" role="status">
            <div className="sprint-result-icon"><Award className="w-6 h-6" /></div>
            <div className="sprint-result-copy"><span>YOUR RESULT</span><h3>{resultTitle}</h3><p>{resultMessage}</p></div>
            <div className="sprint-result-score"><strong>{score}<small>/{totalQuestions}</small></strong><span>{accuracy}%</span></div>
          </div>
        )}

        <div className="sprint-layout">
          <article className="sprint-question-card" aria-labelledby={`sprint-question-${currentQuestion.id}`}>
            <div className="sprint-question-meta"><span>QUESTION {String(currentQuestionIndex + 1).padStart(2, '0')}</span><span>{currentQuestionIndex + 1} / {totalQuestions}</span></div>
            <h3 id={`sprint-question-${currentQuestion.id}`}>{currentQuestion.question}</h3>
            <div className="sprint-options" role="group" aria-label={`Answers for question ${currentQuestionIndex + 1}`}>
              {currentQuestion.options.map((option, optionIndex) => {
                const isSelected = selectedAnswers[currentQuestion.id] === optionIndex;
                const isCorrect = currentQuestion.answerIndex === optionIndex;
                const stateClass = submittedQuiz
                  ? isCorrect ? 'is-correct' : isSelected ? 'is-wrong' : ''
                  : isSelected ? 'is-selected' : '';
                return (
                  <button
                    key={option}
                    type="button"
                    className={`sprint-option ${stateClass}`}
                    aria-pressed={isSelected}
                    disabled={submittedQuiz}
                    onClick={() => setSelectedAnswers((previous) => ({ ...previous, [currentQuestion.id]: optionIndex }))}
                  >
                    <span className="sprint-option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                    <span className="sprint-option-text">{option}</span>
                    <span className="sprint-option-mark" aria-hidden="true">{submittedQuiz && isCorrect ? <Check className="w-4 h-4" /> : submittedQuiz && isSelected ? <X className="w-4 h-4" /> : null}</span>
                  </button>
                );
              })}
            </div>
            {submittedQuiz && (
              <div className="sprint-explanation"><strong>Why this is the answer</strong><p>{currentQuestion.explanation}</p></div>
            )}
            <div className="sprint-question-actions">
              <button type="button" className="sprint-secondary-button" disabled={currentQuestionIndex === 0} onClick={() => setCurrentQuestionIndex((index) => Math.max(0, index - 1))}><ArrowLeft className="w-4 h-4" /> Previous</button>
              {currentQuestionIndex < totalQuestions - 1 && <button type="button" className="sprint-primary-button" onClick={() => setCurrentQuestionIndex((index) => Math.min(totalQuestions - 1, index + 1))}>Next question <ArrowRight className="w-4 h-4" /></button>}
            </div>
          </article>

          <aside className="sprint-question-map" aria-label="Quiz question navigator">
            <div className="sprint-map-heading"><div><span className="study-kicker">NAVIGATE</span><h3>Question map</h3></div><span>{answeredCount}/{totalQuestions}</span></div>
            <p>Choose a number to jump to that question.</p>
            <div className="sprint-number-grid">
              {routerSprintQuiz.map((question, index) => {
                const isAnswered = selectedAnswers[question.id] !== undefined;
                const isCorrect = submittedQuiz && selectedAnswers[question.id] === question.answerIndex;
                const isWrong = submittedQuiz && isAnswered && !isCorrect;
                return (
                  <button
                    key={question.id}
                    type="button"
                    className={`sprint-number ${isAnswered ? 'is-answered' : ''} ${currentQuestionIndex === index ? 'is-current' : ''} ${isCorrect ? 'is-correct' : ''} ${isWrong ? 'is-wrong' : ''}`}
                    aria-label={`Go to question ${index + 1}${isAnswered ? ', answered' : ', unanswered'}`}
                    aria-current={currentQuestionIndex === index ? 'step' : undefined}
                    onClick={() => setCurrentQuestionIndex(index)}
                  >{index + 1}</button>
                );
              })}
            </div>
            <div className={`sprint-ready ${answeredCount === totalQuestions ? 'is-ready' : ''}`}><span />{answeredCount === totalQuestions ? 'All answers complete' : `${totalQuestions - answeredCount} questions remaining`}</div>
            {!submittedQuiz ? (
              <button type="button" className="sprint-submit-button" disabled={answeredCount !== totalQuestions} onClick={() => setSubmittedQuiz(true)}><Check className="w-4 h-4" /> Submit sprint</button>
            ) : (
              <button type="button" className="sprint-submit-button is-retake" onClick={resetQuiz}><RotateCcw className="w-4 h-4" /> Try again</button>
            )}
            <p className="sprint-map-note">You can change answers until you submit.</p>
          </aside>
        </div>
      </section>

      <section className="concept-check-section" aria-labelledby="concept-check-title">
        <div className="study-section-heading"><div><span className="study-kicker">A QUICK FINAL REVIEW</span><h2 id="concept-check-title">Lecture concept checks</h2></div><p>Open a card to reveal its answer and explanation.</p></div>
        <div className="concept-check-grid">
          {lectureConceptQuizzes.map((item, index) => (
            <details key={item.id} className="concept-check-card">
              <summary><span className="concept-check-number">{String(index + 1).padStart(2, '0')}</span><span className="concept-check-body"><span className="concept-check-topic">{item.topic}</span><strong>{item.prompt}</strong></span><span className="concept-check-toggle">+</span></summary>
              <div className="concept-check-answer"><strong>Answer</strong><p>{item.answer}</p></div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    topic: 'Web Programming · K0126_002',
    message: '',
    newsletter: true
  });
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      ...formData,
      submittedAt: new Date().toISOString(),
      recipient: `${studentProfile.name} (${studentProfile.studentId})`
    };

    console.log('[Sabhyata Portfolio · Controlled Contact Submission]', payload);
    setSubmittedPayload(payload);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-semibold text-sky-900">
          <Terminal className="w-3.5 h-3.5 text-sky-700" />
          Week 13 Monday · React-Controlled Form &amp; Console Logger
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-3">
          Get in Touch with {studentProfile.name}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-2xl">
          Every field below is bound to React state (<code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">value</code> +{' '}
          <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">onChange</code>).
          Submitting validates inputs, prevents full-page reload, and logs the payload via{' '}
          <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">console.log()</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Sabhyata Chhetri"
                className="w-full rounded-xl bg-[#fbf9f4] border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-sky-600"
              />
              {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@gachon.ac.kr"
                className="w-full rounded-xl bg-[#fbf9f4] border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-sky-600"
              />
              {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-sid" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Student ID (Optional)
              </label>
              <input
                id="contact-sid"
                name="studentId"
                type="text"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="202539478"
                className="w-full rounded-xl bg-[#fbf9f4] border border-stone-200 px-3.5 py-2.5 text-sm font-mono text-stone-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-semibold text-stone-700 mb-1.5">
                Subject / Topic
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                className="w-full rounded-xl bg-[#fbf9f4] border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-sky-600"
              >
                <option value="Web Programming · K0126_002">Web Programming · K0126_002</option>
                <option value="React Router SPA Collaboration">React Router SPA Collaboration</option>
                <option value="Frontend / UI Design Feedback">Frontend / UI Design Feedback</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-stone-700 mb-1.5">
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write a note about React Router v6, SeoulMate, or studio design..."
              className="w-full rounded-xl bg-[#fbf9f4] border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-sky-600"
            />
            {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
          </div>

          <label className="flex items-center gap-2.5 text-xs text-stone-600 cursor-pointer select-none">
            <input
              type="checkbox"
              name="newsletter"
              checked={formData.newsletter}
              onChange={handleChange}
              className="rounded border-stone-300 text-sky-700 focus:ring-sky-600"
            />
            Include controlled boolean state flag (`newsletter: {String(formData.newsletter)}`)
          </label>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-amber-50 px-6 py-3 text-sm font-semibold transition-colors"
            >
              <Send className="w-4 h-4" />
              Submit &amp; Log to Console
            </button>
            <button
              type="button"
              onClick={() => {
                setFormData({
                  name: '',
                  email: '',
                  studentId: '',
                  topic: 'Web Programming · K0126_002',
                  message: '',
                  newsletter: true
                });
                setErrors({});
                setSubmittedPayload(null);
              }}
              className="rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-3 text-xs font-semibold"
            >
              Clear Form
            </button>
          </div>

          {submittedPayload && (
            <div
              role="status"
              className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-950 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Payload logged to browser DevTools console!</p>
                <p className="mt-0.5 text-emerald-800">
                  Open DevTools (<code className="font-mono">F12 → Console</code>) or inspect the
                  live JSON monitor on the right.
                </p>
              </div>
            </div>
          )}
        </form>

        {/* Live State & Console Inspector */}
        <div className="lg:col-span-5 rounded-3xl bg-stone-900 text-amber-100 p-6 space-y-4 shadow-md">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <span className="font-mono text-xs font-semibold text-amber-300 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              Live React Controlled State
            </span>
            <span className="text-[11px] font-mono text-stone-400">console.log()</span>
          </div>
          <pre className="text-xs font-mono overflow-x-auto leading-relaxed text-emerald-300">
            <code>
              {JSON.stringify(submittedPayload || formData, null, 2)}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * REUSABLE DEMO BROWSER CHROME & CONSOLE LOG HELPER
 * Used by Tasks 1, 2, 3, and 4 so every interactive demo runs inside its own
 * sabhyata.dev/... mini-browser with ← / → history navigation & live console.
 * ============================================================================
 */

function formatLogTime() {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

function useDemoBrowser(initialUrl, initialMessage) {
  const [history, setHistory] = useState([initialUrl]);
  const [index, setIndex] = useState(0);
  const [logs, setLogs] = useState(() => [
    { id: 1, time: formatLogTime(), text: initialMessage },
    { id: 2, time: formatLogTime(), text: `Router POP ${initialUrl}` }
  ]);

  const currentUrl = history[index] || initialUrl;

  const pushLog = (text) => {
    setLogs((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), time: formatLogTime(), text }
    ]);
  };

  const navigate = (to, { replace = false, label = 'PUSH' } = {}) => {
    if (replace) {
      setHistory((prev) => {
        const next = prev.slice(0, index + 1);
        next[next.length - 1] = to;
        return next;
      });
      pushLog(`Router REPLACE ${to}`);
      return;
    }
    setHistory((prev) => {
      const sliced = prev.slice(0, index + 1);
      return [...sliced, to];
    });
    setIndex((prev) => prev + 1);
    pushLog(`Router ${label} ${to}`);
  };

  const goBack = () => {
    if (index > 0) {
      const nextIdx = index - 1;
      setIndex(nextIdx);
      pushLog(`Router POP (-1) ${history[nextIdx]}`);
    }
  };

  const goForward = () => {
    if (index < history.length - 1) {
      const nextIdx = index + 1;
      setIndex(nextIdx);
      pushLog(`Router POP (+1) ${history[nextIdx]}`);
    }
  };

  const clearLogs = () => setLogs([]);

  const resetHistory = (startUrl) => {
    setHistory([startUrl]);
    setIndex(0);
    pushLog(`History reset to ${startUrl}`);
  };

  return {
    currentUrl,
    history: history.slice(0, index + 1),
    canGoBack: index > 0,
    canGoForward: index < history.length - 1,
    navigate,
    goBack,
    goForward,
    logs,
    pushLog,
    clearLogs,
    resetHistory
  };
}

function DemoBrowserFrame({
  domain = 'sabhyata.dev',
  url,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  quickRoutes = [],
  onSelectRoute,
  children
}) {
  return (
    <div className="rounded-2xl border border-stone-300 bg-white overflow-hidden shadow-xs">
      {quickRoutes.length > 0 && (
        <div className="bg-[#fbf9f4] border-b border-stone-200 px-3.5 py-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-stone-500 mr-1">Open at:</span>
          {quickRoutes.map((route) => (
            <button
              key={route}
              type="button"
              onClick={() => onSelectRoute(route)}
              className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border transition-colors ${
                url === route
                  ? 'bg-stone-900 text-amber-100 border-stone-900 font-semibold'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
              }`}
            >
              {route}
            </button>
          ))}
        </div>
      )}

      {/* Browser Toolbar */}
      <div className="bg-stone-100 border-b border-stone-200 px-3 py-2 flex items-center gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label="Demo browser back"
            className="px-2 py-1 rounded-lg bg-white border border-stone-200 text-xs font-bold text-stone-700 disabled:opacity-35 hover:bg-stone-50"
          >
            ←
          </button>
          <button
            type="button"
            onClick={onForward}
            disabled={!canGoForward}
            aria-label="Demo browser forward"
            className="px-2 py-1 rounded-lg bg-white border border-stone-200 text-xs font-bold text-stone-700 disabled:opacity-35 hover:bg-stone-50"
          >
            →
          </button>
        </div>

        <div className="flex-1 rounded-lg bg-white border border-stone-200 px-3 py-1 font-mono text-xs text-stone-800 truncate">
          <span className="text-stone-400">{domain}</span>
          <span className="font-semibold text-sky-800">{url}</span>
        </div>
      </div>

      {/* Rendered Mini SPA Viewport */}
      <div className="p-4 sm:p-5 bg-white">{children}</div>
    </div>
  );
}

function ConsoleEventDrawer({ logs, onClear }) {
  return (
    <div className="rounded-2xl bg-stone-950 text-stone-200 border border-stone-800 overflow-hidden">
      <div className="px-4 py-2.5 bg-stone-900 border-b border-stone-800 flex items-center justify-between">
        <span className="font-mono text-xs font-semibold text-amber-300 flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5" />
          Console Event Log
        </span>
        <button
          type="button"
          onClick={onClear}
          className="text-[11px] font-mono px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-300"
        >
          Clear Console
        </button>
      </div>
      <div className="p-3.5 max-h-36 overflow-y-auto space-y-1 font-mono text-xs">
        {logs.length === 0 ? (
          <p className="text-stone-500 italic">Console cleared. Interact with the demo above.</p>
        ) : (
          logs.map((entry) => (
            <div key={entry.id} className="text-emerald-300/95">
              <span className="text-stone-500">[{entry.time}]</span> {entry.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * PAGE 7: INTERACTIVE TASKS 1–5 WORKBENCH (`/tasks`)
 * Runs Task 1 (Live 4-Page Portfolio Router App), Task 2 (Course Catalog
 * Router App), Task 3 (Study Guide Exercises 1–4), and Task 4 (React Router
 * Interactive Lab 01–07) inside interactive demo browsers with live consoles.
 * ============================================================================
 */

function TasksWorkbenchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'task1';

  // ---------------- TASK 1: LIVE PORTFOLIO DEMO BROWSER ----------------
  const task1Browser = useDemoBrowser(
    '/',
    'Portfolio ready. Click around inside the demo browser.'
  );
  const [t1Contact, setT1Contact] = useState({ name: '', email: '', msg: '' });

  // ---------------- TASK 2: COURSE CATALOG DEMO BROWSER ----------------
  const task2Browser = useDemoBrowser(
    '/',
    'Catalog ready. Every route change is logged here.'
  );

  // ---------------- TASK 3: STUDY GUIDE EXERCISES 1–4 ----------------
  const ex1Browser = useDemoBrowser('/', 'Exercise 1 ready.');
  const [ex1Counter, setEx1Counter] = useState(0);
  const [ex1ReloadCount, setEx1ReloadCount] = useState(0);

  const ex2Browser = useDemoBrowser('/users/1/posts/10', 'Exercise 2 ready.');

  const ex3Browser = useDemoBrowser('/', 'Exercise 3 ready.');
  const [useReplaceFlag, setUseReplaceFlag] = useState(true);

  const ex4Browser = useDemoBrowser('/dashboard', 'Exercise 4 ready.');

  // ---------------- TASK 4: REACT ROUTER INTERACTIVE LAB (01–07) --------
  const [selectedPatternId, setSelectedPatternId] = useState('01');
  const activePattern =
    labSevenPatterns.find((p) => p.id === selectedPatternId) || labSevenPatterns[0];
  const labBrowser = useDemoBrowser(
    '/',
    'Router Lab ready. Interact with any demo to inspect navigation events.'
  );
  const [labAuthed, setLabAuthed] = useState(false);

  const handleSelectLabPattern = (pat) => {
    setSelectedPatternId(pat.id);
    labBrowser.navigate(pat.defaultPath, { label: `${pat.id} POP` });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 space-y-10">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 text-amber-900 px-3.5 py-1 text-xs font-semibold">
          <ListChecks className="w-3.5 h-3.5" />
          Week 13.2 · Tasks 1–5 Interactive Router Workbench
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-3">
          React Router v6 Tasks &amp; Live Demo Browsers
        </h1>
        <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-2xl">
          Every task runs inside its own simulated <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">sabhyata.dev</code> browser with{' '}
          <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">← →</code> history buttons, side-by-side pattern source code, and a live Console Event Log.
        </p>
      </div>

      {/* Top Task Switcher Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4">
        {[
          { id: 'task1', label: 'Task 1 · Live 4-Page Portfolio' },
          { id: 'task2', label: 'Task 2 · Course Catalog Router' },
          { id: 'task3', label: 'Task 3 · Study Guide Exercises (1–4)' },
          { id: 'task4', label: 'Task 4 · Interactive Lab (01–07)' }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSearchParams({ tab: tab.id })}
            className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === tab.id
                ? 'bg-stone-900 text-amber-50 shadow-xs'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-amber-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
        <Link
          to="/study"
          className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-amber-100/90 text-amber-950 border border-amber-200 hover:bg-amber-200/80 transition-colors"
        >
          Task 5 · 12-Q Sprint Quiz ↗
        </Link>
      </div>

      {/* ====================================================================
          TASK 1: LIVE PORTFOLIO INSIDE ITS OWN DEMO BROWSER
         ==================================================================== */}
      {activeTab === 'task1' && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Homework &amp; Challenge · Slide 28/39
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
              Live Portfolio
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              This runs inside its own router, so the address bar below is the demo&apos;s URL. Use
              the links, the filters and the <code className="font-mono text-xs bg-stone-100 px-1 rounded">← →</code> buttons.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Demo Browser */}
            <div className="lg:col-span-7 space-y-4">
              <DemoBrowserFrame
                domain="sabhyata.dev"
                url={task1Browser.currentUrl}
                canGoBack={task1Browser.canGoBack}
                canGoForward={task1Browser.canGoForward}
                onBack={task1Browser.goBack}
                onForward={task1Browser.goForward}
                quickRoutes={[
                  '/',
                  '/about',
                  '/projects?tag=React',
                  '/projects/open-library-search',
                  '/contact',
                  '/does-not-exist'
                ]}
                onSelectRoute={(r) => task1Browser.navigate(r)}
              >
                {/* Shared Layout Header inside Demo Browser */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-stone-200">
                  <span className="font-serif font-bold text-base text-stone-900">SC.</span>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {[
                      { path: '/', label: 'Home' },
                      { path: '/about', label: 'About' },
                      { path: '/projects', label: 'Projects' },
                      { path: '/contact', label: 'Contact' }
                    ].map((nav) => {
                      const active =
                        nav.path === '/'
                          ? task1Browser.currentUrl === '/'
                          : task1Browser.currentUrl.startsWith(nav.path);
                      return (
                        <button
                          key={nav.path}
                          type="button"
                          onClick={() => task1Browser.navigate(nav.path)}
                          className={`px-2.5 py-1 rounded-full font-semibold ${
                            active
                              ? 'bg-stone-900 text-amber-50'
                              : 'text-stone-600 hover:bg-stone-100'
                          }`}
                        >
                          {nav.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Demo Browser Route Outlet */}
                {task1Browser.currentUrl === '/' && (
                  <div className="space-y-3 py-2">
                    <p className="text-xs text-stone-500">Hello, I&apos;m</p>
                    <h3 className="font-serif text-2xl font-bold text-stone-900">
                      {studentProfile.name}
                    </h3>
                    <p className="text-sm text-stone-600">
                      A web programming student who builds accessible, interactive pages with HTML,
                      CSS, JavaScript and React.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => task1Browser.navigate('/projects')}
                        className="rounded-full bg-stone-900 text-amber-50 px-4 py-2 text-xs font-semibold"
                      >
                        See my projects
                      </button>
                      <button
                        type="button"
                        onClick={() => task1Browser.navigate('/contact')}
                        className="rounded-full bg-stone-100 text-stone-900 px-4 py-2 text-xs font-semibold"
                      >
                        Contact me
                      </button>
                    </div>
                  </div>
                )}

                {task1Browser.currentUrl === '/about' && (
                  <div className="space-y-2 py-2">
                    <h3 className="font-serif text-xl font-bold text-stone-900">
                      About {studentProfile.name}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Student ID {studentProfile.studentId} at {studentProfile.university}.
                      Specializing in accessible frontend architecture, React state, and client-side
                      routing.
                    </p>
                  </div>
                )}

                {task1Browser.currentUrl.startsWith('/projects') &&
                  !task1Browser.currentUrl.startsWith('/projects/') && (() => {
                    const qPart = task1Browser.currentUrl.split('?')[1] || '';
                    const sp = new URLSearchParams(qPart);
                    const tag = sp.get('tag') || 'All';
                    const list =
                      tag === 'All'
                        ? projectsData.slice(0, 4)
                        : projectsData.filter((p) =>
                            p.techStack.some((t) =>
                              t.toLowerCase().includes(tag.toLowerCase())
                            )
                          );
                    return (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {['All', 'React', 'API', 'HTML5'].map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() =>
                                task1Browser.navigate(
                                  t === 'All' ? '/projects' : `/projects?tag=${t}`
                                )
                              }
                              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                                tag === t
                                  ? 'bg-sky-700 text-white'
                                  : 'bg-stone-100 text-stone-700'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {list.map((p) => (
                            <div
                              key={p.id}
                              className="rounded-xl border border-stone-200 p-3 bg-[#fbf9f4]"
                            >
                              <p className="font-serif font-bold text-sm text-stone-900">
                                {p.title}
                              </p>
                              <button
                                type="button"
                                onClick={() => task1Browser.navigate(`/projects/${p.id}`)}
                                className="mt-1.5 text-[11px] font-bold text-amber-800 hover:underline"
                              >
                                Open /projects/{p.id} →
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                {task1Browser.currentUrl.startsWith('/projects/') && (() => {
                  const slug = task1Browser.currentUrl.replace('/projects/', '');
                  const found = projectsData.find((p) => p.id === slug);
                  if (!found) {
                    return (
                      <div className="py-4 space-y-2">
                        <p className="text-sm font-bold text-rose-700">
                          Project &ldquo;{slug}&rdquo; not found
                        </p>
                        <button
                          type="button"
                          onClick={() => task1Browser.navigate('/projects')}
                          className="text-xs font-semibold text-sky-800 underline"
                        >
                          Back to Projects
                        </button>
                      </div>
                    );
                  }
                  return (
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={task1Browser.goBack}
                        className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                      >
                        ← Back (navigate(-1))
                      </button>
                      <h3 className="font-serif text-lg font-bold text-stone-900">
                        {found.title}
                      </h3>
                      <p className="text-xs text-stone-600">{found.description}</p>
                    </div>
                  );
                })()}

                {task1Browser.currentUrl === '/contact' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      task1Browser.pushLog(
                        `Form submitted: ${JSON.stringify(t1Contact)}`
                      );
                    }}
                    className="space-y-2.5"
                  >
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      Controlled Contact Form
                    </h3>
                    <input
                      type="text"
                      value={t1Contact.name}
                      onChange={(e) =>
                        setT1Contact((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full rounded-lg border border-stone-200 px-3 py-1.5 text-xs"
                    />
                    <input
                      type="email"
                      value={t1Contact.email}
                      onChange={(e) =>
                        setT1Contact((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="Your email"
                      className="w-full rounded-lg border border-stone-200 px-3 py-1.5 text-xs"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-stone-900 text-amber-50 px-4 py-1.5 text-xs font-semibold"
                    >
                      Send &amp; Log
                    </button>
                  </form>
                )}

                {task1Browser.currentUrl === '/does-not-exist' && (
                  <div className="py-4 space-y-2">
                    <span className="font-mono text-[11px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded">
                      404 · path=&quot;*&quot;
                    </span>
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      404 · Page not found
                    </h3>
                    <button
                      type="button"
                      onClick={() => task1Browser.navigate('/')}
                      className="text-xs font-semibold text-sky-800 underline"
                    >
                      Go Home
                    </button>
                  </div>
                )}

                {/* Shared Layout Footer inside Demo Browser */}
                <div className="mt-5 pt-3 border-t border-stone-100 text-[11px] text-stone-400">
                  © 2026 {studentProfile.name}
                </div>
              </DemoBrowserFrame>

              <ConsoleEventDrawer
                logs={task1Browser.logs}
                onClear={task1Browser.clearLogs}
              />
            </div>

            {/* Right: Route Setup Source */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-stone-200 p-6 space-y-3">
              <h3 className="font-serif text-xl font-bold text-stone-900">Route setup</h3>
              <p className="text-xs text-stone-600">
                The same structure a real Vite + React Router portfolio uses.
              </p>
              <pre className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{`<BrowserRouter>
  <Routes>
    {/* Layout route: header + footer stay, pages swap in <Outlet /> */}
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="projects" element={<Projects />} />
      <Route path="projects/:id" element={<ProjectDetail />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
</BrowserRouter>

// Projects.jsx: the filter lives in the URL
const [searchParams, setSearchParams] = useSearchParams();
const tag = searchParams.get('tag') || 'All';

// ProjectDetail.jsx
const { id } = useParams();
const navigate = useNavigate();
<button onClick={() => navigate(-1)}>← Back</button>`}</code>
              </pre>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          TASK 2: COURSE CATALOG ROUTER APP
         ==================================================================== */}
      {activeTab === 'task2' && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold text-sky-800 bg-sky-100 px-3 py-1 rounded-full">
              Video Lecture · Slide 13 Challenge
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
              Task 2: Course Catalog Router App
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              5 courses · dynamic <code className="font-mono text-xs bg-stone-100 px-1 rounded">/courses/:id</code> details · active <code className="font-mono text-xs bg-stone-100 px-1 rounded">NavLink</code> · <code className="font-mono text-xs bg-stone-100 px-1 rounded">*</code> 404 catch-all.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <DemoBrowserFrame
                domain="sabhyata.dev"
                url={task2Browser.currentUrl}
                canGoBack={task2Browser.canGoBack}
                canGoForward={task2Browser.canGoForward}
                onBack={task2Browser.goBack}
                onForward={task2Browser.goForward}
                quickRoutes={[
                  '/',
                  '/courses',
                  '/courses/react302',
                  '/courses/xyz',
                  '/about',
                  '/teachers'
                ]}
                onSelectRoute={(r) => task2Browser.navigate(r)}
              >
                {/* CourseHub Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-stone-200">
                  <span className="font-serif font-bold text-base text-stone-900">
                    CourseHub.
                  </span>
                  <div className="flex items-center gap-1.5 text-xs">
                    {[
                      { path: '/', label: 'Home' },
                      { path: '/courses', label: 'Courses' },
                      { path: '/about', label: 'About' }
                    ].map((nav) => {
                      const active =
                        nav.path === '/'
                          ? task2Browser.currentUrl === '/'
                          : task2Browser.currentUrl.startsWith(nav.path);
                      return (
                        <button
                          key={nav.path}
                          type="button"
                          onClick={() => task2Browser.navigate(nav.path)}
                          className={`px-2.5 py-1 rounded-full font-semibold ${
                            active
                              ? 'bg-sky-800 text-white'
                              : 'text-stone-600 hover:bg-stone-100'
                          }`}
                        >
                          {nav.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {task2Browser.currentUrl === '/' && (
                  <div className="space-y-3 py-2">
                    <h3 className="font-serif text-xl font-bold text-stone-900">
                      Welcome to CourseHub
                    </h3>
                    <p className="text-sm text-stone-600">
                      Browse 5 web programming courses, from HTML basics to React Router.
                    </p>
                    <button
                      type="button"
                      onClick={() => task2Browser.navigate('/courses')}
                      className="rounded-full bg-stone-900 text-amber-50 px-4 py-2 text-xs font-semibold"
                    >
                      Browse courses →
                    </button>
                  </div>
                )}

                {task2Browser.currentUrl === '/courses' && (
                  <div className="space-y-3">
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      All Courses ({catalogCoursesData.length})
                    </h3>
                    <div className="space-y-2">
                      {catalogCoursesData.map((c) => (
                        <div
                          key={c.id}
                          className="rounded-xl bg-[#fbf9f4] border border-stone-200 p-3 flex items-center justify-between gap-2"
                        >
                          <div>
                            <span className="font-mono text-[11px] font-bold text-sky-800">
                              {c.code}
                            </span>
                            <p className="font-semibold text-xs text-stone-900">{c.title}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => task2Browser.navigate(`/courses/${c.id}`)}
                            className="text-xs font-bold text-amber-800 hover:underline shrink-0"
                          >
                            Details →
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {task2Browser.currentUrl.startsWith('/courses/') && (() => {
                  const slug = task2Browser.currentUrl.replace('/courses/', '');
                  const found = catalogCoursesData.find((c) => c.id === slug);
                  if (!found) {
                    return (
                      <div className="py-4 space-y-2">
                        <p className="text-sm font-bold text-rose-700">
                          Course not found ({slug})
                        </p>
                        <button
                          type="button"
                          onClick={() => task2Browser.navigate('/courses')}
                          className="text-xs font-semibold text-sky-800 underline"
                        >
                          ← Back to Courses
                        </button>
                      </div>
                    );
                  }
                  return (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => task2Browser.navigate('/courses')}
                        className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                      >
                        ← Back to Courses
                      </button>
                      <span className="block font-mono text-[11px] text-sky-800">
                        useParams().id = &quot;{found.id}&quot;
                      </span>
                      <h3 className="font-serif text-lg font-bold text-stone-900">
                        {found.title}
                      </h3>
                      <p className="text-xs text-stone-600">{found.description}</p>
                    </div>
                  );
                })()}

                {task2Browser.currentUrl === '/about' && (
                  <div className="space-y-2 py-2">
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      About CourseHub
                    </h3>
                    <p className="text-xs text-stone-600">
                      Built by {studentProfile.name} for Web Programming K0126_002 using React
                      Router v6.
                    </p>
                  </div>
                )}

                {task2Browser.currentUrl === '/teachers' && (
                  <div className="py-4 space-y-2">
                    <span className="font-mono text-[11px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded">
                      404 · Matched path=&quot;*&quot;
                    </span>
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      Route /teachers does not exist
                    </h3>
                    <button
                      type="button"
                      onClick={() => task2Browser.navigate('/')}
                      className="text-xs font-semibold text-sky-800 underline"
                    >
                      Return Home
                    </button>
                  </div>
                )}
              </DemoBrowserFrame>

              <ConsoleEventDrawer
                logs={task2Browser.logs}
                onClear={task2Browser.clearLogs}
              />
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white border border-stone-200 p-6 space-y-3">
              <h3 className="font-serif text-xl font-bold text-stone-900">Key pattern source</h3>
              <pre className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{`function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseList />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Active link styling: className receives { isActive }
<NavLink
  to="/courses"
  className={({ isActive }) => isActive ? 'active' : ''}
>Courses</NavLink>

function CourseDetail() {
  const { id } = useParams();
  const course = COURSES.find(c => c.id === id);
  if (!course) return <p>Course not found</p>;
  return <h2>{course.title}</h2>;
}`}</code>
              </pre>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          TASK 3: STUDY GUIDE EXERCISES (1–4) WITH DEMO BROWSERS & ANSWERS
         ==================================================================== */}
      {activeTab === 'task3' && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Study Guide · Exercises 1–4
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
              Study Guide Exercises (1–4)
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Interactive demos with code answers: <code className="font-mono text-xs bg-stone-100 px-1 rounded">Link</code> vs <code className="font-mono text-xs bg-stone-100 px-1 rounded">&lt;a&gt;</code>, nested params, replace navigation and <code className="font-mono text-xs bg-stone-100 px-1 rounded">&lt;Outlet /&gt;</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* EXERCISE 1 */}
            <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  Exercise 1
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900 mt-1.5">
                  Link vs &lt;a href&gt;
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  &lt;Link&gt; changes the URL without reloading, so state survives. &lt;a href&gt;
                  loads a whole new page, so the counter resets to 0.
                </p>
              </div>

              <DemoBrowserFrame
                domain="sabhyata.dev"
                url={ex1Browser.currentUrl}
                canGoBack={ex1Browser.canGoBack}
                canGoForward={ex1Browser.canGoForward}
                onBack={ex1Browser.goBack}
                onForward={ex1Browser.goForward}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-stone-900">
                      Counter: {ex1Counter}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEx1Counter((c) => c + 1)}
                      className="rounded-lg bg-sky-700 text-white px-2.5 py-1 text-xs font-bold"
                    >
                      +1
                    </button>
                    <span className="text-[11px] text-stone-500">
                      Click +1 a few times, then switch pages both ways:
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => ex1Browser.navigate('/about')}
                      className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 px-3 py-1 text-xs font-mono font-semibold"
                    >
                      &lt;Link to=&quot;/about&quot;&gt;
                    </button>
                    <button
                      type="button"
                      onClick={() => ex1Browser.navigate('/')}
                      className="rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 px-3 py-1 text-xs font-mono font-semibold"
                    >
                      &lt;Link to=&quot;/&quot;&gt;
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEx1Counter(0);
                        setEx1ReloadCount((r) => r + 1);
                        ex1Browser.navigate('/about');
                      }}
                      className="rounded-full bg-rose-50 border border-rose-200 text-rose-800 px-3 py-1 text-xs font-mono font-semibold"
                    >
                      &lt;a href=&quot;/about&quot;&gt;
                    </button>
                  </div>

                  <p className="text-xs text-stone-700">
                    You are on <strong>{ex1Browser.currentUrl === '/' ? 'Home' : 'About'}</strong>.
                    Full page loads so far: <strong>{ex1ReloadCount}</strong>
                  </p>
                </div>
              </DemoBrowserFrame>

              <details className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono" open>
                <summary className="cursor-pointer font-sans font-semibold text-amber-300 mb-2">
                  Answer
                </summary>
                <pre className="overflow-x-auto leading-relaxed">
                  <code>{`// ✗ Full page reload: the app restarts and state is lost
<a href="/about">About</a>

// ✓ Client-side navigation: only the route content changes
import { Link } from 'react-router-dom';
<Link to="/about">About</Link>`}</code>
                </pre>
              </details>
            </div>

            {/* EXERCISE 2 */}
            <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-sky-800 bg-sky-100 px-2.5 py-0.5 rounded-full">
                  Exercise 2
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900 mt-1.5">
                  Nested params with useParams
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  One route can hold more than one parameter:{' '}
                  <code className="font-mono bg-stone-100 px-1 rounded">/users/:userId/posts/:postId</code>.
                </p>
              </div>

              <DemoBrowserFrame
                domain="sabhyata.dev"
                url={ex2Browser.currentUrl}
                canGoBack={ex2Browser.canGoBack}
                canGoForward={ex2Browser.canGoForward}
                onBack={ex2Browser.goBack}
                onForward={ex2Browser.goForward}
                quickRoutes={['/users/1/posts/10', '/users/1/posts/11', '/users/2/posts/20']}
                onSelectRoute={(r) => ex2Browser.navigate(r)}
              >
                {(() => {
                  const m = ex2Browser.currentUrl.match(/^\/users\/([^/]+)\/posts\/([^/]+)$/);
                  const userId = m ? m[1] : '1';
                  const postId = m ? m[2] : '10';
                  const postMap = {
                    '1-10': { title: 'My first React app', author: 'Sabhyata' },
                    '1-11': { title: 'Understanding useParams()', author: 'Sabhyata' },
                    '2-20': { title: 'Building Sunlit Studio UI', author: 'Chhetri' }
                  };
                  const entry = postMap[`${userId}-${postId}`] || {
                    title: 'Nested Post Entry',
                    author: `User ${userId}`
                  };
                  return (
                    <div className="space-y-2">
                      <h4 className="font-serif font-bold text-base text-stone-900">
                        {entry.title}
                      </h4>
                      <p className="text-xs text-stone-500">by {entry.author}</p>
                      <div className="rounded-lg bg-stone-100 px-3 py-1.5 font-mono text-xs text-stone-800">
                        useParams() = {JSON.stringify({ userId, postId })}
                      </div>
                    </div>
                  );
                })()}
              </DemoBrowserFrame>

              <details className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono" open>
                <summary className="cursor-pointer font-sans font-semibold text-amber-300 mb-2">
                  Answer
                </summary>
                <pre className="overflow-x-auto leading-relaxed">
                  <code>{`<Route path="/users/:userId/posts/:postId" element={<PostPage />} />

function PostPage() {
  const { userId, postId } = useParams();
  // "/users/1/posts/10" → { userId: "1", postId: "10" }
}`}</code>
                </pre>
              </details>
            </div>

            {/* EXERCISE 3 */}
            <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  Exercise 3
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900 mt-1.5">
                  navigate(&apos;/success&apos;, &#123; replace: true &#125;)
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  replace swaps the current history entry instead of adding one, so Back skips the
                  checkout page and can&apos;t submit the payment twice.
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useReplaceFlag}
                    onChange={(e) => setUseReplaceFlag(e.target.checked)}
                    className="rounded text-emerald-700"
                  />
                  Use &#123; replace: true &#125;
                </label>
                <button
                  type="button"
                  onClick={() => ex3Browser.resetHistory('/')}
                  className="text-[11px] font-semibold text-stone-500 hover:text-stone-900"
                >
                  Reset stack
                </button>
              </div>

              <DemoBrowserFrame
                domain="sabhyata.dev"
                url={ex3Browser.currentUrl}
                canGoBack={ex3Browser.canGoBack}
                canGoForward={ex3Browser.canGoForward}
                onBack={ex3Browser.goBack}
                onForward={ex3Browser.goForward}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {['/', '/cart', '/checkout'].map((step) => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => ex3Browser.navigate(step)}
                        className="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-stone-800"
                      >
                        {step === '/' ? 'Home' : step === '/cart' ? 'Cart' : 'Checkout'}
                      </button>
                    ))}
                    {ex3Browser.currentUrl === '/checkout' && (
                      <button
                        type="button"
                        onClick={() =>
                          ex3Browser.navigate('/success', { replace: useReplaceFlag })
                        }
                        className="px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-semibold"
                      >
                        Pay Now → /success
                      </button>
                    )}
                  </div>

                  <div className="rounded-xl bg-[#fbf9f4] border border-stone-200 p-3 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                      History stack
                    </p>
                    {ex3Browser.history.map((entry, idx) => (
                      <p key={`${entry}-${idx}`} className="font-mono text-xs text-stone-800">
                        {idx + 1}. {entry}{' '}
                        {idx === ex3Browser.history.length - 1 && (
                          <span className="text-amber-700 font-bold">← you are here</span>
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </DemoBrowserFrame>

              <details className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono" open>
                <summary className="cursor-pointer font-sans font-semibold text-amber-300 mb-2">
                  Answer
                </summary>
                <pre className="overflow-x-auto leading-relaxed">
                  <code>{`const navigate = useNavigate();

function handlePay() {
  // ...payment succeeds
  navigate('/success', { replace: true }); // checkout is replaced, not stacked
}`}</code>
                </pre>
              </details>
            </div>

            {/* EXERCISE 4 */}
            <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-indigo-800 bg-indigo-100 px-2.5 py-0.5 rounded-full">
                  Exercise 4
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-900 mt-1.5">
                  Nested layouts with &lt;Outlet /&gt;
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  The sidebar belongs to the parent route; each child page renders in the
                  parent&apos;s &lt;Outlet /&gt;.
                </p>
              </div>

              <DemoBrowserFrame
                domain="sabhyata.dev"
                url={ex4Browser.currentUrl}
                canGoBack={ex4Browser.canGoBack}
                canGoForward={ex4Browser.canGoForward}
                onBack={ex4Browser.goBack}
                onForward={ex4Browser.goForward}
              >
                <div className="grid grid-cols-12 gap-3 items-start">
                  <div className="col-span-4 rounded-xl bg-[#fbf9f4] border border-stone-200 p-2.5 space-y-1">
                    <p className="text-[11px] font-bold text-stone-500 px-2">Dashboard</p>
                    {[
                      { path: '/dashboard', label: 'Overview' },
                      { path: '/dashboard/grades', label: 'Grades' },
                      { path: '/dashboard/settings', label: 'Settings' }
                    ].map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => ex4Browser.navigate(item.path)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                          ex4Browser.currentUrl === item.path
                            ? 'bg-stone-900 text-amber-50'
                            : 'text-stone-700 hover:bg-stone-200/70'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="col-span-8 rounded-xl border border-dashed border-stone-300 p-3.5 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-sky-700">
                      &lt;Outlet /&gt;
                    </span>
                    <h4 className="font-serif font-bold text-base text-stone-900">
                      {ex4Browser.currentUrl === '/dashboard'
                        ? 'Overview'
                        : ex4Browser.currentUrl === '/dashboard/grades'
                        ? 'Grades · Web Programming A+'
                        : 'Settings · Student Profile'}
                    </h4>
                    <p className="text-xs text-stone-600">
                      {ex4Browser.currentUrl === '/dashboard'
                        ? 'Index route: shown at exactly /dashboard.'
                        : `Child route rendered at ${ex4Browser.currentUrl}.`}
                    </p>
                  </div>
                </div>
              </DemoBrowserFrame>

              <details className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono" open>
                <summary className="cursor-pointer font-sans font-semibold text-amber-300 mb-2">
                  Answer
                </summary>
                <pre className="overflow-x-auto leading-relaxed">
                  <code>{`<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />      {/* /dashboard */}
  <Route path="grades" element={<Grades />} />    {/* /dashboard/grades */}
  <Route path="settings" element={<Settings />} />
</Route>

function DashboardLayout() {
  return (
    <>
      <Sidebar />
      <Outlet />   {/* child page goes here */}
    </>
  );
}`}</code>
                </pre>
              </details>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          TASK 4: REACT ROUTER INTERACTIVE LAB (01–07)
         ==================================================================== */}
      {activeTab === 'task4' && (
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Live Demos &amp; Source · 01–07
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
              React Router Interactive Lab (01–07)
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Seven core patterns, each running in its own demo browser next to the key source code.
            </p>
          </div>

          {/* 01-07 Pill Bar */}
          <div className="flex flex-wrap gap-2">
            {labSevenPatterns.map((pat) => (
              <button
                key={pat.id}
                type="button"
                onClick={() => handleSelectLabPattern(pat)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedPatternId === pat.id
                    ? 'bg-stone-900 text-amber-50 shadow-xs'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-amber-50'
                }`}
              >
                {pat.shortTitle}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-white border border-stone-200 p-6 space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                {activePattern.title}
              </h3>
              <p className="text-sm text-stone-600 mt-1">{activePattern.description}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Live Component Demo Browser */}
              <div className="lg:col-span-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Live Component
                </p>

                <DemoBrowserFrame
                  domain="sabhyata.dev"
                  url={labBrowser.currentUrl}
                  canGoBack={labBrowser.canGoBack}
                  canGoForward={labBrowser.canGoForward}
                  onBack={labBrowser.goBack}
                  onForward={labBrowser.goForward}
                  quickRoutes={activePattern.quickRoutes}
                  onSelectRoute={(r) =>
                    labBrowser.navigate(r, { label: `${activePattern.id} POP` })
                  }
                >
                  {/* Pattern 01 & 02 */}
                  {(selectedPatternId === '01' || selectedPatternId === '02') && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2 pb-2 border-b border-stone-100">
                        {activePattern.quickRoutes.map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() =>
                              labBrowser.navigate(r, { label: `${activePattern.id} POP` })
                            }
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              labBrowser.currentUrl === r
                                ? 'bg-stone-900 text-amber-50'
                                : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            {r === '/' ? 'Home' : r.replace('/', '')}
                          </button>
                        ))}
                      </div>
                      <h4 className="font-serif font-bold text-lg text-stone-900">
                        {labBrowser.currentUrl === '/'
                          ? 'Home'
                          : labBrowser.currentUrl === '/about'
                          ? 'About'
                          : labBrowser.currentUrl === '/projects'
                          ? 'Projects'
                          : labBrowser.currentUrl === '/contact'
                          ? 'Contact'
                          : '404 · NotFound'}
                      </h4>
                      <p className="text-xs text-stone-600 font-mono">
                        Matched path=&quot;
                        {activePattern.quickRoutes.includes(labBrowser.currentUrl)
                          ? labBrowser.currentUrl
                          : '*'}
                        &quot;.
                      </p>
                    </div>
                  )}

                  {/* Pattern 03: useParams */}
                  {selectedPatternId === '03' && (() => {
                    const slug = labBrowser.currentUrl.replace('/projects/', '');
                    const found = projectsData.find((p) => p.id === slug);
                    return (
                      <div className="space-y-2">
                        <span className="font-mono text-xs text-sky-800">
                          useParams() = &#123; id: &quot;{slug}&quot; &#125;
                        </span>
                        <h4 className="font-serif font-bold text-base text-stone-900">
                          {found ? found.title : 'NotFoundFallback (<Route path="*" />)'}
                        </h4>
                      </div>
                    );
                  })()}

                  {/* Pattern 04: useNavigate */}
                  {selectedPatternId === '04' && (
                    <div className="space-y-3">
                      <p className="text-xs text-stone-700">
                        Current route: <strong className="font-mono">{labBrowser.currentUrl}</strong>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={labBrowser.goBack}
                          className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-800"
                        >
                          navigate(-1)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            labBrowser.navigate('/success', {
                              replace: true,
                              label: '04 REPLACE'
                            })
                          }
                          className="rounded-full bg-emerald-700 text-white px-3 py-1 text-xs font-semibold"
                        >
                          navigate(&apos;/success&apos;, &#123; replace: true &#125;)
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Pattern 05: Nested Outlet */}
                  {selectedPatternId === '05' && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-stone-500">
                        DashboardLayout + &lt;Outlet /&gt;
                      </p>
                      <p className="font-serif font-bold text-base text-stone-900">
                        Active child: {labBrowser.currentUrl}
                      </p>
                    </div>
                  )}

                  {/* Pattern 06: useSearchParams */}
                  {selectedPatternId === '06' && (() => {
                    const qStr = labBrowser.currentUrl.split('?')[1] || '';
                    const tag = new URLSearchParams(qStr).get('tag') || 'All';
                    return (
                      <div className="space-y-2">
                        <p className="font-mono text-xs text-sky-800">
                          searchParams.get(&apos;tag&apos;) === &quot;{tag}&quot;
                        </p>
                        <p className="text-xs text-stone-600">
                          Showing filtered studio projects matching <strong>{tag}</strong>.
                        </p>
                      </div>
                    );
                  })()}

                  {/* Pattern 07: ProtectedRoute */}
                  {selectedPatternId === '07' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-900">
                          {labAuthed ? (
                            <Unlock className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Lock className="w-4 h-4 text-rose-600" />
                          )}
                          {labAuthed
                            ? 'Authorized: <StudioAdmin />'
                            : 'Blocked → <Navigate to="/login" replace />'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = !labAuthed;
                            setLabAuthed(next);
                            labBrowser.navigate(next ? '/studio-admin' : '/login', {
                              replace: true,
                              label: '07 GUARD'
                            });
                          }}
                          className="rounded-full bg-stone-900 text-amber-50 px-3 py-1 text-xs font-semibold"
                        >
                          {labAuthed ? 'Log Out' : 'Log In'}
                        </button>
                      </div>
                    </div>
                  )}
                </DemoBrowserFrame>
              </div>

              {/* Right: Key Pattern Source */}
              <div className="lg:col-span-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Key Pattern Source
                </p>
                <pre className="rounded-2xl bg-stone-900 text-amber-100 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
                  <code>{activePattern.code}</code>
                </pre>
              </div>
            </div>

            {/* Live Console Event Log */}
            <ConsoleEventDrawer logs={labBrowser.logs} onClear={labBrowser.clearLogs} />
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * PAGE 8: 404 CATCH-ALL ROUTE (`*`)
 * ============================================================================
 */

function NotFoundPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <span className="inline-block rounded-full bg-amber-100 text-amber-900 px-3.5 py-1 text-xs font-mono font-bold">
        404 · Catch-All Route (*)
      </span>
      <h1 className="font-serif text-4xl font-bold text-stone-900">
        This canvas hasn&apos;t been painted yet
      </h1>
      <p className="text-sm sm:text-base text-stone-600">
        The route{' '}
        <code className="font-mono bg-stone-100 px-2 py-0.5 rounded text-stone-900">
          {pathname}
        </code>{' '}
        matched the <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5 rounded">*</code>{' '}
        fallback route in React Router v6.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="rounded-full bg-stone-900 text-amber-50 px-6 py-3 text-sm font-semibold"
        >
          Back to Home
        </button>
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="rounded-full bg-white border border-stone-300 text-stone-900 px-6 py-3 text-sm font-semibold"
        >
          View Projects
        </button>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * QUICK ROUTER CHEAT-SHEET DRAWER MODAL
 * ============================================================================
 */

function StudyCheatSheetModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cheatsheet-title"
    >
      <div className="max-w-lg w-full rounded-3xl bg-white border border-stone-200 p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h2 id="cheatsheet-title" className="font-serif text-xl font-bold text-stone-900">
            React Router v6 SPA Architecture Notes
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500"
            aria-label="Close cheat sheet"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-2.5 text-sm text-stone-700">
          <li>
            <strong>1. Shared Layout:</strong> Persistent <code className="font-mono text-xs bg-stone-100 px-1 rounded">&lt;NavLink&gt;</code> navigation and footer across all routes.
          </li>
          <li>
            <strong>2. Externalized Data:</strong> <code className="font-mono text-xs bg-stone-100 px-1 rounded">projectsData</code> lives outside JSX for clean mapping and detail lookups.
          </li>
          <li>
            <strong>3. Dynamic Route Params:</strong> <code className="font-mono text-xs bg-stone-100 px-1 rounded">/projects/:id</code> uses <code className="font-mono text-xs bg-stone-100 px-1 rounded">useParams()</code> to render individual project case studies.
          </li>
          <li>
            <strong>4. Controlled Form:</strong> <code className="font-mono text-xs bg-stone-100 px-1 rounded">/contact</code> manages inputs in React state and logs submissions to <code className="font-mono text-xs bg-stone-100 px-1 rounded">console.log()</code>.
          </li>
        </ul>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-stone-900 text-amber-50 px-5 py-2 text-xs font-semibold"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * ROOT APPLICATION & ROUTE SWITCHER
 * ============================================================================
 */

function AppRoutes() {
  const { pathname } = useLocation();
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);

  const renderRouteView = () => {
    if (pathname === '/') return <HomePage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/projects') return <ProjectsPage />;
    if (pathname.startsWith('/projects/')) return <ProjectDetailPage />;
    if (pathname === '/tasks') return <TasksWorkbenchPage />;
    if (pathname === '/study') return <StudyAndQuizPage />;
    if (pathname === '/contact') return <ContactPage />;
    return <NotFoundPage />;
  };

  return (
    <Layout onOpenCheatSheet={() => setCheatSheetOpen(true)}>
      {renderRouteView()}
      <StudyCheatSheetModal
        isOpen={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />
    </Layout>
  );
}

export default function App() {
  return (
    <PhotoProvider>
      <BrowserHashRouter>
        <AppRoutes />
      </BrowserHashRouter>
    </PhotoProvider>
  );
}
