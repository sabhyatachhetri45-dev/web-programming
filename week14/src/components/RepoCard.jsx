import { Link } from 'react-router-dom';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c',
  Python: '#3572A5', Java: '#b07219', 'C++': '#f34b7d', Go: '#00ADD8', Rust: '#dea584',
};

export default function RepoCard({ repo }) {
  const updated = repo.updated_at ? new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently';
  return (
    <article className="repo-card">
      <div className="repo-card-top">
        <div className="repo-heading"><span className="repo-icon" aria-hidden="true">⌘</span><Link to={`/projects/${encodeURIComponent(repo.name)}`} className="repo-title">{repo.name}</Link></div>
        <span className="star-badge" aria-label={`${repo.stargazers_count} stars`}><span aria-hidden="true">★</span> {repo.stargazers_count}</span>
      </div>
      <p className="repo-desc">{repo.description || 'A project in the developer’s GitHub portfolio.'}</p>
      <div className="repo-meta">
        <span className="repo-lang"><span className="lang-dot" style={{ backgroundColor: LANGUAGE_COLORS[repo.language] || '#8b949e' }} aria-hidden="true" />{repo.language || 'Other'}</span>
        <span className="repo-updated">Updated {updated}</span>
      </div>
      <div className="repo-actions">
        <Link to={`/projects/${encodeURIComponent(repo.name)}`} className="btn-secondary">View details <span aria-hidden="true">→</span></Link>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="btn-ghost" aria-label={`Open ${repo.name} on GitHub`}>GitHub ↗</a>
      </div>
    </article>
  );
}
