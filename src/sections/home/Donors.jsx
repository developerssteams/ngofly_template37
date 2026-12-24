export default function Donors() {
  return (
    <section className="sec" id="donors">
      <div className="container donors">
        <div className="donors__side" data-reveal="left">
          <div className="sec-head">
            <span className="eyebrow">Our donors</span>
            <h2 className="title">People who made it possible</h2>
            <p className="sec-head__text">Latest donations across all campaigns.</p>
          </div>
          <div className="donors__totals">
            <div><b>[00]+</b><span className="label">Total donors</span></div>
            <div><b>₹[00]</b><span className="label">Raised so far</span></div>
          </div>
        </div>
        <div className="donor-list" data-reveal="right">
          <div className="donor">
            <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Food and learning for children in need</span></div>
            <span className="donor__amount">₹[AMOUNT]</span>
          </div>
          <div className="donor">
            <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Open-air classes for children who cannot reach a school</span></div>
            <span className="donor__amount">₹[AMOUNT]</span>
          </div>
          <div className="donor">
            <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Books and school kits for girls</span></div>
            <span className="donor__amount">₹[AMOUNT]</span>
          </div>
          <div className="donor">
            <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Plant a tree with every child in our community</span></div>
            <span className="donor__amount">₹[AMOUNT]</span>
          </div>
          <div className="donor">
            <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Savings groups that help women stand on their own</span></div>
            <span className="donor__amount">₹[AMOUNT]</span>
          </div>
          <div className="donor">
            <div className="donor__info"><b>[Donor name]</b><span data-donor-note="">Join hands for our community relief fund</span></div>
            <span className="donor__amount">₹[AMOUNT]</span>
          </div>
        </div>
      </div>
    </section>
  );
}
