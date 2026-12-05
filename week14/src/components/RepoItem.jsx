import { useNavigate } from 'react-router-dom';

export default function RepoItem({ repo, username }) {
  const navigate = useNavigate();
  const updatedDate = repo.updated_at
    ? new Date(repo.updated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    : 'Recently';

  function openGitHub() {
    window.open(repo.html_url, '_blank', 'noopener,noreferrer');
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openGitHub();
    }
  }

  function openDetails(event) {
    event.stopPropagation();
    navigate(`/projects/${encodeURIComponent(repo.name)}?user=${encodeURIComponent(username)}`);
  }

  return (
    <article className="repo-box" onClick={openGitHub} onKeyDown={handleKeyDown} tabIndex={0} role="link" aria-label={`Open ${repo.name} on GitHub`}>
      <div className="repo-box-header"><h3>{repo.name}</h3><span className="stars-tag"><span aria-hidden="true">★</span> {repo.stargazers_count}</span></div>
      <p className="repo-summary">{repo.description || 'No repository description available.'}</p>
      <div className="repo-footer"><div className="repo-specs"><span className="lang-badge">{repo.language || 'Other'}</span><span className="date-text">Updated {updatedDate}</span></div><button type="button" className="commits-btn" onClick={openDetails}>Last 3 Commits →</button></div>
    </article>
  );
}
