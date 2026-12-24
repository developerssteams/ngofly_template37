import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__in">
        <div className="hero__copy on-dark">
          <span className="eyebrow">Verified causes · Transparent impact</span>
          <h1>Every person deserves food, shelter and <em>dignity.</em></h1>
          <p className="hero__lead">We reach people in need with food, education and a way back to a stable life. Your donation goes straight to the cause you choose.</p>
          <div className="row"><Link to="/campaigns" className="btn btn--accent">Donate now</Link><a href="#how" className="btn btn--line-light">How it works</a></div>
        </div>
        <div className="hero__sky">
          <span className="hero__ray" aria-hidden="true" />
          <div className="hero__sun" data-slider="" data-interval="5000">
            <div data-slider-track="">
              <img src="/assets/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" className="is-active" style={{ objectPosition: '35% center' }} />
              <img src="/assets/images/girls-reading.jpg" alt="Three girls reading a book together" style={{ objectPosition: 'center' }} />
              <img src="/assets/images/women-group.jpg" alt="Women of a community group sitting together in a circle" style={{ objectPosition: '65% center' }} />
            </div>
            <div className="slider__dots" aria-hidden="true"><i className="is-active" /><i /><i /></div>
          </div>
          <a href="#monthly" className="hero__half"><b>₹500</b> a month to start</a>
        </div>
      </div>
      <div className="hero__horizon" aria-hidden="true" />
    </section>
  );
}
