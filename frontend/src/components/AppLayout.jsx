import {
    Link,
    NavLink,
    Outlet,
    useNavigate
} from "react-router";

import { useState } from "react";

import SettingsProvider from "../features/settings/SettingsProvider";

import { useSettings } from "../features/settings/SettingsContext";

import { logoutUser } from "../features/auth/authService";


// ==========================================
// APPLICATION LAYOUT
// ==========================================

function Layout() {

    const navigate = useNavigate();

    const {
        t,
        profile,
        error: profileError
    } = useSettings();

    const [error, setError] = useState("");

    const [busy, setBusy] = useState(false);


    // ==========================================
    // NAVIGATION ITEMS
    // ==========================================

    const links = [
        {
            path: "dashboard",
            english: "Overview",
            khmer: "ទិដ្ឋភាពទូទៅ",
            icon: "◫"
        },
        {
            path: "transactions",
            english: "Transactions",
            khmer: "ប្រតិបត្តិការ",
            icon: "↔"
        },
        {
            path: "categories",
            english: "Categories",
            khmer: "ប្រភេទ",
            icon: "▤"
        },
        {
            path: "budgets",
            english: "Budgets",
            khmer: "ថវិកា",
            icon: "◉"
        },
        {
            path: "savings",
            english: "Savings goals",
            khmer: "គោលដៅសន្សំ",
            icon: "◇"
        },
        {
            path: "reports",
            english: "Reports",
            khmer: "របាយការណ៍",
            icon: "▥"
        },
        {
            path: "settings",
            english: "Settings",
            khmer: "ការកំណត់",
            icon: "⚙"
        }
    ];


    // ==========================================
    // HANDLE USER LOGOUT
    // ==========================================

    async function handleLogout() {

        setBusy(true);

        setError("");

        try {

            // End the current authentication session.

            await logoutUser();


            // Redirect the user to the public home page.

            navigate("/", {
                replace: true
            });

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // RENDER APPLICATION LAYOUT
    // ==========================================

    return (
        <div className="app-shell">


            {/* ==================================
                SIDEBAR
                ================================== */}

            <aside className="sidebar">


                {/* Application Brand */}

                <Link
                    to="/"
                    className="brand"
                    style={{
                        color: "inherit",
                        textDecoration: "none"
                    }}
                >

                    <span className="brand-mark">
                        F
                    </span>

                    FinTrack

                </Link>


                {/* Navigation Links */}

                <nav aria-label="Main navigation">

                    {links.map((link) => (

                        <NavLink
                            key={link.path}
                            to={`/${link.path}`}
                        >

                            <span aria-hidden="true">
                                {link.icon}
                            </span>

                            {
                                t(
                                    link.english,
                                    link.khmer
                                )
                            }

                        </NavLink>

                    ))}

                </nav>


                {/* User Information and Logout */}

                <div className="sidebar-foot">

                    <span>

                        {profile?.display_name}

                    </span>


                    {/* Logout Button */}

                    <button
                        type="button"
                        className="secondary"
                        onClick={handleLogout}
                        disabled={busy}
                    >

                        {busy

                            ? t(
                                "Logging out...",
                                "កំពុងចាកចេញ..."
                            )

                            : t(
                                "Log out",
                                "ចាកចេញ"
                            )

                        }

                    </button>


                    {/* Logout Error */}

                    {error && (

                        <p role="alert">
                            {error}
                        </p>

                    )}

                </div>

            </aside>


            {/* ==================================
                MAIN PAGE CONTENT
                ================================== */}

            <div className="workspace">


                {/* Profile Error */}

                {profileError && (

                    <p role="alert">
                        {profileError}
                    </p>

                )}


                {/* Render Current Page */}

                <Outlet />

            </div>

        </div>
    );
}


// ==========================================
// APPLICATION LAYOUT WITH SETTINGS PROVIDER
// ==========================================

export default function AppLayout() {

    return (
        <SettingsProvider>

            <Layout />

        </SettingsProvider>
    );
}