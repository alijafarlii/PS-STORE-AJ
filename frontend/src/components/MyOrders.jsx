import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";

import {
    FiPackage,
    FiArrowLeft,
    FiArrowRight,
    FiClock,
    FiCheckCircle,
    FiShoppingBag,
    FiRefreshCw
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config/api";

function MyOrders() {
    const {
        user,
        token,
        loading: authLoading
    } = useAuth();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("all");
    const [refresh, setRefresh] = useState(0);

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

    }, [token, refresh]);

    const activeOrders = orders.filter(order =>
        ["pending", "processing", "shipped"]
            .includes(order.status)
    ).length;

    const deliveredOrders = orders.filter(
        order => order.status === "delivered"
    ).length;

    const filteredOrders = orders.filter(order =>
        filter === "all" || order.status === filter
    );

    const filters = [
        { value: "all", label: "All Orders" },
        { value: "pending", label: "Pending" },
        { value: "processing", label: "Processing" },
        { value: "shipped", label: "Shipped" },
        { value: "delivered", label: "Delivered" },
        { value: "cancelled", label: "Cancelled" }
    ];

    if (authLoading) {
        return <p className="store-message">Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <section className="my-orders-page">

            <Link to="/profile" className="checkout-back">
                <FiArrowLeft /> Back to Profile
            </Link>

            <div className="my-orders-heading">

                <div>
                    <h1>My Orders</h1>
                    <p>Manage and track your orders</p>
                </div>

                <button
                    className="orders-refresh"
                    onClick={() => setRefresh(prev => prev + 1)}
                    disabled={loading}
                >
                    <FiRefreshCw /> Refresh
                </button>

            </div>

            <div className="orders-stats">

                <div className="orders-stat-card">
                    <FiPackage />

                    <div>
                        <p>Total Orders</p>
                        <h2>{loading ? "—" : orders.length}</h2>
                    </div>
                </div>

                <div className="orders-stat-card active-stat">
                    <FiClock />

                    <div>
                        <p>Active Orders</p>
                        <h2>{loading ? "—" : activeOrders}</h2>
                    </div>
                </div>

                <div className="orders-stat-card delivered-stat">
                    <FiCheckCircle />

                    <div>
                        <p>Delivered</p>
                        <h2>{loading ? "—" : deliveredOrders}</h2>
                    </div>
                </div>

            </div>

            <div className="orders-filters">

                {filters.map(item => (
                    <button
                        key={item.value}
                        className={
                            filter === item.value
                                ? "order-filter active"
                                : "order-filter"
                        }
                        onClick={() => setFilter(item.value)}
                    >
                        {item.label}
                    </button>
                ))}

            </div>

            {loading ? (
                <p className="store-message">
                    Loading your orders...
                </p>

            ) : error ? (
                <p className="store-message">{error}</p>

            ) : filteredOrders.length === 0 ? (
                <div className="orders-empty">

                    <FiShoppingBag />

                    <h2>No orders found</h2>

                    <p>
                        There are no orders in this category.
                    </p>

                    <Link to="/" className="checkout-btn">
                        Explore Games
                    </Link>

                </div>

            ) : (
                <div className="orders-list">

                    {filteredOrders.map(order => (
                        <article
                            className="order-history-card"
                            key={order.id}
                        >
                            <div className="order-history-header">

                                <div className="order-history-icon">
                                    <FiPackage />
                                </div>

                                <div className="order-history-title">

                                    <h3>
                                        Order #{String(order.id)
                                            .padStart(4, "0")}
                                    </h3>

                                    <p>
                                        {new Date(order.created_at)
                                            .toLocaleDateString("en-GB", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric"
                                            })}
                                    </p>

                                </div>

                                <span className={`order-status ${order.status}`}>
                                    {order.status}
                                </span>

                            </div>

                            <div className="order-history-products">

                                {order.items.map(item => (
                                    <div
                                        className="order-history-product"
                                        key={item.id}
                                    >
                                        <div>
                                            <h4>{item.game_name}</h4>
                                            <p>Quantity: {item.quantity}</p>
                                        </div>

                                        <strong>
                                            ${Number(item.subtotal).toFixed(2)}
                                        </strong>
                                    </div>
                                ))}

                            </div>

                            <div className="order-history-footer">

                                <div>
                                    <p>Total Amount</p>

                                    <h2>
                                        ${Number(order.total_price).toFixed(2)}
                                    </h2>
                                </div>

                                <Link
                                    to={`/orders/${order.id}`}
                                    className="order-details-btn"
                                >
                                    View Details <FiArrowRight />
                                </Link>

                            </div>

                        </article>
                    ))}

                </div>
            )}

        </section>
    );
}

export default MyOrders;