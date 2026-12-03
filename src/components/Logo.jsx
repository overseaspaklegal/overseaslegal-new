import React from 'react';
export default function Logo({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Overseas Legal home">
    <svg viewBox="0 0 54 58" role="img" aria-label="Overseas Legal emblem"><path d="M27 3 48 11v16c0 13-8 22-21 28C14 49 6 40 6 27V11L27 3Z" fill="none" stroke="currentColor" strokeWidth="1.7"/><path d="M17 39V24l10-9 10 9v15M13 39h28M22 39V28h10v11M27 15V8" fill="none" stroke="#c6a56a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="27" cy="8" r="2" fill="#c6a56a"/></svg>
    <span><strong>OVERSEAS</strong><small>PAKISTANIS LEGAL</small></span>
  </a>;
}
