import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function PageTitle() {

    const { pathname } = useLocation();

    useEffect(() => {

        const titles = {
            "/": "PlayStation Games",
            "/ps5": "PS5 Games",
            "/ps4": "PS4 Games",
            "/offers": "Exclusive Offers",
            "/cart": "Shopping Cart",
            "/checkout": "Checkout",
            "/login": "Sign In",
            "/register": "Create Account",
            "/profile": "My Account",
            "/wishlist": "My Wishlist",
            "/orders": "My Orders"
        };

        let title = titles[pathname];

        if (!title) {

            if (/^\/game\/[^/]+\/?$/.test(pathname)) {
                title = "Game Details";
            }

            else if (/^\/orders\/[^/]+\/?$/.test(pathname)) {
                title = "Order Details";
            }

            else if (/^\/order-success\/[^/]+\/?$/.test(pathname)) {
                title = "Order Confirmation";
            }

            else {
                title = "404 - Page Not Found";
            }

        }

        document.title = `PS STORE.AJ | ${title}`;

    }, [pathname]);

    return null;

}

export default PageTitle;