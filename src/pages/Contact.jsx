import React from 'react';
import { site } from '../content';
import { pub, ext } from '../lib';

const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '');

function Contact() {
  return (
    <>
      <div className="prose">
        <p>The best way to reach me is by email.</p>
      </div>

      <h2 className="section">contact</h2>
      <ul className="kv">
        <li><span className="k">email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
        {site.links.map((l) => (
          <li key={l.url}><span className="k">{l.label}</span><a href={l.url} {...ext}>{bare(l.url)}</a></li>
        ))}
        {site.resume && (
          <li><span className="k">resume</span><a href={pub(site.resume)} {...ext}>pdf</a></li>
        )}
        {site.location && (
          <li><span className="k">location</span><span className="muted">{site.location}</span></li>
        )}
        {site.status && (
          <li>
            <span className="k">status</span>
            <span className="muted"><span className="status-dot" aria-hidden="true" />{site.status}</span>
          </li>
        )}
      </ul>
    </>
  );
}

export default Contact;
