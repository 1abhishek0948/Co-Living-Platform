import { ListingCard } from "../../components/listing-card";
import { getListings } from "../../lib/api";

export default async function DiscoverPage() {
  const listings = await getListings();

  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">Discovery Feed</p>
          <h2>Live listings built for search and conversion</h2>
        </div>
        <p>
          The page is structured to work with ISR or cached route segments later, while matching
          and verification remain server-side.
        </p>
      </div>

      <div className="listing-grid">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}
