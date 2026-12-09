import { CopyButton } from '../ui/CopyButton.jsx';
import { RubberStamp } from '../ui/RubberStamp.jsx';

// The saved profile as a laminated student ID on a lanyard. Before saving it shows the draft year/major.
export function StudentIdCard({ profile, draftYear, draftMajor, stampKey }) {
  return (
    <aside className="id-panel" aria-label="Profile preview">
      <div className="id-panel__head">
        <span className="id-panel__title">PROFILE PREVIEW · DIGITAL ID</span>
        <span className={profile ? 'id-panel__status is-saved' : 'id-panel__status'}>
          {profile ? 'Profile Saved' : 'Preview After Saving'}
        </span>
      </div>

      <div className="lanyard" aria-hidden="true">
        <span className="lanyard__clip" />
      </div>

      <article className="id-card">
        <span className="id-card__slot" aria-hidden="true" />
        <div className="id-card__band">
          <span className="id-card__school">Gachon University</span>
        </div>

        <div className="id-card__body">
          <div className="id-card__top">
            {profile?.photoUrl ? (
              <img src={profile.photoUrl} alt={profile.name} width="88" height="88" className="id-card__photo" />
            ) : (
              <div className="id-card__photo id-card__photo--initials">{getInitials(profile?.name || 'SC')}</div>
            )}
            <span className="id-card__year">Year {profile?.year || draftYear}</span>
          </div>

          <h3 className="id-card__name">{profile?.name || 'Your Name'}</h3>
          <p className="id-card__meta">
            ID {profile?.studentId || '—'} · {profile?.major || draftMajor}
          </p>

          <div className="id-card__bio">
            <div className="id-card__bio-head">
              <span>BIO</span>
              <span>bio: {profile?.bio?.length || 0} / 200</span>
            </div>
            <p>{profile?.bio || 'Your bio will appear here after you save your profile.'}</p>
          </div>

          <div className="id-card__skills">
            <p className="id-card__skills-title">Verified Skills</p>
            <ul className="tag-list tag-list--card">
              {(profile?.skills || []).map((skill) => (
                <li key={skill} className="tag tag--small">
                  [{skill}]
                </li>
              ))}
            </ul>
          </div>

          <div className="id-card__foot">
            <CopyButton text={JSON.stringify(profile, null, 2)} label="Copy Profile JSON" />
          </div>
        </div>

        {profile && <RubberStamp key={stampKey} word="Approved" className="id-card__stamp" />}
      </article>
    </aside>
  );
}

function getInitials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase())
    .slice(0, 2)
    .join('');
}
