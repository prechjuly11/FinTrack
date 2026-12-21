import { useState } from "react";

import { useOutletContext } from "react-router";


// ==========================================
// CONTACT PAGE
// ==========================================

export default function ContactPage() {

    const { t } = useOutletContext();

    const contactEmail =
        import.meta.env.VITE_CONTACT_EMAIL?.trim() || "";


    // ==========================================
    // CONTACT FORM STATE
    // ==========================================

    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [notice, setNotice] = useState("");


    // ==========================================
    // CONTACT SUBJECTS
    // ==========================================

    const subjects = [
        {
            value: "General inquiry",

            label: t(
                "General inquiry",
                "សំណួរទូទៅ"
            )
        },
        {
            value: "Technical support",

            label: t(
                "Technical support",
                "ជំនួយបច្ចេកទេស"
            )
        },
        {
            value: "Bug report",

            label: t(
                "Report a bug",
                "រាយការណ៍បញ្ហាកម្មវិធី"
            )
        },
        {
            value: "Feature suggestion",

            label: t(
                "Feature suggestion",
                "សំណើមុខងារថ្មី"
            )
        },
        {
            value: "Other",

            label: t(
                "Other",
                "ផ្សេងៗ"
            )
        }
    ];


    // ==========================================
    // FREQUENTLY ASKED QUESTIONS
    // ==========================================

    const questions = [
        {
            question: t(
                "Is FinTrack free to use?",
                "តើ FinTrack អាចប្រើប្រាស់ដោយឥតគិតថ្លៃទេ?"
            ),

            answer: t(
                "Yes. FinTrack Version 1.0 is designed as a free personal finance management application.",
                "បាទ/ចាស។ FinTrack កំណែ 1.0 ត្រូវបានរចនាឡើងជាកម្មវិធីគ្រប់គ្រងហិរញ្ញវត្ថុផ្ទាល់ខ្លួនដោយឥតគិតថ្លៃ។"
            )
        },
        {
            question: t(
                "Which currencies does FinTrack support?",
                "តើ FinTrack គាំទ្ររូបិយប័ណ្ណអ្វីខ្លះ?"
            ),

            answer: t(
                "FinTrack supports US dollars (USD) and Cambodian riel (KHR). You can choose your preferred currency in your account settings.",
                "FinTrack គាំទ្រប្រាក់ដុល្លារអាមេរិក (USD) និងប្រាក់រៀល (KHR)។ អ្នកអាចជ្រើសរើសរូបិយប័ណ្ណដែលអ្នកពេញចិត្តក្នុងការកំណត់គណនី។"
            )
        },
        {
            question: t(
                "Can I connect my bank account?",
                "តើខ្ញុំអាចភ្ជាប់គណនីធនាគារបានទេ?"
            ),

            answer: t(
                "No. The current version supports manual transaction entry and CSV imports. Bank account integration is not available.",
                "ទេ។ កំណែបច្ចុប្បន្នគាំទ្រការបញ្ចូលប្រតិបត្តិការដោយដៃ និងការនាំចូលឯកសារ CSV។ វាមិនទាន់គាំទ្រការភ្ជាប់គណនីធនាគារទេ។"
            )
        },
        {
            question: t(
                "Can I use FinTrack on my phone?",
                "តើខ្ញុំអាចប្រើ FinTrack លើទូរស័ព្ទបានទេ?"
            ),

            answer: t(
                "Yes. FinTrack is a responsive website designed to support mobile and desktop browsers.",
                "បាទ/ចាស។ FinTrack ជាគេហទំព័រដែលអាចសម្របតាមទំហំអេក្រង់ទូរស័ព្ទ និងកុំព្យូទ័រ។"
            )
        },
        {
            question: t(
                "Can I transfer money using FinTrack?",
                "តើខ្ញុំអាចផ្ទេរប្រាក់តាម FinTrack បានទេ?"
            ),

            answer: t(
                "No. FinTrack is a financial tracking application. It does not hold, transfer or process actual money.",
                "ទេ។ FinTrack គឺជាកម្មវិធីតាមដានហិរញ្ញវត្ថុ។ វាមិនរក្សាទុក ផ្ទេរ ឬដំណើរការប្រាក់ពិតប្រាកដទេ។"
            )
        }
    ];


    // ==========================================
    // HANDLE FORM INPUT CHANGES
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,

            [name]: value
        }));

        setNotice("");

    }


    // ==========================================
    // OPEN EMAIL APPLICATION
    // ==========================================

    function handleSubmit(event) {

        event.preventDefault();

        if (!contactEmail) {

            setNotice(
                t(
                    "The contact email has not been configured yet.",
                    "អាសយដ្ឋានអ៊ីមែលទំនាក់ទំនងមិនទាន់ត្រូវបានកំណត់នៅឡើយទេ។"
                )
            );

            return;

        }


        // Prepare email subject.

        const subject = `FinTrack - ${form.subject}`;


        // Prepare email body.

        const body = [
            `Name: ${form.name.trim()}`,
            `Email: ${form.email.trim()}`,
            "",
            "Message:",
            form.message.trim()
        ].join("\n");


        // Generate the email link.

        const emailUrl =
            `mailto:${contactEmail}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;


        // Open the user's default email application.

        window.location.href = emailUrl;


        // Display instructions without claiming the email was sent.

        setNotice(
            t(
                "Please review and send your message using your email application.",
                "សូមពិនិត្យ និងផ្ញើសាររបស់អ្នកតាមកម្មវិធីអ៊ីមែល។"
            )
        );

    }


    // ==========================================
    // RENDER CONTACT PAGE
    // ==========================================

    return (
        <div className="public-contact">


            {/* ==================================
                CONTACT HERO
                ================================== */}

            <section className="public-page-hero">

                <div className="public-container">

                    <h1>

                        {t(
                            "Contact us",
                            "ទំនាក់ទំនងមកយើង"
                        )}

                    </h1>

                    <p>

                        {t(
                            "Have a question, suggestion or problem? We'd love to hear from you.",
                            "មានសំណួរ សំណើ ឬបញ្ហាមែនទេ? យើងរីករាយក្នុងការទទួលមតិពីអ្នក។"
                        )}

                    </p>

                </div>

            </section>


            {/* ==================================
                CONTACT INFORMATION AND FORM
                ================================== */}

            <section className="public-contact-section">

                <div className="public-container public-contact-grid">


                    {/* Contact Information */}

                    <div className="public-contact-information">

                        <h2>

                            {t(
                                "Get in touch",
                                "ទាក់ទងមកយើង"
                            )}

                        </h2>

                        <p>

                            {t(
                                "Your feedback helps us improve FinTrack and create a better experience for our users.",
                                "មតិយោបល់របស់អ្នកជួយយើងកែលម្អ FinTrack និងបង្កើតបទពិសោធន៍កាន់តែប្រសើរសម្រាប់អ្នកប្រើប្រាស់។"
                            )}

                        </p>


                        {/* Email Information */}

                        <div className="public-contact-item">

                            <div
                                className="public-feature-icon"
                                aria-hidden="true"
                            >
                                ✉
                            </div>

                            <div>

                                <h3>

                                    {t(
                                        "Email",
                                        "អ៊ីមែល"
                                    )}

                                </h3>

                                {contactEmail ? (

                                    <a href={`mailto:${contactEmail}`}>
                                        {contactEmail}
                                    </a>

                                ) : (

                                    <p>

                                        {t(
                                            "Contact email coming soon.",
                                            "អ៊ីមែលទំនាក់ទំនងនឹងមានក្នុងពេលឆាប់ៗនេះ។"
                                        )}

                                    </p>

                                )}

                            </div>

                        </div>


                        {/* Project Location */}

                        <div className="public-contact-item">

                            <div
                                className="public-feature-icon"
                                aria-hidden="true"
                            >
                                ◎
                            </div>

                            <div>

                                <h3>

                                    {t(
                                        "Location",
                                        "ទីតាំង"
                                    )}

                                </h3>

                                <p>

                                    {t(
                                        "Phnom Penh, Cambodia",
                                        "ភ្នំពេញ ប្រទេសកម្ពុជា"
                                    )}

                                </p>

                            </div>

                        </div>


                        {/* Language Support */}

                        <div className="public-contact-item">

                            <div
                                className="public-feature-icon"
                                aria-hidden="true"
                            >
                                A
                            </div>

                            <div>

                                <h3>

                                    {t(
                                        "Languages",
                                        "ភាសា"
                                    )}

                                </h3>

                                <p>
                                    English & ខ្មែរ
                                </p>

                            </div>

                        </div>


                        {/* Privacy Reminder */}

                        <div className="public-contact-reminder">

                            <strong>

                                {t(
                                    "Protect your privacy",
                                    "ការពារឯកជនភាពរបស់អ្នក"
                                )}

                            </strong>

                            <p>

                                {t(
                                    "Please do not include passwords, bank credentials or sensitive financial information in your message.",
                                    "សូមកុំបញ្ចូលពាក្យសម្ងាត់ ព័ត៌មានធនាគារ ឬព័ត៌មានហិរញ្ញវត្ថុសម្ងាត់នៅក្នុងសាររបស់អ្នក។"
                                )}

                            </p>

                        </div>

                    </div>


                    {/* ==================================
                        CONTACT FORM
                        ================================== */}

                    <div className="public-contact-form-card">

                        <h2>

                            {t(
                                "Send a message",
                                "ផ្ញើសារ"
                            )}

                        </h2>

                        <p>

                            {t(
                                "Complete the form to prepare a message in your email application.",
                                "បំពេញបែបបទដើម្បីរៀបចំសារនៅក្នុងកម្មវិធីអ៊ីមែលរបស់អ្នក។"
                            )}

                        </p>


                        <form onSubmit={handleSubmit}>


                            {/* Full Name */}

                            <label>

                                {t(
                                    "Full name",
                                    "ឈ្មោះពេញ"
                                )}

                                <input
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    maxLength={100}
                                    placeholder={t(
                                        "Enter your name",
                                        "បញ្ចូលឈ្មោះរបស់អ្នក"
                                    )}
                                    required
                                />

                            </label>


                            {/* Email Address */}

                            <label>

                                {t(
                                    "Email address",
                                    "អាសយដ្ឋានអ៊ីមែល"
                                )}

                                <input
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    placeholder="example@email.com"
                                    maxLength={254}
                                    required
                                />

                            </label>


                            {/* Subject */}

                            <label>

                                {t(
                                    "Subject",
                                    "ប្រធានបទ"
                                )}

                                <select
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">

                                        {t(
                                            "Select a subject",
                                            "ជ្រើសរើសប្រធានបទ"
                                        )}

                                    </option>

                                    {subjects.map((subject) => (

                                        <option
                                            key={subject.value}
                                            value={subject.value}
                                        >
                                            {subject.label}
                                        </option>

                                    ))}

                                </select>

                            </label>


                            {/* Message */}

                            <label>

                                {t(
                                    "Message",
                                    "សារ"
                                )}

                                <textarea
                                    name="message"
                                    rows={6}
                                    maxLength={1500}
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder={t(
                                        "How can we help you?",
                                        "តើយើងអាចជួយអ្នកយ៉ាងដូចម្តេច?"
                                    )}
                                    required
                                />

                            </label>


                            {/* Submit Notice */}

                            {notice && (

                                <p role="status">
                                    {notice}
                                </p>

                            )}


                            {/* Submit Button */}

                            <button
                                type="submit"
                                className="public-primary-button"
                                disabled={!contactEmail}
                            >

                                {t(
                                    "Open email application",
                                    "បើកកម្មវិធីអ៊ីមែល"
                                )}

                                <span aria-hidden="true">
                                    →
                                </span>

                            </button>


                            {/* Unavailable Contact Notice */}

                            {!contactEmail && (

                                <small>

                                    {t(
                                        "Email support is not configured yet.",
                                        "ជំនួយតាមអ៊ីមែលមិនទាន់ត្រូវបានកំណត់នៅឡើយទេ។"
                                    )}

                                </small>

                            )}

                        </form>

                    </div>

                </div>

            </section>


            {/* ==================================
                FREQUENTLY ASKED QUESTIONS
                ================================== */}

            <section className="public-faq-section">

                <div className="public-container">

                    <div className="public-section-heading">

                        <h2>

                            {t(
                                "Frequently asked questions",
                                "សំណួរដែលគេសួរញឹកញាប់"
                            )}

                        </h2>

                        <p>

                            {t(
                                "Find answers to common questions about FinTrack.",
                                "ស្វែងរកចម្លើយចំពោះសំណួរទូទៅអំពី FinTrack។"
                            )}

                        </p>

                    </div>


                    {/* FAQ Accordion */}

                    <div className="public-faq-list">

                        {questions.map((item, index) => (

                            <details
                                className="public-faq-item"
                                key={index}
                            >

                                <summary>
                                    {item.question}
                                </summary>

                                <p>
                                    {item.answer}
                                </p>

                            </details>

                        ))}

                    </div>

                </div>

            </section>

        </div>
    );
}