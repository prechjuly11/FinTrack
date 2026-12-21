import { useEffect } from "react";

import {
    Outlet,
    useLocation
} from "react-router";

import Header from "./Header";

import Footer from "./Footer";

import { useGuestLanguage } from "../lib/i18n";

import "../features/public/Public.css";


// ==========================================
// PUBLIC WEBSITE LAYOUT
// ==========================================

export default function PublicLayout() {

    const {
        t,
        language,
        toggle
    } = useGuestLanguage();

    const location = useLocation();


    // ==========================================
    // SCROLL TO TOP WHEN CHANGING PAGES
    // ==========================================

    useEffect(() => {

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, [location.pathname]);


    // ==========================================
    // UPDATE DOCUMENT LANGUAGE
    // ==========================================

    useEffect(() => {

        document.documentElement.lang = language;

        return () => {

            document.documentElement.lang = "en";

        };

    }, [language]);


    // ==========================================
    // RENDER PUBLIC WEBSITE LAYOUT
    // ==========================================

    return (
        <div className="public-layout">


            {/* Shared Website Header */}

            <Header
                t={t}
                language={language}
                toggle={toggle}
            />


            {/* Main Website Content */}

            <main className="public-main">

                <Outlet
                    context={{
                        t,
                        language,
                        toggle
                    }}
                />

            </main>


            {/* Shared Website Footer */}

            <Footer t={t} />

        </div>
    );
}