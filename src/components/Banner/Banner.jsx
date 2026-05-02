import React from 'react';
import './Banner.css'

function Banner() {
  return (
    <header id="banner" className="ts-banner">

      <div className="ts-banner__content">
        <p className="ts-banner__issue">Singer · Songwriter · Record Breaker</p>

        <h1 className="ts-banner__title">TAYLOR</h1>
        <h1 className="ts-banner__title-italic">Swift</h1>

        <div className="ts-banner__btns">
          <a href="#albums" className="btn-rose">
            Explore Albums
          </a>
          <a href="#story" className="btn-outline-ink">
            Her Story
          </a>
        </div>
      </div>

    </header>
  );
}

export default Banner;
