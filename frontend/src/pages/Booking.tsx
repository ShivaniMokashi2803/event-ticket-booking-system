
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

interface Event {
  _id: string;
  name: string;
  venue: string;
  category: string;
  date: string;
  price: number;
  seatsAvailable: number;
}

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState<Event | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get("/events");
        const eventList = response.data.events || response.data;
        const selectedEvent = eventList.find(
          (item: Event) => item._id === id
        );

        if (!selectedEvent) {
          setError("Event not found.");
          return;
        }

        setEvent(selectedEvent);
      } catch (err: any) {
        setError(err.response?.data?.message || "Unable to load event.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleBooking = async () => {
    if (!event || quantity < 1 || quantity > event.seatsAvailable) {
      setError("Please select a valid ticket quantity.");
      return;
    }

    try {
      setError("");

      await api.post("/bookings", {
        eventId: event._id,
        quantity,
      });

      alert("Tickets booked successfully!");
      navigate("/my-bookings");
    } catch (err: any) {
      setError(err.response?.data?.message || "Booking failed.");
    }
  };

  if (loading) return <p>Loading event...</p>;
  if (error && !event) return <p className="error-message">{error}</p>;
  if (!event) return <p>Event not found.</p>;

  const totalPrice = event.price * quantity;

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Book Tickets</h1>

        <h2>{event.name}</h2>
        <p><strong>Venue:</strong> {event.venue}</p>
        <p><strong>Category:</strong> {event.category}</p>
        <p>
          <strong>Date:</strong>{" "}
          {new Date(event.date).toLocaleString()}
        </p>
        <p><strong>Ticket Price:</strong> ₹{event.price}</p>
        <p><strong>Available Seats:</strong> {event.seatsAvailable}</p>

        <label htmlFor="quantity">Number of Tickets</label>
        <input
          id="quantity"
          type="number"
          min="1"
          max={event.seatsAvailable}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />

        <h3>Total Price: ₹{totalPrice}</h3>

        {error && <p className="error-message">{error}</p>}

        <button
          onClick={handleBooking}
          disabled={
            event.seatsAvailable < 1 ||
            quantity < 1 ||
            quantity > event.seatsAvailable ||
            new Date(event.date) <= new Date()
          }
        >
          Confirm Booking
        </button>

        <button
          onClick={() => navigate("/events")}
          style={{ background: "#6b7280" }}
        >
          Back to Events
        </button>
      </div>
    </div>
  );
}

export default Booking;
