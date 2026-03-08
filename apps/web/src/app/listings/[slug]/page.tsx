import { notFound } from "next/navigation";

import { getListing } from "../../../lib/api";

const money = (currency: string, value: number) => `${currency} ${value.toLocaleString()}`;

export default async function ListingDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = await getListing(slug);

  if (!listing) {
    notFound();
  }

  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">{listing.area}</p>
          <h2>{listing.title}</h2>
        </div>
        <p>{listing.description}</p>
      </div>

      <div className="detail-grid">
        <article className="detail-card">
          <h3>Rental overview</h3>
          <div className="breakdown-list">
            <span className="chip">{listing.listingType}</span>
            <span className="chip">{listing.vacantSlots} slot(s) available</span>
            <span className="chip">Quiet hours {listing.houseRules.quietHours}</span>
          </div>

          <div className="breakdown-row">
            <span>Monthly rent</span>
            <strong>{money(listing.currency, listing.monthlyRent)}</strong>
          </div>
          <div className="breakdown-row">
            <span>Deposit</span>
            <strong>{money(listing.currency, listing.deposit)}</strong>
          </div>
          <div className="breakdown-row">
            <span>Available from</span>
            <strong>{listing.availableFrom}</strong>
          </div>
          <div className="breakdown-row">
            <span>Stay window</span>
            <strong>
              {listing.minStayMonths} - {listing.maxStayMonths ?? "Flexible"} months
            </strong>
          </div>
        </article>

        <article className="detail-card">
          <h3>Trust and access rules</h3>
          <div className="breakdown-row">
            <span>Owner</span>
            <strong>{listing.ownerName}</strong>
          </div>
          <div className="breakdown-row">
            <span>Owner verification</span>
            <strong>{listing.ownerVerificationLevel}</strong>
          </div>
          <div className="breakdown-row">
            <span>Required applicant verification</span>
            <strong>{listing.requiredVerificationLevel}</strong>
          </div>
          <div className="breakdown-row">
            <span>Smoking</span>
            <strong>{listing.houseRules.smokingAllowed ? "Allowed" : "Not allowed"}</strong>
          </div>
          <div className="breakdown-row">
            <span>Pets</span>
            <strong>{listing.houseRules.petsAllowed ? "Allowed" : "Not allowed"}</strong>
          </div>
        </article>
      </div>

      <div className="section-head">
        <div>
          <p className="eyebrow">Amenities and household</p>
          <h2>What makes this listing operationally stable</h2>
        </div>
      </div>

      <div className="detail-grid">
        <article className="detail-card">
          <h3>Amenities</h3>
          <div className="chip-row">
            {listing.amenities.map((amenity) => (
              <span key={amenity.key} className="chip">
                {amenity.label}
              </span>
            ))}
          </div>
        </article>

        <article className="detail-card">
          <h3>Current occupants</h3>
          {listing.currentOccupants.length ? (
            listing.currentOccupants.map((occupant) => (
              <div key={occupant.id} className="breakdown-row">
                <span>{occupant.name}</span>
                <strong>{occupant.occupation}</strong>
              </div>
            ))
          ) : (
            <p className="muted">No current occupants. Matching defaults to a lighter confidence score.</p>
          )}
        </article>
      </div>
    </section>
  );
}
