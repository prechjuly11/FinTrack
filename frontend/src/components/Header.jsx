import {
    Link,
    NavLink
} from "react-router";

import { useState } from "react";

import { useAuth } from "../features/auth/AuthContext";


// ==========================================
// PUBLIC WEBSITE HEADER
// ==========================================

export default function Header({
    t,
    language,
    toggle
}) {

    const { user } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);


    // ==========================================
    // NAVIGATION LINKS
    // ==========================================

    const navigationLinks = [
        {
            path: "/",
            english: "Home",
            khmer: "ទំព័រដើម"
        },
        {
            path: "/about",
            english: "About",
            khmer: "អំពីយើង"
        },
        {
            path: "/contact",
            english: "Contact",
            khmer: "ទំនាក់ទំនង"
        }
    ];


    // ==========================================
    // MOBILE MENU HANDLERS
    // ==========================================

    function toggleMenu() {

        setMenuOpen(
            (previousState) => !previousState
        );

    }


    function closeMenu() {

        setMenuOpen(false);

    }


    // ==========================================
    // RENDER HEADER
    // ==========================================

    return (
        <header className="public-header">

            <div className="public-header-inner">


                {/* Application Logo */}

                <Link
                    to="/"
                    className="public-brand"
                    onClick={closeMenu}
                >

                    <span className="public-brand-mark">
                        F
                    </span>

                    <span className="public-brand-name">
                        FinTrack
                    </span>

                </Link>


                {/* Mobile Menu Button */}

                <button
                    type="button"
                    className="public-menu-toggle"
                    onClick={toggleMenu}
                    aria-expanded={menuOpen}
                    aria-controls="public-navigation"
                    aria-label={
                        menuOpen
                            ? t("Close menu", "បិទម៉ឺនុយ")
                            : t("Open menu", "បើកម៉ឺនុយ")
                    }
                >

                    {menuOpen ? "✕" : "☰"}

                </button>


                {/* Navigation Container */}

                <div
                    id="public-navigation"
                    className={
                        `public-navigation ${menuOpen ? "open" : ""}`
                    }
                >


                    {/* Main Navigation Links */}

                    <nav
                        className="public-nav"
                        aria-label="Main navigation"
                    >

                        {navigationLinks.map((link) => (

                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === "/"}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    isActive
                                        ? "public-nav-link active"
                                        : "public-nav-link"
                                }
                            >

                                {t(
                                    link.english,
                                    link.khmer
                                )}

                            </NavLink>

                        ))}

                    </nav>


                    {/* Header Actions */}

                    <div className="public-header-actions">


                        {/* Language Selection */}

                        <button
                            type="button"
                            className="public-language-button"
                            onClick={toggle}
                            aria-label={
                                language === "en"
                                    ? "Switch to Khmer"
                                    : "Switch to English"
                            }
                        >

                            {language === "en"
                                ? "ខ្មែរ"
                                : "English"
                            }

                        </button>


                        {/* Authenticated User */}

                        {user ? (

                            <Link
                                to="/dashboard"
                                className="public-primary-button"
                                onClick={closeMenu}
                            >

                                {t(
                                    "Dashboard",
                                    "ផ្ទាំងគ្រប់គ្រង"
                                )}

                            </Link>

                        ) : (

                            <>


                                {/* Sign In */}

                                <Link
                                    to="/login"
                                    className="public-sign-in"
                                    onClick={closeMenu}
                                >

                                    {t(
                                        "Sign in",
                                        "ចូលគណនី"
                                    )}

                                </Link>


                                {/* Registration */}

                                <Link
                                    to="/register"
                                    className="public-primary-button"
                                    onClick={closeMenu}
                                >

                                    {t(
                                        "Get started",
                                        "ចាប់ផ្តើម"
                                    )}

                                </Link>

                            </>

                        )}

                    </div>

                </div>

            </div>

        </header>
    );
}