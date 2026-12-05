import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

export default function RepoCommitsPage({ activeUser }) {
  const { name = '' } = useParams();
  const [searchParams] = useSearchParams();
  const owner = searchParams.get('user') || activeUser;
  const repoName = decodeURIComponent(name);
  const repoUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`;
  const { data: repo, isLoading: loadingRepo, errorMsg: repoError } = useFetch(repoUrl);
  const { data: commits, isLoading: loadingCommits, errorMsg: commitsError } = useFetch(`${repoUrl}/commits?per_page=3`);

  if (loadingRepo) return <div className="container center-state" role="status"><div className="loader-ring" /><p>Loading repository info…</p></div>;
  if (repoError) return <div className="container section-space"><div className="alert-error" role="alert">{repoError}</div><Link to="/" className="back-btn">← Return to projects</Link></div>;

  return (
    <section className="container section-space">
      <Link to="/" className="back-btn">← Back to projects</Link>
      {repo && <div className="panel-card">
        <div className="panel-top">
          <div><span className="eyebrow">@{owner}</span><h1>{repo.name}</h1><p className="lead">{repo.description || 'No description provided.'}</p></div>
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="primary-btn">Open repository ↗</a>
        </div>
        <div className="metrics-bar">
          <div><span>Stars</span><strong>★ {repo.stargazers_count}</strong></div>
          <div><span>Language</span><strong>{repo.language || 'N/A'}</strong></div>
          <div><span>Forks</span><strong>{repo.forks_count}</strong></div>
          <div><span>Default branch</span><strong>{repo.default_branch}</strong></div>
        </div>
        <div className="commits-wrapper">
          <h2>Last 3 commits</h2>
          {loadingCommits && <p className="muted">Fetching recent commits…</p>}
          {commitsError && <p className="text-danger" role="alert">{commitsError}</p>}
          {!loadingCommits && !commitsError && commits?.length === 0 && <p className="muted">No commits found.</p>}
          {commits?.length > 0 && <div className="commit-stack">{commits.map((entry) => <div key={entry.sha} className="commit-row"><div><p className="commit-title">{entry.commit.message.split('\n')[0]}</p><span className="commit-sub">Committed by <strong>{entry.commit.author?.name || 'Unknown author'}</strong> on {entry.commit.author?.date ? new Date(entry.commit.author.date).toLocaleDateString() : 'date unavailable'}</span></div><code className="sha-pill">{entry.sha.slice(0, 7)}</code></div>)}</div>}
        </div>
      </div>}
    </section>
  );
}
