import { useState, useEffect } from "react";

import {
    Link,
    NavLink,
    useNavigate,
    useLocation
} from "react-router-dom";

import { FaPlaystation } from "react-icons/fa";

import {
    FiShoppingCart,
    FiSearch,
    FiUser,
    FiX,
    FiLogOut,
    FiHeart,
    FiMenu,
    FiHome,
    FiTag,
    FiChevronRight
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar({ search, setSearch, setActive }) {

    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const { totalItems } = useCart();
    const { user, logout, loading } = useAuth();
    const { totalWishlist } = useWishlist();

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {

        const handleEscape = (e) => {

            if (e.key === "Escape") {
                setMenuOpen(false);
            }

        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };

    }, []);

    const resetNavigation = () => {
        setSearch("");
        setSearchOpen(false);
        setMenuOpen(false);
        setActive("All Games");
    };

    const handleMenu = () => {

        setSearchOpen(false);
        setSearch("");
        setMenuOpen(prev => !prev);

    };

    const handleSearch = () => {

        setMenuOpen(false);

        if (searchOpen) {
            setSearch("");
            setSearchOpen(false);
            return;
        }

        const storePages = ["/", "/ps5", "/ps4", "/offers"];

        if (!storePages.includes(location.pathname)) {
            navigate("/");
        }

        setActive("All Games");
        setSearchOpen(true);
    };

    const handleLogout = async () => {

        const success = await logout();

        if (success) {
            resetNavigation();
            navigate("/");
        }

    };

    return (

        <header className="header">

            <nav className="navbar">

                <Link
                    to="/"
                    className="logo"
                    onClick={resetNavigation}
                >
                    <FaPlaystation />
                    PS STORE.AJ
                </Link>

                {/* DESKTOP NAVIGATION */}

                <div className="nav-links">

                    <NavLink to="/" end onClick={resetNavigation}>
                        Home
                    </NavLink>

                    <NavLink to="/ps5" onClick={resetNavigation}>
                        PS5
                    </NavLink>

                    <NavLink to="/ps4" onClick={resetNavigation}>
                        PS4
                    </NavLink>

                    <NavLink to="/offers" onClick={resetNavigation}>
                        Offers
                    </NavLink>

                </div>

                {/* NAVBAR ICONS */}

                <div className="nav-icons">

                    <button
                        className="nav-action"
                        onClick={handleSearch}
                        aria-label={searchOpen ? "Close search" : "Search"}
                        aria-expanded={searchOpen}
                    >
                        {searchOpen ? <FiX /> : <FiSearch />}
                    </button>

                    <NavLink
                        to="/wishlist"
                        className="nav-action nav-wishlist"
                        onClick={resetNavigation}
                        aria-label="Wishlist"
                    >

                        <FiHeart />

                        {totalWishlist > 0 && (
                            <span className="nav-badge wishlist-badge">
                                {totalWishlist}
                            </span>
                        )}

                    </NavLink>

                    <NavLink
                        to="/cart"
                        className="nav-action"
                        onClick={resetNavigation}
                        aria-label="Cart"
                    >

                        <FiShoppingCart />

                        {totalItems > 0 && (
                            <span className="nav-badge">
                                {totalItems}
                            </span>
                        )}

                    </NavLink>

                    <div className="nav-separator"></div>

                    {loading ? (

                        <span className="nav-loading">
                            Loading...
                        </span>

                    ) : user ? (

                        <div className="nav-account">

                            <Link
                                to="/profile"
                                className="profile-link"
                                onClick={resetNavigation}
                                aria-label="Profile"
                            >

                                <FiUser />

                                <span className="nav-username">
                                    {user.username}
                                </span>

                            </Link>

                            <button
                                className="nav-action desktop-logout"
                                onClick={handleLogout}
                                aria-label="Logout"
                            >
                                <FiLogOut />
                            </button>

                        </div>

                    ) : (

                        <Link
                            to="/login"
                            className="nav-action"
                            onClick={resetNavigation}
                            aria-label="Login"
                        >
                            <FiUser />
                        </Link>

                    )}

                    {/* HAMBURGER BUTTON */}

                    <button
                        className="nav-action mobile-menu-toggle"
                        onClick={handleMenu}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >

                        {menuOpen ? <FiX /> : <FiMenu />}

                    </button>

                </div>

            </nav>

            {/* MOBILE NAVIGATION */}

            <div
                id="mobile-navigation"
                className={`mobile-menu ${menuOpen ? "open" : ""}`}
                hidden={!menuOpen}
            >

                <div className="mobile-menu-inner">

                    <span className="mobile-menu-label">
                        NAVIGATION
                    </span>

                    <NavLink
                        to="/"
                        end
                        onClick={resetNavigation}
                    >
                        <FiHome />
                        <span>Home</span>
                        <FiChevronRight />
                    </NavLink>

                    <NavLink
                        to="/ps5"
                        onClick={resetNavigation}
                    >
                        <FaPlaystation />
                        <span>PlayStation 5</span>
                        <FiChevronRight />
                    </NavLink>

                    <NavLink
                        to="/ps4"
                        onClick={resetNavigation}
                    >
                        <FaPlaystation />
                        <span>PlayStation 4</span>
                        <FiChevronRight />
                    </NavLink>

                    <NavLink
                        to="/offers"
                        onClick={resetNavigation}
                    >
                        <FiTag />
                        <span>Special Offers</span>
                        <FiChevronRight />
                    </NavLink>

                    <div className="mobile-menu-divider"></div>

                    <span className="mobile-menu-label">
                        MY ACCOUNT
                    </span>

                    {user ? (

                        <>

                            <NavLink
                                to="/profile"
                                onClick={resetNavigation}
                            >
                                <FiUser />
                                <span>{user.username}</span>
                                <FiChevronRight />
                            </NavLink>

                            <NavLink
                                to="/orders"
                                onClick={resetNavigation}
                            >
                                <FiShoppingCart />
                                <span>My Orders</span>
                                <FiChevronRight />
                            </NavLink>

                            <button
                                className="mobile-logout"
                                onClick={handleLogout}
                            >
                                <FiLogOut />
                                <span>Sign Out</span>
                            </button>

                        </>

                    ) : !loading ? (

                        <NavLink
                            to="/login"
                            onClick={resetNavigation}
                        >
                            <FiUser />
                            <span>Sign In</span>
                            <FiChevronRight />
                        </NavLink>

                    ) : (

                        <span className="mobile-menu-label">
                            Loading...
                        </span>

                    )}

                </div>

            </div>

            {/* SEARCH BOX */}

            {searchOpen && (

                <div className="search-box">

                    <FiSearch />

                    <input
                        type="text"
                        placeholder="Search for games..."
                        aria-label="Search for games"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        autoFocus
                    />

                </div>

            )}

        </header>

    );

}

export default Navbar;