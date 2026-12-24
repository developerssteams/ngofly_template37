import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function PrivacyPolicy() {
  usePageTitle(`Privacy Policy | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/outdoor-class.jpg" alt="" style={{ objectPosition: 'center' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">Your data, protected</span>
            <h1>Privacy Policy</h1>
            <p>How we collect, use and protect the information you share with us.</p>
          </div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Privacy Policy</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container policy">
          <nav className="policy__nav" aria-label="Policies">
            <Link to="/privacy-policy" className="is-active">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </nav>
          <article className="policy__body">
            <p className="notice" style={{ alignSelf: 'flex-start' }}>Last updated: [DATE]</p>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">01</span>
              <div>
                <h2 className="title title--sm">Information we collect</h2>
                <p>When you donate, sign in or contact us, we collect your name, email, mobile number, address and PAN (only if you want an 80G receipt).</p>
                <p>We also collect basic technical data such as browser type and pages visited, to keep the website working well.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">02</span>
              <div>
                <h2 className="title title--sm">How we use your information</h2>
                <p>To process your donation, issue receipts and 80G certificates, send campaign updates and reply to your queries.</p>
                <p>We do not sell or rent your personal information to anyone.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">03</span>
              <div>
                <h2 className="title title--sm">Payment information</h2>
                <p>Payments are processed by our payment gateway partner. We do not store your card number, CVV, UPI PIN or net-banking password on our servers.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">04</span>
              <div>
                <h2 className="title title--sm">Sharing of information</h2>
                <p>We share information only with service providers who help us run the website and payments, and with government authorities where the law requires it.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">05</span>
              <div>
                <h2 className="title title--sm">Cookies</h2>
                <p>We use cookies to keep you signed in and to understand how visitors use the site. You can turn cookies off in your browser settings.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">06</span>
              <div>
                <h2 className="title title--sm">Your choices</h2>
                <p>You can ask us to correct or delete your details, or stop receiving updates, by writing to {site.email}.</p>
              </div>
            </section>
            <section data-reveal="">
              <span className="policy__no" aria-hidden="true">07</span>
              <div>
                <h2 className="title title--sm">Contact</h2>
                <p>{site.name}, {site.address}. Email: {site.email}. Phone: {site.phone}.</p>
              </div>
            </section>
            <p className="muted small" style={{ marginTop: '24px' }}>Have a question about this policy? Write to {site.email} or <Link to="/contact" className="underline">contact us</Link>.</p>
          </article>
        </div>
      </section>
    </>
  );
}
