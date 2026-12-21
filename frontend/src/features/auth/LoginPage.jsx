import { useState } from "react";

import { Link } from "react-router";

import { loginUser } from "./authService";

import { useGuestLanguage } from "../../lib/i18n";


// ==========================================
// LOGIN PAGE COMPONENT
// ==========================================

function LoginPage() {

    const {
        t,
        language,
        toggle
    } = useGuestLanguage();


    // Login form states.

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");


    // Request states.

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");


    // ==========================================
    // HANDLE LOGIN
    // ==========================================

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        setMessage("");

        setLoading(true);

        try {

            await loginUser(
                email.trim(),
                password
            );

            setMessage(
                t(
                    "Login successful!",
                    "ចូលគណនីដោយជោគជ័យ!"
                )
            );

            setPassword("");

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }
    }


    // ==========================================
    // RENDER LOGIN PAGE
    // ==========================================

    return (
        <div className="auth-card">


            {/* Application Brand */}

            <h1>
                FinTrack
            </h1>


            {/* Language Selection */}

            <button
                type="button"
                className="secondary"
                onClick={toggle}
            >
                {language === "en"
                    ? "ខ្មែរ"
                    : "English"
                }
            </button>


            <h2>

                {t(
                    "Welcome back",
                    "សូមស្វាគមន៍មកវិញ"
                )}

            </h2>


            {/* Login Form */}

            <form onSubmit={handleSubmit}>


                {/* Email Address */}

                <div>

                    <label htmlFor="login-email">

                        {t(
                            "Email address",
                            "អាសយដ្ឋានអ៊ីមែល"
                        )}

                    </label>

                    <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        autoComplete="email"
                        disabled={loading}
                        required
                    />

                </div>


                {/* Password */}

                <div>

                    <label htmlFor="login-password">

                        {t(
                            "Password",
                            "ពាក្យសម្ងាត់"
                        )}

                    </label>

                    <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        autoComplete="current-password"
                        disabled={loading}
                        required
                    />

                </div>


                {/* Error Message */}

                {error && (

                    <p role="alert">
                        {error}
                    </p>

                )}


                {/* Success Message */}

                {message && (

                    <p role="status">
                        {message}
                    </p>

                )}


                {/* Login Button */}

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading

                        ? t(
                            "Signing in...",
                            "កំពុងចូល..."
                        )

                        : t(
                            "Sign in",
                            "ចូលគណនី"
                        )

                    }

                </button>

            </form>


            {/* Forgot Password Link */}

            <p>

                <Link to="/forgot-password">

                    {t(
                        "Forgot password?",
                        "ភ្លេចពាក្យសម្ងាត់?"
                    )}

                </Link>

            </p>


            {/* Registration Link */}

            <p>

                {t(
                    "Don't have an account?",
                    "មិនទាន់មានគណនី?"
                )}

                {" "}

                <Link to="/register">

                    {t(
                        "Create an account",
                        "បង្កើតគណនី"
                    )}

                </Link>

            </p>

        </div>
    );
}


export default LoginPage;