import Link from "next/link";

import type { CompatibilityResult, ListingSummary } from "@coliving/shared";

import { ScoreBadge } from "./score-badge";

interface ListingCardProps {
  listing: ListingSummary;
  compatibility?: CompatibilityResult;
}

export const ListingCard = ({ listing, compatibility }: ListingCardProps) => (
  <article className="listing-card">
    <div className="listing-card-top">
      <div>
        <p className="eyebrow">{listing.area}</p>
        <h3>{listing.title}</h3>
      </div>
      {compatibility ? <ScoreBadge score={compatibility.score} /> : null}
    </div>

    <p className="listing-description">{listing.description}</p>

    <div className="listing-metadata">
      <span>{listing.listingType}</span>
      <span>{listing.vacantSlots} slot(s) open</span>
      <span>Min {listing.minStayMonths} months</span>
    </div>

    <div className="listing-price-row">
      <div>
        <strong>
          {listing.currency} {listing.monthlyRent.toLocaleString()}
        </strong>
        <span> / month</span>
      </div>
      <span className="verification-pill">{listing.requiredVerificationLevel}</span>
    </div>

    <div className="chip-row">
      {listing.amenities.slice(0, 3).map((amenity) => (
        <span className="chip" key={amenity.key}>
          {amenity.label}
        </span>
      ))}
    </div>

    <div className="listing-footer">
      <span>Owner: {listing.ownerName}</span>
      <Link href={`/listings/${listing.slug}`} className="text-link">
        View details
      </Link>
    </div>
  </article>
);
