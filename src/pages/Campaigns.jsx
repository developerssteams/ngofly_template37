import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function Campaigns() {
  usePageTitle(`Campaigns | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/outdoor-class.jpg" alt="" style={{ objectPosition: 'center' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">All campaigns</span>
            <h1>Choose a cause close to your heart</h1>
            <p>Every campaign here is verified. Pick one, donate securely and follow the impact through regular updates.</p>
          </div>
          <div className="banner__badge"><b>6</b>campaigns</div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Campaigns</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container" data-cause-filter="">
          <div className="filter-bar">
            <div className="row">
              <button type="button" className="pill is-active" aria-pressed="true" data-cause-button="all">All Causes</button>
              <button type="button" className="pill" aria-pressed="false" data-cause-button="Food">Food</button>
              <button type="button" className="pill" aria-pressed="false" data-cause-button="Education">Education</button>
              <button type="button" className="pill" aria-pressed="false" data-cause-button="Children">Children</button>
              <button type="button" className="pill" aria-pressed="false" data-cause-button="Environment">Environment</button>
              <button type="button" className="pill" aria-pressed="false" data-cause-button="Women">Women</button>
              <button type="button" className="pill" aria-pressed="false" data-cause-button="Disaster Relief">Disaster Relief</button>
            </div>
            <p className="label" data-cause-count="">Showing 6 campaigns in All Causes</p>
          </div>
          <div className="cause-grid">
            <article className="cause" data-cause="Food" data-reveal="" data-delay="0">
              <Link to="/campaigns/food-and-learning-for-children" className="cause__photo">
                <img src="/assets/images/grain-hands.jpg" alt="Food and learning for children in need" style={{ objectPosition: 'center' }} loading="lazy" />
                <span className="cause__label">Food</span>
                <span className="tagline cause__urgent">Urgent</span>
              </Link>
              <div className="cause__body">
                <h3><Link to="/campaigns/food-and-learning-for-children">Food and learning for children in need</Link></h3>
                <div className="cause__nums"><span><strong>₹[RAISED]</strong> of ₹[GOAL]</span><span className="muted">[00] donors</span></div>
                <div className="meter"><span style={{ width: '60%' }} /></div>
              </div>
              <Link to="/campaigns/food-and-learning-for-children" className="cause__go">Donate · 80G tax benefit <span aria-hidden="true">→</span></Link>
            </article>
            <article className="cause" data-cause="Education" data-reveal="" data-delay="1">
              <Link to="/campaigns/open-air-classes" className="cause__photo">
                <img src="/assets/images/outdoor-class.jpg" alt="Open-air classes for children who cannot reach a school" style={{ objectPosition: 'center' }} loading="lazy" />
                <span className="cause__label">Education</span>
                <span className="tagline cause__urgent">Urgent</span>
              </Link>
              <div className="cause__body">
                <h3><Link to="/campaigns/open-air-classes">Open-air classes for children who cannot reach a school</Link></h3>
                <div className="cause__nums"><span><strong>₹[RAISED]</strong> of ₹[GOAL]</span><span className="muted">[00] donors</span></div>
                <div className="meter"><span style={{ width: '35%' }} /></div>
              </div>
              <Link to="/campaigns/open-air-classes" className="cause__go">Donate · 80G tax benefit <span aria-hidden="true">→</span></Link>
            </article>
            <article className="cause" data-cause="Children" data-reveal="" data-delay="2">
              <Link to="/campaigns/books-and-school-kits-for-girls" className="cause__photo">
                <img src="/assets/images/schoolgirls.jpg" alt="Books and school kits for girls" style={{ objectPosition: 'center 30%' }} loading="lazy" />
                <span className="cause__label">Children</span>
              </Link>
              <div className="cause__body">
                <h3><Link to="/campaigns/books-and-school-kits-for-girls">Books and school kits for girls</Link></h3>
                <div className="cause__nums"><span><strong>₹[RAISED]</strong> of ₹[GOAL]</span><span className="muted">[00] donors</span></div>
                <div className="meter"><span style={{ width: '80%' }} /></div>
              </div>
              <Link to="/campaigns/books-and-school-kits-for-girls" className="cause__go">Donate · 80G tax benefit <span aria-hidden="true">→</span></Link>
            </article>
            <article className="cause" data-cause="Environment" data-reveal="" data-delay="0">
              <Link to="/campaigns/plant-a-tree-with-every-child" className="cause__photo">
                <img src="/assets/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" style={{ objectPosition: 'center 25%' }} loading="lazy" />
                <span className="cause__label">Environment</span>
              </Link>
              <div className="cause__body">
                <h3><Link to="/campaigns/plant-a-tree-with-every-child">Plant a tree with every child in our community</Link></h3>
                <div className="cause__nums"><span><strong>₹[RAISED]</strong> of ₹[GOAL]</span><span className="muted">[00] donors</span></div>
                <div className="meter"><span style={{ width: '45%' }} /></div>
              </div>
              <Link to="/campaigns/plant-a-tree-with-every-child" className="cause__go">Donate · 80G tax benefit <span aria-hidden="true">→</span></Link>
            </article>
            <article className="cause" data-cause="Women" data-reveal="" data-delay="1">
              <Link to="/campaigns/savings-groups-for-women" className="cause__photo">
                <img src="/assets/images/women-group.jpg" alt="Savings groups that help women stand on their own" style={{ objectPosition: 'center' }} loading="lazy" />
                <span className="cause__label">Women</span>
              </Link>
              <div className="cause__body">
                <h3><Link to="/campaigns/savings-groups-for-women">Savings groups that help women stand on their own</Link></h3>
                <div className="cause__nums"><span><strong>₹[RAISED]</strong> of ₹[GOAL]</span><span className="muted">[00] donors</span></div>
                <div className="meter"><span style={{ width: '25%' }} /></div>
              </div>
              <Link to="/campaigns/savings-groups-for-women" className="cause__go">Donate · 80G tax benefit <span aria-hidden="true">→</span></Link>
            </article>
            <article className="cause" data-cause="Disaster Relief" data-reveal="" data-delay="2">
              <Link to="/campaigns/community-relief-fund" className="cause__photo">
                <img src="/assets/images/unity-globe.jpg" alt="Join hands for our community relief fund" style={{ objectPosition: 'center' }} loading="lazy" />
                <span className="cause__label">Disaster Relief</span>
              </Link>
              <div className="cause__body">
                <h3><Link to="/campaigns/community-relief-fund">Join hands for our community relief fund</Link></h3>
                <div className="cause__nums"><span><strong>₹[RAISED]</strong> of ₹[GOAL]</span><span className="muted">[00] donors</span></div>
                <div className="meter"><span style={{ width: '55%' }} /></div>
              </div>
              <Link to="/campaigns/community-relief-fund" className="cause__go">Donate · 80G tax benefit <span aria-hidden="true">→</span></Link>
            </article>
          </div>
          <p className="empty" data-cause-empty="" hidden>No campaigns in this category yet.</p>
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
