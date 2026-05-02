import React, { useState } from 'react';
import './Topbar.css'

function Topbar() {
  const [open, setOpen] = useState(false);

  function toggleMenu() {
    setOpen(!open);
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <nav className="top-bar">
      <div className="top-bar__row">

        <a href="#banner" className="top-bar__brand">
          Taylor <span>Swift</span>
        </a>

        <ul className="top-bar__nav">
          <li><a href="#story">Story</a></li>
          <li><a href="#albums">Albums</a></li>
          <li><a href="#moments">Moments</a></li>
          <li><a href="#honours">Honours</a></li>
          <li><a href="#connect">Connect</a></li>
        </ul>

        <button className="top-bar__toggle" onClick={toggleMenu} aria-label="Open menu">
          <span className="top-bar__toggle-bar" />
          <span className="top-bar__toggle-bar" />
          <span className="top-bar__toggle-bar" />
        </button>

      </div>

      {open && (
        <ul className="top-bar__dropdown">
          <li><a href="#story" onClick={closeMenu}>Story</a></li>
          <li><a href="#albums" onClick={closeMenu}>Albums</a></li>
          <li><a href="#moments" onClick={closeMenu}>Moments</a></li>
          <li><a href="#honours" onClick={closeMenu}>Honours</a></li>
          <li><a href="#connect" onClick={closeMenu}>Connect</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Topbar;
