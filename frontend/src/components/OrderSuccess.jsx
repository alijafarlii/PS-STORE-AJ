import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";

import {
    FiCheckCircle,
    FiPackage,
    FiArrowRight
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config/api";

function OrderSuccess() {
    const { id } = useParams();

    const {
        user,
        token,
        loading: authLoading
    } = useAuth();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!token) return;

        const controller = new AbortController();

        setLoading(true);
        setError("");

        fetch(`${API_URL}/orders/${id}/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            signal: controller.signal
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Order not found.");
                }

                return response.json();
            })
            .then(data => {
                setOrder(data);
                setLoading(false);
            })
            .catch(error => {
                if (error.name !== "AbortError") {
                    setError(error.message);
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, [id, token]);

    if (authLoading) {
        return <p className="store-message">Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (loading) {
        return <p className="store-message">Loading order...</p>;
    }

    if (error || !order) {
        return (
            <section className="order-confirmation">
                <h1>Order unavailable</h1>
                <p>{error}</p>

                <Link to="/" className="checkout-btn">
                    Back to Store
                </Link>
            </section>
        );
    }

    return (
        <section className="order-confirmation">

            <div className="confirmation-icon">
                <FiCheckCircle />
            </div>

            <span className="confirmation-label">
                ORDER CONFIRMED
            </span>

            <h1>Thank you for your order!</h1>

            <p className="confirmation-description">
                Your test order has been successfully placed.
            </p>

            <div className="confirmation-card">

                <div className="confirmation-card-heading">
                    <FiPackage />
                    <h2>Order Details</h2>
                </div>

                <div className="confirmation-row">
                    <span>Order Number</span>

                    <strong>
                        #{String(order.id).padStart(4, "0")}
                    </strong>
                </div>

                <div className="confirmation-row">
                    <span>Order Date</span>

                    <strong>
                        {new Date(order.created_at).toLocaleDateString()}
                    </strong>
                </div>

                <div className="confirmation-row">
                    <span>Order Status</span>

                    <strong className={`order-status ${order.status}`}>
                        {order.status}
                    </strong>
                </div>

                <div className="confirmation-row">
                    <span>Payment Method</span>
                    <strong>Test Payment</strong>
                </div>

                <div className="confirmation-products">

                    <h3>Purchased Games</h3>

                    {order.items.map(item => (
                        <div
                            className="confirmation-product"
                            key={item.id}
                        >
                            <div>
                                <strong>{item.game_name}</strong>
                                <p>Quantity: {item.quantity}</p>
                            </div>

                            <strong>
                                ${Number(item.subtotal).toFixed(2)}
                            </strong>
                        </div>
                    ))}

                </div>

                <div className="confirmation-total">
                    <span>Total Amount</span>

                    <strong>
                        ${Number(order.total_price).toFixed(2)}
                    </strong>
                </div>

            </div>

            <div className="confirmation-actions">

                <Link to="/orders" className="checkout-btn">
                    View My Orders
                </Link>

                <Link
                    to={`/orders/${order.id}`}
                    className="confirmation-secondary"
                >
                    Track This Order
                </Link>

                <Link to="/" className="confirmation-secondary">
                    Continue Shopping <FiArrowRight />
                </Link>

            </div>

        </section>
    );
}

export default OrderSuccess;