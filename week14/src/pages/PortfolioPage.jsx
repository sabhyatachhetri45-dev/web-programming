import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

const MY_GITHUB = 'sabhyatachhetri45-dev';

export default function PortfolioPage() {
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const { data: profile, loading: profileLoading, error: profileError } = useFetch(`https://api.github.com/users/${MY_GITHUB}`);
  const { data: repos, loading: reposLoading, error: reposError } = useFetch(`https://api.github.com/users/${MY_GITHUB}/repos?sort=updated&per_page=12`);

  const languages = useMemo(() => {
    if (!repos) return ['All'];
    return ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))];
  }, [repos]);
  const activeLanguage = languages.includes(selectedLanguage) ? selectedLanguage : 'All';
  const filteredRepos = useMemo(() => (repos || []).filter((repo) => activeLanguage === 'All' || repo.language === activeLanguage), [repos, activeLanguage]);

  return (
    <div className="container page-content">
      <section className="card profile-banner" aria-label="About Sabhyata Chhetri">
        {profileLoading && <p className="muted">Loading GitHub profile…</p>}
        {profileError && <div className="error-box" role="alert">{profileError}</div>}
        {profile && <>
          <img src={profile.avatar_url} alt="Sabhyata Chhetri GitHub avatar" className="profile-pic" />
          <div className="profile-copy">
            <span className="pill-tag">About me</span>
            <h1>{profile.name || 'Sabhyata Chhetri'}</h1>
            <p className="username">@{profile.login}</p>
            <p className="bio">{profile.bio || 'Computer Science student at Gachon University building clean, accessible web applications with React and REST APIs.'}</p>
            <div className="stats-strip"><span><strong>{profile.followers}</strong> Followers</span><span aria-hidden="true">•</span><span><strong>{profile.public_repos}</strong> Public repos</span></div>
          </div>
        </>}
      </section>

      <section className="projects-section" aria-labelledby="projects-title">
        <div className="section-bar">
          <div><h2 id="projects-title">My GitHub Projects</h2><p className="muted">Click a project to inspect its details and last three commits.</p></div>
          <div className="filter-pills" role="group" aria-label="Filter projects by language">
            {languages.map((lang) => <button key={lang} type="button" aria-pressed={activeLanguage === lang} className={`filter-btn${activeLanguage === lang ? ' active' : ''}`} onClick={() => setSelectedLanguage(lang)}>{lang}</button>)}
          </div>
        </div>
        {reposLoading && <div className="spinner-wrap" role="status" aria-live="polite"><div className="spinner" /><p>Loading your repositories…</p></div>}
        {reposError && <div className="error-box" role="alert">{reposError}</div>}
        {!reposLoading && !reposError && filteredRepos.length === 0 && <p className="empty-state">No repositories match this language.</p>}
        {!reposLoading && !reposError && filteredRepos.length > 0 && <div className="repo-grid">{filteredRepos.map((repo) => <Link key={repo.id} to={`/projects/${encodeURIComponent(repo.name)}`} className="card repo-link-card">
          <div className="repo-top"><h3>{repo.name}</h3><span className="star-chip">★ {repo.stargazers_count}</span></div>
          <p className="repo-desc">{repo.description || 'Web programming and software engineering project.'}</p>
          <div className="repo-bottom"><span className="lang-dot-label">{repo.language || 'HTML/CSS'}</span><span className="detail-cta">View commits →</span></div>
        </Link>)}</div>}
      </section>
    </div>
  );
}
