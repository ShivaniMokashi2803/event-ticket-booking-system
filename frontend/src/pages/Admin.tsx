
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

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

const initialForm = {
  eventCode: "",
  name: "",
  venue: "",
  category: "",
  date: "",
  price: "",
  seatsAvailable: "",
};

function Admin() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      const response = await api.get("/events");
      setEvents(response.data.events || response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to load events.");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      ...formData,
      price: Number(formData.price),
      seatsAvailable: Number(formData.seatsAvailable),
      date: new Date(formData.date).toISOString(),
    };

    try {
      if (editingId) {
        await api.put(`/events/${editingId}`, payload);
        alert("Event updated successfully!");
      } else {
        await api.post("/events", payload);
        alert("Event created successfully!");
      }

      setFormData(initialForm);
      setEditingId(null);
      await fetchEvents();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to save event.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (event: Event) => {
    setEditingId(event._id);
    setFormData({
      eventCode: event.eventCode,
      name: event.name,
      venue: event.venue,
      category: event.category,
      date: new Date(event.date).toISOString().slice(0, 16),
      price: String(event.price),
      seatsAvailable: String(event.seatsAvailable),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await api.delete(`/events/${id}`);
      alert("Event deleted successfully!");
      await fetchEvents();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to delete event.");
    }
  };

  const handleAddSeats = async (id: string) => {
    const seats = window.prompt("Enter the number of additional seats:");

    if (seats === null) return;

    const quantity = Number(seats);

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Enter a valid whole number of seats.");
      return;
    }

    try {
      await api.post(`/events/${id}/seats`, { seats: quantity });
      alert("Seats added successfully!");
      await fetchEvents();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to add seats.");
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>EventHub Admin</h1>
        <button onClick={() => navigate("/events")}>User Dashboard</button>
      </header>

      <section className="dashboard-content">
        <h2>{editingId ? "Update Event" : "Create New Event"}</h2>

        {error && <p className="error-message">{error}</p>}

        <form className="search-form" onSubmit={handleSubmit}>
          <input name="eventCode" placeholder="Event Code" value={formData.eventCode} onChange={handleChange} required />
          <input name="name" placeholder="Event Name" value={formData.name} onChange={handleChange} required />
          <input name="venue" placeholder="Venue" value={formData.venue} onChange={handleChange} required />
          <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
          <input name="date" type="datetime-local" value={formData.date} onChange={handleChange} required />
          <input name="price" type="number" min="0" placeholder="Ticket Price" value={formData.price} onChange={handleChange} required />
          <input name="seatsAvailable" type="number" min="0" placeholder="Available Seats" value={formData.seatsAvailable} onChange={handleChange} required />

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : editingId ? "Update Event" : "Create Event"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData(initialForm);
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>

        <h2 style={{ marginTop: "35px" }}>Manage Events</h2>

        <div className="event-grid">
          {events.map((event) => (
            <div className="event-card" key={event._id}>
              <h3>{event.name}</h3>
              <p>Code: {event.eventCode}</p>
              <p>Venue: {event.venue}</p>
              <p>Category: {event.category}</p>
              <p>Date: {new Date(event.date).toLocaleString()}</p>
              <p>Price: ₹{event.price}</p>
              <p>Available Seats: {event.seatsAvailable}</p>

              <button onClick={() => handleEdit(event)}>Edit</button>
              <button onClick={() => handleAddSeats(event._id)}>Add Seats</button>
              <button
                style={{ background: "#dc2626" }}
                onClick={() => handleDelete(event._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Admin;
