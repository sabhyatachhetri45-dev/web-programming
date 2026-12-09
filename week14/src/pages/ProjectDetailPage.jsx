import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { LoadingState } from '../components/LoadingState.jsx';
import { languageType } from '../utils/languageType.js';

const MY_GITHUB = 'sabhyatachhetri45-dev';

// The back of the repo's card: stats along the middle, the last commits listed like its moves.
export function ProjectDetailPage() {
  const { name = '' } = useParams();
  const repoUrl = `https://api.github.com/repos/${MY_GITHUB}/${encodeURIComponent(name)}`;
  const { data: repo, loading: repoLoading, error: repoError } = useFetch(repoUrl);
  const { data: commits, loading: commitsLoading, error: commitsError } = useFetch(`${repoUrl}/commits?per_page=3`);

  if (repoLoading) return <LoadingState label="Loading repository details…" className="container" />;
  if (repoError) return <div className="container page-content"><div className="error-box" role="alert">{repoError}</div><Link to="/" className="back-link">← Back to portfolio</Link></div>;

  return <div className="container page-content">
    <Link to="/" className="back-link">← Back to portfolio</Link>
    {repo && <article className="detail-panel" data-type={languageType(repo.language)}>
      <div className="detail-panel__face">
        <div className="detail-header"><div><span className="pill-tag">{repo.language || 'Repository'}</span><h1>{repo.name}</h1><p className="muted">{repo.description || 'No description provided.'}</p></div><a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="primary-btn">Open on GitHub ↗</a></div>
        <div className="detail-metrics"><div className="metric-tile"><span>Stars</span><strong>★ {repo.stargazers_count}</strong></div><div className="metric-tile"><span>Forks</span><strong>⑂ {repo.forks_count}</strong></div><div className="metric-tile"><span>Last updated</span><strong>{new Date(repo.updated_at).toLocaleDateString()}</strong></div><div className="metric-tile"><span>Open issues</span><strong>{repo.open_issues_count}</strong></div></div>
        <div className="commits-box"><h2>Last 3 commits</h2>
          {commitsLoading && <p className="muted">Fetching recent commits…</p>}
          {commitsError && <div className="error-box" role="alert">{commitsError}</div>}
          {!commitsLoading && !commitsError && commits?.length === 0 && <p className="muted">No commits found.</p>}
          {commits?.length > 0 && <ul className="commit-list">{commits.map((commit) => <li key={commit.sha} className="commit-entry"><span className="commit-energy" aria-hidden="true" /><div><p className="commit-msg">{commit.commit.message.split('\n')[0]}</p><span className="commit-meta">{commit.commit.author?.name || 'Unknown author'} · {commit.commit.author?.date ? new Date(commit.commit.author.date).toLocaleDateString() : 'Date unavailable'}</span></div><code className="sha-badge">{commit.sha.slice(0, 7)}</code></li>)}</ul>}
        </div>
      </div>
    </article>}
  </div>;
}
