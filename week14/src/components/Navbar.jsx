import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/', label: 'Homework Portfolio', end: true },
  { to: '/practice-challenge', label: 'Practice Challenge' },
  { to: '/exercises', label: 'Exercises 1–4' },
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* dist/index.html sits two folders below the diary homepage. */}
        <a className="back-to-diary" href="../../index.html#weekly">
          <span aria-hidden="true">←</span> back to the diary
        </a>
        <div className="header-row">
          <a className="brand" href="#/" aria-label="Sabhyata Chhetri home">
            <span className="avatar-badge">SC</span>
            <span>
              <span className="brand-title">Sabhyata Chhetri</span>
              <span className="brand-sub">Gachon University · Web Programming</span>
            </span>
          </a>
          <p className="week-badge">
            <span>week</span> 14
          </p>
          <p className="hand-note">every repo is a card I&apos;ve collected — sleeved and sorted by type.</p>
        </div>
        {/* The tabs are the binder's index dividers; the active one belongs to the page below it. */}
        <nav className="nav-tabs" aria-label="Coursework sections">
          {TABS.map((tab) => (
            <NavLink key={tab.to} to={tab.to} end={tab.end} className={navTabClass}>
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function navTabClass({ isActive }) {
  return isActive ? 'nav-tab active' : 'nav-tab';
}
