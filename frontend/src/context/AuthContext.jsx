import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import toast from "react-hot-toast";
import { API_URL } from "../config/api";

const AuthContext = createContext();

const API = `${API_URL}/auth`;

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    const getProfile = async (accessToken) => {
        const response = await fetch(`${API}/profile/`, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error("Could not load profile");
        }

        return await response.json();
    };

    const refreshAccessToken = async () => {
        const response = await fetch(`${API}/refresh/`, {
            method: "POST",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Session expired");
        }

        const data = await response.json();

        return data.access;
    };

    // Restore session after page refresh

    useEffect(() => {
        let cancelled = false;

        const restoreSession = async () => {
            try {
                const access = await refreshAccessToken();
                const profile = await getProfile(access);

                if (!cancelled) {
                    setToken(access);
                    setUser(profile);
                }

            } catch {
                if (!cancelled) {
                    setToken(null);
                    setUser(null);
                }

            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        restoreSession();

        return () => {
            cancelled = true;
        };

    }, []);

    // Automatically refresh access token

    useEffect(() => {
        if (!token) return;

        const interval = setInterval(async () => {
            try {
                const access = await refreshAccessToken();

                setToken(access);

            } catch {
                setToken(null);
                setUser(null);
            }

        }, 4 * 60 * 1000);

        return () => clearInterval(interval);

    }, [token]);

    const login = async (username, password) => {
        const response = await fetch(`${API}/login/`, {
            method: "POST",
            credentials: "include",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Invalid username or password!");
        }

        const profile = await getProfile(data.access);

        setToken(data.access);
        setUser(profile);

        toast.success("Successfully logged in!");
    };

    const register = async (username, email, password) => {
        const response = await fetch(`${API}/register/`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            const message = Object.values(data)
                .flat()
                .join(" ");

            throw new Error(
                message || "Registration failed!"
            );
        }

        toast.success("Account created successfully!");
    };

    const logout = async () => {
        try {
            const response = await fetch(`${API}/logout/`, {
                method: "POST",
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            setUser(null);
            setToken(null);

            toast.success("Logged out successfully!");

            return true;

        } catch {
            toast.error("Could not log out. Try again.");

            return false;
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            token,
            loading,
            login,
            register,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}