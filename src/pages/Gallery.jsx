import { Link } from 'react-router-dom';
import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';

export default function Gallery() {
  usePageTitle(`Gallery | ${site.name}`);

  return (
    <>
      <section className="banner">
        <div className="banner__bg" aria-hidden="true">
          <img className="banner__photo" src="/assets/images/schoolgirls.jpg" alt="" style={{ objectPosition: 'center 30%' }} />
          <span className="banner__shade" />
        </div>
        <div className="container banner__in">
          <div className="banner__text">
            <span className="eyebrow">Gallery</span>
            <h1>Moments from the field</h1>
            <p>Photos from our classes, distribution drives and community programmes.</p>
          </div>
          <div className="banner__badge"><b>10</b>photos</div>
        </div>
        <div className="banner__crumbs">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>Home</Link>
            <span className="crumbs__sep" aria-hidden="true" />
            <span aria-current="page" className="crumbs__current">Gallery</span>
          </nav>
        </div>
      </section>
      <section className="sec">
        <div className="container" data-gallery="">
          <div className="filter-bar">
            <div className="row">
              <button type="button" className="pill is-active" aria-pressed="true" data-gallery-button="all">All photos</button>
              <button type="button" className="pill" aria-pressed="false" data-gallery-button="Education">Education</button>
              <button type="button" className="pill" aria-pressed="false" data-gallery-button="Food">Food</button>
              <button type="button" className="pill" aria-pressed="false" data-gallery-button="Environment">Environment</button>
              <button type="button" className="pill" aria-pressed="false" data-gallery-button="Community">Community</button>
            </div>
            <p className="label" data-gallery-count="">10 photos</p>
          </div>
          <div className="gal">
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Education" data-src="/assets/images/schoolgirls.jpg" data-title="Girls with their new textbooks">
              <img src="/assets/images/schoolgirls.jpg" alt="Girls with their new textbooks" loading="lazy" />
              <span className="gal__cap"><small>Education</small>Girls with their new textbooks</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Food" data-src="/assets/images/grain-hands.jpg" data-title="Ration distribution day">
              <img src="/assets/images/grain-hands.jpg" alt="Ration distribution day" loading="lazy" />
              <span className="gal__cap"><small>Food</small>Ration distribution day</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Environment" data-src="/assets/images/tree-plantation.jpg" data-title="Children planting saplings">
              <img src="/assets/images/tree-plantation.jpg" alt="Children planting saplings" loading="lazy" />
              <span className="gal__cap"><small>Environment</small>Children planting saplings</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Education" data-src="/assets/images/outdoor-class.jpg" data-title="Open-air classroom">
              <img src="/assets/images/outdoor-class.jpg" alt="Open-air classroom" loading="lazy" />
              <span className="gal__cap"><small>Education</small>Open-air classroom</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Community" data-src="/assets/images/women-group.jpg" data-title="Women’s self-help group meeting">
              <img src="/assets/images/women-group.jpg" alt="Women’s self-help group meeting" loading="lazy" />
              <span className="gal__cap"><small>Community</small>Women’s self-help group meeting</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Education" data-src="/assets/images/girls-reading.jpg" data-title="Reading together after class">
              <img src="/assets/images/girls-reading.jpg" alt="Reading together after class" loading="lazy" />
              <span className="gal__cap"><small>Education</small>Reading together after class</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Education" data-src="/assets/images/open-class.jpg" data-title="Community learning centre">
              <img src="/assets/images/open-class.jpg" alt="Community learning centre" loading="lazy" />
              <span className="gal__cap"><small>Education</small>Community learning centre</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Community" data-src="/assets/images/volunteer-reading.jpg" data-title="Volunteer story-time with children">
              <img src="/assets/images/volunteer-reading.jpg" alt="Volunteer story-time with children" loading="lazy" />
              <span className="gal__cap"><small>Community</small>Volunteer story-time with children</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Environment" data-src="/assets/images/sapling-hands.jpg" data-title="A sapling ready for planting">
              <img src="/assets/images/sapling-hands.jpg" alt="A sapling ready for planting" loading="lazy" />
              <span className="gal__cap"><small>Environment</small>A sapling ready for planting</span>
            </button>
            <button type="button" className="gal__item" data-reveal="zoom" data-gallery-item="" data-category="Community" data-src="/assets/images/unity-globe.jpg" data-title="Many hands, one community">
              <img src="/assets/images/unity-globe.jpg" alt="Many hands, one community" loading="lazy" />
              <span className="gal__cap"><small>Community</small>Many hands, one community</span>
            </button>
          </div>
        </div>
      </section>
      <dialog className="lightbox" data-lightbox="" aria-label="Photo viewer">
        <button type="button" className="lightbox__close" data-lightbox-close="" aria-label="Close">×</button>
        <button type="button" className="lightbox__nav lightbox__nav--prev" data-lightbox-prev="" aria-label="Previous photo"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></button>
        <figure>
          <img src="" alt="" data-lightbox-image="" />
          <figcaption data-lightbox-title="" />
        </figure>
        <button type="button" className="lightbox__nav" data-lightbox-next="" aria-label="Next photo"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg></button>
      </dialog>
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
