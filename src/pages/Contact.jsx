import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';
import { useFormHandler } from '../lib/forms';

export default function Contact() {
  usePageTitle(`Contact Us | ${site.name}`);
  const onSubmit = useFormHandler();

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/girls-reading.jpg" alt="" style={{ objectPosition: 'center 35%' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">Contact us</span>
            <h1>We would love to hear from you</h1>
            <p>Questions about a donation, volunteering or partnering with us? Send a message and our team will get back to you.</p>
          </div>
          <div className="banner__badge"><b>Hi</b>let us talk</div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Contact</span>
          </nav>
        </div>
      </section>
      <section className="sec sec--tight" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="info-strip" data-reveal="">
            <div>
              <span className="label">Office</span>
              <p>{site.address}</p>
            </div>
            <div>
              <span className="label">Phone</span>
              <p>{site.phone}</p>
            </div>
            <div>
              <span className="label">Email</span>
              <p>{site.email}</p>
            </div>
            <div>
              <span className="label">Office hours</span>
              <p>{site.officeHours}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="message" style={{ paddingTop: '24px' }}>
        <div className="container contact">
          <form onSubmit={onSubmit} data-reveal="left" data-form="contact">
            <div className="sec-head">
              <span className="eyebrow">Write to us</span>
              <h2 className="title">Send us a message</h2>
            </div>
            <div className="row" style={{ gap: '22px 32px', alignItems: 'flex-start' }}>
              <div className="field">
                <label htmlFor="c-name">Full name</label>
                <input id="c-name" name="name" className="input" type="text" defaultValue="" required />
              </div>
              <div className="field">
                <label htmlFor="c-phone">Mobile number</label>
                <input id="c-phone" name="phone" className="input" type="tel" defaultValue="" />
              </div>
            </div>
            <div className="row" style={{ gap: '22px 32px', alignItems: 'flex-start' }}>
              <div className="field">
                <label htmlFor="c-email">Email address</label>
                <input id="c-email" name="email" className="input" type="email" defaultValue="" required />
              </div>
              <div className="field">
                <label htmlFor="c-topic">I want to</label>
                <select defaultValue="Ask about a donation" id="c-topic" name="topic" className="input">
                  <option>Ask about a donation</option>
                  <option>Volunteer</option>
                  <option>Partner / CSR</option>
                  <option>Start a fundraiser</option>
                </select>
              </div>
            </div>
            <div className="field" style={{ flex: 'none' }}>
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" name="message" className="input" rows="4" required />
            </div>
            <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>Send message</button>
          </form>
          <div className="contact__side" data-reveal="right">
            <span className="eyebrow">Faster on WhatsApp</span>
            <h2 className="title title--md">Have a quick question about a donation?</h2>
            <p>Message us on WhatsApp with your name and the campaign you gave to.</p>
            <a className="btn btn--accent" href="https://wa.me/">Chat with us on WhatsApp</a>
          </div>
        </div>
      </section>
      <section className="map" data-reveal="wipe">
        <svg aria-hidden="true" viewBox="0 0 1200 380" preserveAspectRatio="xMidYMid slice"><rect width="1200" height="380" fill="#EFEFDC" /><path d="M0 270C200 220 380 300 620 250S1000 180 1200 220V380H0z" fill="#E2E3C6" /><rect x="90" y="40" width="210" height="110" fill="#CFD8AE" /><rect x="820" y="50" width="260" height="100" fill="#CFD8AE" /><g stroke="#fff" strokeLinecap="square" fill="none"><path d="M0 180H1200" strokeWidth="26" /><path d="M380 0V380" strokeWidth="22" /><path d="M760 0V380" strokeWidth="22" /><path d="M0 80L1200 140" strokeWidth="14" /><path d="M150 380L520 0" strokeWidth="12" /><path d="M980 380L1100 0" strokeWidth="12" /></g></svg>
        <div className="map__pin" aria-hidden="true" />
        <div className="map__card">
          <span className="eyebrow">Visit our office</span>
          <strong className="title title--sm">{site.name}</strong>
          <span className="muted">{site.address}</span>
          <a className="link-arrow" href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
      </section>
      <section className="sec sec--white">
        <div className="container">
          <div className="sec-head" data-reveal="">
            <span className="eyebrow">FAQs</span>
            <h2 className="title">Questions donors ask us</h2>
            <p className="sec-head__text">Did not find your answer? Send us a message above or chat with us on WhatsApp.</p>
          </div>
          <div data-reveal="">
            <div className="faq">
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
              <details>
                <summary>Can I donate every month?</summary>
                <p>Yes. Choose a monthly plan on the home page. You can change or cancel it any time from your account.</p>
              </details>
              <details>
                <summary>Can I donate items instead of money?</summary>
                <p>Yes. On a campaign page choose the kits you want to give and the total is calculated for you.</p>
              </details>
              <details>
                <summary>How can I volunteer?</summary>
                <p>Fill in the contact form and choose Volunteer. Our team will call you back.</p>
              </details>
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
