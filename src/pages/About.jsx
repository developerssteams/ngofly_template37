import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function About() {
  usePageTitle(`About Us | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/women-group.jpg" alt="" style={{ objectPosition: 'center' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">About us</span>
            <h1>A foundation built on trust and transparency</h1>
            <p>We work with communities to bring food, shelter, health and opportunity to people who need it most.</p>
          </div>
          <div className="banner__badge"><b>80G</b>tax benefit</div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">About Us</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container split">
          <div className="split__media" data-reveal="wipe">
            <img className="split__main" src="/assets/images/girls-reading.jpg" alt="Three girls reading a book together" />
            <img className="split__small" src="/assets/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" />
          </div>
          <div className="split__text" data-reveal="right">
            <span className="eyebrow">Our story</span>
            <h2 className="title">Started with one meal, growing with every donor</h2>
            <p className="muted">[OUR STORY: when and why the foundation started, who founded it and where it works today.]</p>
            <p className="muted">We believe help should reach people directly and donors should always know where their money went. That is why every campaign is verified and every update is shared openly.</p>
            <Link to="/campaigns" className="btn btn--primary">See our campaigns</Link>
          </div>
        </div>
      </section>
      <section className="sec sec--white">
        <div className="container">
          <div className="sec-head" data-reveal="">
            <span className="eyebrow">What drives us</span>
            <h2 className="title">Mission, vision and values</h2>
          </div>
          <div className="values">
            <div className="value" data-reveal="" data-delay="0">
              <span className="value__no">01 /</span>
              <h3 className="title title--md">Our mission</h3>
              <p>To make sure no one in our community sleeps hungry, unsheltered or without care.</p>
            </div>
            <div className="value" data-reveal="" data-delay="1">
              <span className="value__no">02 /</span>
              <h3 className="title title--md">Our vision</h3>
              <p>A society where every person lives with dignity and has a fair chance to rebuild their life.</p>
            </div>
            <div className="value" data-reveal="" data-delay="2">
              <span className="value__no">03 /</span>
              <h3 className="title title--md">Our values</h3>
              <p>Honesty with donors, respect for the people we serve, and full transparency in every rupee.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="sec-head" data-reveal="">
            <span className="eyebrow">The people behind the work</span>
            <h2 className="title">Meet our team</h2>
          </div>
          <div className="team">
            <div className="member" data-reveal="" data-delay="0">
              <div className="member__photo">Team photo</div>
              <div className="member__text">
                <h3 className="title title--sm">[MEMBER NAME]</h3>
                <p className="muted small">[ROLE]</p>
              </div>
            </div>
            <div className="member" data-reveal="" data-delay="1">
              <div className="member__photo">Team photo</div>
              <div className="member__text">
                <h3 className="title title--sm">[MEMBER NAME]</h3>
                <p className="muted small">[ROLE]</p>
              </div>
            </div>
            <div className="member" data-reveal="" data-delay="2">
              <div className="member__photo">Team photo</div>
              <div className="member__text">
                <h3 className="title title--sm">[MEMBER NAME]</h3>
                <p className="muted small">[ROLE]</p>
              </div>
            </div>
            <div className="member" data-reveal="" data-delay="3">
              <div className="member__photo">Team photo</div>
              <div className="member__text">
                <h3 className="title title--sm">[MEMBER NAME]</h3>
                <p className="muted small">[ROLE]</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <div className="cta__card" data-reveal="">
            <img src="/assets/images/women-group.jpg" alt="" loading="lazy" />
            <span className="eyebrow">Give today</span>
            <h2>Your support can change someone's today.</h2>
            <p>Pick a verified campaign, give any amount and get your 80G receipt by email.</p>
            <Link to="/campaigns" className="btn btn--accent">Donate to a campaign</Link>
          </div>
        </div>
      </section>
    </>
  );
}
