export default function HowItWorks() {
  return (
    <section className="sec sec--white" id="how">
      <div className="container">
        <div className="sec-head" data-reveal="">
          <span className="eyebrow">How to donate</span>
          <h2 className="title">Four simple steps to make a difference</h2>
        </div>
        <div className="steps">
          <div className="step" data-reveal="" data-delay="0">
            <span className="step__no" aria-hidden="true">01</span>
            <h3 className="title title--sm">Find your cause</h3>
            <p>Browse verified campaigns and pick the one closest to your heart.</p>
          </div>
          <div className="step" data-reveal="" data-delay="1">
            <span className="step__no" aria-hidden="true">02</span>
            <h3 className="title title--sm">Make your donation</h3>
            <p>Pay securely by UPI, card or net banking and get your 80G receipt.</p>
          </div>
          <div className="step" data-reveal="" data-delay="2">
            <span className="step__no" aria-hidden="true">03</span>
            <h3 className="title title--sm">We deliver the help</h3>
            <p>Our team takes your support to the people who need it on the ground.</p>
          </div>
          <div className="step" data-reveal="" data-delay="3">
            <span className="step__no" aria-hidden="true">04</span>
            <h3 className="title title--sm">See your impact</h3>
            <p>Receive photos and updates showing exactly what your donation did.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
