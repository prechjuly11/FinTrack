import {
    Routes,
    Route,
    Link
} from "react-router";


// ==========================================
// IMPORT PUBLIC WEBSITE PAGES
// ==========================================

import HomePage from "./features/public/HomePage";

import AboutPage from "./features/public/AboutPage";

import ContactPage from "./features/public/ContactPage";


// ==========================================
// IMPORT AUTHENTICATION PAGES
// ==========================================

import LoginPage from "./features/auth/LoginPage";

import RegisterPage from "./features/auth/RegisterPage";

import ForgotPasswordPage from "./features/auth/ForgotPasswordPage";

import ResetPasswordPage from "./features/auth/ResetPasswordPage";


// ==========================================
// IMPORT APPLICATION PAGES
// ==========================================

import DashboardPage from "./features/dashboard/DashboardPage";

import CategoriesPage from "./features/categories/CategoriesPage";

import TransactionsPage from "./features/transactions/TransactionsPage";

import BudgetsPage from "./features/budgets/BudgetsPage";

import SavingsPage from "./features/savings/SavingsPage";

import ReportsPage from "./features/reports/ReportsPage";

import SettingsPage from "./features/settings/SettingsPage";


// ==========================================
// IMPORT ROUTE GUARDS
// ==========================================

import GuestRoute from "./routes/GuestRoute";

import ProtectedRoute from "./routes/ProtectedRoute";


// ==========================================
// IMPORT APPLICATION LAYOUTS
// ==========================================

import PublicLayout from "./components/PublicLayout";

import AppLayout from "./components/AppLayout";


// ==========================================
// IMPORT APPLICATION STYLES
// ==========================================

import "./App.css";


// ==========================================
// MAIN APPLICATION COMPONENT
// ==========================================

function App() {

    return (
        <Routes>


            {/* ==================================
                PUBLIC WEBSITE ROUTES
                ================================== */}

            <Route element={<PublicLayout />}>


                {/* Home Page */}

                <Route
                    path="/"
                    element={<HomePage />}
                />


                {/* About Page */}

                <Route
                    path="/about"
                    element={<AboutPage />}
                />


                {/* Contact Page */}

                <Route
                    path="/contact"
                    element={<ContactPage />}
                />

            </Route>


            {/* ==================================
                GUEST AUTHENTICATION ROUTES
                ================================== */}

            <Route element={<GuestRoute />}>


                {/* Login Page */}

                <Route
                    path="/login"
                    element={<LoginPage />}
                />


                {/* Register Page */}

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />


                {/* Forgot Password Page */}

                <Route
                    path="/forgot-password"
                    element={<ForgotPasswordPage />}
                />

            </Route>


            {/* ==================================
                PASSWORD RECOVERY ROUTE
                ================================== */}

            <Route
                path="/reset-password"
                element={<ResetPasswordPage />}
            />


            {/* ==================================
                PROTECTED APPLICATION ROUTES
                ================================== */}

            <Route element={<ProtectedRoute />}>


                {/* Shared Application Layout */}

                <Route element={<AppLayout />}>


                    {/* Financial Dashboard */}

                    <Route
                        path="/dashboard"
                        element={<DashboardPage />}
                    />


                    {/* Transaction Management */}

                    <Route
                        path="/transactions"
                        element={<TransactionsPage />}
                    />


                    {/* Category Management */}

                    <Route
                        path="/categories"
                        element={<CategoriesPage />}
                    />


                    {/* Budget Management */}

                    <Route
                        path="/budgets"
                        element={<BudgetsPage />}
                    />


                    {/* Savings Goals */}

                    <Route
                        path="/savings"
                        element={<SavingsPage />}
                    />


                    {/* Analytics and Reports */}

                    <Route
                        path="/reports"
                        element={<ReportsPage />}
                    />


                    {/* User Settings */}

                    <Route
                        path="/settings"
                        element={<SettingsPage />}
                    />

                </Route>

            </Route>


            {/* ==================================
                PAGE NOT FOUND
                ================================== */}

            <Route
                path="*"
                element={

                    <div className="auth-card">

                        <h1>
                            404
                        </h1>

                        <h2>
                            Page not found
                        </h2>

                        <p>
                            The page you are looking for does not exist.
                        </p>

                        <Link
                            to="/"
                            className="primary-link"
                        >
                            Back to home
                        </Link>

                    </div>

                }
            />

        </Routes>
    );
}


export default App;