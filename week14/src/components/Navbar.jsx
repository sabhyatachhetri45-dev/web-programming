import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#/" aria-label="Sabhyata Chhetri home">
          <span className="avatar-badge">SC</span>
          <span><span className="brand-title">Sabhyata Chhetri</span><span className="brand-sub">Gachon University · Web Programming</span></span>
        </a>
        <nav className="nav-tabs" aria-label="Coursework sections">
          <NavLink to="/" end className={({ isActive }) => `nav-tab${isActive ? ' active' : ''}`}>Homework Portfolio</NavLink>
          <NavLink to="/practice-challenge" className={({ isActive }) => `nav-tab${isActive ? ' active' : ''}`}>Practice Challenge</NavLink>
          <NavLink to="/exercises" className={({ isActive }) => `nav-tab${isActive ? ' active' : ''}`}>Exercises 1–4</NavLink>
        </nav>
      </div>
    </header>
  );
}
