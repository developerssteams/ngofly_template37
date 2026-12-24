import { useFormHandler } from '../../lib/forms';

export default function Newsletter() {
  const onSubmit = useFormHandler();

  return (
    <section className="news">
      <div className="container news__in" data-reveal="">
        <div>
          <h2 className="title title--md">Stay connected</h2>
          <p>Get impact stories and new campaigns in your inbox.</p>
        </div>
        <form onSubmit={onSubmit} data-form="newsletter">
          <label htmlFor="newsletter-email" style={{ position: 'absolute', left: '-9999px' }}>Email address</label>
          <input id="newsletter-email" className="input" type="email" name="email" placeholder="Your email address" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
