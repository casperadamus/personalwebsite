import React from 'react';
import { Link } from 'react-router-dom';
import { site, work, projects, photos } from '../content';
import { formatDate, visiblePosts, ext } from '../lib';
import { FibSpiral, FibSequence, useTypedRoles } from '../components/Fibonacci';

function Home() {
  const role = useTypedRoles();
  const posts = visiblePosts().slice(0, 4);

  return (
    <>
      <div className="prose">
        {site.bio.map((p, i) => <p key={i}>{p}</p>)}
        {site.roles.length > 0 && (
          <p>
            Lately I'd describe myself as{' '}
            <span className="muted" aria-label={site.roles.join(', ')}>
              <span aria-hidden="true">{role}<span className="caret" /></span>
            </span>
          </p>
        )}
        <p>Around here you can find:</p>
        <ul>
          <li><Link to="/about">about me</Link>: work, school, and awards</li>
          {posts.length > 0 && <li><Link to="/blog">blog posts</Link></li>}
          <li><Link to="/projects">projects</Link></li>
          {photos.length > 0 && <li><Link to="/photos">photos</Link></li>}
          <li><Link to="/contact">contact</Link></li>
        </ul>
      </div>

      {posts.length > 0 && (
        <>
          <h2 className="section">latest posts</h2>
          <ul className="items">
            {posts.map((p) => (
              <li key={p.slug}>
                <div className="item-head">
                  <span>
                    <Link to={`/blog/${p.slug}`}>{p.title.toLowerCase()}</Link>
                    {p.draft && <span className="faint"> (draft)</span>}
                  </span>
                  <span className="item-date">{formatDate(p.date)}</span>
                </div>
                {p.summary && <p>{p.summary}</p>}
              </li>
            ))}
          </ul>
          <p className="more"><Link to="/blog">more posts →</Link></p>
        </>
      )}

      <h2 className="section">work</h2>
      <ul className="items">
        {work.map((w) => (
          <li key={`${w.org}-${w.date}`}>
            <div className="item-head">
              <span>
                <Link to="/about">{w.role.toLowerCase()}</Link>{' '}
                <span className="item-at">at</span> {w.org.toLowerCase()}
              </span>
              <span className="item-date">{w.date}</span>
            </div>
            {w.summary && <p>{w.summary}</p>}
          </li>
        ))}
      </ul>
      <p className="more"><Link to="/about">more about me →</Link></p>

      <h2 className="section">projects</h2>
      <ul className="items">
        {projects.map((p) => (
          <li key={p.title}>
            <div className="item-head">
              {p.link ? <a href={p.link} {...ext}>{p.title}</a> : <span>{p.title}</span>}
              <span className="item-date">{p.status}</span>
            </div>
            {p.summary && <p>{p.summary}</p>}
          </li>
        ))}
      </ul>
      <p className="more"><Link to="/projects">all projects →</Link></p>

      <h2 className="section">fibonacci</h2>
      <p className="muted">
        Each square's side is the sum of the two before it. The ratio F(n)/F(n−1)
        converges to φ = 1.618…, and the arc through each square traces the spiral.
      </p>
      <figure className="figure">
        <FibSpiral />
      </figure>
      <FibSequence />
    </>
  );
}

export default Home;
