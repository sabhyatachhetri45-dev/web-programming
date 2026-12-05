import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

function Loading({ children }) { return <div className="page-container status-box" role="status"><div className="spinner" /><p>{children}</p></div>; }

export default function ProjectDetailPage({ username }) {
  const { name = '' } = useParams();
  const repoName = decodeURIComponent(name);
  const owner = encodeURIComponent(username);
  const repoPath = `https://api.github.com/repos/${owner}/${encodeURIComponent(repoName)}`;
  const { data: repo, loading: repoLoading, error: repoError } = useFetch(repoPath);
  const { data: commits, loading: commitsLoading, error: commitsError } = useFetch(`${repoPath}/commits?per_page=3`);

  if (repoLoading) return <Loading>Loading repository details…</Loading>;
  if (repoError) return <section className="page-container"><Link to="/" className="back-link">← Back to projects</Link><div className="error-banner" role="alert">{repoError}</div></section>;

  return <section className="page-container detail-page">
    <Link to="/" className="back-link">← All projects</Link>
    {repo && <div className="detail-card">
      <div className="detail-kicker"><span className="repo-icon" aria-hidden="true">⌘</span> REPOSITORY</div>
      <div className="detail-header"><div><h1>{repo.name}</h1><p className="detail-description">{repo.description || 'A public repository by ' + username + '.'}</p></div><a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="btn-primary">View on GitHub ↗</a></div>
      <div className="stats-row"><div className="stat-item"><span className="stat-label">Stars</span><span className="stat-value">★ {repo.stargazers_count}</span></div><div className="stat-item"><span className="stat-label">Forks</span><span className="stat-value">⑂ {repo.forks_count}</span></div><div className="stat-item"><span className="stat-label">Language</span><span className="stat-value">{repo.language || 'Not specified'}</span></div><div className="stat-item"><span className="stat-label">Open issues</span><span className="stat-value">{repo.open_issues_count}</span></div></div>
      <div className="commits-section"><div className="section-rule"><span>RECENT COMMITS</span><span className="rule" /></div>
        {commitsLoading && <p className="muted">Loading commit history…</p>}{commitsError && <p className="error-text">{commitsError}</p>}
        {!commitsLoading && !commitsError && commits?.length === 0 && <p className="muted">No commits found for this repository.</p>}
        {commits?.length > 0 && <ul className="commit-list">{commits.map((item) => <li key={item.sha} className="commit-item"><p className="commit-msg">{item.commit.message.split('\n')[0]}</p><div className="commit-meta"><span>{item.commit.author?.name || item.author?.login || 'Unknown author'}</span><span aria-hidden="true">·</span><time dateTime={item.commit.author?.date}>{item.commit.author?.date ? new Date(item.commit.author.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Date unavailable'}</time><code className="commit-sha">{item.sha.slice(0, 7)}</code></div></li>)}</ul>}
      </div>
    </div>}
  </section>;
}
