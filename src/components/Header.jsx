import { Link, NavLink } from 'react-router-dom';
import site from '../config/site';
import { useAuth } from '../context/AuthContext';

const navClass = ({ isActive }) => (isActive ? 'is-active' : undefined);

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__in">
          <span><b>80G tax benefit</b> on every donation · Reg. No. {site.registrationNo}</span>
          <span className="topbar__links"><span>{site.phone}</span><span>{site.email}</span></span>
        </div>
      </div>
      <div className="container site-header__in">
        <Link to="/" className="brand">
          <span className="brand__mark" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" /></svg></span>
          <span>{site.name}</span>
        </Link>
        <nav className="menu" aria-label="Main">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About Us</NavLink>
          <NavLink to="/campaigns" className={navClass}>Campaigns</NavLink>
          <NavLink to="/gallery" className={navClass}>Gallery</NavLink>
          <NavLink to="/documents" className={navClass}>Documents</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>
        <div className="site-header__actions">
          {user ? (
            <Link to="/dashboard" className="login-link"><span className="login-link__dot" aria-hidden="true">{user.initial}</span> {user.name}</Link>
          ) : (
            <Link to="/login" className="login-link">Login</Link>
          )}
          <Link to="/campaigns" className="btn btn--accent btn--sm">Donate</Link>
        </div>
      </div>
    </header>
  );
}
