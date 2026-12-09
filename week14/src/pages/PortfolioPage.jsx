import { useMemo, useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { LoadingState } from '../components/LoadingState.jsx';
import { RepoCard } from '../components/RepoCard.jsx';
import { languageType } from '../utils/languageType.js';

const MY_GITHUB = 'sabhyatachhetri45-dev';

export function PortfolioPage() {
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
    <div className="container page-content portfolio-spread">
      {/* The profile is the holographic trainer card on the left page of the binder. */}
      <section className="profile-banner" aria-label="About Sabhyata Chhetri">
        <div className={profile ? 'trainer-card__face' : 'trainer-card__face is-waiting'}>
          {profileLoading && <p className="muted">Loading GitHub profile…</p>}
          {profileError && <div className="error-box" role="alert">{profileError}</div>}
          {profile && <>
            <div className="trainer-card__top">
              <span className="pill-tag">About me</span>
              <span className="trainer-card__set" aria-hidden="true">★ holo</span>
            </div>
            <div className="trainer-card__art">
              <img src={profile.avatar_url} alt="Sabhyata Chhetri GitHub avatar" className="profile-pic" width="160" height="160" />
            </div>
            <div className="profile-copy">
              <h1>{profile.name || 'Sabhyata Chhetri'}</h1>
              <p className="username">@{profile.login}</p>
              <p className="bio">{profile.bio || 'Computer Science student at Gachon University building clean, accessible web applications with React and REST APIs.'}</p>
              <div className="stats-strip"><span><strong>{profile.followers}</strong> Followers</span><span aria-hidden="true">•</span><span><strong>{profile.public_repos}</strong> Public repos</span></div>
            </div>
          </>}
        </div>
      </section>

      <section className="projects-section" aria-labelledby="projects-title">
        <div className="section-bar">
          <div><h2 id="projects-title">My GitHub Projects</h2><p className="muted">Click a project to inspect its details and last three commits.</p></div>
          <div className="filter-pills" role="group" aria-label="Filter projects by language">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={activeLanguage === lang}
                className={activeLanguage === lang ? 'filter-btn active' : 'filter-btn'}
                data-type={lang === 'All' ? 'all' : languageType(lang)}
                onClick={() => setSelectedLanguage(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
        {reposLoading && <LoadingState label="Loading your repositories…" />}
        {reposError && <div className="error-box" role="alert">{reposError}</div>}
        {!reposLoading && !reposError && filteredRepos.length === 0 && <p className="empty-state">No repositories match this language.</p>}
        {!reposLoading && !reposError && filteredRepos.length > 0 && (
          <ul className="repo-grid">
            {filteredRepos.map((repo, index) => (
              <li key={repo.id} className="pocket">
                <RepoCard
                  repo={repo}
                  number={index + 1}
                  to={`/projects/${encodeURIComponent(repo.name)}`}
                  fallbackDescription="Web programming and software engineering project."
                  fallbackLanguage="HTML/CSS"
                >
                  <span className="detail-cta">View commits →</span>
                </RepoCard>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
