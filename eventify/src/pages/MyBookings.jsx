import { useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaTicketAlt, FaTimesCircle } from "react-icons/fa";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import "./MyBookings.css";
export default function MyBookings(){
 const {bookings,cancelBooking}=useEvents();const {user}=useAuth();const location=useLocation();
 const own= user ? bookings.filter(b=>b.email?.toLowerCase()===user.email?.toLowerCase()) : bookings;
 const cancel=(id)=>{cancelBooking(id);toast.success("Booking cancelled.");};
 return <><section className="page-banner bookings-banner"><div className="container"><span>YOUR RESERVATIONS</span><h1>My Bookings</h1><p>View and manage your Eventify bookings.</p></div></section><section className="section"><div className="container">{location.state?.booking&&<div className="booking-success"><FaTicketAlt/><div><strong>Booking Confirmed!</strong><span>Booking ID: {location.state.booking.id}</span></div></div>}<div className="booking-list">{own.map(b=><article className="booking-row" key={b.id}><div className="booking-icon"><FaTicketAlt/></div><div className="booking-info"><strong>{b.eventName}</strong><span>{b.name} · {b.tickets} ticket(s)</span><small>Booked on {new Date(b.bookingDate).toLocaleDateString("en-IN")}</small></div><div className="booking-price"><strong>₹{Number(b.totalPrice).toLocaleString("en-IN")}</strong><span className={b.status==="Cancelled"?"status cancelled":"status"}>{b.status}</span></div><div className="booking-id"><small>Booking ID</small><strong>{b.id}</strong></div>{b.status==="Confirmed"?<button className="cancel-button" onClick={()=>cancel(b.id)}><FaTimesCircle/> Cancel</button>:<span/>}</article>)}</div>{own.length===0&&<div className="empty-state"><h3>No bookings yet</h3><p>Explore upcoming events and reserve your spot.</p><Link className="btn btn-primary" to="/events">Browse Events</Link></div>}</div></section></>;
}
