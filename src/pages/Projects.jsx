import React from 'react';
import { projects } from '../content';
import { img, ext } from '../lib';

function Projects() {
  return (
    <>
      <div className="prose">
        <p>Things I've built or worked on.</p>
      </div>

      <h2 className="section">projects</h2>
      <ul className="items">
        {projects.map((p) => (
          <li key={p.title}>
            <div className="item-head">
              {p.link ? <a href={p.link} {...ext}>{p.title}</a> : <span>{p.title}</span>}
              <span className="item-date">{p.status}</span>
            </div>
            {p.image && <img className="project-image" src={img(p.image)} alt={p.title} loading="lazy" />}
            <p>{p.description || p.summary}</p>
            {p.tech && p.tech.length > 0 && <p className="sub faint">{p.tech.join(', ')}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Projects;
