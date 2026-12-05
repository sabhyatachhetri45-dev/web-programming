import { useEffect, useMemo, useState } from 'react';

export default function PracticeChallenge() {
  const [usernameInput, setUsernameInput] = useState('sabhyatachhetri45-dev');
  const [searchedUser, setSearchedUser] = useState('sabhyatachhetri45-dev');
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [languageFilter, setLanguageFilter] = useState('All');

  useEffect(() => {
    if (!searchedUser) return undefined;
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setLanguageFilter('All');

    async function fetchRepos() {
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(searchedUser)}/repos?per_page=10&sort=updated`, { signal: controller.signal });
        if (!res.ok) {
          if (res.status === 404) throw new Error(`User "${searchedUser}" not found (404).`);
          if (res.status === 403) throw new Error('GitHub API rate limit reached. Please try again later.');
          throw new Error(`GitHub API error: ${res.status}`);
        }
        setRepos(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setRepos([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchRepos();
    return () => controller.abort();
  }, [searchedUser]);

  const languageOptions = useMemo(() => ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))], [repos]);
  const displayedRepos = useMemo(() => repos.filter((repo) => languageFilter === 'All' || repo.language === languageFilter), [repos, languageFilter]);

  function handleSubmit(event) {
    event.preventDefault();
    const username = usernameInput.trim().replace(/^@/, '');
    if (username) setSearchedUser(username);
  }

  return <div className="container page-content">
    <div className="card explorer-header">
      <div><span className="pill-tag">Practice Challenge · Page 13</span><h1>GitHub Repository Explorer</h1><p className="muted">Enter a GitHub username to fetch their 10 most recently updated repositories.</p></div>
      <form className="explorer-form" onSubmit={handleSubmit}><label className="sr-only" htmlFor="challenge-user">GitHub username</label><input id="challenge-user" type="text" value={usernameInput} onChange={(event) => setUsernameInput(event.target.value)} placeholder="GitHub username…" autoComplete="off" /><button type="submit" className="primary-btn">Search</button></form>
    </div>

    <div className="explorer-controls">
      <p className="muted">Showing repositories for <strong>@{searchedUser}</strong></p>
      <div className="dropdown-wrap"><label htmlFor="bonus-lang-filter">Language filter:</label><select id="bonus-lang-filter" value={languageFilter} onChange={(event) => setLanguageFilter(event.target.value)} disabled={loading || Boolean(error) || repos.length === 0}>{languageOptions.map((lang) => <option key={lang} value={lang}>{lang === 'All' ? 'All languages' : lang}</option>)}</select></div>
    </div>

    {loading && <div className="spinner-wrap" role="status" aria-live="polite"><div className="spinner" /><p>Fetching repositories…</p></div>}
    {error && <div className="error-box" role="alert">{error}</div>}
    {!loading && !error && displayedRepos.length === 0 && <div className="spinner-wrap"><p>No repositories found for this selection.</p></div>}
    {!loading && !error && displayedRepos.length > 0 && <div className="repo-grid">{displayedRepos.map((repo) => <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="card repo-link-card">
      <div className="repo-top"><h3>{repo.name}</h3><span className="star-chip">★ {repo.stargazers_count}</span></div>
      <p className="repo-desc">{repo.description || 'No description provided.'}</p>
      <div className="repo-bottom"><span className="lang-dot-label">{repo.language || 'Unknown'}</span><span className="muted">Updated {new Date(repo.updated_at).toLocaleDateString()}</span></div>
    </a>)}</div>}
  </div>;
}
