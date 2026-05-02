import React, { useState } from 'react';
import './Moments.css'

function Moments() {
  const [selected, setSelected] = useState(null);


  return (
    <section id="moments" className="ts-moments">
      <div className="page-wrap">

        <span className="eyebrow">Gallery</span>
        <h2 className="display-heading">
          <em>Moments</em> in Time
        </h2>

        <div className="ts-moments__grid">
          <figure className="moment-card" >
            <div className="moment-card__strip" />
            <div className="moment-card__body">
              <p className="moment-card__icon">🌟</p>
              <p className="moment-card__era">2023</p>
              <figcaption className="moment-card__label">Eras Tour Opening Night</figcaption>
            </div>
          </figure>

          <figure className="moment-card" >
            <div className="moment-card__strip" />
            <div className="moment-card__body">
              <p className="moment-card__icon">🏆</p>
              <p className="moment-card__era">2024</p>
              <figcaption className="moment-card__label">Grammys — Album of the Year</figcaption>
            </div>
          </figure>

          <figure className="moment-card" >
            <div className="moment-card__strip" />
            <div className="moment-card__body">
              <p className="moment-card__icon">📊</p>
              <p className="moment-card__era">2022</p>
              <figcaption className="moment-card__label">Billboard Hot 100 — All Top 10</figcaption>
            </div>
          </figure>

          <figure className="moment-card" >
            <div className="moment-card__strip" />
            <div className="moment-card__body">
              <p className="moment-card__icon">🌲</p>
              <p className="moment-card__era">2020</p>
              <figcaption className="moment-card__label">folklore Recording Sessions</figcaption>
            </div>
          </figure>

          <figure className="moment-card" >
            <div className="moment-card__strip" />
            <div className="moment-card__body">
              <p className="moment-card__icon">💛</p>
              <p className="moment-card__era">2009</p>
              <figcaption className="moment-card__label">Fearless World Tour</figcaption>
            </div>
          </figure>

          <figure className="moment-card" >
            <div className="moment-card__strip" />
            <div className="moment-card__body">
              <p className="moment-card__icon">📰</p>
              <p className="moment-card__era">2023</p>
              <figcaption className="moment-card__label">TIME Person of the Year</figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Moments;
