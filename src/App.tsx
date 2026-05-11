import { Routes, Route } from "react-router-dom";

import "./styles/main.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ListingDetails from "./pages/ListingDetails";
import { listings } from "./data/listings";
import { services } from "./data/services";
import ListingCard from "./components/ListingCard";
import ServiceCard from "./components/ServiceCard";

function Listings() {
  return (
    <section className="container page-section">
      <div className="section-heading">
        <span className="eyebrow">Handpicked homes</span>
        <h2>Popular Listings</h2>
        <p>
          Browse welcoming stays across Rwanda, from city apartments to quiet
          retreats.
        </p>
      </div>

      <div className="grid">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="container page-section">
      <div className="section-heading">
        <span className="eyebrow">Make it easier</span>
        <h2>Services</h2>
        <p>Add travel support, comfort, and local experiences to your stay.</p>
      </div>

      <div className="grid">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/listings" element={<Listings />} />

        <Route path="/listings/:listingId" element={<ListingDetails />} />

        <Route path="/services" element={<Services />} />
      </Routes>
    </>
  );
}
