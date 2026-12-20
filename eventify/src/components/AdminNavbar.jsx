import { FaBell, FaUserCircle } from "react-icons/fa";
import "./AdminNavbar.css";
export default function AdminNavbar() {
  return <div className="admin-navbar"><div><span>Admin Portal</span><small>Eventify Dashboard</small></div><div className="admin-profile"><FaBell/><FaUserCircle/><span>Admin</span></div></div>;
}
