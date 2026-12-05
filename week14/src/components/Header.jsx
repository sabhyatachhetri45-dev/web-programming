import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="top-bar">
      <div className="container top-bar-content">
        <a className="identity" href="#/" aria-label="Sabhyata Chhetri portfolio home">
          <span className="monogram">SC</span>
          <span><span className="owner-name">Sabhyata Chhetri</span><span className="course-tag">Web Programming · Week 14</span></span>
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}>Projects &amp; Explorer</NavLink>
          <NavLink to="/about" className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}>About Me</NavLink>
          <NavLink to="/exercises" className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}>Exercises 1–4</NavLink>
        </nav>
      </div>
    </header>
  );
}
