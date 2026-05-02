import React from 'react';
import './PageFooter.css'

function PageFooter() {

  return (
    <footer className="page-footer">
      <div className="page-wrap">

        <div className="page-footer__inner">

          <a href="#banner" className="page-footer__brand">
            Taylor <span>Swift</span>
          </a>

          <nav aria-label="Footer navigation">
            <ul className="page-footer__links">
              <li><a href="#story">Story</a></li>
              <li><a href="#albums">Albums</a></li>
              <li><a href="#moments">Moments</a></li>
              <li><a href="#honours">Honours</a></li>
              <li><a href="#connect">Connect</a></li>
            </ul>
          </nav>

          <p className="page-footer__fanpage">© 2026 Taylor Swift Fan Page</p>

        </div>

        <p className="page-footer__tagline">
          The Eras Tour · 14 Grammys · A Story Still Being Written
        </p>

      </div>
    </footer>
  );
}

export default PageFooter;
