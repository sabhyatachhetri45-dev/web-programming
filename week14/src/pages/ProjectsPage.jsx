import { useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import RepoCard from '../components/RepoCard';

export default function ProjectsPage({ username }) {
  const [selectedLang, setSelectedLang] = useState('All');
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=10&sort=updated`;
  const { data: repos, loading, error } = useFetch(url);
  const languages = useMemo(() => ['All', ...new Set((repos || []).map((repo) => repo.language).filter(Boolean))], [repos]);
  const activeLang = languages.includes(selectedLang) ? selectedLang : 'All';
  const filteredRepos = useMemo(() => (repos || []).filter((repo) => activeLang === 'All' || repo.language === activeLang), [repos, activeLang]);

  return (
    <section className="page-container">
      <div className="eyebrow"><span className="eyebrow-line" /> GITHUB PORTFOLIO</div>
      <div className="page-header">
        <div><h1>Selected <span className="heading-accent">projects</span></h1><p className="subtitle">A selection of public repositories from <strong>@{username}</strong></p></div>
        {!loading && !error && repos?.length > 0 && <div className="filter-controls"><label className="sr-only" htmlFor="lang-select">Filter by language</label><select id="lang-select" className="lang-select" value={activeLang} onChange={(event) => setSelectedLang(event.target.value)}>{languages.map((lang) => <option key={lang} value={lang}>{lang === 'All' ? 'All languages' : lang}</option>)}</select><div className="filter-pills" role="group" aria-label="Filter projects by language">{languages.map((lang) => <button key={lang} type="button" className={`pill${activeLang === lang ? ' active' : ''}`} aria-pressed={activeLang === lang} onClick={() => setSelectedLang(lang)}>{lang}</button>)}</div></div>}
      </div>
      <div className="section-rule"><span>{loading ? 'SYNCING REPOSITORIES' : `${filteredRepos.length} ${filteredRepos.length === 1 ? 'PROJECT' : 'PROJECTS'}`}</span><span className="rule" /></div>
      {loading && <div className="status-box" role="status" aria-live="polite"><div className="spinner" /><p>Fetching repositories from GitHub…</p></div>}
      {error && <div className="error-banner" role="alert"><strong>Unable to load repositories</strong><p>{error}</p><span>Check the username or wait a moment before trying again.</span></div>}
      {!loading && !error && filteredRepos.length === 0 && <div className="empty-state"><span className="empty-icon" aria-hidden="true">◌</span><h2>{repos?.length ? 'No projects in this language' : 'No public repositories yet'}</h2><p>{repos?.length ? 'Choose another language filter to see more projects.' : `We couldn’t find any public projects for @${username}.`}</p></div>}
      {!loading && !error && filteredRepos.length > 0 && <div className="repo-grid">{filteredRepos.map((repo) => <RepoCard key={repo.id} repo={repo} />)}</div>}
      <footer className="page-foot"><span>Built with React &amp; GitHub API</span><span className="foot-dot" /> <span>Live project data</span></footer>
    </section>
  );
}
