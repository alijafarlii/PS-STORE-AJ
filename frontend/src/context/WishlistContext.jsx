import {
    createContext,
    useContext,
    useEffect,
    useState,
    useRef
} from "react";

import { useAuth } from "./AuthContext";
import { API_URL } from "../config/api";
import toast from "react-hot-toast";

const WishlistContext = createContext();

const API = `${API_URL}/wishlist`;

export function WishlistProvider({ children }) {
    const { user, token } = useAuth();

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(false);
    const pending = useRef(new Set());

    useEffect(() => {
        const controller = new AbortController();

        if (!token || !user) {
            setWishlist([]);
            setLoading(false);
            return;
        }

        setLoading(true);

        fetch(`${API}/`, {
            signal: controller.signal,

            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Could not load wishlist");
                }

                return response.json();
            })
            .then(data => setWishlist(data))
            .catch(error => {
                if (error.name !== "AbortError") {
                    toast.error(error.message);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();

    }, [token, user]);

    const isWishlisted = (gameId) => {
        return wishlist.some(
            item => item.game.id === gameId
        );
    };

    const toggleWishlist = async (game) => {
        if (!user || !token) {
            toast.error("Please sign in first!");
            return;
        }

        if (pending.current.has(game.id)) return;

        pending.current.add(game.id);

        try {
            const response = await fetch(
                `${API}/${game.id}/toggle/`,
                {
                    method: "POST",

                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Could not update wishlist");
            }

            const data = await response.json();

            const updated = await fetch(`${API}/`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!updated.ok) {
                throw new Error("Could not reload wishlist");
            }

            setWishlist(await updated.json());

            toast.success(
                data.added
                    ? "Added to wishlist!"
                    : "Removed from wishlist!"
            );

        } catch (error) {
            toast.error(error.message);

        } finally {
            pending.current.delete(game.id);
        }
    };

    return (
        <WishlistContext.Provider value={{
            wishlist,
            loading,
            isWishlisted,
            toggleWishlist,
            totalWishlist: wishlist.length
        }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    return useContext(WishlistContext);
}