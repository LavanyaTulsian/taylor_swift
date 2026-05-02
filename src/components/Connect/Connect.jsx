import React from 'react';
import './Connect.css'

function Connect() {
  return (
    <section id="connect" className="ts-connect">
      <div className="page-wrap">

        <blockquote className="ts-connect__quote">
          <p className="ts-connect__quote-text">
            "Long story short, I survived."
          </p>
          <cite className="ts-connect__quote-by">— Taylor Swift, evermore</cite>
        </blockquote>

        <span className="eyebrow">Find Taylor</span>
        <h2 className="display-heading">
          Join the <em>Swifties</em>
        </h2>

        <div className="ts-connect__grid">
          <a href="https://www.instagram.com/taylorswift" target="_blank" rel="noopener noreferrer" className="ts-link-row">
            <div className="ts-link-row__left">
              <p className="ts-link-row__icon">📸</p>
              <p className="ts-link-row__platform">Instagram</p>
              <p className="ts-link-row__handle">@taylorswift</p>
            </div>
            <div className="ts-link-row__right">
              <p className="ts-link-row__count">280M+ Followers</p>
              <p className="ts-connect__arrow">→</p>
            </div>
          </a>

          <a href="https://twitter.com/taylorswift13" target="_blank" rel="noopener noreferrer" className="ts-link-row">
            <div className="ts-link-row__left">
              <p className="ts-link-row__icon">🐦</p>
              <p className="ts-link-row__platform">X / Twitter</p>
              <p className="ts-link-row__handle">@taylorswift13</p>
            </div>
            <div className="ts-link-row__right">
              <p className="ts-link-row__count">93M+ Followers</p>
              <p className="ts-connect__arrow">→</p>
            </div>
          </a>

          <a href="https://open.spotify.com/artist/06HL4z0CvFAxyc27GXpf02" target="_blank" rel="noopener noreferrer" className="ts-link-row">
            <div className="ts-link-row__left">
              <p className="ts-link-row__icon">🎵</p>
              <p className="ts-link-row__platform">Spotify</p>
              <p className="ts-link-row__handle">Taylor Swift</p>
            </div>
            <div className="ts-link-row__right">
              <p className="ts-link-row__count">100M+ Monthly Listeners</p>
              <p className="ts-connect__arrow">→</p>
            </div>
          </a>

          <a href="https://www.taylorswift.com" target="_blank" rel="noopener noreferrer" className="ts-link-row">
            <div className="ts-link-row__left">
              <p className="ts-link-row__icon">🌐</p>
              <p className="ts-link-row__platform">Website</p>
              <p className="ts-link-row__handle">taylorswift.com</p>
            </div>
            <div className="ts-link-row__right">
              <p className="ts-link-row__count">Tour · News · Merch</p>
              <p className="ts-connect__arrow">→</p>
            </div>
          </a>
        </div>

        <div className="ts-connect__fan-box">
          <p className="ts-connect__fan-title">The Swifties</p>
          <p className="ts-connect__fan-text">
            One of the most devoted fanbases in the world.
            Stream the albums, follow the eras, and be part of the story.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Connect;
