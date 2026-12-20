import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarCheck } from "react-icons/fa";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-kicker">YOUR MOMENTS. OUR MISSION.</span>
        <h1>Create Unforgettable <span>Moments</span> With Eventify</h1>
        <p>From dream weddings to powerful corporate experiences, we plan every detail and make every celebration extraordinary.</p>
        <div className="hero-actions"><Link className="btn btn-primary" to="/events">Explore Events <FaArrowRight /></Link><Link className="btn btn-glass" to="/booking"><FaCalendarCheck /> Book an Event</Link></div>
      </div>
    </section>
  );
}
