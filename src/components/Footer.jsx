import { Link } from 'react-router-dom';
import site from '../config/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <p className="site-footer__name">Food, shelter and <em>dignity</em> for everyone.</p>
          <a className="btn btn--accent" href="https://wa.me/">Chat on WhatsApp</a>
        </div>
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h3>{site.name}</h3>
            <p>Food, shelter and dignity for people who have no one else to turn to.</p>
            <div className="social">
              <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></svg></a>
              <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.5" /><path d="M16.8 7.2h.01" /></svg></a>
              <a href="https://x.com/" aria-label="X" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4l14 16" /><path d="M19 4L5 20" /></svg></a>
              <a href="https://www.youtube.com/" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="M10.5 9.5l4 2.5-4 2.5z" /></svg></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2.5" /><path d="M8 11v5" /><path d="M8 8h.01" /><path d="M12 16v-3a2 2 0 0 1 4 0v3" /><path d="M12 11v5" /></svg></a>
            </div>
          </div>
          <div className="site-footer__col">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/campaigns">Campaigns</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/documents">Documents</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="site-footer__col">
            <h3>Information</h3>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms and Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
            <Link to="/documents">{"80G & Tax Benefit"}</Link>
            <Link to="/membership">Membership</Link>
          </div>
          <div className="site-footer__col">
            <h3>Get in touch</h3>
            <span>{site.address}</span>
            <span>{site.phone}</span>
            <span>{site.email}</span>
            <span>Reg. No. {site.registrationNo} · 80G {site.eightyG}</span>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Secure giving · Verified causes · Transparent impact</span>
        </div>
      </div>
    </footer>
  );
}
