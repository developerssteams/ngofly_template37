import { Link } from 'react-router-dom';

export default function Membership() {
  return (
    <section className="sec sec--sand mh" id="member-plans">
      <div className="container">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">Membership plan</span>
          <h2 className="title">Be a part of change with our membership plans</h2>
          <p className="sec-head__text">When you join as a member you become a part of our mission, not only a supporter.</p>
        </div>
        <div className="mh__plans">
          <Link to="/membership?plan=supporter#join" className="mh__plan" data-reveal="" data-delay="0">
            <span className="mh__no">01</span>
            <h3>Supporter</h3>
            <b>₹1,100</b>
            <small>Valid for 1 year</small>
            <span className="mh__link">Join now →</span>
          </Link>
          <Link to="/membership?plan=patron#join" className="mh__plan is-featured" data-reveal="" data-delay="1">
            <span className="mh__no">02</span>
            <h3>Patron</h3>
            <b>₹5,100</b>
            <small>Valid for 3 years</small>
            <span className="mh__link">Join now →</span>
          </Link>
          <Link to="/membership?plan=lifetime#join" className="mh__plan" data-reveal="" data-delay="2">
            <span className="mh__no">03</span>
            <h3>Lifetime member</h3>
            <b>₹21,000</b>
            <small>Valid for lifetime</small>
            <span className="mh__link">Join now →</span>
          </Link>
        </div>
        <div className="mh__foot" data-reveal=""><Link to="/membership" className="btn btn--accent">Explore plans</Link></div>
      </div>
    </section>
  );
}
