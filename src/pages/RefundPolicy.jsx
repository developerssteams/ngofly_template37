import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function RefundPolicy() {
  usePageTitle(`Refund Policy | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/outdoor-class.jpg" alt="" style={{ objectPosition: 'center' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">Refunds and cancellations</span>
            <h1>Refund Policy</h1>
            <p>When and how a donation can be refunded or a monthly plan cancelled.</p>
          </div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Refund Policy</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container policy">
          <nav className="policy__nav" aria-label="Policies">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
            <Link to="/refund-policy" className="is-active">Refund Policy</Link>
          </nav>
          <article className="policy__body">
            <p className="notice" style={{ alignSelf: 'flex-start' }}>Last updated: [DATE]</p>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">01</span>
              <div>
                <h2 className="title title--sm">Donations are generally non-refundable</h2>
                <p>Donations made to {site.name} are put to use quickly, so as a rule they cannot be refunded.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">02</span>
              <div>
                <h2 className="title title--sm">When we will refund</h2>
                <p>If you were charged twice, entered a wrong amount by mistake, or a payment was made without your authorisation, write to us within [7] days of the transaction.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">03</span>
              <div>
                <h2 className="title title--sm">How to request a refund</h2>
                <p>Email {site.email} with your name, transaction ID, date, amount and the reason for the request.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">04</span>
              <div>
                <h2 className="title title--sm">Processing time</h2>
                <p>Approved refunds are sent to the original payment method within [7 to 10] working days. If an 80G receipt was already issued, it will be cancelled.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">05</span>
              <div>
                <h2 className="title title--sm">Monthly donations</h2>
                <p>You can pause or cancel a monthly plan any time from your account. Cancellation stops future payments; earlier payments are not refunded.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">06</span>
              <div>
                <h2 className="title title--sm">Failed payments</h2>
                <p>If money was deducted but the donation failed, your bank normally reverses it automatically within [5 to 7] working days. Contact us if it does not.</p>
              </div>
            </section>
            <p className="muted small" style={{ marginTop: '24px' }}>Have a question about this policy? Write to {site.email} or <Link to="/contact" className="underline">contact us</Link>.</p>
          </article>
        </div>
      </section>
    </>
  );
}
