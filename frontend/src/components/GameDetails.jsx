import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { API_URL } from "../config/api";

function GameDetails() {
    const { addToCart } = useCart();
    const { id } = useParams();

    const [game, setGame] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        setGame(null);
        setError("");

        fetch(`${API_URL}/games/${id}/`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Game not found");
                }

                return response.json();
            })
            .then((data) => setGame(data))
            .catch((error) => setError(error.message));

    }, [id]);

    if (error) {
        return <p>{error}</p>;
    }

    if (!game) {
        return <p>Loading...</p>;
    }

    return (
        <section className="game-details">

            <Link to="/" className="back-link">
                <FiArrowLeft /> Back to Store
            </Link>

            <div className="details-container">

                <img
                    className="details-image"
                    src={game.image}
                    alt={game.name}
                />

                <div className="details-info">

                    <span className="details-platform">
                        {game.platform}
                    </span>

                    <h1>{game.name}</h1>

                    <p className="details-category">
                        {game.category.name}
                    </p>

                    <p className="details-description">
                        {game.description}
                    </p>

                    <h2 className="details-price">
                        {game.discount_price ?? game.price} AZN
                    </h2>

                    <p className="stock">
                        {game.stock > 0
                            ? "In Stock"
                            : "Out of Stock"}
                    </p>

                    <button
                        className="add-to-cart"
                        onClick={() => addToCart(game)}
                        disabled={game.stock === 0}
                    >
                        <FiShoppingCart /> Add to Cart
                    </button>

                </div>

            </div>

        </section>
    );
}

export default GameDetails;