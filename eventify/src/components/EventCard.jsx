import { Link } from "react-router-dom";
import { FaCalendarAlt, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import "./EventCard.css";

export default function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-image"><img src={event.image} alt={event.name} /><span>{event.category}</span></div>
      <div className="event-card-body">
        <h3>{event.name}</h3>
        <div className="event-meta"><span><FaCalendarAlt /> {new Date(event.date).toLocaleDateString("en-IN", {day:"numeric",month:"short",year:"numeric"})}</span><span><FaClock /> {event.time}</span></div>
        <p className="event-location"><FaMapMarkerAlt /> {event.venue}</p>
        <div className="event-card-footer"><strong>₹{event.price.toLocaleString("en-IN")} <small>/ ticket</small></strong><span>{event.seats} seats</span></div>
        <div className="card-actions"><Link className="btn btn-outline" to={`/events/${event.id}`}>View Details</Link><Link className="btn btn-primary" to={`/booking/${event.id}`}>Book Now</Link></div>
      </div>
    </article>
  );
}
