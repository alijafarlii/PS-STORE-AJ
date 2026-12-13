import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiUser, FiLock } from "react-icons/fi";
import toast from "react-hot-toast";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            await login(username, password);
            navigate("/");
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-page">

            <form className="auth-card" onSubmit={handleSubmit}>

                <FiUser className="auth-icon" />

                <h1>Welcome Back</h1>
                <p>Sign in to your gaming account</p>

                <label>Username</label>

                <div className="auth-input">
                    <FiUser />

                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        autoComplete="username"
                        required
                    />
                </div>

                <label>Password</label>

                <div className="auth-input">
                    <FiLock />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </div>

                <button className="auth-btn" disabled={loading}>
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                <div className="auth-footer">
                    Don't have an account?
                    <Link to="/register"> Create account</Link>
                </div>

            </form>

        </section>
    );
}

export default Login;