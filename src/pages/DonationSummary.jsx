import { Link, Navigate, useLocation } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';
import { formatINR } from '../lib/format';

export default function DonationSummary() {
  usePageTitle(`Review your donation | ${site.name}`);
  const gift = useLocation().state;
  if (!gift) return <Navigate to="/campaigns" replace />;

  return (
    <section className="sec sec--tight">
      <div className="container">
        <div className="gift review">
          <div className="gift__head">
            <h1 className="title title--sm">Donation summary</h1>
            <span className="tagline">80G</span>
          </div>
          <div className="gift__body">
            <nav aria-label="Breadcrumb" className="crumbs">
              <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
              <span className="crumbs__sep" aria-hidden="true" />
              <Link to="/campaigns">Campaigns</Link>
              <span className="crumbs__sep" aria-hidden="true" />
              <span aria-current="page" className="crumbs__current">Donation summary</span>
            </nav>
            <h2 className="title title--md">{gift.title}</h2>
            <div>
              {gift.lines.map((line) => (
                <div key={line.label} className="gift__line"><span>{line.label}</span><strong>{formatINR(line.value)}</strong></div>
              ))}
            </div>
            <div className="gift__total"><span>Total</span><b>{formatINR(gift.total)}</b></div>
            <p className="muted">Donor: {gift.name} · {gift.email} · {gift.phone}{gift.anonymous ? ' · shown as Anonymous donor' : ''}</p>
            <p className="notice">The payment gateway is not connected yet, so no money has been taken. Connect it in src/lib/forms.js to continue from here.</p>
            <Link to={`/campaigns/${gift.slug}`} className="btn btn--line" style={{ alignSelf: 'flex-start' }}>Back to campaign</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
