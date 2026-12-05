import { useFetch } from '../hooks/useFetch';

export default function AboutProfilePage({ activeUser }) {
  const { data: user, isLoading, errorMsg } = useFetch(`https://api.github.com/users/${encodeURIComponent(activeUser)}`);
  if (isLoading) return <div className="container center-state" role="status"><div className="loader-ring" /><p>Loading profile…</p></div>;
  if (errorMsg) return <section className="container section-space"><div className="alert-error" role="alert">{errorMsg}</div></section>;

  return (
    <section className="container section-space">
      {user && <div className="about-card">
        <img src={user.avatar_url} alt={`${user.login} avatar`} className="avatar-img" />
        <div className="about-details">
          <span className="eyebrow">Developer profile</span>
          <h1>{user.name || 'Sabhyata Chhetri'}</h1>
          <p className="handle">@{user.login}</p>
          <p className="bio-copy">{user.bio || 'Passionate Web Programming student building interactive React applications and REST API integrations.'}</p>
          <div className="follower-grid"><div className="stat-box"><strong>{user.followers}</strong><span>Followers</span></div><div className="stat-box"><strong>{user.following}</strong><span>Following</span></div><div className="stat-box"><strong>{user.public_repos}</strong><span>Repositories</span></div></div>
          {user.location && <p className="location-line">⌖ {user.location}</p>}
          <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="primary-btn">Visit GitHub profile ↗</a>
        </div>
      </div>}
    </section>
  );
}
