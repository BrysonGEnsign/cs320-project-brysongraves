import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav>
            <div>
                <Link to="/">Home</Link>
                <span> | </span>
                <Link to="/AlbumPage">Albums</Link>
            </div>
        </nav>
    );
};

export default Navbar;
