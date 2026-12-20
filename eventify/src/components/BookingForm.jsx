import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import "./BookingForm.css";

export default function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, addBooking } = useEvents();
  const { user } = useAuth();
  const selected = events.find((item) => String(item.id) === id);
  const [form, setForm] = useState({ name:user?.name || "", email:user?.email || "", phone:"", eventId:selected?.id || "", eventDate:selected?.date || "", tickets:1, payment:"UPI" });
  useEffect(() => {
    if (selected) setForm((f) => ({ ...f, eventId:selected.id, eventDate:selected.date }));
  }, [selected]);
  const event = events.find((item) => String(item.id) === String(form.eventId));
  const total = event ? event.price * Number(form.tickets || 0) : 0;
  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !event) return toast.error("Please complete all required fields.");
    if (Number(form.tickets) < 1 || Number(form.tickets) > event.seats) return toast.error("Please enter a valid ticket quantity.");
    const record = addBooking({ ...form, eventName:event.name, ticketPrice:event.price, totalPrice:total });
    toast.success("Booking confirmed!");
    navigate("/my-bookings", { state: { booking:record } });
  };
  return <form className="booking-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Customer Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></label>
      <label>Email Address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></label>
      <label>Mobile Number<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required /></label>
      <label>Event Name<select value={form.eventId} onChange={e=>{const ev=events.find(x=>String(x.id)==e.target.value);setForm({...form,eventId:e.target.value,eventDate:ev?.date||""})}} required><option value="">Select an event</option>{events.map(ev=><option value={ev.id} key={ev.id}>{ev.name}</option>)}</select></label>
      <label>Event Date<input type="date" value={form.eventDate} onChange={e=>setForm({...form,eventDate:e.target.value})} required /></label>
      <label>Number of Tickets<input type="number" min="1" value={form.tickets} onChange={e=>setForm({...form,tickets:e.target.value})} required /></label>
      <label>Ticket Price<input value={event ? `₹${event.price.toLocaleString("en-IN")}` : "₹0"} readOnly /></label>
      <label>Payment Method<select value={form.payment} onChange={e=>setForm({...form,payment:e.target.value})}><option>UPI</option><option>Credit / Debit Card</option><option>Net Banking</option><option>Cash</option></select></label>
    </div>
    <div className="booking-total"><span>Total Amount</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
    <button className="btn btn-primary full-btn" type="submit">Confirm Booking</button>
  </form>;
}
