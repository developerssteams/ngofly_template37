import { Link, Navigate } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';
import { useAuth } from '../context/AuthContext';
import { useFormHandler } from '../lib/forms';

export default function Dashboard() {
  usePageTitle(`My Account | ${site.name}`);
  const onSubmit = useFormHandler();
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <section className="dash" data-tabs-scope="">
      <div className="container">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
          <span className="crumbs__sep" aria-hidden="true" />
          <span aria-current="page" className="crumbs__current">My account</span>
        </nav>
        <div className="dash__grid">
          <aside className="dash__side">
            <span className="dash__avatar" aria-hidden="true">{user.initial}</span>
            <span className="eyebrow">Donor account</span>
            <h1 className="dash__name">Namaste, {user.name}</h1>
            <p className="dash__contact">{user.contact}</p>
            <div className="dash__nav">
              <button type="button" className="is-active" aria-pressed="true" data-tab="overview">Overview</button>
              <button type="button" aria-pressed="false" data-tab="donations">Donations</button>
              <button type="button" aria-pressed="false" data-tab="campaigns">Campaigns</button>
              <button type="button" aria-pressed="false" data-tab="plan">Monthly plan</button>
              <button type="button" aria-pressed="false" data-tab="profile">Profile</button>
            </div>
            <div className="row" style={{ gap: '8px' }}>
              <Link to="/campaigns" className="btn btn--accent btn--sm">Donate again</Link>
              <form onSubmit={onSubmit} data-logout="">
                <button type="submit" className="btn btn--line-light btn--sm btn--plain">Log out</button>
              </form>
            </div>
          </aside>
          <div className="dash__main">
            <div className="stack" style={{ gap: '40px' }} data-tab-panel="overview">
              <div className="dash-stats">
                <div><span className="label">Total donated</span><b>₹5,100</b></div>
                <div><span className="label">Campaigns</span><b>2</b></div>
                <div><span className="label">80G receipts</span><b>4</b></div>
              </div>
              <div data-pay-filter="">
                <div className="panel__head" style={{ marginBottom: '16px' }}>
                  <div>
                    <h2 className="title title--md">Your donations</h2>
                    <p className="muted small" data-pay-count="">4 donations shown</p>
                  </div>
                  <div className="row" style={{ gap: '8px' }}>
                    <button type="button" className="pill is-active" aria-pressed="true" data-pay-button="all">All</button>
                    <button type="button" className="pill" aria-pressed="false" data-pay-button="Monthly">Monthly</button>
                    <button type="button" className="pill" aria-pressed="false" data-pay-button="One-time">One-time</button>
                  </div>
                </div>
                <div className="pay-list">
                  <div className="pay" data-pay-type="Monthly">
                    <span className="tagline pay__type">Monthly</span>
                    <div className="pay__info">
                      <strong>Food and learning for children in need</strong>
                      <div className="muted small">[DATE] · [TXN ID]</div>
                    </div>
                    <a href="#" className="underline small">80G receipt</a>
                    <span className="pay__amount">₹1,000</span>
                  </div>
                  <div className="pay" data-pay-type="One-time">
                    <span className="tagline tagline--line pay__type">One-time</span>
                    <div className="pay__info">
                      <strong>Books and school kits for girls</strong>
                      <div className="muted small">[DATE] · [TXN ID]</div>
                    </div>
                    <a href="#" className="underline small">80G receipt</a>
                    <span className="pay__amount">₹2,500</span>
                  </div>
                  <div className="pay" data-pay-type="Monthly">
                    <span className="tagline pay__type">Monthly</span>
                    <div className="pay__info">
                      <strong>Food and learning for children in need</strong>
                      <div className="muted small">[DATE] · [TXN ID]</div>
                    </div>
                    <a href="#" className="underline small">80G receipt</a>
                    <span className="pay__amount">₹1,000</span>
                  </div>
                  <div className="pay" data-pay-type="One-time">
                    <span className="tagline tagline--line pay__type">One-time</span>
                    <div className="pay__info">
                      <strong>Food and learning for children in need</strong>
                      <div className="muted small">[DATE] · [TXN ID]</div>
                    </div>
                    <a href="#" className="underline small">80G receipt</a>
                    <span className="pay__amount">₹600</span>
                  </div>
                </div>
                <p className="empty" data-pay-empty="" hidden>No donations found for this selection.</p>
              </div>
              <div className="dash-two">
                <div className="plan-card">
                  <span className="eyebrow">Your monthly plan</span>
                  <div className="plan-card__amount">₹1,000<small>{' '}/ month</small></div>
                  <p className="small"><strong>Sustainer plan</strong> · next payment on [DATE]</p>
                  <div className="row" style={{ gap: '8px', marginTop: 'auto' }}>
                    <Link to="/#monthly" className="btn btn--dark btn--sm btn--plain">Change plan</Link>
                    <button type="button" className="btn btn--line btn--sm btn--plain">Pause</button>
                  </div>
                </div>
                <div className="panel">
                  <h2 className="title title--sm">Campaigns you support</h2>
                  <div>
                    <Link to="/campaigns/food-and-learning-for-children" className="mini">
                      <img src="/assets/images/grain-hands.jpg" alt="Food and learning for children in need" style={{ objectPosition: 'center' }} loading="lazy" />
                      <span><strong>Food and learning for children in need</strong><small>View campaign →</small></span>
                    </Link>
                    <Link to="/campaigns/books-and-school-kits-for-girls" className="mini">
                      <img src="/assets/images/schoolgirls.jpg" alt="Books and school kits for girls" style={{ objectPosition: 'center 30%' }} loading="lazy" />
                      <span><strong>Books and school kits for girls</strong><small>View campaign →</small></span>
                    </Link>
                  </div>
                  <Link to="/contact" className="underline small" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>Need help with a donation?</Link>
                </div>
              </div>
            </div>
            <div className="stack" data-tab-panel="donations" hidden>
              <h2 className="title title--md">All donations</h2>
              <div className="pay-list">
                <div className="pay" data-pay-type="Monthly">
                  <span className="tagline pay__type">Monthly</span>
                  <div className="pay__info">
                    <strong>Food and learning for children in need</strong>
                    <div className="muted small">[DATE] · [TXN ID]</div>
                  </div>
                  <a href="#" className="underline small">80G receipt</a>
                  <span className="pay__amount">₹1,000</span>
                </div>
                <div className="pay" data-pay-type="One-time">
                  <span className="tagline tagline--line pay__type">One-time</span>
                  <div className="pay__info">
                    <strong>Books and school kits for girls</strong>
                    <div className="muted small">[DATE] · [TXN ID]</div>
                  </div>
                  <a href="#" className="underline small">80G receipt</a>
                  <span className="pay__amount">₹2,500</span>
                </div>
                <div className="pay" data-pay-type="Monthly">
                  <span className="tagline pay__type">Monthly</span>
                  <div className="pay__info">
                    <strong>Food and learning for children in need</strong>
                    <div className="muted small">[DATE] · [TXN ID]</div>
                  </div>
                  <a href="#" className="underline small">80G receipt</a>
                  <span className="pay__amount">₹1,000</span>
                </div>
                <div className="pay" data-pay-type="One-time">
                  <span className="tagline tagline--line pay__type">One-time</span>
                  <div className="pay__info">
                    <strong>Food and learning for children in need</strong>
                    <div className="muted small">[DATE] · [TXN ID]</div>
                  </div>
                  <a href="#" className="underline small">80G receipt</a>
                  <span className="pay__amount">₹600</span>
                </div>
              </div>
            </div>
            <div className="cause-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }} data-tab-panel="campaigns" hidden>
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
              <article className="cause" data-cause="Children" data-reveal="" data-delay="0">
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
            </div>
            <div style={{ maxWidth: '460px' }} data-tab-panel="plan" hidden>
              <div className="plan-card">
                <span className="eyebrow">Your monthly plan</span>
                <div className="plan-card__amount">₹1,000<small>{' '}/ month</small></div>
                <p className="small"><strong>Sustainer plan</strong> · next payment on [DATE]</p>
                <div className="row" style={{ gap: '8px', marginTop: 'auto' }}>
                  <Link to="/#monthly" className="btn btn--dark btn--sm btn--plain">Change plan</Link>
                  <button type="button" className="btn btn--line btn--sm btn--plain">Pause</button>
                </div>
              </div>
            </div>
            <form onSubmit={onSubmit} className="panel" style={{ gap: '24px' }} data-tab-panel="profile" hidden data-form="profile">
              <h2 className="title title--md">Profile details</h2>
              <div className="row" style={{ gap: '22px 32px', alignItems: 'flex-start' }}>
                <div className="field">
                  <label htmlFor="p-name">Full name</label>
                  <input id="p-name" name="name" className="input" type="text" defaultValue={user.name} />
                </div>
                <div className="field">
                  <label htmlFor="p-email">Email</label>
                  <input id="p-email" name="email" className="input" type="email" defaultValue={user.contact} />
                </div>
              </div>
              <div className="row" style={{ gap: '22px 32px', alignItems: 'flex-start' }}>
                <div className="field">
                  <label htmlFor="p-phone">Mobile number</label>
                  <input id="p-phone" name="phone" className="input" type="tel" defaultValue="" />
                </div>
                <div className="field">
                  <label htmlFor="p-pan">PAN (for 80G receipt)</label>
                  <input id="p-pan" name="pan" className="input" type="text" />
                </div>
              </div>
              <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>Save changes</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
