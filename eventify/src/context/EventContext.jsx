import { createContext, useContext, useEffect, useState } from "react";
import { initialEvents } from "../data/events";

const EventContext = createContext();

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => JSON.parse(localStorage.getItem("eventify_events")) || initialEvents);
  const [bookings, setBookings] = useState(() => JSON.parse(localStorage.getItem("eventify_bookings")) || []);

  useEffect(() => {
    localStorage.setItem("eventify_events", JSON.stringify(events));
  }, [events]);
  useEffect(() => {
    localStorage.setItem("eventify_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const addEvent = (event) => setEvents((items) => [...items, { ...event, id: Date.now(), seats: Number(event.seats), price: Number(event.price) }]);
  const updateEvent = (event) => setEvents((items) => items.map((item) => item.id === event.id ? { ...event, seats: Number(event.seats), price: Number(event.price) } : item));
  const deleteEvent = (id) => setEvents((items) => items.filter((item) => item.id !== id));

  const addBooking = (booking) => {
    const record = { ...booking, id: `EVT-${Date.now().toString().slice(-8)}`, bookingDate: new Date().toISOString(), status: "Confirmed" };
    setBookings((items) => [record, ...items]);
    setEvents((items) => items.map((item) => item.id === Number(record.eventId) ? { ...item, seats: Math.max(0, item.seats - Number(record.tickets)) } : item));
    return record;
  };

  const cancelBooking = (id) => setBookings((items) => items.map((item) => item.id === id ? { ...item, status: "Cancelled" } : item));

  return <EventContext.Provider value={{ events, bookings, addEvent, updateEvent, deleteEvent, addBooking, cancelBooking }}>{children}</EventContext.Provider>;
}

export const useEvents = () => useContext(EventContext);
