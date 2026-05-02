import React from 'react';
import './Honours.css'

function Honours() {
  return (
    <section id="honours" className="ts-honours">
      <div className="page-wrap">

        <span className="eyebrow">Recognition</span>
        <h2 className="display-heading">
          Awards &amp; <em>Honours</em>
        </h2>

        <div className="honours-table">
          <div className="honour-row">
            <p className="honour-row__icon">🏆</p>
            <p className="honour-row__year">2010</p>
            <h3 className="honour-row__title">Grammy — Album of the Year</h3>
            <p className="honour-row__desc">Won for Fearless — youngest artist ever to win this award at the time.</p>
          </div>

          <div className="honour-row">
            <p className="honour-row__icon">🏆</p>
            <p className="honour-row__year">2016</p>
            <h3 className="honour-row__title">Grammy — Album of the Year</h3>
            <p className="honour-row__desc">Won for 1989 — her second AOTY, cementing her as a generational artist.</p>
          </div>

          <div className="honour-row">
            <p className="honour-row__icon">🏆</p>
            <p className="honour-row__year">2021</p>
            <h3 className="honour-row__title">Grammy — Album of the Year</h3>
            <p className="honour-row__desc">Won for folklore — first solo artist to win this award three times.</p>
          </div>

          <div className="honour-row">
            <p className="honour-row__icon">📊</p>
            <p className="honour-row__year">2022</p>
            <h3 className="honour-row__title">Billboard Hot 100 — All Top 10</h3>
            <p className="honour-row__desc">First artist in history to hold all top 10 positions simultaneously.</p>
          </div>

          <div className="honour-row">
            <p className="honour-row__icon">📰</p>
            <p className="honour-row__year">2023</p>
            <h3 className="honour-row__title">TIME Person of the Year</h3>
            <p className="honour-row__desc">First musician to receive the honour solo. Cover of TIME Magazine.</p>
          </div>

          <div className="honour-row">
            <p className="honour-row__icon">🎤</p>
            <p className="honour-row__year">2023</p>
            <h3 className="honour-row__title">Eras Tour — Highest Grossing Concert Tour Ever</h3>
            <p className="honour-row__desc">Surpassed $1 billion in revenue. Broke every record set before it.</p>
          </div>

          <div className="honour-row">
            <p className="honour-row__icon">👑</p>
            <p className="honour-row__year">2024</p>
            <h3 className="honour-row__title">Grammy — Album of the Year</h3>
            <p className="honour-row__desc">Won for Midnights — her fourth AOTY. A record no other artist has achieved.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Honours;
