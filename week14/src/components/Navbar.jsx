import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar({ username, onUsernameChange }) {
  const [inputVal, setInputVal] = useState(username);
  useEffect(() => setInputVal(username), [username]);

  function handleSubmit(event) {
    event.preventDefault();
    const value = inputVal.trim().replace(/^@/, '');
    if (value) onUsernameChange(value);
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="brand" href="#/" aria-label="DevPortfolio home"><span className="brand-mark">&lt;/&gt;</span><span>Dev<span className="brand-accent">Portfolio</span></span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Projects</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>About</NavLink>
        </nav>
        <form className="user-search-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="github-user">GitHub username</label>
          <span aria-hidden="true" className="search-at">@</span>
          <input id="github-user" value={inputVal} onChange={(event) => setInputVal(event.target.value)} placeholder="GitHub username" autoComplete="off" />
          <button type="submit">Explore <span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </header>
  );
}
