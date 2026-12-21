import { useState } from "react";

import { Link } from "react-router";

import { registerUser } from "./authService";

import { useGuestLanguage } from "../../lib/i18n";


// ==========================================
// REGISTER PAGE COMPONENT
// ==========================================

function RegisterPage() {

    const {
        t,
        language,
        toggle
    } = useGuestLanguage();


    // Registration form states.

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");


    // Request states.

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");


// ==========================================
// HANDLE USER REGISTRATION
// ==========================================

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        setMessage("");


        // Validate the user's name.

        if (!name.trim()) {

            setError(
                t(
                    "Please enter your name.",
                    "សូមបញ្ចូលឈ្មោះរបស់អ្នក។"
                )
            );

            return;
        }


        // Validate password length.

        if (password.length < 8) {

            setError(
                t(
                    "Password must be at least 8 characters.",
                    "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៨ តួអក្សរ។"
                )
            );

            return;
        }


        // Validate password confirmation.

        if (password !== confirmPassword) {

            setError(
                t(
                    "Passwords do not match.",
                    "ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ។"
                )
            );

            return;
        }


        // Register the new user.

        setLoading(true);

        try {

            const data = await registerUser(
                name.trim(),
                email.trim(),
                password
            );


            // Check whether email confirmation is required.

            if (data.session) {

                setMessage(
                    t(
                        "You are registered and signed in.",
                        "អ្នកបានចុះឈ្មោះ និងចូលគណនីដោយជោគជ័យ។"
                    )
                );

            } else {

                setMessage(
                    t(
                        "Please check your email for confirmation instructions.",
                        "សូមពិនិត្យអ៊ីមែលរបស់អ្នកសម្រាប់ការបញ្ជាក់គណនី។"
                    )
                );

            }


            // Clear the registration form.

            setName("");

            setEmail("");

            setPassword("");

            setConfirmPassword("");

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }
    }


    // ==========================================
    // RENDER REGISTER PAGE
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
                    "Create your account",
                    "បង្កើតគណនីរបស់អ្នក"
                )}

            </h2>


            {/* Registration Form */}

            <form onSubmit={handleSubmit}>


                {/* Full Name */}

                <div>

                    <label htmlFor="name">

                        {t(
                            "Full name",
                            "ឈ្មោះពេញ"
                        )}

                    </label>

                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(event) =>
                            setName(event.target.value)
                        }
                        autoComplete="name"
                        maxLength={100}
                        disabled={loading}
                        required
                    />

                </div>


                {/* Email Address */}

                <div>

                    <label htmlFor="email">

                        {t(
                            "Email address",
                            "អាសយដ្ឋានអ៊ីមែល"
                        )}

                    </label>

                    <input
                        id="email"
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

                    <label htmlFor="password">

                        {t(
                            "Password",
                            "ពាក្យសម្ងាត់"
                        )}

                    </label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        autoComplete="new-password"
                        minLength={8}
                        disabled={loading}
                        required
                    />

                </div>


                {/* Confirm Password */}

                <div>

                    <label htmlFor="confirmPassword">

                        {t(
                            "Confirm password",
                            "បញ្ជាក់ពាក្យសម្ងាត់"
                        )}

                    </label>

                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(event) =>
                            setConfirmPassword(
                                event.target.value
                            )
                        }
                        autoComplete="new-password"
                        minLength={8}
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


                {/* Registration Button */}

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading

                        ? t(
                            "Creating account...",
                            "កំពុងបង្កើតគណនី..."
                        )

                        : t(
                            "Create account",
                            "បង្កើតគណនី"
                        )

                    }

                </button>

            </form>


            {/* Login Link */}

            <p>

                {t(
                    "Already have an account?",
                    "មានគណនីរួចហើយ?"
                )}

                {" "}

                <Link to="/login">

                    {t(
                        "Sign in",
                        "ចូលគណនី"
                    )}

                </Link>

            </p>

        </div>
    );
}


export default RegisterPage;