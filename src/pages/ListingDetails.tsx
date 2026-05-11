import { Link, useParams } from "react-router-dom";

import { BookingForm } from "../components/BookingForm";
import { listings } from "../data/listings";

export default function ListingDetails() {
  const { listingId } = useParams();
  const listing = listings.find((item) => item.id === Number(listingId));

  if (!listing) {
    return (
      <section className="container detail-empty">
        <h2>Listing not found</h2>
        <Link to="/listings" className="back-link">
          Back to listings
        </Link>
      </section>
    );
  }

  return (
    <section className="container listing-detail page-section">
      <Link to="/listings" className="back-link">
        Back to listings
      </Link>

      <div className="detail-layout">
        <img className="detail-image" src={listing.image} alt={listing.title} />

        <div className="detail-content">
          <h2>{listing.title}</h2>
          <p className="detail-location">{listing.location}</p>
          <p className="detail-price">${listing.price} per night</p>
          <p className="detail-description">
            Enjoy a comfortable stay in {listing.location} with a beautiful
            space, easy access to local experiences, and everything you need for
            a relaxing trip.
          </p>

          <BookingForm />
        </div>
      </div>
    </section>
  );
}
