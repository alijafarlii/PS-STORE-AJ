import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiUserPlus, FiUser, FiMail, FiLock } from "react-icons/fi";
import toast from "react-hot-toast";

function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }

        setLoading(true);

        try {
            await register(username, email, password);
            navigate("/login");
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-page">

            <form className="auth-card" onSubmit={handleSubmit}>

                <FiUserPlus className="auth-icon" />

                <h1>Create Account</h1>
                <p>Join our gaming community</p>

                <label>Username</label>

                <div className="auth-input">
                    <FiUser />

                    <input
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <label>Email</label>

                <div className="auth-input">
                    <FiMail />

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <label>Password</label>

                <div className="auth-input">
                    <FiLock />

                    <input
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <label>Confirm Password</label>

                <div className="auth-input">
                    <FiLock />

                    <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <button className="auth-btn" disabled={loading}>
                    {loading ? "Creating account..." : "Register"}
                </button>

                <div className="auth-footer">
                    Already have an account?
                    <Link to="/login"> Sign In</Link>
                </div>

            </form>

        </section>
    );
}

export default Register;