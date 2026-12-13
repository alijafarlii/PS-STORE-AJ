import { Link, Navigate } from "react-router-dom";
import { FiHeart } from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

import GameCard from "./GameCard";

function Wishlist() {

    const { user, loading: authLoading } = useAuth();

    const { wishlist, loading } = useWishlist();

    if (authLoading) {
        return <p className="store-message">Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <section className="wishlist-page">

            <div className="wishlist-header">

                <FiHeart />

                <h1>My Wishlist</h1>

                <p>
                    {wishlist.length} saved games
                </p>

            </div>

            {loading ? (

                <p className="store-message">
                    Loading wishlist...
                </p>

            ) : wishlist.length === 0 ? (

                <div className="wishlist-empty">

                    <FiHeart />

                    <h2>Your wishlist is empty</h2>

                    <p>
                        Save your favorite games for later.
                    </p>

                    <Link to="/">
                        Explore Games
                    </Link>

                </div>

            ) : (

                <div className="games-grid">

                    {wishlist.map(item => (
                        <GameCard
                            key={item.id}
                            game={item.game}
                        />
                    ))}

                </div>

            )}

        </section>
    );
}

export default Wishlist;