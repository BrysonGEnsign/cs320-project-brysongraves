import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                background: 'white',
                borderBottom: '1px solid #ccc',
                padding: '1rem',
                zIndex: 1000,
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
            }}
        >
            <Link to="/">Home</Link>
            <Link to="/AlbumPage">Albums</Link>
            <Link to="/signin">Sign In</Link>
        </nav>
    );
}

export default Navbar;
