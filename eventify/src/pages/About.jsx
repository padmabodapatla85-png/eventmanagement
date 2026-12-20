import AboutContent from "../components/About";
import { FaBullseye, FaEye, FaFlag, FaUsers } from "react-icons/fa";
import "./About.css";
export default function About() {
  const team=[["Aarav Mehta","Founder & Creative Director","https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"],["Meera Kapoor","Head of Experiences","https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"],["Kabir Shah","Operations Director","https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"]];
  return <>
  <section className="page-banner"><div className="container"><span>GET TO KNOW US</span><h1>About Eventify</h1><p>People, ideas and passion behind remarkable events.</p></div></section>
  <section className="section"><AboutContent/></section>
  <section className="section mission-section"><div className="container"><div className="mission-grid">{[[FaBullseye,"Our Mission","To create meaningful experiences that feel personal, polished and effortless."],[FaEye,"Our Vision","To be the most trusted and imaginative event partner in the region."],[FaFlag,"Our Goals","To exceed expectations through creativity, consistency and care."],[FaUsers,"Why Customers Choose Us","A passionate team, transparent process and memorable results."]].map(([Icon,title,text])=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="section"><div className="container"><div className="section-heading center-heading"><div><span className="section-kicker">MEET THE TEAM</span><h2>The People Behind the Moments</h2></div></div><div className="team-grid">{team.map(([name,role,image])=><article className="team-card" key={name}><img src={image} alt={name}/><h3>{name}</h3><p>{role}</p></article>)}</div></div></section>
  </>;
}
