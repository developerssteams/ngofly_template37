import { Link } from 'react-router-dom';

export default function FeaturedCampaigns() {
  return (
    <section className="sec" id="campaigns">
      <div className="container">
        <div className="sec-row" data-reveal="">
          <div className="sec-head">
            <span className="eyebrow">Featured campaigns</span>
            <h2 className="title">Urgent needs you can support today</h2>
          </div>
          <Link to="/campaigns" className="link-arrow">All campaigns</Link>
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
          <article className="cause" data-cause="Environment" data-reveal="" data-delay="1">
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
      </div>
    </section>
  );
}
