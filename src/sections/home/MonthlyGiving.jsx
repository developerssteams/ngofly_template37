export default function MonthlyGiving() {
  return (
    <section className="sec sec--primary" id="monthly" data-monthly="">
      <div className="container giving">
        <div className="giving__copy" data-reveal="left">
          <span className="eyebrow">Monthly giving</span>
          <h2 className="title">Become a monthly hero for a child</h2>
          <p className="muted">A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any time.</p>
          <ul className="giving__points">
            <li>Cancel any time</li>
            <li>80G receipt every month</li>
            <li>Monthly impact update</li>
          </ul>
        </div>
        <div className="giving__panel" data-reveal="right">
          <button type="button" className="plan" aria-pressed="false" data-plan="" data-amount="500" data-label="₹500" data-impact="Helps provide ration support for one child this month.">
            <span><b>Supporter</b><small>Ration support for one child</small></span>
            <span className="plan__amount">₹500</span>
          </button>
          <button type="button" className="plan is-active" aria-pressed="true" data-plan="" data-amount="1000" data-label="₹1,000" data-impact="Helps provide ration and a school kit for one child this month.">
            <span><b>Sustainer</b><small>Ration and a school kit for one child</small></span>
            <span className="plan__amount">₹1,000</span>
          </button>
          <button type="button" className="plan" aria-pressed="false" data-plan="" data-amount="2500" data-label="₹2,500" data-impact="Helps cover food and classes for a small group of children this month.">
            <span><b>Champion</b><small>Food and classes for a small group</small></span>
            <span className="plan__amount">₹2,500</span>
          </button>
          <button type="button" className="plan" aria-pressed="false" data-plan="" data-amount="5000" data-label="₹5,000" data-impact="Helps run an open class with food and books for a whole month.">
            <span><b>Guardian</b><small>A full month of one open class</small></span>
            <span className="plan__amount">₹5,000</span>
          </button>
          <div className="giving__sum">
            <div className="giving__amount"><span data-plan-label="">₹1,000</span><small>{' '}/ month</small></div>
          </div>
          <p className="muted small" style={{ marginBottom: '20px' }} data-plan-impact="">Helps provide ration and a school kit for one child this month.</p>
          <a href="/campaigns?monthly=1000" data-plan-link="" data-base="/campaigns?monthly=" className="btn btn--primary btn--block"><span>Start giving <span data-plan-label="">₹1,000</span> a month</span></a>
        </div>
      </div>
    </section>
  );
}
