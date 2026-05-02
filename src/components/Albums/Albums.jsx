import React from 'react';
import './Albums.css'

function Albums() {
  return (
    <section id="albums" className="ts-albums">
      <div className="page-wrap">

        <span className="eyebrow">Discography</span>
        <h2 className="display-heading">
          The <em>Albums</em>
        </h2>

        <div className="ts-albums__list">
          <article className="album-row">
            <p className="album-row__year">2006</p>
            <h3 className="album-row__title">Taylor Swift</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">11 tracks</span>
            </div>
            <p className="album-row__desc">Her debut country album at 16. Wrote every song herself — rare for any debut artist.</p>
          </article>

          <article className="album-row">
            <p className="album-row__year">2008</p>
            <h3 className="album-row__title">Fearless</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">13 tracks</span>
            </div>
            <p className="album-row__desc">Won Album of the Year at the Grammys. Made her the youngest artist to win that award.</p>
          </article>

          <article className="album-row">
            <p className="album-row__year">2012</p>
            <h3 className="album-row__title">Red</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">16 tracks</span>
            </div>
            <p className="album-row__desc">Her pivot to pop. Features All Too Well — widely considered one of the greatest songs written.</p>
          </article>

          <article className="album-row">
            <p className="album-row__year">2014</p>
            <h3 className="album-row__title">1989</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">13 tracks</span>
            </div>
            <p className="album-row__desc">Full pop reinvention. Shake It Off, Blank Space, Style. Won her second Album of the Year Grammy.</p>
          </article>

          <article className="album-row">
            <p className="album-row__year">2020</p>
            <h3 className="album-row__title">folklore</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">16 tracks</span>
            </div>
            <p className="album-row__desc">Written in lockdown isolation. Won Album of the Year — her third time achieving this.</p>
          </article>

          <article className="album-row">
            <p className="album-row__year">2020</p>
            <h3 className="album-row__title">evermore</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">15 tracks</span>
            </div>
            <p className="album-row__desc">Released two months after folklore. Its sister album — equally intimate and poetic.</p>
          </article>

          <article className="album-row">
            <p className="album-row__year">2022</p>
            <h3 className="album-row__title">Midnights</h3>
            <div className="album-row__meta">
              <span className="album-row__tracks">13 tracks</span>
            </div>
            <p className="album-row__desc">Made history — first artist to occupy all top 10 spots on the Billboard Hot 100 at once.</p>
          </article>
        </div>

      </div>
    </section>
  );
}

export default Albums;
