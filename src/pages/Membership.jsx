import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';
import { useFormHandler } from '../lib/forms';

export default function Membership() {
  usePageTitle(`Membership | ${site.name}`);
  const onSubmit = useFormHandler();

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/women-group.jpg" alt="" style={{ objectPosition: 'center' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">Membership</span>
            <h1>Become a member and walk with us</h1>
            <p>Pick a plan, fill in your details and get your membership certificate and ID card.</p>
          </div>
          <div className="banner__badge"><b>3</b>plans</div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Membership</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="sec-head" data-reveal="">
            <span className="eyebrow">Membership plans</span>
            <h2 className="title">Pick a plan and start your journey</h2>
            <p className="sec-head__text">Your membership helps us run our programmes through the year. Every plan comes with a certificate and a member ID card.</p>
          </div>
          <div className="mem-plans">
            <article className="mem-plan" data-reveal="">
              <h3 className="mem-plan__name">Supporter</h3>
              <div className="mem-plan__price">₹1,100</div>
              <div className="mem-plan__validity">Valid for: 1 year</div>
              <ul className="mem-plan__perks">
                <li>Membership certificate</li>
                <li>Member ID card</li>
                <li>Yearly impact report</li>
              </ul>
              <Link to="/membership?plan=supporter#join" className="btn btn--accent" data-mem-choose="supporter">Choose this plan</Link>
            </article>
            <article className="mem-plan is-featured" data-reveal="">
              <span className="mem-plan__flag">Most chosen</span>
              <h3 className="mem-plan__name">Patron</h3>
              <div className="mem-plan__price">₹5,100</div>
              <div className="mem-plan__validity">Valid for: 3 years</div>
              <ul className="mem-plan__perks">
                <li>Membership certificate</li>
                <li>Member ID card</li>
                <li>Invitation to our events</li>
                <li>Quarterly impact report</li>
              </ul>
              <Link to="/membership?plan=patron#join" className="btn btn--accent" data-mem-choose="patron">Choose this plan</Link>
            </article>
            <article className="mem-plan" data-reveal="">
              <h3 className="mem-plan__name">Lifetime member</h3>
              <div className="mem-plan__price">₹21,000</div>
              <div className="mem-plan__validity">Valid for: Lifetime</div>
              <ul className="mem-plan__perks">
                <li>Membership certificate</li>
                <li>Member ID card</li>
                <li>Invitation to our events</li>
                <li>A say in our yearly meeting</li>
              </ul>
              <Link to="/membership?plan=lifetime#join" className="btn btn--accent" data-mem-choose="lifetime">Choose this plan</Link>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="join">
        <div className="container mem-join">
          <div className="mem-join__side">
            <span className="eyebrow">Join us</span>
            <h2 className="title title--md">Fill in the form to become a member</h2>
            <ol className="mem-steps">
              <li><strong>Fill in your details</strong>Your name, address and photo are printed on the ID card.</li>
              <li><strong>Pay the plan amount</strong>Securely by UPI, card or net banking.</li>
              <li><strong>Get your certificate and ID card</strong>Sent to your email once the payment is confirmed.</li>
            </ol>
          </div>
          <form onSubmit={onSubmit} className="mem-form" data-mem-form="" data-form="membership">
            <h2 className="mem-form__title">Personal information</h2>
            <div className="mem-row">
              <div className="field">
                <label htmlFor="m-name">Full name</label>
                <input id="m-name" name="name" className="input" type="text" defaultValue="" required />
              </div>
              <div className="field">
                <label htmlFor="m-phone">Phone number</label>
                <input id="m-phone" name="phone" className="input" type="tel" defaultValue="" required />
              </div>
            </div>
            <div className="mem-row">
              <div className="field">
                <label htmlFor="m-email">Email address</label>
                <input id="m-email" name="email" className="input" type="email" defaultValue="" required />
              </div>
              <div className="field">
                <label htmlFor="m-gender">Gender</label>
                <select id="m-gender" name="gender" className="input" required>
                  <option value="">Select gender</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
            </div>
            <div className="mem-row">
              <div className="field">
                <label htmlFor="m-address">Full address (printed on your ID card)</label>
                <input id="m-address" name="address" className="input" type="text" defaultValue="" required />
              </div>
            </div>
            <div className="mem-row">
              <div className="field">
                <label htmlFor="m-photo">Your photo for the ID card (JPG or PNG, up to 2 MB)</label>
                <input id="m-photo" name="photo" className="input mem-file" type="file" accept="image/jpeg,image/png" required />
              </div>
            </div>
            <div className="mem-row mem-row--3">
              <div className="field">
                <label htmlFor="m-plan">Plan</label>
                <select id="m-plan" name="plan" className="input" required data-mem-plan="">
                  <option value="" data-amount="" data-validity="">Select plan</option>
                  <option value="supporter" data-amount="₹1,100" data-validity="1 year">Supporter</option>
                  <option value="patron" data-amount="₹5,100" data-validity="3 years">Patron</option>
                  <option value="lifetime" data-amount="₹21,000" data-validity="Lifetime">Lifetime member</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="m-amount">Plan amount</label>
                <input id="m-amount" className="input" type="text" defaultValue="" placeholder="Select a plan" readOnly data-mem-amount="" />
              </div>
              <div className="field">
                <label htmlFor="m-validity">Plan validity</label>
                <input id="m-validity" className="input" type="text" defaultValue="" placeholder="Select a plan" readOnly data-mem-validity="" />
              </div>
            </div>
            <div className="mem-form__foot">
              <button type="submit" className="btn btn--primary">Subscribe now</button>
              <p className="mem-form__note"><strong>Note:</strong> membership charges are non-refundable.</p>
            </div>
          </form>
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
