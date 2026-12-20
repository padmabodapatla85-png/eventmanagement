import { FaCheckCircle } from "react-icons/fa";
import "./About.css";
export default function About() {
  return (
    <section className="about-section container">
      <div className="about-images"><img className="about-main" src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80" alt="Event setup"/><img className="about-small" src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=500&q=80" alt="Team celebration"/><div className="experience-badge"><strong>12+</strong><span>Years of Experience</span></div></div>
      <div className="about-copy"><span className="section-kicker">ABOUT EVENTIFY</span><h2>We Turn Ideas Into Remarkable Experiences</h2><p>Eventify brings creativity, precision and personal care to every celebration. Our experienced team manages the complete journey—from the first idea to the final applause.</p><ul><li><FaCheckCircle /> End-to-end event planning</li><li><FaCheckCircle /> Creative concepts and premium execution</li><li><FaCheckCircle /> Trusted vendor network</li></ul></div>
    </section>
  );
}
