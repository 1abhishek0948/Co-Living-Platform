import { getListings } from "../../lib/api";

export default async function OwnersPage() {
  const listings = await getListings();

  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">Owner Operations</p>
          <h2>Listing management, trust controls, and payouts</h2>
        </div>
        <p>
          The API already includes onboarding and deposit-intent endpoints. The next iteration is
          an owner command center for inventory, applications, and payouts.
        </p>
      </div>

      <div className="owner-grid">
        <article className="detail-card">
          <h3>Core owner modules</h3>
          <div className="owner-row">
            <span>Inventory hierarchy</span>
            <strong>Property → Unit → Listing</strong>
          </div>
          <div className="owner-row">
            <span>Verification boundary</span>
            <strong>KYC + payout onboarding</strong>
          </div>
          <div className="owner-row">
            <span>Operational telemetry</span>
            <strong>Applications, chat, ledger</strong>
          </div>
        </article>

        <article className="detail-card">
          <h3>Starter portfolio</h3>
          {listings.map((listing) => (
            <div key={listing.id} className="owner-row">
              <span>{listing.title}</span>
              <strong>
                {listing.currency} {listing.monthlyRent.toLocaleString()}
              </strong>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
