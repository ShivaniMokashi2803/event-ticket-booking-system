
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface Booking {
  _id: string;
  eventName: string;
  eventVenue: string;
  eventDate: string;
  quantity: number;
  ticketPrice: number;
  totalPrice: number;
  status: "confirmed" | "cancelled";
}

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/bookings/my-bookings");
      setBookings(response.data.bookings || []);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Unable to load your bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      await api.patch(`/bookings/${bookingId}/cancel`);

      alert("Booking cancelled successfully!");
      fetchBookings();
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Unable to cancel booking."
      );
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>EventHub</h1>
        <nav>
          <button onClick={() => navigate("/events")}>
            Browse Events
          </button>
        </nav>
      </header>

      <section className="dashboard-content">
        <h2>My Bookings</h2>
        <p>View and manage your event ticket bookings.</p>

        {loading && <p>Loading your bookings...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && bookings.length === 0 && !error && (
          <div className="event-card">
            <h3>No bookings yet</h3>
            <p>You haven't booked any event tickets.</p>
            <button onClick={() => navigate("/events")}>
              Explore Events
            </button>
          </div>
        )}

        <div className="event-grid">
          {!loading &&
            bookings.map((booking) => {
              const eventStarted =
                new Date(booking.eventDate) <= new Date();

              return (
                <div className="event-card" key={booking._id}>
                  <h3>{booking.eventName}</h3>

                  <p>
                    <strong>Venue:</strong> {booking.eventVenue}
                  </p>

                  <p>
                    <strong>Event Date:</strong>{" "}
                    {new Date(booking.eventDate).toLocaleString()}
                  </p>

                  <p>
                    <strong>Tickets:</strong> {booking.quantity}
                  </p>

                  <p>
                    <strong>Price per Ticket:</strong> ₹
                    {booking.ticketPrice}
                  </p>

                  <p>
                    <strong>Total Price:</strong> ₹
                    {booking.totalPrice}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      style={{
                        color:
                          booking.status === "confirmed"
                            ? "green"
                            : "red",
                      }}
                    >
                      {booking.status.toUpperCase()}
                    </span>
                  </p>

                  {booking.status === "confirmed" && !eventStarted && (
                    <button
                      style={{ background: "#dc2626" }}
                      onClick={() => handleCancel(booking._id)}
                    >
                      Cancel Booking
                    </button>
                  )}

                  {booking.status === "confirmed" && eventStarted && (
                    <p>Cancellation is no longer available.</p>
                  )}
                </div>
              );
            })}
        </div>

        <button
          style={{ marginTop: "25px" }}
          onClick={() => navigate("/events")}
        >
          Back to Events
        </button>
      </section>
    </div>
  );
}

export default MyBookings;
