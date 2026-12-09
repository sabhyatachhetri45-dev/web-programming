import { HashRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar.jsx';
import { PortfolioPage } from './pages/PortfolioPage.jsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx';
import { PracticeChallenge } from './pages/PracticeChallenge.jsx';
import { ExercisesPage } from './pages/ExercisesPage.jsx';
import './styles.css';

// Opting in to the v7 behaviour now keeps React Router's upgrade warnings out of the console.
const ROUTER_FUTURE = { v7_startTransition: true, v7_relativeSplatPath: true };

export function App() {
  return (
    <HashRouter future={ROUTER_FUTURE}>
      <div className="app-layout">
        <Navbar />
        <main className="binder-page">
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/projects/:name" element={<ProjectDetailPage />} />
            <Route path="/practice-challenge" element={<PracticeChallenge />} />
            <Route path="/exercises" element={<ExercisesPage />} />
          </Routes>
        </main>
        <nav className="container page-turn" aria-label="Diary pages">
          <a href="../../week13/week13%20fri/fri.html">
            <span aria-hidden="true">←&nbsp;</span>Week 13&apos;s forms hub
          </a>
          {/* The diary link already sits in the navbar, so "next" goes on to this week's Node.js half. */}
          <a href="../node-lab/index.html">
            Week 14, Part 2 · Node.js<span aria-hidden="true">&nbsp;→</span>
          </a>
        </nav>
        <footer className="site-footer">Sabhyata Chhetri · Web Programming K0126_002</footer>
      </div>
    </HashRouter>
  );
}
