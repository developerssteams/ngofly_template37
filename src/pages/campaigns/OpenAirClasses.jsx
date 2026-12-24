import { Link } from 'react-router-dom';
import usePageTitle from '../../lib/usePageTitle';
import site from '../../config/site';
import { useFormHandler } from '../../lib/forms';

export default function OpenAirClasses() {
  usePageTitle(`Open-air classes for children who cannot reach a school | ${site.name}`);
  const onSubmit = useFormHandler();

  return (
    <div data-campaign="" data-tabs-scope="">
      <section className="camp__top">
        <div className="container">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <Link to="/campaigns">Campaigns</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Open-air classes</span>
          </nav>
          <div className="camp__head">
            <div className="camp__photo" data-reveal="wipe"><img src="/assets/images/outdoor-class.jpg" alt="Open-air classes for children who cannot reach a school" /></div>
            <div className="camp__info" data-reveal="right">
              <div className="row" style={{ gap: '8px' }}>
                <span className="tagline">Urgent</span>
                <span className="tagline tagline--line">Verified campaign</span>
                <span className="tagline tagline--line">80G tax benefit</span>
              </div>
              <h1>Open-air classes for children who cannot reach a school</h1>
              <p className="muted small">By {site.name}</p>
              <div>
                <div className="fund__row"><span><b>₹[RAISED]</b> <span className="muted">raised of ₹[GOAL]</span></span><strong>35%</strong></div>
                <div className="meter"><span style={{ width: '35%' }} /></div>
              </div>
              <div className="fund__facts">
                <div><b>[00]</b><span>Donors</span></div>
                <div><b>[00]</b><span>Days left</span></div>
                <div><b>4</b><span>Kits to give</span></div>
              </div>
              <div className="row">
                <a className="btn btn--accent" href="#gift">Give now</a>
                <a className="btn btn--line-light btn--plain" href="https://wa.me/">Share on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container camp__body">
        <div className="camp__main">
          <div className="stack" style={{ gap: '28px' }}>
            <div className="tabs">
              <button type="button" className="is-active" aria-pressed="true" data-tab="kits">Give kits</button>
              <button type="button" aria-pressed="false" data-tab="story">Story</button>
              <button type="button" aria-pressed="false" data-tab="updates">Updates</button>
            </div>
            <div className="stack" style={{ gap: '22px' }} data-tab-panel="kits">
              <div>
                <h2 className="title title--md">Choose what you want to give</h2>
                <p className="muted">Add one or more kits. You can also add any amount in "Your gift".</p>
              </div>
              <div className="kit-list">
                <div className="kit" data-kit="" data-id="ration" data-name="Ration kit" data-price="600">
                  <div className="kit__photo">
                    <img src="/assets/images/grain-hands.jpg" alt="Ration kit" loading="lazy" />
                    <span className="kit__price">₹600</span>
                    <span className="kit__added" aria-hidden="true">✓</span>
                  </div>
                  <div className="kit__info">
                    <h3>Ration kit</h3>
                    <p>Wheat, rice and pulses for a family</p>
                    <div className="kit__meta">
                      <div className="meter"><span style={{ width: '6%' }} /></div>
                      <span>[00] of [TARGET] donated</span>
                    </div>
                  </div>
                  <button type="button" className="kit__add" data-kit-add="">Add to my gift +</button>
                  <div className="stepper" data-kit-stepper="" hidden>
                    <button type="button" aria-label="Remove one Ration kit" data-kit-minus="">−</button>
                    <span><span data-kit-qty="">0</span> added</span>
                    <button type="button" aria-label="Add one Ration kit" data-kit-plus="">+</button>
                  </div>
                </div>
                <div className="kit" data-kit="" data-id="school" data-name="School kit" data-price="450">
                  <div className="kit__photo">
                    <img src="/assets/images/schoolgirls.jpg" alt="School kit" loading="lazy" />
                    <span className="kit__price">₹450</span>
                    <span className="kit__added" aria-hidden="true">✓</span>
                  </div>
                  <div className="kit__info">
                    <h3>School kit</h3>
                    <p>Books, notebooks and stationery</p>
                    <div className="kit__meta">
                      <div className="meter"><span style={{ width: '6%' }} /></div>
                      <span>[00] of [TARGET] donated</span>
                    </div>
                  </div>
                  <button type="button" className="kit__add" data-kit-add="">Add to my gift +</button>
                  <div className="stepper" data-kit-stepper="" hidden>
                    <button type="button" aria-label="Remove one School kit" data-kit-minus="">−</button>
                    <span><span data-kit-qty="">0</span> added</span>
                    <button type="button" aria-label="Add one School kit" data-kit-plus="">+</button>
                  </div>
                </div>
                <div className="kit" data-kit="" data-id="sapling" data-name="Sapling" data-price="350">
                  <div className="kit__photo">
                    <img src="/assets/images/sapling-hands.jpg" alt="Sapling" loading="lazy" />
                    <span className="kit__price">₹350</span>
                    <span className="kit__added" aria-hidden="true">✓</span>
                  </div>
                  <div className="kit__info">
                    <h3>Sapling</h3>
                    <p>One sapling planted and cared for</p>
                    <div className="kit__meta">
                      <div className="meter"><span style={{ width: '6%' }} /></div>
                      <span>[00] of [TARGET] donated</span>
                    </div>
                  </div>
                  <button type="button" className="kit__add" data-kit-add="">Add to my gift +</button>
                  <div className="stepper" data-kit-stepper="" hidden>
                    <button type="button" aria-label="Remove one Sapling" data-kit-minus="">−</button>
                    <span><span data-kit-qty="">0</span> added</span>
                    <button type="button" aria-label="Add one Sapling" data-kit-plus="">+</button>
                  </div>
                </div>
                <div className="kit" data-kit="" data-id="class" data-name="Class sponsorship" data-price="900">
                  <div className="kit__photo">
                    <img src="/assets/images/open-class.jpg" alt="Class sponsorship" loading="lazy" />
                    <span className="kit__price">₹900</span>
                    <span className="kit__added" aria-hidden="true">✓</span>
                  </div>
                  <div className="kit__info">
                    <h3>Class sponsorship</h3>
                    <p>One child's classes for a month</p>
                    <div className="kit__meta">
                      <div className="meter"><span style={{ width: '6%' }} /></div>
                      <span>[00] of [TARGET] donated</span>
                    </div>
                  </div>
                  <button type="button" className="kit__add" data-kit-add="">Add to my gift +</button>
                  <div className="stepper" data-kit-stepper="" hidden>
                    <button type="button" aria-label="Remove one Class sponsorship" data-kit-minus="">−</button>
                    <span><span data-kit-qty="">0</span> added</span>
                    <button type="button" aria-label="Add one Class sponsorship" data-kit-plus="">+</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="story" data-tab-panel="story" hidden>
              <h2 className="title title--md">The story behind this campaign</h2>
              <p className="muted">[CAMPAIGN STORY: who needs help, what the situation on the ground is, and what this campaign will provide.]</p>
              <p className="muted">Many children in our community go to class hungry, or cannot go at all. With your support our volunteers provide ration to their families and run open classes with books and school kits.</p>
              <p className="story__pull">One contribution from you can keep a child fed and learning.</p>
              <div className="story__photos">
                <img src="/assets/images/volunteer-reading.jpg" alt="Photo from the field" loading="lazy" />
                <img src="/assets/images/girls-reading.jpg" alt="Photo from the field" loading="lazy" />
                <img src="/assets/images/open-class.jpg" alt="Photo from the field" loading="lazy" />
              </div>
            </div>
            <div className="story" data-tab-panel="updates" hidden>
              <h2 className="title title--md">Updates from the field</h2>
              <p className="muted">Photos and progress reports will appear here as the campaign moves forward.</p>
            </div>
          </div>
          <div data-donors="">
            <div className="row row--between" style={{ marginBottom: '18px' }}>
              <div>
                <h2 className="title title--md">Donors of this campaign</h2>
                <p className="muted small">5 people have supported this campaign</p>
              </div>
              <div className="seg">
                <button type="button" className="is-active" aria-pressed="true" data-donor-sort="recent">Recent</button>
                <button type="button" aria-pressed="false" data-donor-sort="top">Most generous</button>
              </div>
            </div>
            <div className="donor-list" data-donor-list="">
              <div className="donor" data-amount="500" data-order="0" data-note="Donated today">
                <div className="donor__info"><b>Anonymous donor</b><span data-donor-note="">Donated today</span></div>
                <span className="donor__amount">₹500</span>
              </div>
              <div className="donor" data-amount="2500" data-order="1" data-note="Donated yesterday">
                <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Donated yesterday</span></div>
                <span className="donor__amount">₹2,500</span>
              </div>
              <div className="donor" data-amount="1100" data-order="2" data-note="Donated 2 days ago">
                <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Donated 2 days ago</span></div>
                <span className="donor__amount">₹1,100</span>
              </div>
              <div className="donor" data-amount="251" data-order="3" data-note="Donated 3 days ago">
                <div className="donor__info"><b>Anonymous donor</b><span data-donor-note="">Donated 3 days ago</span></div>
                <span className="donor__amount">₹251</span>
              </div>
              <div className="donor" data-amount="5000" data-order="4" data-note="Donated last week">
                <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Donated last week</span></div>
                <span className="donor__amount">₹5,000</span>
              </div>
            </div>
            <a href="#gift" className="link-arrow" style={{ marginTop: '20px' }}>Add your name to this list</a>
          </div>
          <div className="stack">
            <h2 className="title title--md">Frequently asked questions</h2>
            <div className="faq faq--single">
              <details>
                <summary>Will I get an 80G tax receipt?</summary>
                <p>Yes. The receipt is emailed to you as soon as your donation is complete, and you can download it again from your account.</p>
              </details>
              <details>
                <summary>Which payment methods do you accept?</summary>
                <p>UPI, debit and credit cards, net banking and wallets through a secure payment gateway.</p>
              </details>
              <details>
                <summary>How do I know my donation was used?</summary>
                <p>Every campaign has an Updates tab where we post photos and reports from the field.</p>
              </details>
            </div>
          </div>
        </div>
        <aside id="gift" className="camp__gift">
          <div className="gift">
            <div className="gift__head">
              <h2 className="title title--sm">Your gift</h2>
              <span className="tagline" data-kit-count="">0 kits</span>
            </div>
            <div className="gift__body">
              <p className="muted small" data-basket-empty="" hidden>Nothing added yet. Add a kit or pick an amount below.</p>
              <div data-basket-lines="" />
              <div className="label">Add an amount</div>
              <div className="gift__chips">
                <button type="button" className="" aria-pressed="false" data-amount-chip="500">500</button>
                <button type="button" className="is-active" aria-pressed="true" data-amount-chip="1000">1,000</button>
                <button type="button" className="" aria-pressed="false" data-amount-chip="2500">2,500</button>
                <button type="button" className="" aria-pressed="false" data-amount-chip="5000">5,000</button>
              </div>
              <div className="gift__other">
                <label htmlFor="other-amount">Other amount ₹</label>
                <input id="other-amount" type="number" min="0" step="1" defaultValue="1000" data-amount-input="" />
              </div>
              <div className="gift__total"><span>Total</span><b data-total="">₹1,000</b></div>
              <button type="button" className="btn btn--accent btn--block" data-donate=""><span>Donate <span data-total="">₹1,000</span></span></button>
              <p className="muted" style={{ fontSize: '12.5px', textAlign: 'center' }}>UPI · Cards · Net Banking · Wallets · 80G receipt by email</p>
            </div>
          </div>
          <form onSubmit={onSubmit} className="checkout" data-checkout="" hidden>
            <input type="hidden" name="campaign" defaultValue="open-air-classes" />
            <input type="hidden" name="amount" defaultValue="1000" data-field-amount="" />
            <input type="hidden" name="items" defaultValue={"{}"} data-field-items="" />
            <h2 className="title title--sm">Complete your donation</h2>
            <div className="field">
              <label htmlFor="d-name">Full name</label>
              <input id="d-name" name="name" className="input" type="text" required />
            </div>
            <div className="field">
              <label htmlFor="d-email">Email (for 80G receipt)</label>
              <input id="d-email" name="email" className="input" type="email" required />
            </div>
            <div className="field">
              <label htmlFor="d-phone">Mobile number</label>
              <input id="d-phone" name="phone" className="input" type="tel" required />
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px', minHeight: '44px' }}>
              <input type="checkbox" name="anonymous" defaultValue="1" style={{ width: '18px', height: '18px', accentColor: 'var(--navy)' }} />
              Donate anonymously
            </label>
            <button type="submit" className="btn btn--dark btn--block"><span>Pay <span data-total="">₹1,000</span> securely</span></button>
          </form>
        </aside>
      </div>
    </div>
  );
}
