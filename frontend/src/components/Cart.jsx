import { Link } from "react-router-dom";

import {
    FiTrash2,
    FiMinus,
    FiPlus,
    FiShoppingCart,
    FiArrowRight,
    FiArrowLeft,
    FiShield
} from "react-icons/fi";

import { useCart } from "../context/CartContext";

function Cart() {

    const {
        cart,
        removeFromCart,
        changeQuantity,
        totalItems,
        totalPrice
    } = useCart();

    if (cart.length === 0) {

        return (
            <section className="empty-cart">

                <FiShoppingCart />

                <h1>Your cart is empty</h1>

                <p>Add your favorite games to get started.</p>

                <Link to="/" className="cart-checkout-btn">
                    Explore Games
                </Link>

            </section>
        );

    }

    return (

        <section className="shopping-cart-page">

            <Link to="/" className="checkout-back">
                <FiArrowLeft /> Continue Shopping
            </Link>

            <div className="cart-heading">

                <h1>Shopping Cart</h1>

                <p>{totalItems} items in your cart</p>

            </div>

            <div className="shopping-cart-layout">

                <div className="shopping-cart-items">

                    {cart.map(game => {

                        const price =
                            game.discount_price != null &&
                            Number(game.discount_price) <
                            Number(game.price)

                                ? Number(game.discount_price)

                                : Number(game.price);

                        return (

                            <article
                                className="shopping-cart-item"
                                key={game.id}
                            >

                                <Link to={`/game/${game.id}`}>

                                    <img
                                        src={game.image}
                                        alt={game.name}
                                        className="cart-game-image"
                                        loading="lazy"
                                        decoding="async"
                                    />

                                </Link>

                                <div className="cart-game-info">

                                    <span className="cart-platform">
                                        {game.platform}
                                    </span>

                                    <Link to={`/game/${game.id}`}>
                                        <h3>{game.name}</h3>
                                    </Link>

                                    <p>
                                        ${price.toFixed(2)}
                                    </p>

                                    <span className="cart-stock">
                                        {game.stock > 0
                                            ? "In Stock"
                                            : "Out of Stock"}
                                    </span>

                                </div>

                                <div className="cart-quantity">

                                    <button
                                        onClick={() =>
                                            changeQuantity(
                                                game.id,
                                                game.quantity - 1
                                            )
                                        }
                                        disabled={game.quantity <= 1}
                                        aria-label="Decrease quantity"
                                    >
                                        <FiMinus />
                                    </button>

                                    <span>{game.quantity}</span>

                                    <button
                                        onClick={() =>
                                            changeQuantity(
                                                game.id,
                                                game.quantity + 1
                                            )
                                        }
                                        disabled={
                                            game.quantity >= game.stock
                                        }
                                        aria-label="Increase quantity"
                                    >
                                        <FiPlus />
                                    </button>

                                </div>

                                <div className="cart-item-total">

                                    <strong>
                                        ${(price * game.quantity).toFixed(2)}
                                    </strong>

                                    <button
                                        className="cart-remove-btn"
                                        onClick={() =>
                                            removeFromCart(game.id)
                                        }
                                        aria-label="Remove game"
                                    >
                                        <FiTrash2 />
                                    </button>

                                </div>

                            </article>

                        );

                    })}

                </div>

                <aside className="shopping-cart-summary">

                    <h2>Order Summary</h2>

                    <div className="cart-summary-row">

                        <span>Subtotal ({totalItems} items)</span>

                        <strong>
                            ${totalPrice.toFixed(2)}
                        </strong>

                    </div>

                    <div className="cart-summary-row">

                        <span>Delivery</span>

                        <strong className="free-delivery">
                            Free
                        </strong>

                    </div>

                    <div className="cart-summary-total">

                        <span>Estimated Total</span>

                        <strong>
                            ${totalPrice.toFixed(2)}
                        </strong>

                    </div>

                    <Link
                        to="/checkout"
                        className="cart-checkout-btn"
                    >
                        Proceed to Checkout
                        <FiArrowRight />
                    </Link>

                    <p className="cart-secure-text">
                        <FiShield /> Secure test checkout
                    </p>

                </aside>

            </div>

        </section>

    );

}

export default Cart;