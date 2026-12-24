import { Link, Navigate } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';
import { useAuth } from '../context/AuthContext';
import { useFormHandler } from '../lib/forms';

export default function Login() {
  usePageTitle(`Donor Login | ${site.name}`);
  const onSubmit = useFormHandler();
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <section className="login">
      <div className="login__photo">
        <img src="/assets/images/schoolgirls.jpg" alt="" style={{ objectPosition: 'center 25%' }} />
        <div className="login__pitch">
          <span className="tagline">Secure one-time code login</span>
          <h2 className="title">Your giving, all in one place</h2>
          <ol className="benefits">
            <li>Track every donation and campaign you support</li>
            <li>Download your 80G receipts any time</li>
            <li>Manage your monthly giving plan</li>
          </ol>
        </div>
      </div>
      <div className="login__form">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
          <span className="crumbs__sep" aria-hidden="true" />
          <span aria-current="page" className="crumbs__current">Login</span>
        </nav>
        <span className="eyebrow">Donor login</span>
        <h1 className="title">Sign in to your account</h1>
        <p className="muted">No password needed. We send a one-time code to your email or mobile.</p>
        <div>
          <div className="login__steps" aria-hidden="true"><span className="is-active" /><span className="" /></div>
          <p className="label" style={{ marginTop: '10px' }}>Step 1 of 2 · Enter email or mobile</p>
        </div>
        <form onSubmit={onSubmit} className="stack" style={{ gap: '20px' }}>
          <input type="hidden" name="action" defaultValue="send" />
          <div className="field" style={{ flex: 'none' }}>
            <label htmlFor="login-contact">Email or mobile number</label>
            <input id="login-contact" name="contact" className="input" type="text" placeholder="name@email.com or 98XXXXXXXX" required />
          </div>
          <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>Send code</button>
        </form>
        <p className="muted small">New here? Your account is created automatically with your first donation. <Link to="/campaigns" className="underline">Donate now</Link></p>
      </div>
    </section>
  );
}
