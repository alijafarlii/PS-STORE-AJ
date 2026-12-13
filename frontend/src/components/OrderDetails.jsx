import { useState, useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";

import {
    FiPackage,
    FiClock,
    FiTruck,
    FiCheckCircle,
    FiXCircle,
    FiArrowLeft,
    FiMapPin
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config/api";

const steps = [
    { status: "pending", label: "Order Placed", icon: FiClock },
    { status: "processing", label: "Processing", icon: FiPackage },
    { status: "shipped", label: "Shipped", icon: FiTruck },
    { status: "delivered", label: "Delivered", icon: FiCheckCircle }
];

function OrderDetails() {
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

                <Link to="/orders" className="checkout-btn">
                    Back to My Orders
                </Link>
            </section>
        );
    }

    const currentStep = steps.findIndex(
        step => step.status === order.status
    );

    return (
        <section className="order-details-page">

            <Link to="/orders" className="checkout-back">
                <FiArrowLeft /> Back to My Orders
            </Link>

            <div className="order-details-heading">

                <div>
                    <h1>
                        Order #{String(order.id).padStart(4, "0")}
                    </h1>

                    <p>
                        Placed on{" "}
                        {new Date(order.created_at)
                            .toLocaleDateString("en-GB")}
                    </p>
                </div>

                <span className={`order-status ${order.status}`}>
                    {order.status}
                </span>

            </div>

            <div className="tracking-card">

                <h2>Order Tracking</h2>

                {order.status === "cancelled" ? (
                    <div className="tracking-cancelled">
                        <FiXCircle />
                        <h3>Order Cancelled</h3>
                        <p>This order has been cancelled.</p>
                    </div>

                ) : (
                    <div className="tracking-steps">

                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.status}
                                    className={`tracking-step ${
                                        index <= currentStep
                                            ? "completed"
                                            : ""
                                    } ${
                                        index === currentStep
                                            ? "current"
                                            : ""
                                    }`}
                                >
                                    <div className="tracking-icon">
                                        <Icon />
                                    </div>

                                    <h4>{step.label}</h4>

                                    <p>
                                        {index < currentStep
                                            ? "Completed"
                                            : index === currentStep
                                                ? "Current status"
                                                : "Waiting"}
                                    </p>

                                </div>
                            );
                        })}

                    </div>
                )}

            </div>

            <div className="order-details-layout">

                <div className="order-details-card">

                    <h2>
                        <FiPackage /> Ordered Games
                    </h2>

                    {order.items.map(item => (
                        <div
                            className="order-detail-product"
                            key={item.id}
                        >
                            <div>
                                <h3>{item.game_name}</h3>
                                <p>Quantity: {item.quantity}</p>

                                <p>
                                    Unit price: $
                                    {Number(item.price).toFixed(2)}
                                </p>
                            </div>

                            <strong>
                                ${Number(item.subtotal).toFixed(2)}
                            </strong>

                        </div>
                    ))}

                    <div className="confirmation-total">
                        <span>Total Amount</span>

                        <strong>
                            ${Number(order.total_price).toFixed(2)}
                        </strong>
                    </div>

                </div>

                <div className="order-details-card">

                    <h2>
                        <FiMapPin /> Delivery Information
                    </h2>

                    <div className="delivery-info">

                        <span>Full Name</span>
                        <p>{order.full_name}</p>

                        <span>Email Address</span>
                        <p>{order.email}</p>

                        <span>Phone Number</span>
                        <p>{order.phone}</p>

                        <span>City</span>
                        <p>{order.city}</p>

                        <span>Delivery Address</span>
                        <p>{order.address}</p>

                        <span>Payment Method</span>
                        <p>Test Payment</p>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default OrderDetails;