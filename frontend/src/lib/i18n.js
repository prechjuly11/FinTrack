import { useState } from "react";


// ==========================================
// GUEST LANGUAGE HOOK
// ==========================================

export function useGuestLanguage() {

    // Load the saved language preference.

    const [language, setLanguage] = useState(() => {

        const savedLanguage = localStorage.getItem(
            "fintrack-language"
        );

        return savedLanguage === "km"
            ? "km"
            : "en";

    });


    // Switch between English and Khmer.

    function toggle() {
        const nextLanguage = language === "en"
            ? "km"
            : "en";

        localStorage.setItem(
            "fintrack-language",
            nextLanguage
        );

        setLanguage(nextLanguage);
    }


    // Return the appropriate translation.

    function t(english, khmer) {
        return language === "km"
            ? khmer
            : english;
    }


    // Expose language information and functions.

    return {
        t,
        language,
        toggle
    };
}