import "./ServiceCard.css";
export default function ServiceCard({ Icon, title, description }) {
  return <article className="service-card"><div className="service-icon"><Icon /></div><h3>{title}</h3><p>{description}</p><span>Learn more →</span></article>;
}
