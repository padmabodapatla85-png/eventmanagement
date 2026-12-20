import { Link } from "react-router-dom";
import { FaRing, FaBirthdayCake, FaBriefcase, FaMusic, FaGraduationCap, FaFootballBall, FaPalette, FaMicrophone, FaCamera, FaGlassCheers } from "react-icons/fa";
import "./EventCategories.css";

const categories = [
  ["Wedding Events","Elegant celebrations made personal",FaRing,"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80"],
  ["Birthday Parties","Joyful parties with creative themes",FaBirthdayCake,"https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=600&q=80"],
  ["Corporate Events","Professional experiences that inspire",FaBriefcase,"https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80"],
  ["Music Concerts","Electric shows with lasting impact",FaMusic,"https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80"],
  ["College Festivals","High-energy moments for campuses",FaGraduationCap,"https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80"],
  ["Sports Events","Seamless action for every fan",FaFootballBall,"https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=600&q=80"],
  ["Cultural Events","Traditions celebrated beautifully",FaPalette,"https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=80"],
  ["Conferences","Focused events for modern leaders",FaMicrophone,"https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80"],
  ["Photography Events","Curated visual experiences",FaCamera,"https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=600&q=80"],
  ["Private Parties","Exclusive gatherings with style",FaGlassCheers,"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80"]
];

export default function EventCategories({ full = false }) {
  return <div className={full ? "category-grid category-grid-full" : "category-grid"}>{categories.map(([title,desc,Icon,image]) => (
    <article className="category-card" key={title}><img src={image} alt={title} /><div className="category-shade" /><div className="category-content"><Icon /><h3>{title}</h3>{full && <p>{desc}</p>}<Link to={`/events?category=${encodeURIComponent(title)}`}>Explore <span>→</span></Link></div></article>
  ))}</div>;
}
