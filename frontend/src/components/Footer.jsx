import { Link } from "react-router";

import { useAuth } from "../features/auth/AuthContext";


// ==========================================
// PUBLIC WEBSITE FOOTER
// ==========================================

export default function Footer({ t }) {

    const { user } = useAuth();

    const currentYear = new Date().getFullYear();


    // ==========================================
    // RENDER FOOTER
    // ==========================================

    return (
        <footer className="public-footer">

            <div className="public-footer-inner">


                {/* Footer Main Content */}

                <div className="public-footer-grid">


                    {/* FinTrack Brand */}

                    <div className="public-footer-brand">

                        <Link
                            to="/"
                            className="public-brand"
                        >

                            <span className="public-brand-mark">
                                F
                            </span>

                            <span className="public-brand-name">
                                FinTrack
                            </span>

                        </Link>


                        <p>

                            {t(
                                "A smarter way to manage your personal finances, track your spending, and achieve your savings goals.",
                                "វិធីដ៏ឆ្លាតវៃក្នុងការគ្រប់គ្រងហិរញ្ញវត្ថុផ្ទាល់ខ្លួន តាមដានការចំណាយ និងសម្រេចគោលដៅសន្សំប្រាក់របស់អ្នក។"
                            )}

                        </p>

                    </div>


                    {/* Website Navigation */}

                    <div className="public-footer-column">

                        <h3>
                            {t(
                                "Navigation",
                                "ការរុករក"
                            )}
                        </h3>

                        <nav aria-label="Footer navigation">

                            <Link to="/">
                                {t(
                                    "Home",
                                    "ទំព័រដើម"
                                )}
                            </Link>

                            <Link to="/about">
                                {t(
                                    "About",
                                    "អំពីយើង"
                                )}
                            </Link>

                            <Link to="/contact">
                                {t(
                                    "Contact",
                                    "ទំនាក់ទំនង"
                                )}
                            </Link>

                        </nav>

                    </div>


                    {/* Account Navigation */}

                    <div className="public-footer-column">

                        <h3>
                            {t(
                                "Account",
                                "គណនី"
                            )}
                        </h3>

                        <nav aria-label="Account navigation">

                            {user ? (

                                <Link to="/dashboard">

                                    {t(
                                        "Dashboard",
                                        "ផ្ទាំងគ្រប់គ្រង"
                                    )}

                                </Link>

                            ) : (

                                <>

                                    <Link to="/login">

                                        {t(
                                            "Sign in",
                                            "ចូលគណនី"
                                        )}

                                    </Link>

                                    <Link to="/register">

                                        {t(
                                            "Create an account",
                                            "បង្កើតគណនី"
                                        )}

                                    </Link>

                                    <Link to="/forgot-password">

                                        {t(
                                            "Forgot password",
                                            "ភ្លេចពាក្យសម្ងាត់"
                                        )}

                                    </Link>

                                </>

                            )}

                        </nav>

                    </div>


                    {/* Support Information */}

                    <div className="public-footer-column">

                        <h3>
                            {t(
                                "Support",
                                "ជំនួយ"
                            )}
                        </h3>

                        <nav aria-label="Support navigation">

                            <Link to="/contact">

                                {t(
                                    "Get help",
                                    "ទទួលបានជំនួយ"
                                )}

                            </Link>

                            <Link to="/contact">

                                {t(
                                    "Share feedback",
                                    "ផ្តល់មតិយោបល់"
                                )}

                            </Link>

                        </nav>

                    </div>

                </div>


                {/* Footer Bottom Section */}

                <div className="public-footer-bottom">

                    <p>

                        © {currentYear} FinTrack.

                        {" "}

                        {t(
                            "All rights reserved.",
                            "រក្សាសិទ្ធិគ្រប់យ៉ាង។"
                        )}

                    </p>

                    <p>

                        {t(
                            "Designed for Cambodia.",
                            "រចនាឡើងសម្រាប់កម្ពុជា។"
                        )}

                    </p>

                </div>

            </div>

        </footer>
    );
}