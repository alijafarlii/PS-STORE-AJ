import { Link } from "react-router-dom";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import { FaPlaystation } from "react-icons/fa";

function NotFound() {

    return (

        <section className="not-found">

            <FaPlaystation className="not-found-icon" />

            <span className="not-found-label">
                ERROR CODE
            </span>

            <h1>404</h1>

            <h2>Game Over?</h2>

            <p>
                The page you're looking for doesn't exist.
                Let's get you back in the game.
            </p>

            <div className="not-found-actions">

                <Link to="/" className="not-found-home">
                    <FiHome /> Back to Home
                </Link>

                <Link to="/ps5" className="not-found-store">
                    <FiArrowLeft /> Explore Games
                </Link>

            </div>

        </section>

    );

}

export default NotFound;