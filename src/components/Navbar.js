import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { site, photos } from '../content';
import { pub, ext, visiblePosts } from '../lib';

function Navbar({ theme, toggleTheme }) {
  const next = theme === 'dark' ? 'light' : 'dark';
  const links = [
    { to: '/', label: 'home', end: true },
    { to: '/about', label: 'about' },
    visiblePosts().length > 0 && { to: '/blog', label: 'blog' },
    { to: '/projects', label: 'projects' },
    photos.length > 0 && { to: '/photos', label: 'photos' },
    { to: '/contact', label: 'contact' },
  ].filter(Boolean);

  return (
    <header className="site-header column">
      <h1 className="site-title">
        <Link to="/">{site.name}</Link>{' '}
        {site.tagline && <span className="by">· {site.tagline}</span>}
      </h1>
      <nav className="site-nav" aria-label="Main">
        <ul>
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}>
                {label}
              </NavLink>
            </li>
          ))}
          {site.resume && (
            <li><a href={pub(site.resume)} {...ext}>resume</a></li>
          )}
          {site.links.map((l) => (
            <li key={l.url}><a href={l.url} {...ext}>{l.label}</a></li>
          ))}
          <li>
            <button type="button" className="theme-toggle" onClick={toggleTheme}
              aria-label={`Switch to ${next} theme`}>
              {next}
            </button>
          </li>
        </ul>
      </nav>
      <hr />
    </header>
  );
}

export default Navbar;
