import React from 'react';
import './Story.css'

function Story() {
  return (
    <section id="story" className="ts-story">
      <div className="page-wrap">

        <span className="eyebrow">Her Story</span>

        <div className="ts-story__layout">

          <figure className="ts-story__portrait">
            <img
              src="https://picsum.photos/seed/taylorswift/400/533"
              alt="Taylor Swift portrait"
              width="400"
              height="533"
              className="ts-story__portrait-img"
            />
            <div className="ts-story__portrait-tag">
              <p className="ts-story__portrait-name">Taylor Alison Swift</p>
              <p className="ts-story__portrait-born">b. December 13, 1989 · West Reading, PA</p>
            </div>
          </figure>

          <article className="ts-story__text">

            <h2 className="display-heading">
              From Nashville to <em>Everywhere</em>
            </h2>

            <p className="ts-story__para">
              Born on December 13, 1989, in West Reading, Pennsylvania,
              <strong> Taylor Alison Swift</strong> moved to Nashville at 14 to pursue
              a music career. She signed with Big Machine Records in 2006 and
              released her debut album at just 16.
            </p>

            <p className="ts-story__para">
              Over nearly two decades, she has reinvented herself across
              multiple genres — country, pop, folk, alternative — each era
              distinct, each album a cultural moment. Her storytelling and
              ability to <em>connect emotionally</em> with millions is unmatched
              in contemporary music.
            </p>

            <p className="ts-story__para">
              In 2023 and 2024, her <strong>Eras Tour</strong> became the highest-grossing
              concert tour in history, surpassing <strong>$1 billion</strong> in revenue.
              She became the first artist to occupy all top 10 spots on the
              Billboard Hot 100 simultaneously.
            </p>

          </article>

        </div>
      </div>
    </section>
  );
}

export default Story;
