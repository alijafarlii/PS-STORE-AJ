import { useState, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Games from "./components/Games";
import PageTitle from "./components/PageTitle";
import PageLoader from "./components/PageLoader";

import "./App.css";

// LAZY LOADED COMPONENTS

const GameDetails = lazy(() => import("./components/GameDetails"));
const Cart = lazy(() => import("./components/Cart"));
const Login = lazy(() => import("./components/Login"));
const Register = lazy(() => import("./components/Register"));
const Profile = lazy(() => import("./components/Profile"));
const StorePage = lazy(() => import("./components/StorePage"));
const Wishlist = lazy(() => import("./components/Wishlist"));
const Checkout = lazy(() => import("./components/Checkout"));
const OrderSuccess = lazy(() => import("./components/OrderSuccess"));
const MyOrders = lazy(() => import("./components/MyOrders"));
const OrderDetails = lazy(() => import("./components/OrderDetails"));
const NotFound = lazy(() => import("./components/NotFound"));

function App() {

    const [active, setActive] = useState("All Games");
    const [search, setSearch] = useState("");

    return (

        <div>

            <PageTitle />

            <Navbar
                search={search}
                setSearch={setSearch}
                setActive={setActive}
            />

            <Suspense fallback={<PageLoader />}>

                <Routes>

                    <Route
                        path="/"
                        element={
                            <>
                                <Hero />

                                <Categories
                                    active={active}
                                    setActive={setActive}
                                />

                                <Games
                                    active={active}
                                    search={search}
                                />
                            </>
                        }
                    />

                    <Route
                        path="/ps5"
                        element={
                            <StorePage
                                key="ps5"
                                platform="PS5"
                                search={search}
                            />
                        }
                    />

                    <Route
                        path="/ps4"
                        element={
                            <StorePage
                                key="ps4"
                                platform="PS4"
                                search={search}
                            />
                        }
                    />

                    <Route
                        path="/offers"
                        element={
                            <StorePage
                                key="offers"
                                platform="Offers"
                                search={search}
                            />
                        }
                    />

                    <Route
                        path="/game/:id"
                        element={<GameDetails />}
                    />

                    <Route
                        path="/cart"
                        element={<Cart />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                    <Route
                        path="/wishlist"
                        element={<Wishlist />}
                    />

                    <Route
                        path="/checkout"
                        element={<Checkout />}
                    />

                    <Route
                        path="/order-success/:id"
                        element={<OrderSuccess />}
                    />

                    <Route
                        path="/orders"
                        element={<MyOrders />}
                    />

                    <Route
                        path="/orders/:id"
                        element={<OrderDetails />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </Suspense>

        </div>

    );

}

export default App;