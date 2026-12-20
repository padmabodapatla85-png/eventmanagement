import { FaFacebookF, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><h3 className="footer-brand">EVENTIFY</h3><p>Creating extraordinary celebrations and seamless events for every milestone.</p><div className="socials"><a href="#"><FaFacebookF /></a><a href="#"><FaInstagram /></a><a href="#"><FaLinkedinIn /></a></div></div>
        <div><h4>Quick Links</h4><Link to="/about">About Us</Link><Link to="/events">Browse Events</Link><Link to="/services">Our Services</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Popular Events</h4><Link to="/events">Weddings</Link><Link to="/events">Corporate</Link><Link to="/events">Concerts</Link><Link to="/events">Festivals</Link></div>
        <div><h4>Contact Us</h4><p><FaEnvelope /> hello@eventify.com</p><p><FaPhone /> +91 98765 43210</p><p><FaLocationDot /> 28 Creative Avenue, Mumbai</p></div>
      </div>
      <div className="footer-bottom container"><span>© 2026 Eventify. All rights reserved.</span><span>Privacy Policy · Terms of Service</span></div>
    </footer>
  );
}
