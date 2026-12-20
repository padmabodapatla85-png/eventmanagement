import { FaChartPie, FaCalendarAlt, FaTicketAlt, FaUsers, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./AdminSidebar.css";
export default function AdminSidebar({ tab,setTab }) {
  const items=[["dashboard","Overview",FaChartPie],["events","Manage Events",FaCalendarAlt],["bookings","Manage Bookings",FaTicketAlt],["customers","Customers",FaUsers]];
  return <aside className="admin-sidebar"><div className="admin-logo">E</div><nav>{items.map(([key,label,Icon])=><button className={tab===key?"active":""} onClick={()=>setTab(key)} key={key}><Icon /> {label}</button>)}</nav><Link to="/" className="admin-back"><FaCog /> Back to Website</Link></aside>;
}
