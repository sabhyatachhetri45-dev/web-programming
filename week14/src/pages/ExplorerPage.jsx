import { useEffect, useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import RepoItem from '../components/RepoItem';

export default function ExplorerPage({ activeUser, onUserSubmit }) {
  const [searchInput, setSearchInput] = useState(activeUser);
  const [languageFilter, setLanguageFilter] = useState('All');
  useEffect(() => setSearchInput(activeUser), [activeUser]);

  const apiUrl = `https://api.github.com/users/${encodeURIComponent(activeUser)}/repos?per_page=10&sort=updated`;
  const { data: repos, isLoading, errorMsg } = useFetch(apiUrl);
  const availableLanguages = useMemo(() => {
    if (!repos) return ['All'];
    return ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))];
  }, [repos]);
  const currentLanguage = availableLanguages.includes(languageFilter) ? languageFilter : 'All';
  const visibleRepos = useMemo(() => (repos || []).filter((repo) => currentLanguage === 'All' || repo.language === currentLanguage), [repos, currentLanguage]);

  function handleSearch(event) {
    event.preventDefault();
    const username = searchInput.trim().replace(/^@/, '');
    if (username) onUserSubmit(username);
  }

  return (
    <section className="container section-space">
      <div className="hero-banner">
        <div>
          <p className="eyebrow">GitHub Repository Explorer &amp; Portfolio</p>
          <h1>Explore public repositories</h1>
          <p className="lead">Search any GitHub username to inspect their 10 most recently updated repositories, filter by language, or view recent commits.</p>
        </div>
        <form className="search-bar" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="github-username">GitHub username</label>
          <input id="github-username" type="text" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Enter GitHub username…" autoComplete="off" />
          <button type="submit">Fetch repos</button>
        </form>
      </div>

      <div className="toolbar">
        <p className="result-label">Showing results for <strong>@{activeUser}</strong></p>
        <div className="dropdown-group">
          <label htmlFor="language-dropdown">Filter by language:</label>
          <select id="language-dropdown" value={currentLanguage} onChange={(event) => setLanguageFilter(event.target.value)} disabled={isLoading || Boolean(errorMsg)}>
            {availableLanguages.map((lang) => <option key={lang} value={lang}>{lang === 'All' ? 'All languages' : lang}</option>)}
          </select>
        </div>
      </div>

      {isLoading && <div className="center-state" role="status" aria-live="polite"><div className="loader-ring" /><p>Loading repositories for @{activeUser}…</p></div>}
      {errorMsg && <div className="alert-error" role="alert"><strong>Error:</strong> {errorMsg} Please check the username and try again.</div>}
      {!isLoading && !errorMsg && visibleRepos.length === 0 && <div className="center-state"><p>No public repositories found for this selection.</p></div>}
      {!isLoading && !errorMsg && visibleRepos.length > 0 && <div className="cards-grid">{visibleRepos.map((repo) => <RepoItem key={repo.id} repo={repo} username={activeUser} />)}</div>}
    </section>
  );
}
