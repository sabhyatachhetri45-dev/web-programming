import { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import './App.css';

const DEFAULT_USERNAME = 'roziboyahmadaliyev1310-sy';

export default function App() {
  const [username, setUsername] = useState(() => {
    try { return localStorage.getItem('gh_portfolio_user') || DEFAULT_USERNAME; }
    catch { return DEFAULT_USERNAME; }
  });
  useEffect(() => {
    try { localStorage.setItem('gh_portfolio_user', username); } catch { /* Storage may be unavailable in private browsing. */ }
  }, [username]);

  return <HashRouter><div className="app-shell"><Navbar username={username} onUsernameChange={setUsername} /><main className="main-content"><Routes><Route path="/" element={<ProjectsPage username={username} />} /><Route path="/projects/:name" element={<ProjectDetailPage username={username} />} /><Route path="/about" element={<AboutPage username={username} />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></main></div></HashRouter>;
}
