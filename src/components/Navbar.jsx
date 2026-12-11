import React from 'react';

const links = [['skills', 'Stack'], ['projects', 'Projects'], ['experience', 'Experience'], ['education', 'Education'], ['ask', 'Ask'], ['contact', 'Contact']];

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main">
      {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      <a className="nav-resume" href="#resume">Resume</a>
    </nav>
  );
}
