import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { initSite } from '../lib/behaviours';

/**
 * The frame around every page: header, the page itself, footer.
 * It also starts the page behaviours (slider, scroll animations, filters...) after each page change.
 */
export default function Layout() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  // New page: start at the top, or at the #section the link points to
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search, hash]);

  // Slider, reveal animations, tabs, filters, gift basket... (see src/lib/behaviours.js)
  useEffect(() => initSite(), [pathname, search]);

  // A few plain <a href="/..."> links have their address changed by script; keep them inside the app
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest ? event.target.closest('a[href^="/"]') : null;
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      if (/\.[a-z0-9]+$/i.test(link.pathname)) return; // a file such as a PDF, not a page
      event.preventDefault();
      navigate(link.getAttribute('href'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  return (
    <>
      <Header />
      <main key={pathname + search}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
