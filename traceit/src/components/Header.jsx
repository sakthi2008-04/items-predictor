import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
    return (
        <header>
            <div className="logo">
                <h2>💚 TraceIt</h2>
            </div>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/discover">Discover</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
            </nav>
        </header>
    );
}

export default Header;
