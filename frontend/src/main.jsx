import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";

import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                    <WishlistProvider>

                        <App />

                        <Toaster
                            position="bottom-right"
                            toastOptions={{
                                duration: 3000,
                                style: {
                                    background: "#142d24",
                                    color: "#ffffff",
                                    border: "1px solid #22c55e",
                                    borderRadius: "12px",
                                    padding: "16px",
                                    fontSize: "15px"
                                },
                                success: {
                                    iconTheme: {
                                        primary: "#22c55e",
                                        secondary: "#ffffff"
                                    }
                                }
                            }}
                        />

                    </WishlistProvider>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);