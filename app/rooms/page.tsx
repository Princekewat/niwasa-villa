import { rooms } from "@/lib/site-data";
import BookingForm from "@/components/BookingForm";

export default function RoomsPage() {
  return (
    <>
      <section className="page-banner rooms-banner">
        <div>
          <p>COMFORT & LUXURY</p>
          <h1>Our Rooms</h1>
          <span>Home / Rooms</span>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>ACCOMMODATION</p>
          <h2>Choose Your Perfect Stay</h2>
        </div>

        <div className="room-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.name}>
              <img src={room.image} alt={room.name} />

              <div className="card-content">
                <h3>{room.name}</h3>
                <p>{room.description}</p>

                <a href="#booking" className="book-btn">
                  Book Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section booking-section" id="booking">
        <div className="section-title booking-intro">
          <p>RESERVE YOUR STAY</p>
          <h2>Plan Your Stay at Niwasa Villa</h2>
          <p>
            Share a few details about your visit, and our team will be in touch
            to help arrange a stay that suits you.
          </p>
        </div>

        <BookingForm />
      </section>
    </>
  );
}