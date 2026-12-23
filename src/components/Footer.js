import React from 'react';
import { site } from '../content';
import { ext } from '../lib';

export default function Footer() {
  return (
    <footer className="site-footer column">
      <hr />
      <p>
        © {new Date().getFullYear()} {site.name} ·{' '}
        <a href="https://github.com/casperadamus/personalwebsite" {...ext}>source</a>
      </p>
    </footer>
  );
}
