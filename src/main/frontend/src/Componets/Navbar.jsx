import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
//Simple navbar.
function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-links">
                <Link to="/"><img src="/assets/Stars1.png" alt="Home" className="nav-icon" /> Home</Link>
                <Link to="/albums"><img src="/assets/Stars2.png" alt="Albums" className="nav-icon" /> Albums</Link>
                <Link to="/upload"><img src="/assets/Stars3.png" alt="Upload" className="nav-icon" /> Upload</Link>
                <Link to="/signin"><img src="/assets/Stars3.png" alt="Sign In" className="nav-icon" /> Sign In</Link>
            </div>
        </nav>
    );
}

export default Navbar;
