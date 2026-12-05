import { HashRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import PracticeChallenge from './pages/PracticeChallenge.jsx';
import ExercisesPage from './pages/ExercisesPage.jsx';
import './styles.css';

export default function App() {
  return <HashRouter>
    <div className="app-layout">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/projects/:name" element={<ProjectDetailPage />} />
          <Route path="/practice-challenge" element={<PracticeChallenge />} />
          <Route path="/exercises" element={<ExercisesPage />} />
        </Routes>
      </main>
      <footer className="site-footer">Sabhyata Chhetri · Web Programming K0126_002</footer>
    </div>
  </HashRouter>;
}
