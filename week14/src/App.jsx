import { useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import RepoCommitsPage from './pages/RepoCommitsPage.jsx';
import ExplorerPage from './pages/ExplorerPage.jsx';
import AboutProfilePage from './pages/AboutProfilePage.jsx';
import ExercisesLab from './pages/ExercisesLab.jsx';
import './styles.css';

const DEFAULT_USERNAME = 'sabhyatachhetri45-dev';

export default function App() {
  const [activeUser, setActiveUser] = useState(() => {
    try { return localStorage.getItem('gh_portfolio_user') || DEFAULT_USERNAME; }
    catch { return DEFAULT_USERNAME; }
  });

  function updateUser(username) {
    setActiveUser(username);
    try { localStorage.setItem('gh_portfolio_user', username); } catch { /* Storage can be disabled by the browser. */ }
  }

  return (
    <HashRouter>
      <div className="page-wrapper">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<ExplorerPage activeUser={activeUser} onUserSubmit={updateUser} />} />
            <Route path="/projects/:name" element={<RepoCommitsPage activeUser={activeUser} />} />
            <Route path="/about" element={<AboutProfilePage activeUser={activeUser} />} />
            <Route path="/exercises" element={<ExercisesLab />} />
            <Route path="*" element={<ExplorerPage activeUser={activeUser} onUserSubmit={updateUser} />} />
          </Routes>
        </main>
        <footer className="site-footer"><div className="container">Built by Sabhyata Chhetri · Web Programming Portfolio</div></footer>
      </div>
    </HashRouter>
  );
}
