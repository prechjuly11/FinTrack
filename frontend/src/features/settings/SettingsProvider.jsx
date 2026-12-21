import {
    useEffect,
    useState
} from "react";

import { apiGet } from "../../lib/apiClient";

import { SettingsContext } from "./SettingsContext";


// ==========================================
// SETTINGS PROVIDER
// ==========================================

export default function SettingsProvider({ children }) {

    const [profile, setProfile] = useState(null);

    const [error, setError] = useState("");


    // ==========================================
    // LOAD USER PROFILE
    // ==========================================

    useEffect(() => {

        let active = true;

        async function loadProfile() {
            try {

                const result = await apiGet(
                    "/api/profile"
                );

                if (active) {
                    setProfile(result.profile);
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            }
        }

        loadProfile();

        return () => {
            active = false;
        };

    }, []);


    // ==========================================
    // USER PREFERENCES
    // ==========================================

    const language = profile?.language ?? "en";

    const currency =
        profile?.preferred_currency ?? "USD";


    // ==========================================
    // UPDATE DOCUMENT LANGUAGE
    // ==========================================

    useEffect(() => {

        document.documentElement.lang = language;

        if (profile) {
            localStorage.setItem(
                "fintrack-language",
                language
            );
        }

        return () => {
            document.documentElement.lang = "en";
        };

    }, [language, profile]);


    // ==========================================
    // TRANSLATION FUNCTION
    // ==========================================

    function t(english, khmer) {
        return language === "km"
            ? khmer || english
            : english;
    }


    // ==========================================
    // PROVIDE SETTINGS TO CHILD COMPONENTS
    // ==========================================

    return (
        <SettingsContext.Provider
            value={{
                profile,
                setProfile,
                t,
                language,
                currency,
                error
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}