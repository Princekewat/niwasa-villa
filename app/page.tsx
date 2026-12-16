import Link from "next/link";
import { rooms, services } from "@/lib/site-data";
import HomeHero from "@/components/HomeHero";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="section">
        <div className="section-title">
          <p>OUR ACCOMMODATION</p>
          <h2>Discover Our Rooms</h2>
        </div>

        <div className="room-grid">
          {rooms.slice(0, 3).map((room) => (
            <div className="room-card" key={room.name}>
              <img src={room.image} alt={room.name} />

              <div className="card-content">
                <h3>{room.name}</h3>
                <p>{room.description}</p>

                <Link href="/rooms#booking">
                  Book Now →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section services-section">
        <div className="section-title">
          <p>WHAT WE OFFER</p>
          <h2>Our Services</h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service}>
              <span>✦</span>
              <h3>{service}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Your Perfect Stay Awaits</h2>
        <p>Relax, enjoy and create unforgettable memories.</p>
        <Link href="/rooms#booking" className="book-btn">
          Reserve Your Room →
        </Link>
      </section>
    </>
  );
}