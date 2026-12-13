import { useState, useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import {
    FiUser,
    FiPackage,
    FiHeart,
    FiShoppingCart,
    FiCheckCircle,
    FiChevronRight,
    FiLogOut
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { API_URL } from "../config/api";

function Profile() {
    const {
        user,
        token,
        logout,
        loading: authLoading
    } = useAuth();

    const { totalWishlist } = useWishlist();
    const { totalItems } = useCart();

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);

    useEffect(() => {
        if (!token) return;

        const controller = new AbortController();

        setLoading(true);
        setError("");

        fetch(`${API_URL}/orders/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            signal: controller.signal
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to load orders.");
                }

                return response.json();
            })
            .then(data => {
                setOrders(
                    Array.isArray(data)
                        ? data
                        : data.results || []
                );

                setLoading(false);
            })
            .catch(error => {
                if (error.name !== "AbortError") {
                    setError(error.message);
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, [token]);

    const deliveredOrders = orders.filter(
        order => order.status === "delivered"
    ).length;

    const handleLogout = async () => {
        setLoggingOut(true);

        try {
            const success = await logout();

            if (success) {
                navigate("/");
            }

        } finally {
            setLoggingOut(false);
        }
    };

    if (authLoading) {
        return <p className="store-message">Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const fullName = [
        user.first_name,
        user.last_name
    ].filter(Boolean).join(" ");

    return (
        <section className="account-page">

            <div className="account-heading">
                <h1>My Account</h1>
                <p>Manage your PS STORE.aj account</p>
            </div>

            <div className="account-banner">

                <div className="account-avatar">
                    {user.username.charAt(0).toUpperCase()}
                </div>

                <div className="account-user">
                    <h2>{fullName || user.username}</h2>
                    <p>PS STORE.aj Member</p>

                    <span className="account-active">
                        <FiCheckCircle /> Active Account
                    </span>
                </div>

            </div>

            <div className="account-stats">

                <Link
                    to="/orders"
                    className="account-stat orders-stat"
                >
                    <FiPackage />

                    <h2>
                        {loading || error ? "—" : orders.length}
                    </h2>

                    <p>Total Orders</p>
                </Link>

                <Link
                    to="/wishlist"
                    className="account-stat wishlist-stat"
                >
                    <FiHeart />
                    <h2>{totalWishlist}</h2>
                    <p>Wishlist</p>
                </Link>

                <Link
                    to="/orders"
                    className="account-stat completed-stat"
                >
                    <FiCheckCircle />

                    <h2>
                        {loading || error ? "—" : deliveredOrders}
                    </h2>

                    <p>Delivered</p>
                </Link>

            </div>

            {error && (
                <p className="account-error">{error}</p>
            )}

            <div className="account-layout">

                <div className="account-information">

                    <h2>
                        <FiUser /> Account Information
                    </h2>

                    <div className="account-info-row">
                        <span>Username</span>
                        <strong>{user.username}</strong>
                    </div>

                    <div className="account-info-row">
                        <span>Full Name</span>
                        <strong>{fullName || "Not provided"}</strong>
                    </div>

                    <div className="account-info-row">
                        <span>Email Address</span>
                        <strong>{user.email || "Not provided"}</strong>
                    </div>

                    <div className="account-info-row">
                        <span>Member Since</span>

                        <strong>
                            {user.date_joined
                                ? new Date(user.date_joined)
                                    .toLocaleDateString("en-GB", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric"
                                    })
                                : "—"}
                        </strong>
                    </div>

                </div>

                <div className="account-navigation">

                    <Link
                        to="/orders"
                        className="account-nav-item"
                    >
                        <div className="account-nav-icon">
                            <FiPackage />
                        </div>

                        <div className="account-nav-text">
                            <h3>My Orders</h3>
                            <p>View and track your orders</p>
                        </div>

                        <FiChevronRight />
                    </Link>

                    <Link
                        to="/wishlist"
                        className="account-nav-item"
                    >
                        <div className="account-nav-icon">
                            <FiHeart />
                        </div>

                        <div className="account-nav-text">
                            <h3>My Wishlist</h3>
                            <p>{totalWishlist} saved games</p>
                        </div>

                        <FiChevronRight />
                    </Link>

                    <Link
                        to="/cart"
                        className="account-nav-item"
                    >
                        <div className="account-nav-icon">
                            <FiShoppingCart />
                        </div>

                        <div className="account-nav-text">
                            <h3>Shopping Cart</h3>
                            <p>{totalItems} items in your cart</p>
                        </div>

                        <FiChevronRight />
                    </Link>

                    <button
                        className="account-logout"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        <FiLogOut />

                        {loggingOut
                            ? "Signing out..."
                            : "Sign Out"}
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Profile;