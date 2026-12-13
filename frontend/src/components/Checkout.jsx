import { useState, useRef } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import {
    FiTruck,
    FiShield,
    FiCheckCircle,
    FiArrowLeft,
    FiShoppingBag
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { API_URL } from "../config/api";

import toast from "react-hot-toast";

function Checkout() {
    const navigate = useNavigate();
    const { user, token, loading: authLoading } = useAuth();
    const { cart, totalPrice, clearCart } = useCart();

    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        city: "",
        address: ""
    });

    const [loading, setLoading] = useState(false);
    const submitting = useRef(false);

    const handleChange = (e) => {
        setForm(previous => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (submitting.current) return;

        submitting.current = true;
        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/orders/checkout/`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        ...form,
                        email: form.email || user.email,

                        items: cart.map(game => ({
                            game_id: game.id,
                            quantity: game.quantity
                        }))
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail ||
                    "Please check your order information."
                );
            }

            clearCart();

            toast.success("Order placed successfully!");

            navigate(`/order-success/${data.id}`, {
                replace: true
            });

        } catch (error) {
            toast.error(error.message);

        } finally {
            submitting.current = false;
            setLoading(false);
        }
    };

    if (authLoading) {
        return <p className="store-message">Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (cart.length === 0) {
        return (
            <section className="order-success">
                <FiShoppingBag />
                <h1>Your cart is empty</h1>

                <Link to="/" className="checkout-btn">
                    Explore Games
                </Link>
            </section>
        );
    }

    return (
        <section className="checkout-page">

            <Link to="/cart" className="checkout-back">
                <FiArrowLeft /> Back to Cart
            </Link>

            <div className="checkout-heading">
                <h1>Checkout</h1>

                <span>
                    <FiShield /> Secure Checkout
                </span>
            </div>

            <div className="checkout-steps">

                <span className="step-completed">
                    Cart ✓
                </span>

                <div className="step-line"></div>

                <span className="step-active">
                    Checkout
                </span>

                <div className="step-line"></div>

                <span>Confirmation</span>

            </div>

            <form
                className="checkout-layout"
                onSubmit={handleSubmit}
            >
                <div className="checkout-form">

                    <h2>
                        <FiTruck /> Delivery Information
                    </h2>

                    <label>Full Name</label>

                    <input
                        name="full_name"
                        placeholder="Enter your full name"
                        value={form.full_name}
                        onChange={handleChange}
                        maxLength={150}
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email || user.email || ""}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number</label>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={form.phone}
                        onChange={handleChange}
                        maxLength={30}
                        required
                    />

                    <label>City</label>

                    <input
                        name="city"
                        placeholder="Enter your city"
                        value={form.city}
                        onChange={handleChange}
                        maxLength={100}
                        required
                    />

                    <label>Delivery Address</label>

                    <textarea
                        name="address"
                        placeholder="Enter delivery address"
                        value={form.address}
                        onChange={handleChange}
                        maxLength={1000}
                        rows={4}
                        required
                    />

                    <h2>Payment Method</h2>

                    <div className="payment-option">

                        <FiCheckCircle />

                        <div>
                            <strong>Test Payment</strong>
                            <p>No real payment required</p>
                        </div>

                    </div>

                </div>

                <div className="checkout-summary">

                    <h2>Order Summary</h2>

                    {cart.map(game => {
                        const price =
                            game.discount_price != null &&
                            Number(game.discount_price) <
                            Number(game.price)
                                ? Number(game.discount_price)
                                : Number(game.price);

                        return (
                            <div
                                className="checkout-item"
                                key={game.id}
                            >
                                <img
                                    src={game.image}
                                    alt={game.name}
                                    loading="lazy"
                                    decoding="async"
                                />

                                <div className="checkout-item-info">

                                    <h4>{game.name}</h4>

                                    <p>
                                        {game.platform} · Qty: {game.quantity}
                                    </p>

                                    <strong>
                                        ${(price * game.quantity).toFixed(2)}
                                    </strong>

                                </div>
                            </div>
                        );
                    })}

                    <div className="checkout-cost">

                        <div>
                            <span>Subtotal</span>
                            <strong>
                                ${Number(totalPrice).toFixed(2)}
                            </strong>
                        </div>

                        <div>
                            <span>Delivery</span>
                            <strong className="free-delivery">
                                Free
                            </strong>
                        </div>

                    </div>

                    <div className="checkout-total">
                        <span>Estimated Total</span>

                        <strong>
                            ${Number(totalPrice).toFixed(2)}
                        </strong>
                    </div>

                    <button
                        type="submit"
                        className="checkout-btn"
                        disabled={loading}
                    >
                        {loading
                            ? "Placing Order..."
                            : "Place Order"}
                    </button>

                    <p className="checkout-secure">
                        <FiShield /> Secure test checkout
                    </p>

                </div>

            </form>

        </section>
    );
}

export default Checkout;