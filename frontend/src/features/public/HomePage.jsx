import {
    Link,
    useOutletContext
} from "react-router";

import { useAuth } from "../auth/AuthContext";


// ==========================================
// HOME PAGE
// ==========================================

export default function HomePage() {

    const { t } = useOutletContext();

    const { user } = useAuth();

    const destination = user
        ? "/dashboard"
        : "/register";


// ==========================================
// MAIN APPLICATION FEATURES
// ==========================================

    const features = [
        {
            icon: "↔",

            title: t(
                "Transaction tracking",
                "តាមដានប្រតិបត្តិការ"
            ),

            description: t(
                "Record your income and expenses, organize transactions, and understand where your money goes.",
                "កត់ត្រាចំណូល និងចំណាយ រៀបចំប្រតិបត្តិការ និងយល់ដឹងពីការប្រើប្រាស់ប្រាក់របស់អ្នក។"
            )
        },
        {
            icon: "◉",

            title: t(
                "Budget management",
                "ការគ្រប់គ្រងថវិកា"
            ),

            description: t(
                "Create monthly budgets and receive warnings when your spending approaches your limits.",
                "បង្កើតថវិកាប្រចាំខែ និងទទួលការព្រមាននៅពេលការចំណាយជិតដល់កម្រិតកំណត់។"
            )
        },
        {
            icon: "◇",

            title: t(
                "Savings goals",
                "គោលដៅសន្សំ"
            ),

            description: t(
                "Set personal savings goals and track your progress toward the things that matter most.",
                "កំណត់គោលដៅសន្សំផ្ទាល់ខ្លួន និងតាមដានវឌ្ឍនភាពឆ្ពោះទៅរកអ្វីដែលសំខាន់សម្រាប់អ្នក។"
            )
        },
        {
            icon: "៛",

            title: t(
                "Dual currency support",
                "គាំទ្ររូបិយប័ណ្ណពីរ"
            ),

            description: t(
                "Manage your finances in both US dollars and Cambodian riel with automatic exchange rate integration.",
                "គ្រប់គ្រងហិរញ្ញវត្ថុជាប្រាក់ដុល្លារអាមេរិក និងប្រាក់រៀល ជាមួយការរួមបញ្ចូលអត្រាប្តូរប្រាក់ដោយស្វ័យប្រវត្តិ។"
            )
        },
        {
            icon: "▥",

            title: t(
                "Financial reports",
                "របាយការណ៍ហិរញ្ញវត្ថុ"
            ),

            description: t(
                "Visualize your spending patterns and import or export financial records using CSV files.",
                "មើលលំនាំចំណាយរបស់អ្នក និងនាំចូល ឬនាំចេញកំណត់ត្រាហិរញ្ញវត្ថុតាមឯកសារ CSV។"
            )
        },
        {
            icon: "⚿",

            title: t(
                "Private accounts",
                "គណនីផ្ទាល់ខ្លួន"
            ),

            description: t(
                "Manage your personal records through authenticated accounts and database access controls.",
                "គ្រប់គ្រងកំណត់ត្រាផ្ទាល់ខ្លួនតាមគណនីដែលបានផ្ទៀងផ្ទាត់ និងការគ្រប់គ្រងសិទ្ធិចូលប្រើទិន្នន័យ។"
            )
        }
    ];


// ==========================================
// SAMPLE DASHBOARD DATA
// ==========================================

    const statistics = [
        {
            label: t("Income", "ចំណូល"),
            amount: "$1,500.00",
            className: "preview-income"
        },
        {
            label: t("Expenses", "ចំណាយ"),
            amount: "$600.00",
            className: "preview-expense"
        },
        {
            label: t("Balance", "សមតុល្យ"),
            amount: "$900.00",
            className: "preview-balance"
        }
    ];


    const chartData = [
        {
            month: "Jul",
            income: 850,
            expenses: 410
        },
        {
            month: "Aug",
            income: 1000,
            expenses: 480
        },
        {
            month: "Sep",
            income: 900,
            expenses: 520
        },
        {
            month: "Oct",
            income: 1250,
            expenses: 570
        },
        {
            month: "Nov",
            income: 1350,
            expenses: 650
        },
        {
            month: "Dec",
            income: 1500,
            expenses: 600
        }
    ];

    const chartMaximum = 1600;


// ==========================================
// GET STARTED GUIDE
// ==========================================

    const steps = [
        {
            number: "01",

            title: t(
                "Create your account",
                "បង្កើតគណនីរបស់អ្នក"
            ),

            description: t(
                "Register with your name, email address and password.",
                "ចុះឈ្មោះដោយប្រើឈ្មោះ អាសយដ្ឋានអ៊ីមែល និងពាក្យសម្ងាត់។"
            )
        },
        {
            number: "02",

            title: t(
                "Record your finances",
                "កត់ត្រាហិរញ្ញវត្ថុរបស់អ្នក"
            ),

            description: t(
                "Add your income, expenses, budgets and savings goals.",
                "បន្ថែមចំណូល ចំណាយ ថវិកា និងគោលដៅសន្សំរបស់អ្នក។"
            )
        },
        {
            number: "03",

            title: t(
                "Understand your spending",
                "យល់ដឹងពីការចំណាយរបស់អ្នក"
            ),

            description: t(
                "Review your dashboard and make more informed financial decisions.",
                "ពិនិត្យផ្ទាំងគ្រប់គ្រងរបស់អ្នក និងធ្វើការសម្រេចចិត្តហិរញ្ញវត្ថុដោយមានព័ត៌មានច្បាស់លាស់។"
            )
        }
    ];


// ==========================================
// RENDER HOME PAGE
// ==========================================

    return (
        <div className="public-home">


            {/* ==================================
                HERO SECTION
                ================================== */}

            <section className="public-hero">

                <div className="public-container public-hero-grid">


                    {/* Hero Text */}

                    <div className="public-hero-content">

                        <h1>

                            {t(
                                "Take control of your money.",
                                "គ្រប់គ្រងប្រាក់របស់អ្នក។"
                            )}

                            <span>

                                {t(
                                    "Build a better future.",
                                    "កសាងអនាគតកាន់តែប្រសើរ។"
                                )}

                            </span>

                        </h1>


                        <p className="public-hero-description">

                            {t(
                                "Track your income, manage expenses, create budgets and achieve your savings goals with FinTrack.",
                                "តាមដានចំណូល គ្រប់គ្រងចំណាយ បង្កើតថវិកា និងសម្រេចគោលដៅសន្សំរបស់អ្នកជាមួយ FinTrack។"
                            )}

                        </p>


                        {/* Hero Buttons */}

                        <div className="public-hero-actions">

                            <Link
                                to={destination}
                                className="public-primary-button"
                            >

                                {user

                                    ? t(
                                        "Go to dashboard",
                                        "ទៅកាន់ផ្ទាំងគ្រប់គ្រង"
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


                            <Link
                                to="/about"
                                className="public-secondary-button"
                            >

                                {t(
                                    "Learn more",
                                    "ស្វែងយល់បន្ថែម"
                                )}

                            </Link>

                        </div>


                        {/* Supported Languages and Currencies */}

                        <div className="public-hero-details">

                            <span>
                                ✓ USD & KHR
                            </span>

                            <span>
                                ✓ English & ខ្មែរ
                            </span>

                            <span>

                                ✓ {t(
                                    "Desktop & mobile",
                                    "កុំព្យូទ័រ និងទូរស័ព្ទ"
                                )}

                            </span>

                        </div>

                    </div>


                    {/* ==================================
                        DASHBOARD PREVIEW
                        ================================== */}

                    <div className="public-dashboard-preview">


                        {/* Preview Header */}

                        <div className="preview-header">

                            <div>

                                <h2>

                                    {t(
                                        "Financial overview",
                                        "ទិដ្ឋភាពហិរញ្ញវត្ថុទូទៅ"
                                    )}

                                </h2>

                                <p>

                                    {t(
                                        "Sample financial data",
                                        "ទិន្នន័យហិរញ្ញវត្ថុគំរូ"
                                    )}

                                </p>

                            </div>

                            <span className="preview-currency">
                                USD
                            </span>

                        </div>


                        {/* Financial Statistics */}

                        <div className="preview-statistics">

                            {statistics.map((statistic) => (

                                <div
                                    key={statistic.className}
                                    className={
                                        `preview-statistic ${statistic.className}`
                                    }
                                >

                                    <small>
                                        {statistic.label}
                                    </small>

                                    <strong>
                                        {statistic.amount}
                                    </strong>

                                </div>

                            ))}

                        </div>


                        {/* Sample Financial Chart */}

                        <div className="preview-chart">

                            <h3>

                                {t(
                                    "Income vs. Expenses",
                                    "ចំណូល និងចំណាយ"
                                )}

                            </h3>


                            {/* Chart Legend */}

                            <div className="preview-chart-legend">

                                <span>

                                    <i className="legend-income" />

                                    {t(
                                        "Income",
                                        "ចំណូល"
                                    )}

                                </span>

                                <span>

                                    <i className="legend-expense" />

                                    {t(
                                        "Expenses",
                                        "ចំណាយ"
                                    )}

                                </span>

                            </div>


                            {/* Chart Bars */}

                            <div
                                className="preview-chart-grid"
                                role="img"
                                aria-label={
                                    t(
                                        "Example monthly income and expense chart",
                                        "គំនូសតាងចំណូល និងចំណាយប្រចាំខែគំរូ"
                                    )
                                }
                            >

                                {chartData.map((item) => (

                                    <div
                                        className="preview-chart-column"
                                        key={item.month}
                                    >

                                        <div className="preview-bar-group">

                                            <div
                                                className="preview-bar income-bar"
                                                style={{
                                                    height: `${
                                                        item.income /
                                                        chartMaximum *
                                                        100
                                                    }%`
                                                }}
                                            />

                                            <div
                                                className="preview-bar expense-bar"
                                                style={{
                                                    height: `${
                                                        item.expenses /
                                                        chartMaximum *
                                                        100
                                                    }%`
                                                }}
                                            />

                                        </div>

                                        <span>
                                            {item.month}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </div>


                        {/* Sample Budget Progress */}

                        <div className="preview-budget">

                            <div className="preview-budget-heading">

                                <strong>

                                    {t(
                                        "Food budget",
                                        "ថវិកាអាហារ"
                                    )}

                                </strong>

                                <span>
                                    $150 / $200
                                </span>

                            </div>

                            <progress
                                value={75}
                                max={100}
                                aria-label="Sample food budget progress"
                            />

                            <small>

                                {t(
                                    "75% of monthly budget used",
                                    "បានប្រើប្រាស់ ៧៥% នៃថវិកាប្រចាំខែ"
                                )}

                            </small>

                        </div>

                    </div>

                </div>

            </section>


            {/* ==================================
                FEATURES SECTION
                ================================== */}

            <section
                id="features"
                className="public-features-section"
            >

                <div className="public-container">


                    {/* Section Heading */}

                    <div className="public-section-heading">

                        <h2>

                            {t(
                                "Everything you need to manage your finances",
                                "អ្វីគ្រប់យ៉ាងដែលអ្នកត្រូវការដើម្បីគ្រប់គ្រងហិរញ្ញវត្ថុ"
                            )}

                        </h2>

                        <p>

                            {t(
                                "Simple tools that help you understand, organize and manage your money.",
                                "ឧបករណ៍សាមញ្ញដែលជួយអ្នកឱ្យយល់ រៀបចំ និងគ្រប់គ្រងប្រាក់របស់អ្នក។"
                            )}

                        </p>

                    </div>


                    {/* Feature Cards */}

                    <div className="public-features-grid">

                        {features.map((feature) => (

                            <article
                                className="public-feature-card"
                                key={feature.icon}
                            >

                                <div
                                    className="public-feature-icon"
                                    aria-hidden="true"
                                >
                                    {feature.icon}
                                </div>

                                <h3>
                                    {feature.title}
                                </h3>

                                <p>
                                    {feature.description}
                                </p>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* ==================================
                HOW IT WORKS SECTION
                ================================== */}

            <section className="public-steps-section">

                <div className="public-container">

                    <div className="public-section-heading">

                        <h2>

                            {t(
                                "How FinTrack works",
                                "របៀបប្រើប្រាស់ FinTrack"
                            )}

                        </h2>

                        <p>

                            {t(
                                "Start managing your finances in three simple steps.",
                                "ចាប់ផ្តើមគ្រប់គ្រងហិរញ្ញវត្ថុរបស់អ្នកតាមបីជំហានសាមញ្ញ។"
                            )}

                        </p>

                    </div>


                    <div className="public-steps-grid">

                        {steps.map((step) => (

                            <article
                                className="public-step"
                                key={step.number}
                            >

                                <span className="public-step-number">
                                    {step.number}
                                </span>

                                <h3>
                                    {step.title}
                                </h3>

                                <p>
                                    {step.description}
                                </p>

                            </article>

                        ))}

                    </div>

                </div>

            </section>


            {/* ==================================
                CALL TO ACTION SECTION
                ================================== */}

            <section className="public-cta-section">

                <div className="public-container public-cta-content">

                    <h2>

                        {t(
                            "Your financial journey starts here.",
                            "ដំណើរហិរញ្ញវត្ថុរបស់អ្នកចាប់ផ្តើមនៅទីនេះ។"
                        )}

                    </h2>

                    <p>

                        {t(
                            "Take the first step toward understanding and managing your personal finances.",
                            "ចាប់ផ្តើមជំហានដំបូងឆ្ពោះទៅរកការយល់ដឹង និងការគ្រប់គ្រងហិរញ្ញវត្ថុផ្ទាល់ខ្លួនរបស់អ្នក។"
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
                                "Create your account",
                                "បង្កើតគណនីរបស់អ្នក"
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