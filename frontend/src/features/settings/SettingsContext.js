import {
    createContext,
    useContext
} from "react";


// ==========================================
// CREATE SETTINGS CONTEXT
// ==========================================

export const SettingsContext = createContext(null);


// ==========================================
// CUSTOM SETTINGS HOOK
// ==========================================

export function useSettings() {

    const context = useContext(
        SettingsContext
    );

    if (!context) {
        throw new Error(
            "useSettings must be used within a SettingsProvider."
        );
    }

    return context;
}