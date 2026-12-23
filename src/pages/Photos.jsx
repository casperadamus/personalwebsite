import React from 'react';
import { photos } from '../content';
import { img, formatDate } from '../lib';

function Photos() {
  if (photos.length === 0) return <p className="muted">No photos yet.</p>;

  return (
    <div className="photo-grid">
      {photos.map((p) => (
        <figure key={p.file} className="photo">
          <a className="plain" href={img(p.file)} target="_blank" rel="noopener noreferrer">
            <img src={img(p.file)} alt={p.caption || ''} loading="lazy" />
          </a>
          {(p.caption || p.date) && (
            <figcaption>
              {p.caption}
              {p.date && <span className="faint"> · {formatDate(p.date)}</span>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export default Photos;
