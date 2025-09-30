import { Link } from "react-router-dom";
import "../blockbuster.css";

export default function Films() {
  return (
    <div className="page-container">
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/customers">Customers</Link>
            <Link to="/films">Films</Link>
        </nav>
        
        <h1>Films</h1>
    </div>
  );
}
