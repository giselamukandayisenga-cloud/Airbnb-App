import { Link } from "react-router-dom";

import type { Listing } from "../types/listing";
import FavoriteButton from "./FavoriteButton";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="card">
      <FavoriteButton />

      <Link to={`/listings/${listing.id}`} className="card-link">
        <div className="card-media">
          <img src={listing.image} alt={listing.title} />
          <div className="media-gradient" aria-hidden="true" />
        </div>

        <div className="card-content">
          <h3 className="card-title" title={listing.title}>
            {listing.title}
          </h3>

          <div className="card-meta">
            <span className="card-location" title={listing.location}>
              {listing.location}
            </span>
            <span className="card-dot" aria-hidden="true" />
            <span className="card-price-pill">${listing.price} night</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
