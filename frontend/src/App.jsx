import {
    Routes,
    Route,
    Navigate
} from "react-router";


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
// IMPORT ROUTE GUARDS AND LAYOUT
// ==========================================

import GuestRoute from "./routes/GuestRoute";

import ProtectedRoute from "./routes/ProtectedRoute";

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


            {/* Default Route */}

            <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />


            {/* Guest Routes */}

            <Route element={<GuestRoute />}>

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPasswordPage />}
                />

            </Route>


            {/* Password Recovery Route */}

            <Route
                path="/reset-password"
                element={<ResetPasswordPage />}
            />


            {/* Protected Routes */}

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


            {/* Page Not Found */}

            <Route
                path="*"
                element={
                    <h1>404 - Page Not Found</h1>
                }
            />

        </Routes>
    );
}


export default App;