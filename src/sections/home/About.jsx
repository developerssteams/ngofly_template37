import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="container split">
        <div className="split__media" data-reveal="wipe">
          <img className="split__main" src="/assets/images/outdoor-class.jpg" alt="Teacher with children sitting at an outdoor class" loading="lazy" />
          <img className="split__small" src="/assets/images/volunteer-reading.jpg" alt="Volunteer reading a book with a group of children" loading="lazy" />
        </div>
        <div className="split__text" data-reveal="right">
          <span className="eyebrow">Who we are</span>
          <h2 className="title">Built on trust, run with full transparency</h2>
          <p className="muted">[SHORT ABOUT TEXT: when the foundation started, where it works and who it serves.] We believe giving should be simple and honest, so every campaign is verified and every rupee is accounted for.</p>
          <ul className="ticks">
            <li><strong>Verified causes</strong>Each campaign is checked before it goes live.</li>
            <li><strong>80G tax benefit</strong>Instant receipt for your tax deduction.</li>
            <li><strong>Live impact updates</strong>Photos and reports from the field.</li>
            <li><strong>Secure giving</strong>Trusted payment gateway, safe checkout.</li>
          </ul>
          <Link to="/about" className="btn btn--primary">About us</Link>
        </div>
      </div>
    </section>
  );
}
