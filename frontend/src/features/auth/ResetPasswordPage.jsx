import { useState } from "react";

import { Link } from "react-router";

import { requestPasswordReset } from "./authService";

import { useGuestLanguage } from "../../lib/i18n";


// ==========================================
// FORGOT PASSWORD PAGE COMPONENT
// ==========================================

export default function ForgotPasswordPage() {

    const {
        t,
        language,
        toggle
    } = useGuestLanguage();


    // Form state.

    const [email, setEmail] = useState("");


    // Request states.

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");


    // ==========================================
    // HANDLE PASSWORD RESET REQUEST
    // ==========================================

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        setMessage("");

        setLoading(true);

        try {

            await requestPasswordReset(
                email.trim()
            );


            // Display a generic confirmation message.

            setMessage(
                t(
                    "If an account exists, password reset instructions will be sent to your email.",
                    "ប្រសិនបើមានគណនី ការណែនាំសម្រាប់កំណត់ពាក្យសម្ងាត់ឡើងវិញនឹងត្រូវបានផ្ញើទៅអ៊ីមែលរបស់អ្នក។"
                )
            );

        } catch {

            setError(
                t(
                    "Unable to process your request. Please try again later.",
                    "មិនអាចដំណើរការសំណើរបស់អ្នកបានទេ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។"
                )
            );

        } finally {

            setLoading(false);

        }
    }


    // ==========================================
    // RENDER FORGOT PASSWORD PAGE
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
                    "Forgot password?",
                    "ភ្លេចពាក្យសម្ងាត់?"
                )}

            </h2>

            <p>

                {t(
                    "Enter your email address to request a password reset link.",
                    "បញ្ចូលអាសយដ្ឋានអ៊ីមែលរបស់អ្នក ដើម្បីស្នើសុំតំណកំណត់ពាក្យសម្ងាត់ឡើងវិញ។"
                )}

            </p>


            {/* Password Reset Request Form */}

            <form onSubmit={handleSubmit}>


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


                {/* Submit Button */}

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading

                        ? t(
                            "Sending...",
                            "កំពុងផ្ញើ..."
                        )

                        : t(
                            "Send reset link",
                            "ផ្ញើតំណកំណត់ពាក្យសម្ងាត់ឡើងវិញ"
                        )

                    }

                </button>

            </form>


            {/* Return to Login */}

            <Link to="/login">

                {t(
                    "Back to login",
                    "ត្រឡប់ទៅចូលគណនី"
                )}

            </Link>

        </div>
    );
}