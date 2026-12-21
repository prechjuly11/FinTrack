import {
    Link,
    useOutletContext
} from "react-router";

import { useAuth } from "../auth/AuthContext";


// ==========================================
// ABOUT PAGE
// ==========================================

export default function AboutPage() {

    const { t } = useOutletContext();

    const { user } = useAuth();

    const destination = user
        ? "/dashboard"
        : "/register";


    // ==========================================
    // CORE VALUES
    // ==========================================

    const values = [
        {
            icon: "◎",

            title: t(
                "Simplicity",
                "ភាពសាមញ្ញ"
            ),

            description: t(
                "Financial management should be easy to understand, even for people with no financial background.",
                "ការគ្រប់គ្រងហិរញ្ញវត្ថុគួរតែងាយស្រួលយល់ សូម្បីតែសម្រាប់អ្នកដែលមិនមានចំណេះដឹងផ្នែកហិរញ្ញវត្ថុ។"
            )
        },
        {
            icon: "◈",

            title: t(
                "Accessibility",
                "ភាពងាយស្រួលក្នុងការប្រើប្រាស់"
            ),

            description: t(
                "FinTrack is designed to work on desktop and mobile browsers, with support for English and Khmer.",
                "FinTrack ត្រូវបានរចនាឡើងដើម្បីប្រើប្រាស់លើកុំព្យូទ័រ និងទូរស័ព្ទ ដោយគាំទ្រភាសាអង់គ្លេស និងភាសាខ្មែរ។"
            )
        },
        {
            icon: "⚿",

            title: t(
                "Privacy",
                "ឯកជនភាព"
            ),

            description: t(
                "Personal financial records should remain private and accessible only to authorized users.",
                "កំណត់ត្រាហិរញ្ញវត្ថុផ្ទាល់ខ្លួនគួរតែរក្សាភាពឯកជន និងអាចចូលប្រើបានតែដោយអ្នកប្រើប្រាស់ដែលមានសិទ្ធិ។"
            )
        },
        {
            icon: "↗",

            title: t(
                "Financial awareness",
                "ការយល់ដឹងផ្នែកហិរញ្ញវត្ថុ"
            ),

            description: t(
                "Understanding your spending habits is an important step toward making informed financial decisions.",
                "ការយល់ដឹងពីទម្លាប់ចំណាយរបស់អ្នក គឺជាជំហានសំខាន់ក្នុងការធ្វើសេចក្តីសម្រេចចិត្តហិរញ្ញវត្ថុដោយមានព័ត៌មានច្បាស់លាស់។"
            )
        }
    ];


    // ==========================================
    // TARGET USERS
    // ==========================================

    const targetUsers = [
        {
            icon: "▤",

            title: t(
                "University students",
                "និស្សិតសាកលវិទ្យាល័យ"
            ),

            description: t(
                "Manage allowances, educational expenses, transportation costs and daily spending while developing healthy financial habits.",
                "គ្រប់គ្រងប្រាក់ឧបត្ថម្ភ ថ្លៃសិក្សា ថ្លៃធ្វើដំណើរ និងចំណាយប្រចាំថ្ងៃ ព្រមទាំងបង្កើតទម្លាប់ហិរញ្ញវត្ថុល្អ។"
            )
        },
        {
            icon: "▣",

            title: t(
                "Working individuals",
                "អ្នកដែលកំពុងធ្វើការ"
            ),

            description: t(
                "Track monthly income, manage household expenses, create budgets and work toward personal savings goals.",
                "តាមដានចំណូលប្រចាំខែ គ្រប់គ្រងចំណាយគ្រួសារ បង្កើតថវិកា និងសម្រេចគោលដៅសន្សំផ្ទាល់ខ្លួន។"
            )
        }
    ];


    // ==========================================
    // RENDER ABOUT PAGE
    // ==========================================

    return (
        <div className="public-about">


            {/* ==================================
                ABOUT HERO
                ================================== */}

            <section className="public-page-hero">

                <div className="public-container">

                    <h1>

                        {t(
                            "About FinTrack",
                            "អំពី FinTrack"
                        )}

                    </h1>

                    <p>

                        {t(
                            "Helping individuals understand their money, develop better financial habits and work toward their personal goals.",
                            "ជួយបុគ្គលម្នាក់ៗឱ្យយល់ដឹងពីប្រាក់របស់ខ្លួន បង្កើតទម្លាប់ហិរញ្ញវត្ថុល្អ និងសម្រេចគោលដៅផ្ទាល់ខ្លួន។"
                        )}

                    </p>

                </div>

            </section>


            {/* ==================================
                OUR STORY
                ================================== */}

            <section className="public-about-section">

                <div className="public-container public-story-grid">


                    {/* Story Content */}

                    <div className="public-story-content">

                        <h2>

                            {t(
                                "Our story",
                                "រឿងរ៉ាវរបស់យើង"
                            )}

                        </h2>

                        <p>

                            {t(
                                "FinTrack began as a personal software development project inspired by the challenges people face when managing their daily finances.",
                                "FinTrack បានចាប់ផ្តើមជាគម្រោងអភិវឌ្ឍកម្មវិធីផ្ទាល់ខ្លួន ដែលទទួលបានការបំផុសគំនិតពីបញ្ហាប្រឈមរបស់មនុស្សក្នុងការគ្រប់គ្រងហិរញ្ញវត្ថុប្រចាំថ្ងៃ។"
                            )}

                        </p>

                        <p>

                            {t(
                                "Traditional methods such as notebooks and spreadsheets can require significant manual effort. FinTrack brings income tracking, expense management, budgeting and savings together in a single application.",
                                "វិធីសាស្ត្របែបប្រពៃណី ដូចជាសៀវភៅកត់ត្រា និងតារាងគណនា អាចត្រូវការការងារដោយដៃច្រើន។ FinTrack រួមបញ្ចូលការតាមដានចំណូល ការគ្រប់គ្រងចំណាយ ថវិកា និងការសន្សំក្នុងកម្មវិធីតែមួយ។"
                            )}

                        </p>

                        <p>

                            {t(
                                "The application is designed with Cambodian university students and working individuals in mind, supporting both USD and KHR.",
                                "កម្មវិធីនេះត្រូវបានរចនាឡើងសម្រាប់និស្សិត និងអ្នកធ្វើការនៅកម្ពុជា ដោយគាំទ្រទាំងប្រាក់ដុល្លារអាមេរិក និងប្រាក់រៀល។"
                            )}

                        </p>

                    </div>


                    {/* Founding Purpose */}

                    <div className="public-story-card">

                        <span
                            className="public-story-mark"
                            aria-hidden="true"
                        >
                            F
                        </span>

                        <h3>

                            {t(
                                "Personal finance made simple.",
                                "ហិរញ្ញវត្ថុផ្ទាល់ខ្លួនកាន់តែងាយស្រួល។"
                            )}

                        </h3>

                        <p>

                            {t(
                                "Built in Cambodia, with Cambodian users in mind.",
                                "បង្កើតឡើងនៅកម្ពុជា សម្រាប់អ្នកប្រើប្រាស់កម្ពុជា។"
                            )}

                        </p>

                    </div>

                </div>

            </section>


            {/* ==================================
                MISSION AND VISION
                ================================== */}

            <section className="public-mission-section">

                <div className="public-container public-mission-grid">


                    {/* Mission */}

                    <article className="public-mission-card">

                        <div
                            className="public-feature-icon"
                            aria-hidden="true"
                        >
                            ◎
                        </div>

                        <h2>

                            {t(
                                "Our mission",
                                "បេសកកម្មរបស់យើង"
                            )}

                        </h2>

                        <p>

                            {t(
                                "To make personal financial management simple and accessible by providing practical tools for tracking income, expenses, budgets and savings.",
                                "ធ្វើឱ្យការគ្រប់គ្រងហិរញ្ញវត្ថុផ្ទាល់ខ្លួនកាន់តែងាយស្រួល តាមរយៈការផ្តល់ឧបករណ៍ជាក់ស្តែងសម្រាប់តាមដានចំណូល ចំណាយ ថវិកា និងប្រាក់សន្សំ។"
                            )}

                        </p>

                    </article>


                    {/* Vision */}

                    <article className="public-mission-card">

                        <div
                            className="public-feature-icon"
                            aria-hidden="true"
                        >
                            ◇
                        </div>

                        <h2>

                            {t(
                                "Our vision",
                                "ចក្ខុវិស័យរបស់យើង"
                            )}

                        </h2>

                        <p>

                            {t(
                                "To become a helpful and intelligent personal finance platform that encourages financial awareness and informed decision-making.",
                                "ក្លាយជាប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុផ្ទាល់ខ្លួនដ៏មានប្រយោជន៍ និងឆ្លាតវៃ ដែលលើកកម្ពស់ការយល់ដឹង និងការសម្រេចចិត្តផ្នែកហិរញ្ញវត្ថុ។"
                            )}

                        </p>

                    </article>

                </div>

            </section>


            {/* ==================================
                CORE VALUES
                ================================== */}

            <section className="public-values-section">

                <div className="public-container">

                    <div className="public-section-heading">

                        <h2>

                            {t(
                                "Our core values",
                                "គុណតម្លៃស្នូលរបស់យើង"
                            )}

                        </h2>

                    </div>


                    <div className="public-values-grid">

                        {values.map((value) => (

                            <article
                                className="public-feature-card"
                                key={value.icon}
                            >

                                <div
                                    className="public-feature-icon"
                                    aria-hidden="true"
                                >
                                    {value.icon}
                                </div>

                                <h3>
                                    {value.title}
                                </h3>

                                <p>
                                    {value.description}
                                </p>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* ==================================
                TARGET USERS
                ================================== */}

            <section className="public-audience-section">

                <div className="public-container">

                    <div className="public-section-heading">

                        <h2>

                            {t(
                                "Who is FinTrack for?",
                                "តើ FinTrack សម្រាប់អ្នកណា?"
                            )}

                        </h2>

                        <p>

                            {t(
                                "Designed for everyday financial management, regardless of your financial experience.",
                                "រចនាឡើងសម្រាប់ការគ្រប់គ្រងហិរញ្ញវត្ថុប្រចាំថ្ងៃ ដោយមិនគិតពីបទពិសោធន៍ហិរញ្ញវត្ថុរបស់អ្នក។"
                            )}

                        </p>

                    </div>


                    <div className="public-audience-grid">

                        {targetUsers.map((targetUser) => (

                            <article
                                className="public-feature-card"
                                key={targetUser.icon}
                            >

                                <div
                                    className="public-feature-icon"
                                    aria-hidden="true"
                                >
                                    {targetUser.icon}
                                </div>

                                <h3>
                                    {targetUser.title}
                                </h3>

                                <p>
                                    {targetUser.description}
                                </p>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* ==================================
                DEVELOPER INFORMATION
                ================================== */}

            <section className="public-developer-section">

                <div className="public-container">

                    <div className="public-developer-card">

                        <div
                            className="public-developer-avatar"
                            aria-hidden="true"
                        >
                            JP
                        </div>

                        <div>

                            <h2>

                                {t(
                                    "Meet the developer",
                                    "ស្គាល់អ្នកអភិវឌ្ឍកម្មវិធី"
                                )}

                            </h2>

                            <h3>
                                July Prech
                            </h3>

                            <p className="public-developer-role">

                                {t(
                                    "Information Technology Management Student",
                                    "និស្សិតផ្នែកគ្រប់គ្រងបច្ចេកវិទ្យាព័ត៌មាន"
                                )}

                            </p>

                            <p>

                                {t(
                                    "FinTrack is a personal full-stack development project created to explore practical software engineering while addressing everyday personal finance challenges.",
                                    "FinTrack គឺជាគម្រោងអភិវឌ្ឍកម្មវិធី Full-Stack ផ្ទាល់ខ្លួន ដែលបង្កើតឡើងដើម្បីសិក្សាវិស្វកម្មកម្មវិធីជាក់ស្តែង និងដោះស្រាយបញ្ហាហិរញ្ញវត្ថុផ្ទាល់ខ្លួនប្រចាំថ្ងៃ។"
                                )}

                            </p>


                            <Link
                                to="/contact"
                                className="public-secondary-button"
                            >

                                {t(
                                    "Get in touch",
                                    "ទាក់ទងមកខ្ញុំ"
                                )}

                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* ==================================
                CALL TO ACTION
                ================================== */}

            <section className="public-cta-section">

                <div className="public-container public-cta-content">

                    <h2>

                        {t(
                            "Start building better financial habits.",
                            "ចាប់ផ្តើមបង្កើតទម្លាប់ហិរញ្ញវត្ថុកាន់តែប្រសើរ។"
                        )}

                    </h2>

                    <p>

                        {t(
                            "Discover how FinTrack can help you organize your personal finances.",
                            "ស្វែងយល់ពីរបៀបដែល FinTrack អាចជួយអ្នករៀបចំហិរញ្ញវត្ថុផ្ទាល់ខ្លួន។"
                        )}

                    </p>


                    <Link
                        to={destination}
                        className="public-cta-button"
                    >

                        {user

                            ? t(
                                "Open dashboard",
                                "បើកផ្ទាំងគ្រប់គ្រង"
                            )

                            : t(
                                "Get started",
                                "ចាប់ផ្តើម"
                            )

                        }

                        <span aria-hidden="true">
                            →
                        </span>

                    </Link>

                </div>

            </section>

        </div>
    );
}