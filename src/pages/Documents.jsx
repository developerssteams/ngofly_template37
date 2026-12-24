import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function Documents() {
  usePageTitle(`Documents | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/open-class.jpg" alt="" style={{ objectPosition: 'center 60%' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">Documents and transparency</span>
            <h1>Everything about us, open for you to check</h1>
            <p>Our registrations, tax certificates and yearly reports are all published here.</p>
          </div>
          <div className="banner__badge"><b>80G</b>and 12A</div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Documents</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="doc-intro" data-reveal="">
            <div className="sec-head">
              <span className="eyebrow">Legal documents</span>
              <h2 className="title">Our registrations and certificates</h2>
            </div>
            <div className="stack">
              <p className="muted">Every certificate is available to view and download, so you can verify us before you give.</p>
              <div className="row" style={{ gap: '8px' }}>
                <span className="tagline tagline--ink">Registered</span>
                <span className="tagline tagline--ink">12A</span>
                <span className="tagline tagline--ink">80G</span>
                <span className="tagline tagline--ink">Audited</span>
              </div>
            </div>
          </div>
          <div className="docs">
            <div className="docs__head label"><span>No.</span><span>Document</span><span>Number</span><span>File</span></div>
            <div className="doc" data-reveal="">
              <span className="doc__no">01</span>
              <div>
                <h3 className="title title--sm">Registration certificate</h3>
                <p className="muted small">Trust / Society / Section 8</p>
              </div>
              <strong>{site.registrationNo}</strong>
              <div className="doc__actions">
                <a className="btn btn--primary btn--sm btn--plain" href="#" target="_blank" rel="noopener noreferrer">View</a>
                <a className="btn btn--line btn--sm btn--plain" href="#" download="">Download</a>
              </div>
            </div>
            <div className="doc" data-reveal="">
              <span className="doc__no">02</span>
              <div>
                <h3 className="title title--sm">12A certificate</h3>
                <p className="muted small">Income tax exemption</p>
              </div>
              <strong>[12A NUMBER]</strong>
              <div className="doc__actions">
                <a className="btn btn--primary btn--sm btn--plain" href="#" target="_blank" rel="noopener noreferrer">View</a>
                <a className="btn btn--line btn--sm btn--plain" href="#" download="">Download</a>
              </div>
            </div>
            <div className="doc" data-reveal="">
              <span className="doc__no">03</span>
              <div>
                <h3 className="title title--sm">80G certificate</h3>
                <p className="muted small">Tax benefit for donors</p>
              </div>
              <strong>{site.eightyG}</strong>
              <div className="doc__actions">
                <a className="btn btn--primary btn--sm btn--plain" href="#" target="_blank" rel="noopener noreferrer">View</a>
                <a className="btn btn--line btn--sm btn--plain" href="#" download="">Download</a>
              </div>
            </div>
            <div className="doc" data-reveal="">
              <span className="doc__no">04</span>
              <div>
                <h3 className="title title--sm">PAN card</h3>
                <p className="muted small">Organisation PAN</p>
              </div>
              <strong>[PAN NUMBER]</strong>
              <div className="doc__actions">
                <a className="btn btn--primary btn--sm btn--plain" href="#" target="_blank" rel="noopener noreferrer">View</a>
                <a className="btn btn--line btn--sm btn--plain" href="#" download="">Download</a>
              </div>
            </div>
            <div className="doc" data-reveal="">
              <span className="doc__no">05</span>
              <div>
                <h3 className="title title--sm">NGO Darpan ID</h3>
                <p className="muted small">NITI Aayog registration</p>
              </div>
              <strong>[DARPAN ID]</strong>
              <div className="doc__actions">
                <a className="btn btn--primary btn--sm btn--plain" href="#" target="_blank" rel="noopener noreferrer">View</a>
                <a className="btn btn--line btn--sm btn--plain" href="#" download="">Download</a>
              </div>
            </div>
            <div className="doc" data-reveal="">
              <span className="doc__no">06</span>
              <div>
                <h3 className="title title--sm">CSR-1 registration</h3>
                <p className="muted small">Eligible for CSR funding</p>
              </div>
              <strong>[CSR NUMBER]</strong>
              <div className="doc__actions">
                <a className="btn btn--primary btn--sm btn--plain" href="#" target="_blank" rel="noopener noreferrer">View</a>
                <a className="btn btn--line btn--sm btn--plain" href="#" download="">Download</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--sand">
        <div className="container">
          <div className="sec-head" data-reveal="">
            <span className="eyebrow">Reports</span>
            <h2 className="title">Annual reports and audited accounts</h2>
            <p className="sec-head__text">We publish our reports every year so donors can see how funds were used.</p>
          </div>
          <div className="reports">
            <div className="report" data-reveal="" data-delay="0">
              <span className="report__year">FY [YEAR]</span>
              <a className="link-arrow" href="#">Annual report (PDF)</a>
              <a className="link-arrow" href="#">Audited accounts (PDF)</a>
            </div>
            <div className="report" data-reveal="" data-delay="1">
              <span className="report__year">FY [YEAR]</span>
              <a className="link-arrow" href="#">Annual report (PDF)</a>
              <a className="link-arrow" href="#">Audited accounts (PDF)</a>
            </div>
            <div className="report" data-reveal="" data-delay="2">
              <span className="report__year">FY [YEAR]</span>
              <a className="link-arrow" href="#">Annual report (PDF)</a>
              <a className="link-arrow" href="#">Audited accounts (PDF)</a>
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
