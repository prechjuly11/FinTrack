import { useState } from "react";

import {
    apiPatch,
    apiGet
} from "../../lib/apiClient";

import { useSettings } from "./SettingsContext";

import { formatMoney } from "../../lib/finance";


// ==========================================
// SETTINGS FORM
// ==========================================

function SettingsForm({ profile }) {

    const { t, setProfile } = useSettings();


    // Form state.

    const [form, setForm] = useState({
        display_name: profile.display_name,

        preferred_currency: profile.preferred_currency,

        language: profile.language
    });


    // Request states.

    const [busy, setBusy] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");


    // Exchange rate states.

    const [rate, setRate] = useState(null);

    const [rateChecked, setRateChecked] = useState(false);


    // ==========================================
    // HANDLE FORM INPUT CHANGES
    // ==========================================

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,

            [name]: value
        }));
    }


    // ==========================================
    // SAVE PROFILE SETTINGS
    // ==========================================

    async function handleSave(event) {
        event.preventDefault();

        setBusy(true);
        setError("");
        setMessage("");

        try {

            const result = await apiPatch(
                "/api/profile",
                form
            );

            setProfile(result.profile);

            setMessage("Profile saved successfully.");

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // LOAD CURRENT EXCHANGE RATE
    // ==========================================

    async function handleLoadRate() {
        setBusy(true);
        setError("");

        try {

            const result = await apiGet(
                "/api/rates"
            );

            setRate(result);

            setRateChecked(true);

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }
    }


    // ==========================================
    // RENDER SETTINGS PAGE
    // ==========================================

    return (
        <main>

            <h1>
                {t("Settings", "ការកំណត់")}
            </h1>


            {/* Profile Settings */}

            <section>

                <h2>
                    {t("Your profile", "ប្រវត្តិរូប")}
                </h2>

                <form onSubmit={handleSave}>

                    <label>
                        {t("Name", "ឈ្មោះ")}

                        <input
                            name="display_name"
                            type="text"
                            value={form.display_name}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </label>


                    <label>
                        {t(
                            "Preferred currency",
                            "រូបិយប័ណ្ណ"
                        )}

                        <select
                            name="preferred_currency"
                            value={form.preferred_currency}
                            onChange={handleChange}
                        >
                            <option value="USD">
                                USD
                            </option>

                            <option value="KHR">
                                KHR
                            </option>
                        </select>
                    </label>


                    <label>
                        {t("Language", "ភាសា")}

                        <select
                            name="language"
                            value={form.language}
                            onChange={handleChange}
                        >
                            <option value="en">
                                English
                            </option>

                            <option value="km">
                                ខ្មែរ
                            </option>
                        </select>
                    </label>


                    <button
                        type="submit"
                        disabled={busy}
                    >
                        {t(
                            "Save settings",
                            "រក្សាទុក"
                        )}
                    </button>

                </form>


                {message && (
                    <p role="status">
                        {message}
                    </p>
                )}

            </section>


            {/* Exchange Rate Settings */}

            <section>

                <h2>
                    {t(
                        "Exchange rate",
                        "អត្រាប្តូរប្រាក់"
                    )}
                </h2>

                <button
                    type="button"
                    disabled={busy}
                    onClick={handleLoadRate}
                >
                    {t(
                        "Refresh exchange rate",
                        "ធ្វើបច្ចុប្បន្នភាព"
                    )}
                </button>


                {rateChecked && (
                    <p>

                        {rate?.rate ? (

                            <>
                                1 USD = {
                                    formatMoney(
                                        rate.rate.rate,
                                        "KHR"
                                    )
                                }

                                {" · "}

                                {
                                    rate.rate.effective_at
                                        .slice(0, 10)
                                }

                                {rate.stale
                                    ? " (Cached / stale)"
                                    : ""}
                            </>

                        ) : (

                            "No cached rate available."

                        )}

                    </p>
                )}


                <a
                    href="https://www.exchangerate-api.com"
                    target="_blank"
                    rel="noreferrer"
                >
                    Rates by ExchangeRate-API
                </a>

            </section>


            {/* Error Message */}

            {error && (
                <p role="alert">
                    {error}
                </p>
            )}

        </main>
    );
}


// ==========================================
// SETTINGS PAGE COMPONENT
// ==========================================

export default function SettingsPage() {

    const { profile, error } = useSettings();

    if (!profile) {
        return (
            <p>
                {error || "Loading profile..."}
            </p>
        );
    }

    return (
        <SettingsForm profile={profile} />
    );
}