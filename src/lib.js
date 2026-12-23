import React from 'react';
import { posts } from './content';

/* path to a file in public/images/ (full URLs are passed through) */
export const img = (file) =>
  /^https?:\/\//.test(file) ? file : `${process.env.PUBLIC_URL}/images/${file}`;

/* path to a file in public/ */
export const pub = (file) =>
  /^https?:\/\//.test(file) ? file : `${process.env.PUBLIC_URL}/${file}`;

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/* '2025-12-16' → '16 dec 2025'; anything else is returned unchanged */
export function formatDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  if (!m) return s || '';
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

/* posts that should be visible: drafts only show in development */
export function visiblePosts() {
  const dev = process.env.NODE_ENV !== 'production';
  return posts
    .filter((p) => dev || !p.draft)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const ext = { target: '_blank', rel: 'noopener noreferrer' };

/* ── a very small markdown renderer (no HTML injection) ─────────── */

const INLINE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(\[[^\]]+\]\([^)\s]+\))/g;

function inline(text, keyBase) {
  const out = [];
  let last = 0;
  let m;
  let i = 0;
  INLINE.lastIndex = 0;
  while ((m = INLINE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (m[1]) out.push(<code key={key}>{tok.slice(1, -1)}</code>);
    else if (m[2]) out.push(<strong key={key}>{tok.slice(2, -2)}</strong>);
    else if (m[3]) out.push(<em key={key}>{tok.slice(1, -1)}</em>);
    else {
      const [, label, href] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
      const external = /^https?:\/\//.test(href);
      out.push(
        <a key={key} href={href} {...(external ? ext : {})}>{label}</a>
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }) {
  const blocks = String(source || '').trim().split(/\n\s*\n/);
  return (
    <div className="prose post-body">
      {blocks.map((block, bi) => {
        const b = block.trim();
        const image = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(b);
        if (image) {
          return (
            <figure key={bi} className="post-figure">
              <img src={img(image[2])} alt={image[1]} loading="lazy" />
              {image[1] && <figcaption>{image[1]}</figcaption>}
            </figure>
          );
        }
        if (b.startsWith('## ')) {
          return <h3 key={bi}>{inline(b.slice(3), bi)}</h3>;
        }
        const lines = b.split('\n');
        if (lines.every((l) => /^\s*[-*] /.test(l))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*[-*] /, ''), `${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        }
        return <p key={bi}>{inline(lines.join(' '), bi)}</p>;
      })}
    </div>
  );
}
