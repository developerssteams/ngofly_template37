import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function TermsAndConditions() {
  usePageTitle(`Terms and Conditions | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/outdoor-class.jpg" alt="" style={{ objectPosition: 'center' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">The ground rules</span>
            <h1>Terms and Conditions</h1>
            <p>The terms that apply when you use this website and donate through it.</p>
          </div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Terms and Conditions</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container policy">
          <nav className="policy__nav" aria-label="Policies">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="is-active">Terms and Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </nav>
          <article className="policy__body">
            <p className="notice" style={{ alignSelf: 'flex-start' }}>Last updated: [DATE]</p>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">01</span>
              <div>
                <h2 className="title title--sm">Using this website</h2>
                <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">02</span>
              <div>
                <h2 className="title title--sm">Donations</h2>
                <p>All donations are voluntary. Funds are used for the campaign you choose; if a campaign is over-funded or closed, the balance may be used for a similar cause run by the foundation.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">03</span>
              <div>
                <h2 className="title title--sm">Tax receipts</h2>
                <p>80G receipts are issued in the name and PAN given at the time of donation. Please check your details before you pay.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">04</span>
              <div>
                <h2 className="title title--sm">Donor accounts</h2>
                <p>You are responsible for keeping access to your email or mobile number secure, since sign-in codes are sent there.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">05</span>
              <div>
                <h2 className="title title--sm">Content and photographs</h2>
                <p>All text, photographs and logos on this website belong to {site.name} or are used with permission, and may not be copied without written consent.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">06</span>
              <div>
                <h2 className="title title--sm">Limitation of liability</h2>
                <p>We work to keep the website accurate and available, but we are not liable for interruptions, errors or losses arising from its use.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">07</span>
              <div>
                <h2 className="title title--sm">Governing law</h2>
                <p>These terms are governed by the laws of India. Courts at [CITY] have exclusive jurisdiction.</p>
              </div>
            </section>
            <p className="muted small" style={{ marginTop: '24px' }}>Have a question about this policy? Write to {site.email} or <Link to="/contact" className="underline">contact us</Link>.</p>
          </article>
        </div>
      </section>
    </>
  );
}
