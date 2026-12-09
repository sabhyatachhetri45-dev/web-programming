import { Link } from 'react-router-dom';
import { languageType } from '../utils/languageType.js';

// One collectible card in the binder. Portfolio cards open the in-app detail route (`to`);
// Practice Challenge cards point at someone else's repo on GitHub (`href`).
export function RepoCard({ repo, number, to, href, fallbackDescription, fallbackLanguage, children }) {
  const language = repo.language || fallbackLanguage;
  const face = (
    <div className="tcard__face">
      <div className="repo-top">
        <h3>{repo.name}</h3>
        <span className="star-chip">★ {repo.stargazers_count}</span>
      </div>
      <div className="tcard__art" aria-hidden="true">
        <span className="tcard__number">No. {String(number).padStart(3, '0')}</span>
      </div>
      <p className="repo-desc">{repo.description || fallbackDescription}</p>
      <div className="repo-bottom">
        <span className="lang-dot-label">{language}</span>
        {children}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="repo-link-card" data-type={languageType(language)}>
        {face}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="repo-link-card" data-type={languageType(language)}>
      {face}
    </a>
  );
}
