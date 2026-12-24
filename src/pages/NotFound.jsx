import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function NotFound() {
  usePageTitle(`Page not found | ${site.name}`);

  return (
    <section className="container lost">
      <span className="lost__no" aria-hidden="true">404</span>
      <h1 className="title">This page could not be found</h1>
      <p className="muted">The link may be old or the page may have moved.</p>
      <Link to="/" className="btn btn--primary">Back to home</Link>
    </section>
  );
}
