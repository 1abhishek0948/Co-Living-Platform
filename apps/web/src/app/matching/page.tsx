import { ListingCard } from "../../components/listing-card";
import { getMatches } from "../../lib/api";

const breakdownEntries = [
  { key: "budget", label: "Budget fit" },
  { key: "timing", label: "Move-in timing" },
  { key: "location", label: "Area preference" },
  { key: "lifestyle", label: "Lifestyle fit" },
  { key: "household", label: "Current household" }
] as const;

export default async function MatchingPage() {
  const data = await getMatches();
  const topMatch = data.matches[0];

  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">Compatibility Engine</p>
          <h2>Explainable roommate and listing matching</h2>
        </div>
        <p>
          The current scorer is deterministic and auditable. It can later feed an ML re-ranker
          once outcomes data is available.
        </p>
      </div>

      <div className="score-grid">
        <article className="detail-card">
          <h3>Seeker intent</h3>
          <div className="breakdown-row">
            <span>Target city</span>
            <strong>{data.intent.city}</strong>
          </div>
          <div className="breakdown-row">
            <span>Areas</span>
            <strong>{data.intent.preferredAreas.join(", ")}</strong>
          </div>
          <div className="breakdown-row">
            <span>Budget</span>
            <strong>
              {data.intent.budget.currency} {data.intent.budget.min.toLocaleString()} -{" "}
              {data.intent.budget.max.toLocaleString()}
            </strong>
          </div>
          <div className="breakdown-row">
            <span>Move-in window</span>
            <strong>
              {data.intent.moveInWindowStart} to {data.intent.moveInWindowEnd}
            </strong>
          </div>
        </article>

        <article className="detail-card">
          <h3>Top-match breakdown</h3>
          {topMatch ? (
            <>
              {breakdownEntries.map((entry) => {
                const value = topMatch.compatibility.breakdown[entry.key];

                return (
                  <div className="breakdown-row" key={entry.key}>
                    <span>{entry.label}</span>
                    <div className="progress-track">
                      <div
                        className="progress-bar"
                        style={{ width: `${Math.round(value * 100)}%` }}
                      />
                    </div>
                    <strong>{Math.round(value * 100)}%</strong>
                  </div>
                );
              })}
              <p className="muted">Confidence {Math.round(topMatch.compatibility.confidence * 100)}%</p>
            </>
          ) : (
            <p className="muted">No matches available.</p>
          )}
        </article>
      </div>

      <div className="section-head">
        <div>
          <p className="eyebrow">Ranked listings</p>
          <h2>Compatibility-first recommendations</h2>
        </div>
      </div>

      <div className="listing-grid">
        {data.matches.map(({ listing, compatibility }) => (
          <ListingCard key={listing.id} listing={listing} compatibility={compatibility} />
        ))}
      </div>
    </section>
  );
}
