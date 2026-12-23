import React from 'react';
import { Link } from 'react-router-dom';
import { site, work, projects, photos } from '../content';
import { img, ext, visiblePosts } from '../lib';

function Section({ label, children }) {
  return (
    <section className="side-section">
      <p className="label">{label}</p>
      <hr />
      {children}
    </section>
  );
}

export default function Sidebar() {
  const posts = visiblePosts().slice(0, 3);
  const thumbs = photos.slice(0, 4);

  return (
    <aside className="sidebar">
      {site.photo && (
        <>
          <img className="me" src={img(site.photo)} alt={site.photoCaption || site.name} />
          {site.photoCaption && <p className="me-caption">{site.photoCaption}</p>}
        </>
      )}

      {posts.length > 0 && (
        <Section label="recent posts">
          <ul>
            {posts.map((p) => (
              <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title.toLowerCase()}</Link></li>
            ))}
          </ul>
        </Section>
      )}

      <Section label="projects">
        <ul>
          {projects.slice(0, 4).map((p) => (
            <li key={p.title}>
              {p.link ? <a href={p.link} {...ext}>{p.title}</a> : <Link to="/projects">{p.title}</Link>}
            </li>
          ))}
          <li><Link to="/projects">all</Link></li>
        </ul>
      </Section>

      <Section label="work">
        <ul>
          {work.map((w) => (
            <li key={`${w.org}-${w.date}`}>
              <Link to="/about">{(w.short || w.org).toLowerCase()}</Link>{' '}
              <span className="dim">{(String(w.date).match(/\d{4}/) || [''])[0]}</span>
            </li>
          ))}
        </ul>
      </Section>

      {thumbs.length > 0 && (
        <Section label="photos">
          <div className="thumbs">
            {thumbs.map((p) => (
              <Link key={p.file} className="plain" to="/photos">
                <img src={img(p.file)} alt={p.caption || ''} loading="lazy" />
              </Link>
            ))}
          </div>
          <Link to="/photos">see more</Link>
        </Section>
      )}

      <Section label="elsewhere">
        <ul>
          <li><a href={`mailto:${site.email}`}>email</a></li>
          {site.links.map((l) => (
            <li key={l.url}><a href={l.url} {...ext}>{l.label}</a></li>
          ))}
        </ul>
      </Section>
    </aside>
  );
}
