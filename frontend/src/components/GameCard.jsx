import { memo } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart } from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function GameCard({ game }) {

    const { addToCart } = useCart();

    const {
        isWishlisted,
        toggleWishlist
    } = useWishlist();

    const saved = isWishlisted(game.id);

    const hasDiscount =
        game.discount_price != null &&
        Number(game.discount_price) < Number(game.price);

    const price = Number(
        hasDiscount
            ? game.discount_price
            : game.price
    );

    return (

        <div className="game-card">

            <div className="game-image-wrapper">

                <Link to={`/game/${game.id}`}>

                    <img
                        src={game.image}
                        alt={game.name}
                        className="game-image"
                        loading="lazy"
                        decoding="async"
                    />

                </Link>

                <button
                    type="button"
                    className={`wishlist-btn ${saved ? "saved" : ""}`}
                    onClick={() => toggleWishlist(game)}
                    aria-label={
                        saved
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                    }
                    aria-pressed={saved}
                >

                    <FiHeart />

                </button>

                {hasDiscount && (

                    <span className="discount-badge">

                        -{Math.round(
                            (1 - price / Number(game.price)) * 100
                        )}%

                    </span>

                )}

            </div>

            <div className="game-info">

                <span className="game-platform">

                    {game.platform}

                </span>

                <p className="game-category">

                    {game.category?.name}

                </p>

                <Link
                    to={`/game/${game.id}`}
                    className="game-title"
                >

                    {game.name}

                </Link>

                <div className="game-bottom">

                    <div className="game-prices">

                        {hasDiscount && (

                            <span className="old-price">

                                ${Number(game.price).toFixed(2)}

                            </span>

                        )}

                        <span className="game-price">

                            ${price.toFixed(2)}

                        </span>

                    </div>

                    <button
                        type="button"
                        className="add-cart-btn"
                        onClick={() => addToCart(game)}
                        disabled={game.stock === 0}
                        aria-label="Add to cart"
                    >

                        <FiShoppingCart />

                    </button>

                </div>

            </div>

        </div>

    );

}

export default memo(GameCard);