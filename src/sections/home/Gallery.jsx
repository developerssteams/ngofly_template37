import { Link } from 'react-router-dom';

export default function Gallery() {
  return (
    <section className="sec sec--ink" id="gallery">
      <div className="container">
        <div className="sec-row" data-reveal="">
          <div className="sec-head">
            <span className="eyebrow">Gallery</span>
            <h2 className="title">Moments from the field</h2>
          </div>
          <Link to="/gallery" className="link-arrow">Open gallery</Link>
        </div>
        <div className="mosaic">
          <Link to="/gallery" className="mosaic__item" data-reveal="zoom" data-delay="0">
            <img src="/assets/images/schoolgirls.jpg" alt="Girls with their new textbooks" loading="lazy" />
            <span className="mosaic__cap"><small>Education</small>Girls with their new textbooks</span>
          </Link>
          <Link to="/gallery" className="mosaic__item" data-reveal="zoom" data-delay="1">
            <img src="/assets/images/grain-hands.jpg" alt="Ration distribution day" loading="lazy" />
            <span className="mosaic__cap"><small>Food</small>Ration distribution day</span>
          </Link>
          <Link to="/gallery" className="mosaic__item" data-reveal="zoom" data-delay="2">
            <img src="/assets/images/tree-plantation.jpg" alt="Children planting saplings" loading="lazy" />
            <span className="mosaic__cap"><small>Environment</small>Children planting saplings</span>
          </Link>
          <Link to="/gallery" className="mosaic__item" data-reveal="zoom" data-delay="3">
            <img src="/assets/images/outdoor-class.jpg" alt="Open-air classroom" loading="lazy" />
            <span className="mosaic__cap"><small>Education</small>Open-air classroom</span>
          </Link>
          <Link to="/gallery" className="mosaic__item" data-reveal="zoom" data-delay="4">
            <img src="/assets/images/women-group.jpg" alt="Women’s self-help group meeting" loading="lazy" />
            <span className="mosaic__cap"><small>Community</small>Women’s self-help group meeting</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
