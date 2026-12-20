import { Link, useParams } from "react-router-dom";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTicketAlt, FaCheckCircle, FaUserTie } from "react-icons/fa";
import { useEvents } from "../context/EventContext";
import "./EventDetails.css";
export default function EventDetails() {
  const {id}=useParams();const {events}=useEvents();const event=events.find(ev=>String(ev.id)==id);
  if(!event)return <div className="container empty-state section">Event not found.</div>;
  return <section className="section event-details"><div className="container"><div className="details-banner"><img src={event.image} alt={event.name}/><span>{event.category}</span></div><div className="details-layout"><div className="details-main"><h1>{event.name}</h1><p className="details-description">{event.description}</p><h3>Event Highlights</h3><div className="highlight-grid">{event.highlights?.map(item=><div key={item}><FaCheckCircle/><span>{item}</span></div>)}</div><h3>Organizer</h3><div className="organizer"><FaUserTie/><div><strong>{event.organizer}</strong><span>Verified Event Partner</span></div></div></div><aside className="details-ticket"><h3>Event Information</h3><div><FaCalendarAlt/><span><small>Date</small>{new Date(event.date).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</span></div><div><FaClock/><span><small>Time</small>{event.time}</span></div><div><FaMapMarkerAlt/><span><small>Venue</small>{event.venue}</span></div><div><FaTicketAlt/><span><small>Available Seats</small>{event.seats} seats</span></div><div className="details-price"><span>Ticket Price</span><strong>₹{event.price.toLocaleString("en-IN")}</strong></div><Link className="btn btn-primary full-btn" to={`/booking/${event.id}`}>Book Now</Link></aside></div></div></section>;
}
