import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

const PASSWORD_RULES = [
    { test: (p) => p.length >= 8,           label: "At least 8 characters" },
    { test: (p) => /[A-Z]/.test(p),         label: "At least one uppercase letter (A–Z)" },
    { test: (p) => /[a-z]/.test(p),         label: "At least one lowercase letter (a–z)" },
    { test: (p) => /[0-9]/.test(p),         label: "At least one digit (0–9)" },
    { test: (p) => /[^A-Za-z0-9]/.test(p),  label: "At least one special character (!@#$…)" },
];

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
);

const Register = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [touched, setTouched] = useState(false);

    const { loading, handleRegister } = useAuth();

    const passwordValid = PASSWORD_RULES.every((r) => r.test(password));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setTouched(true);

        if (!passwordValid) {
            setError("Password does not meet the requirements below.");
            return;
        }

        try {
            await handleRegister({
                username: username.trim(),
                email: email.trim(),
                password
            });

            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Registration failed. Please check your details."
            );
        }
    };

    if (loading) {
        return (
            <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                    {[0, 0.2, 0.4].map((delay, i) => (
                        <span key={i} style={{
                            width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ff2d78',
                            display: 'inline-block',
                            animation: `bounce 1s ${delay}s ease-in-out infinite`
                        }}/>
                    ))}
                </div>
                <style>{`
                    @keyframes bounce {
                        0%, 100% { transform: translateY(0); opacity: 0.4; }
                        50% { transform: translateY(-8px); opacity: 1; }
                    }
                `}</style>
            </main>
        );
    }

    return (
        <main>
            <div className="form-container">
                <h1>Register</h1>

                {error && <p className="error-message" style={{ color: '#ff6b6b', fontSize: '0.875rem' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            onChange={(e) => setUsername(e.target.value)}
                            value={username}
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter username"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <input
                                onChange={(e) => { setPassword(e.target.value); setTouched(true); }}
                                value={password}
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Enter password"
                                required
                                style={{ paddingRight: '3rem', width: '100%' }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                style={{
                                    position: 'absolute',
                                    right: '0.85rem',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: '#7d8590',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: 0
                                }}
                            >
                                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                            </button>
                        </div>

                        {/* Password strength checklist */}
                        {touched && password.length > 0 && (
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                {PASSWORD_RULES.map((rule) => {
                                    const ok = rule.test(password);
                                    return (
                                        <li key={rule.label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: ok ? '#3fb950' : '#ff6b6b' }}>
                                            <span style={{ fontSize: '0.9rem' }}>{ok ? '✓' : '✗'}</span>
                                            {rule.label}
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>

                    <button
                        className="button primary-button"
                        type="submit"
                        disabled={loading}
                    >
                        Register
                    </button>
                </form>

                <p>
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </div>
        </main>
    );
};

export default Register;
