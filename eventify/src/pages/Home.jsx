import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Hero from "../components/Hero";
import About from "../components/About";
import EventCard from "../components/EventCard";
import EventCategories from "../components/EventCategories";
import Testimonial from "../components/Testimonial";
import { useEvents } from "../context/EventContext";
import { FaAward, FaHeadset, FaShieldAlt, FaBolt } from "react-icons/fa";
import "./Home.css";

export default function Home() {
  const { events }=useEvents(); const [email,setEmail]=useState("");
  const subscribe=(e)=>{e.preventDefault();if(!email)return toast.error("Enter your email address.");toast.success("You're subscribed to Eventify!");setEmail("");};
  return <>
    <Hero/>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="section-kicker">TRENDING NOW</span><h2>Popular Events</h2></div><Link className="text-link" to="/events">View All Events →</Link></div><div className="event-grid">{events.slice(0,3).map(ev=><EventCard event={ev} key={ev.id}/>)}</div></div></section>
    <section className="section about-wrap"><About/></section>
    <section className="section"><div className="container"><div className="section-heading center-heading"><div><span className="section-kicker">EXPLORE THE EXPERIENCE</span><h2>Event Categories</h2></div></div><EventCategories/></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="section-kicker">DON'T MISS OUT</span><h2>Upcoming Events</h2></div><Link className="text-link" to="/events">See Calendar →</Link></div><div className="event-grid">{events.slice(3,6).map(ev=><EventCard event={ev} key={ev.id}/>)}</div></div></section>
    <section className="section why-section"><div className="container"><div className="section-heading center-heading"><div><span className="section-kicker">WHY CHOOSE US</span><h2>Everything You Need, Under One Roof</h2></div></div><div className="why-grid">{[[FaAward,"Expert Team","Experienced planners dedicated to every detail"],[FaBolt,"Creative Ideas","Fresh concepts tailored to your audience"],[FaShieldAlt,"Reliable Service","Transparent, professional and dependable"],[FaHeadset,"24/7 Support","Friendly assistance whenever you need"]].map(([Icon,title,text])=><div className="why-card" key={title}><Icon/><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section className="section"><div className="container"><div className="section-heading center-heading"><div><span className="section-kicker">CUSTOMER STORIES</span><h2>What Our Clients Say</h2></div></div><div className="testimonial-grid"><Testimonial name="Priya Sharma" role="Wedding Client" quote="Eventify made our wedding feel effortless. Every detail was handled beautifully and the team exceeded every expectation." image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"/><Testimonial name="Rahul Mehta" role="Corporate Client" quote="Our summit was organized flawlessly. The production quality and guest experience were truly at a premium level." image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"/><Testimonial name="Ananya Rao" role="Festival Director" quote="From planning to execution, the Eventify team brought imagination and discipline to our biggest festival yet." image="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"/></div></div></section>
    <section className="newsletter"><div className="container newsletter-inner"><div><span>STAY INSPIRED</span><h2>Get Event Ideas & Exclusive Offers</h2></div><form onSubmit={subscribe}><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email address"/><button className="btn btn-primary" type="submit">Subscribe</button></form></div></section>
  </>;
}
