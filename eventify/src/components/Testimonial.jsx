import { FaStar, FaQuoteLeft } from "react-icons/fa";
import "./Testimonial.css";
export default function Testimonial({ name, role, quote, image }) {
  return <article className="testimonial"><FaQuoteLeft className="quote-icon" /><div className="stars">{[1,2,3,4,5].map(n=><FaStar key={n}/>)}</div><p>“{quote}”</p><div className="testimonial-person"><img src={image} alt={name}/><div><strong>{name}</strong><span>{role}</span></div></div></article>;
}
