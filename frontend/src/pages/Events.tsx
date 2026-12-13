
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

interface Event {
  _id: string;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  date: string;
  price: number;
  seatsAvailable: number;
}

function Events() {
  const navigate = useNavigate();

  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const params: Record<string, string> = {};

      if (search.trim()) params.name = search.trim();
      if (category) params.category = category;
      if (minPrice !== "") params.minPrice = minPrice;
      if (maxPrice !== "") params.maxPrice = maxPrice;

      const response = await api.get("/events/search", { params });
      setEvents(response.data.events || response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEvents();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>EventHub</h1>
        <nav>
          <button onClick={() => navigate("/my-bookings")}>
            My Bookings
          </button>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </header>

      <section className="dashboard-content">
        <h2>Discover Events</h2>
        <p>Find and book tickets for your favourite events.</p>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            placeholder="Search event by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            placeholder="Minimum price"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Maximum price"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <button type="submit">Search</button>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("");
              setMinPrice("");
              setMaxPrice("");
              setTimeout(fetchEvents, 0);
            }}
          >
            Clear
          </button>
        </form>

        {loading && <p>Loading events...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && !error && events.length === 0 && (
          <p>No upcoming events found.</p>
        )}

        <div className="event-grid">
          {events.map((event) => (
            <div className="event-card" key={event._id}>
              <h3>{event.name}</h3>
              <p><strong>Code:</strong> {event.eventCode}</p>
              <p><strong>Venue:</strong> {event.venue}</p>
              <p><strong>Category:</strong> {event.category}</p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(event.date).toLocaleString()}
              </p>
              <p><strong>Price:</strong> ₹{event.price}</p>
              <p>
                <strong>Available Seats:</strong> {event.seatsAvailable}
              </p>

              <button
                disabled={
                  event.seatsAvailable === 0 ||
                  new Date(event.date) <= new Date()
                }
                onClick={() => navigate(`/book/${event._id}`)}
              >
                {event.seatsAvailable === 0
                  ? "Sold Out"
                  : new Date(event.date) <= new Date()
                    ? "Event Started"
                    : "Book Tickets"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Events;
