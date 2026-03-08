import Link from "next/link";

import { ListingCard } from "../components/listing-card";
import { getListings, getMatches } from "../lib/api";

export default async function HomePage() {
  const [listings, matchData] = await Promise.all([getListings(), getMatches()]);

  return (
    <>
      <section className="hero">
        <div className="hero-card">
          <p className="eyebrow">Managed Co-Living Infrastructure</p>
          <h2>Shared homes that feel intentional, safe, and compatible.</h2>
          <p className="hero-copy">
            This scaffold covers verified profiles, explainable roommate matching, listing
            operations, and payments. It is designed as the first production slice of a
            marketplace that can grow from a modular monolith into distributed services.
          </p>

          <div className="cta-row">
            <Link href="/discover" className="button">
              Explore listings
            </Link>
            <Link href="/matching" className="button-secondary">
              Inspect matching engine
            </Link>
          </div>
        </div>

        <div className="hero-side">
          <div className="panel spotlight-card">
            <p className="eyebrow">Trust Stack</p>
            <h3>Verified profiles first</h3>
            <p>
              Identity checks, owner payout onboarding, and risk-scored verification flows are
              isolated behind provider interfaces so Persona, Entrust/Onfido, and Stripe Connect
              can be swapped without touching the domain model.
            </p>
            <div className="mini-metric">
              <span>KYC threshold</span>
              <strong>BASIC to KYC_VERIFIED</strong>
            </div>
            <div className="mini-metric">
              <span>Payments</span>
              <strong>Deposits + owner onboarding</strong>
            </div>
          </div>

          <div className="panel">
            <p className="eyebrow">Sample seeker</p>
            <h3>{matchData.seeker.fullName}</h3>
            <p>{matchData.seeker.bio}</p>
            <div className="pill-row">
              <span className="tag">{matchData.seeker.occupation}</span>
              <span className="tag">{matchData.seeker.verification.level}</span>
              <span className="tag">{matchData.intent.budget.currency} {matchData.intent.budget.max.toLocaleString()} max</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">Operating Model</p>
            <h2>Three pillars, one platform</h2>
          </div>
          <p>
            Discovery drives SEO and conversion, matching improves acceptance quality, and trust
            plus owner tooling reduce fraud and operational drag.
          </p>
        </div>

        <div className="stat-grid">
          <article className="metric-card">
            <strong>{listings.length}</strong>
            <span>Listings in the starter catalog</span>
            <p>Modeled across owner, unit, listing, and occupant snapshots for durable auditability.</p>
          </article>
          <article className="metric-card">
            <strong>{matchData.matches[0]?.compatibility.score ?? 0}%</strong>
            <span>Top compatibility score</span>
            <p>Scored on budget, timing, location, lifestyle, and existing household behavior.</p>
          </article>
          <article className="metric-card">
            <strong>2 providers</strong>
            <span>KYC abstraction ready</span>
            <p>Persona and Entrust/Onfido wrappers are in place, with webhook normalization.</p>
          </article>
        </div>
      </section>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">Discovery</p>
            <h2>Listings ready for SEO and matching</h2>
          </div>
          <Link href="/discover" className="text-link">
            Browse all listings
          </Link>
        </div>

        <div className="listing-grid">
          {listings.slice(0, 2).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <p className="footer-note">
        Start with the API in `/apps/api`, the UI in `/apps/web`, and the shared contracts and
        matching engine in `/packages/shared`.
      </p>
    </>
  );
}
