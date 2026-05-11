import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <img
        src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.1.0"
        alt="Modern home with a pool"
        className="hero-image"
      />

      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-text">
        <span className="eyebrow hero-eyebrow">Rwanda stays</span>
        <h1>Find Your Perfect Stay</h1>
        <p>
          Discover beautiful homes, useful services, and simple booking for your
          next trip.
        </p>

        <div className="hero-actions">
          <Link to="/listings" className="primary-btn">
            Explore listings
          </Link>
          <Link to="/services" className="secondary-btn">
            View services
          </Link>
        </div>
      </div>
    </section>
  );
}
