import { useFetch } from '../hooks/useFetch';

export default function AboutPage({ username }) {
  const { data: profile, loading, error } = useFetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
  if (loading) return <div className="page-container status-box" role="status"><div className="spinner" /><p>Loading developer profile…</p></div>;
  if (error) return <section className="page-container"><div className="error-banner" role="alert"><strong>Unable to load profile</strong><p>{error}</p></div></section>;

  return <section className="page-container about-page"><div className="eyebrow"><span className="eyebrow-line" /> THE DEVELOPER</div>
    {profile && <div className="profile-card"><div className="avatar-wrap"><img src={profile.avatar_url} alt={`${profile.login}'s GitHub avatar`} className="profile-avatar" /><span className="avatar-status" title="GitHub profile" /></div><div className="profile-info"><p className="profile-label">A LITTLE ABOUT ME</p><h1>{profile.name || profile.login}</h1><p className="profile-handle">@{profile.login}</p><p className="profile-bio">{profile.bio || 'Web developer building useful things and learning something new with every project.'}</p><div className="profile-stats"><div className="stat-pill"><strong>{profile.followers}</strong><span>Followers</span></div><div className="stat-pill"><strong>{profile.following}</strong><span>Following</span></div><div className="stat-pill"><strong>{profile.public_repos}</strong><span>Public repos</span></div></div><div className="profile-details">{profile.location && <span>⌖ {profile.location}</span>}{profile.company && <span>▤ {profile.company}</span>}{profile.blog && <a href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer">↗ {profile.blog}</a>}</div><a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="btn-primary">Visit GitHub profile ↗</a></div></div>}
  </section>;
}
